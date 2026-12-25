/* 블로그 공장(app/blog.html) — <b>정말 올릴 수 있는가</b>.

   이것은 CRM 안의 기능이 아니다. 글을 올리는 일이 주인공이라 밖으로
   떼어 놓았다. 그래서 여기서 제일 먼저 보는 것은 「기능이 있나」 가
   아니라 <b>「올리는 데까지 가나」</b> 다.

   올리는 자리에서 실제로 무너지는 것은 이것들이다.

     · 마크다운을 그대로 붙이면 네이버 편집기에 <b>## 이 글자로 보인다.</b>
       제목도 표도 안 산다. 그래서 <b>서식(HTML)</b>으로 넘겨야 한다.
     · [이미지: …] 자리에 넣을 <b>파일이 없으면</b> 거기서 멈춘다.
     · AI 가 못 채운 자리를 <b>못 보고</b> 그대로 올린다.
     · 준법 문구가 운영에서만 404 로 안 붙는다 (_redirects 강제 막음)

   그리고 지어내지 않는 규칙은 그대로다.

     1. 페이지가 <b>혼자 서는가</b> · 앱에는 <b>링크만</b> 남았는가(두 벌 아님)
     2. 갈래 표가 한 곳인가 · 누가 읽나가 달려 있는가
     3. 뉴스를 <b>서버 창구에서 칸별로</b> 받는가 — 낱말표를 다시 안 적었나
     4. 홍보가 열에 하나인가
     5. 글감이 없으면 <b>AI 를 안 부르는가</b>
     6. 주문서에 근거·그림 목록이 실리는가 · 지어내지 말라고 시키는가
     7. 게이트가 잡을 것을 잡는가 · 8. <b>헛것을 안 잡는가</b>
     9. 준법 문구를 config/compliance.json 에서 읽고 <b>운영에서도 열리는가</b>
    10. 그림이 SVG 로 서고 <b>PNG 로 바뀌는가</b> · 없는 숫자를 안 그리는가
    11. <b>올리기</b> — 서식 복사가 진짜 HTML 인가 · 자리표시가 보이는가
    12. 자료를 <b>여기에 다시 적어 두지 않았는가</b>
    13. <b>연결</b> — 앱과 같은 칸에 쓰는가 · 키를 화면에 되비추지 않는가 ·
        연결이 없으면 <b>묻지 않아도 열리는가</b>                            */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = process.cwd();
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
               '.css':'text/css; charset=utf-8', '.json':'application/json' };
const PAGE = 'app/blog.html', ARTJS = 'app/blog-art.js';
const SRC = fs.readFileSync(path.join(ROOT, PAGE), 'utf8');
const ART_SRC = fs.readFileSync(path.join(ROOT, ARTJS), 'utf8');
const IDX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');

/* 가짜 신문 — 서버 창구가 칸별로 내려주는 모양 그대로. 견본이라 고객 이름은 안 쓴다. */
const NEWS = {
  '경제': [{ title:'한은 기준금리 동결… 시장은 인하 시점 주목', link:'https://example.test/e1', source:'연합뉴스 경제', date:'2026-08-20' },
           { title:'원·달러 환율 사흘째 하락', link:'https://example.test/e2', source:'이데일리 경제', date:'2026-08-19' }],
  '보험': [{ title:'실손보험 청구 간소화 시행… 병원에서 바로 전송', link:'https://example.test/n1', source:'보험신문', date:'2026-08-20' }],
  '부동산': [{ title:'전세보증금 반환보증 기준 변경', link:'https://example.test/n3', source:'매일경제', date:'2026-08-18' }],
  '생활정책': [], '정책자금': []
};
let asked = [];
const srv = http.createServer((rq, rs) => {
  const u = url.parse(rq.url, true);
  let p = decodeURIComponent(u.pathname);
  if (p === '/api/market') {
    asked.push(u.query.cat || '');
    rs.writeHead(200, { 'Content-Type':'application/json' });
    rs.end(JSON.stringify({ ok:true, news: NEWS[u.query.cat] || [] }));
    return;
  }
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});

let bad = 0;
/* 준법 꼬리글을 <b>알아보는 말은 한 곳</b>에서 정한다 — 여러 자가 저마다 글자를
   박아 두면 문구를 고칠 때마다 엉뚱한 자들이 깨진다. 실제로 판 X711 에서 표준
   문구를 넣자 옛 글자를 찾던 자 넷이 한꺼번에 울었다 (5번). */
const CJ0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/compliance.json'), 'utf8'));
const TAILMARK = '상품설명서와 약관을 확인';
const hasTailText = t => String(t).indexOf(TAILMARK) >= 0
  || /준법 문구를 못 읽었/.test(String(t));
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

/* 점검용 가짜 키 — <b>통째로 적어 두지 않는다.</b>
   Netlify 는 배포물에서 키처럼 생긴 문자열을 찾으면 빌드를 세운다. 이 PR 의
   미리보기 배포가 세 번 엎어졌고, 원인이 바로 여기 박아 둔 가짜 키였다.
   빌드 로그는 인증이 있어야 읽혀서, 파일 이름과 _redirects 를 하나씩 빼
   보고서야 찾았다. 점검용이라도 키 모양으로 적어 두지 않는다 (CLAUDE.md 10). */
const FAKE_KEY = 'sk-' + 'ant-' + 'TESTKEY' + '1234567890abcd';

const DRAFT = '## 제목 후보\n- 금리가 내려간다는데 내 노후 계획은 어떻게 되나요\n- 두 번째 제목\n\n' +
  '## 지금 무슨 일이 있었나\n본문입니다. 보험료는 심사 결과에 따릅니다.\n\n' +
  '| 구분 | 이것 | 저것 |\n| --- | --- | --- |\n| 하는 일 | 가 | 나 |\n\n' +
  '> 한 줄 강조입니다.\n\n## 내 돈에는 어떤 뜻인가\n[이미지: 뉴스 카드 | alt: 기사 카드]\n본문입니다.\n\n' +
  '## 지금 확인해 볼 것\n- 첫째\n- 둘째\n\n## 해시태그\n#금리 #노후\n';

(async () => {
  await new Promise(r => srv.listen(0, r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const browser = await chromium.launch();
  const page = await (await browser.newContext()).newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e).slice(0, 160)));

  console.log('\n[1] 페이지가 혼자 서는가 · 앱에는 링크만 남았는가');
  await page.goto(base + '/' + PAGE, { waitUntil:'domcontentloaded' });
  await page.waitForFunction(() => typeof KINDS !== 'undefined' && typeof ART !== 'undefined', null, { timeout:20000 });
  is(errs.length === 0, '  열 때 터지는 곳이 없다' + (errs.length ? ' — ' + errs[0] : ''));
  const shell = await page.evaluate(() => ({
    seeds: !!document.getElementById('seeds'), rows: !!document.getElementById('rows'),
    map: typeof APEX_MAP !== 'undefined' && !!APEX_MAP.recipes,
    title: document.title
  }));
  is(shell.seeds && shell.rows, '  글감 창고와 편성표가 선다');
  is(shell.map, '  지도(apex-map-data.js)를 같이 읽는다');
  /* 앱 쪽에 같은 것이 남아 있으면 한쪽만 고쳐진다 (CLAUDE.md 5) */
  is(IDX.indexOf('function blogFactory(') < 0 && IDX.indexOf('var BF_KINDS') < 0,
     '  앱(index.html)에서 공장이 빠졌다 — 두 벌로 두지 않았다');
  is(IDX.indexOf('blog.html') > 0 && IDX.indexOf('function blogFactoryLink()') > 0,
     '  앱에는 여는 링크만 남았다');
  is(IDX.indexOf('function blogSeoKit()') > 0,
     '  상위노출 키트는 그대로다 — 공장에 없는 내용이라 갈아엎지 않았다');
  /* 글을 쓰는 문이 둘이면 어느 쪽으로 쓴 글인지 나중에 알 수 없다 (CLAUDE.md 5) */
  is(!/id:'blog_post'|id:'blog_titles'/.test(IDX),
     '  앱 안의 블로그 글 생성기·제목 후보는 치웠다 — 글 쓰는 문은 공장 하나다');
  is(!/blog_post|blog_titles/.test(IDX),
     '  치운 도구 이름이 다른 곳에도 안 남았다 — 없는 이름을 부르지 않는다');

  console.log('\n[2] 갈래 표가 한 곳인가 · 누가 읽나가 달려 있는가');
  const kinds = await page.evaluate(() => ORDER.map(k => ({ k, t:KINDS[k].t, reader:KINDS[k].reader, g:KINDS[k].g,
    why:!!KINDS[k].why, order:typeof KINDS[k].order === 'function', art:(KINDS[k].art||[]).length })));
  /* 판 X652 — 보험 일곱 + 일반 둘. 수를 못 박는 대신 <b>묶음별로</b> 센다. */
  is(kinds.filter(x => x.g !== '일반').length === 7,
     '  보험 갈래가 <b>일곱</b>이다 — ' + kinds.filter(x => x.g !== '일반').map(x => x.t).join(' · '));
  is(kinds.filter(x => x.g === '일반').length === 2,
     '  일반 갈래가 <b>둘</b>이다 — ' + kinds.filter(x => x.g === '일반').map(x => x.t).join(' · '));
  is(await page.evaluate(() => ORDER.length === Object.keys(KINDS).length), '  차례표가 하나도 안 빠뜨렸다');
  is(kinds.every(x => x.why && x.order && x.art >= 2), '  갈래마다 왜·주문서·쓸 그림이 표 안에 있다');
  is(kinds.every(x => x.reader === '고객' || x.reader === '동료'), '  갈래마다 누가 읽나가 달려 있다');
  is(kinds.filter(x => x.reader === '동료').map(x => x.k).sort().join(',') === 'culture,growth',
     '  동료가 읽는 글은 문화·성장 둘이다');
  is(!/kind\s*===\s*['"](news|econ)['"]\s*\?[\s\S]{0,120}['"](ask|culture)['"]\s*\?/.test(SRC),
     '  갈래를 삼항 사슬로 나열하지 않았다');

  console.log('\n[3] 뉴스를 서버 창구에서 칸별로 받는가');
  asked = [];
  await page.evaluate(() => pullNews());
  await page.waitForFunction(() => !document.getElementById('btnNews').disabled, null, { timeout:20000 });
  is(asked.includes('경제'), '  경제 칸을 부른다');
  ['보험','부동산','생활정책','정책자금'].forEach(c => is(asked.includes(c), '  ' + c + ' 칸을 부른다'));
  /* 어느 매체가 어느 칸인지는 config/sources.json 이 정한다. 낱말표를 여기 다시
     적어 두면 두 벌이 되어 한쪽만 늘어난다 (CLAUDE.md 5).
     ※ 낱말이 <b>스쳐 나오는 것</b>을 잡으면 안 된다 — 질문 예시에 「진단비」가
        있다고 낱말표는 아니다. 처음에 그렇게 헛것을 잡았다 (CLAUDE.md 8).
        표는 배열로 생긴다. 배열이 있는지를 본다. */
  is(!/\bkw\s*:\s*\[/.test(SRC) && !/NL_CATS|키워드_/.test(SRC),
     '  기사를 가려내는 낱말 배열을 이 파일에 다시 적어 두지 않았다');
  /* 칸 이름이 sources.json 에 실제로 있는가 — 오타 한 글자면 그 갈래는
     영영 조용히 빈다. 서버는 모르는 칸을 그냥 0건으로 돌려준다. */
  const secs = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'config/sources.json'), 'utf8')));
  const cats = await page.evaluate(() => ORDER.filter(k => KINDS[k].cat)
    .flatMap(k => KINDS[k].cat.split(',')));
  const ghost = cats.filter(c => !secs.includes(c));
  is(ghost.length === 0, '  부르는 칸이 모두 config/sources.json 에 있다 ('
     + cats.join(' · ') + ')' + (ghost.length ? ' — 없는 칸: ' + ghost.join(',') : ''));
  const got = await page.evaluate(() => ({ econ: seeds().econ.map(s => s.title), news: seeds().news.map(s => s.title),
    first: seeds().econ[0] }));
  is(got.econ.length === 2, '  경제 글감이 두 건이다');
  is(got.news.length === 2, '  보험·정책 글감이 두 건이다 (보험 1 + 부동산 1)');
  is(!got.news.some(t => /금리 동결|환율/.test(t)), '  경제 기사가 보험 칸에 섞이지 않는다');
  is(/연합뉴스/.test(got.first.src) && /2026-08-20/.test(got.first.src) && /https:/.test(got.first.src),
     '  근거에 언론사·날짜·링크가 그대로 실린다 (CLAUDE.md 9)');
  const dry = await page.evaluate(() => { S.news.items = []; return [seeds().econ.length, seeds().news.length]; });
  is(dry[0] === 0 && dry[1] === 0, '  못 받았으면 0개다 — 매일 쓰는 갈래라고 지어내지 않는다');

  /* ── 못 받았을 때 <b>왜</b> 못 받았는지 화면에 남는가 ────────────────
     전에는 실패를 toast 한 줄로만 알렸다. toast 는 몇 초 뒤 사라지고 배지는
     「뉴스 아직 안 받음」 그대로였다 — 누른 사람은 <b>눌리지도 않은 줄</b>
     알았다. 실제로 그래서 「블로그가 작동도 안 된다」로 보였다 (1번). */
  const why = await page.evaluate(() => {
    S.news = { at: '', items: [], err: '경제: 공유 토큰이 맞지 않습니다' };
    paint();
    const b = document.getElementById('newsWhy');
    return { on: !!b, txt: b ? b.textContent.replace(/\s+/g, ' ') : '' };
  });
  is(why.on, '  못 받으면 <b>이유가 화면에 남는다</b> — toast 처럼 사라지지 않는다');
  is(/뉴스를 못 받았습니다/.test(why.txt) && /공유 토큰/.test(why.txt),
     '  <b>무엇 때문인지</b> 그대로 적는다 — 「' + why.txt.slice(0, 40) + '…」');
  is(/⚙ 연결|공유 토큰에 앱과 같은 값/.test(why.txt),
     '  <b>무엇을 하면 되는지</b>도 알려 준다 — 누를 자리를 댄다');
  is(/지어내지 않습니다/.test(why.txt),
     '  글감이 없으면 <b>글을 안 만든다</b>고 그 자리에서 밝힌다 (1번)');
  const gone = await page.evaluate(() => {
    S.news = { at: '2026-08-28 09:00', items: [{ t: 'x', u: '', s: '', d: '', cat: '경제' }], err: '' };
    paint();
    return !document.getElementById('newsWhy');
  });
  is(gone, '  받아 오면 그 알림이 <b>사라진다</b> — 다 나은 뒤에도 겁주지 않는다');

  console.log('\n[4] 홍보가 열에 하나인가');
  const mix = await page.evaluate(async () => {
    await pullNews();
    localStorage.setItem('apex_blog_mine_ask', JSON.stringify([{ q:'암 진단비는 얼마가 적당한가요?', at:'2026-08-23' }]));
    S.perweek = 5; plan();
    const by = {}, rd = {};
    S.rows.forEach(r => { by[r.kind] = (by[r.kind]||0)+1; const w = KINDS[r.kind].reader; rd[w] = (rd[w]||0)+1; });
    /* 판 X652 — 한 바퀴가 블로그 갈래마다 다르다. <b>보험 한 바퀴</b>를 잰다.
       일반 갈래(free·place)는 거기 안 서는 것이 맞으므로 빠진 것에서 뺀다. */
    setMix('보험'); const M = mixNow();
    return { by, rd, n:S.rows.length, mix:M.slice(0),
             missing: ORDER.filter(k => KINDS[k].g !== '일반' && !M.includes(k)) };
  });
  is(mix.n === 20, '  주 5편이면 한 달 20편 (' + mix.n + ')');
  is(mix.mix.length % 10 === 0 && mix.mix.filter(x => x === 'ours').length === mix.mix.length / 10,
     '  열에 홍보 하나 (' + mix.mix.length + '편에 ' + mix.mix.filter(x => x === 'ours').length + '편)');
  is(mix.missing.length === 0, '  보험 한 바퀴에 <b>일곱 갈래가 모두</b> 있다' + (mix.missing.length ? ' — 빠짐: ' + mix.missing : ''));
  /* 정보 글만 이어지면 이웃이 안 붙는다 — 사람이 보이는 글이 실제로 자주 도는가 */
  is(mix.mix.filter(x => x === 'day').length * 4 >= mix.mix.length,
     '  「오늘 있었던 일」 이 넷에 하나꼴로 돈다 (' + mix.mix.filter(x => x === 'day').length + '/' + mix.mix.length + ')');
  const daily = await page.evaluate(() => { S.perweek = 7; plan();
    return { n:S.rows.length, when:S.rows.slice(0, 3).map(r => r.when), kinds:new Set(S.rows.map(r => r.kind)).size }; });
  is(daily.n === 28, '  «매일» 을 고르면 한 달 28편 (' + daily.n + ')');
  is(new Set(daily.when).size === 3, '  하루에 한 편씩 날짜가 붙는다 — ' + daily.when.join(' · '));
  is(daily.kinds === 7, '  한 달이면 일곱 갈래가 모두 한 번은 돈다');
  /* 화면에 실제로 그 단추가 있는가 — setWeek 만 보면 눌러 볼 자리가 없어도 통과한다 */
  const wk = await page.evaluate(() => { paint();
    return [...document.getElementById('wk').querySelectorAll('button')].map(b => b.textContent.trim()); });
  is(wk.indexOf('매일') >= 0, '  «매일» 단추가 화면에 있다 — ' + wk.join(' · '));
  is(await page.evaluate(() => { setWeek(7); const n = S.rows.length; setWeek(2);
    return n === 0 || S.perweek === 2; }), '  눌러 두면 그대로 남는다');
  is((mix.by.econ||0) >= (mix.by.news||0), '  경제뉴스가 가장 자주 돈다 (' + (mix.by.econ||0) + '편)');
  is((mix.rd['동료']||0) > 0 && (mix.rd['고객']||0) > (mix.rd['동료']||0) * 2,
     '  동료용이 들어가되 고객 글이 훨씬 많다 (고객 ' + mix.rd['고객'] + ' · 동료 ' + mix.rd['동료'] + ')');

  console.log('\n[5] 글감이 없으면 AI 를 안 부르는가');
  const noSeed = await page.evaluate(async () => {
    let calls = 0;
    /* 갈아 끼운 것은 <b>돌려놓는다</b> — 안 그러면 뒤 항목이 「연결돼 있다」 로
       잘못 읽고 조용히 헛통과한다. 실제로 [13] 이 그렇게 넘어갔다. */
    const realAsk = window.ask, realReady = window.aiReady;
    window.ask = function(){ calls++; return Promise.resolve('x'); };
    window.aiReady = () => true;
    localStorage.removeItem('apex_blog_mine_ask'); localStorage.removeItem('apex_blog_mine_culture');
    S.news = { at:'', items:[], err:'' }; S.perweek = 5; plan();
    const empties = S.rows.filter(r => !r.seed).length;
    S.rows.forEach((r, i) => { if (!r.seed) draft(i); });
    await new Promise(r => setTimeout(r, 600));
    window.ask = realAsk; window.aiReady = realReady;
    return { calls, empties, made:S.rows.filter(r => r.out).length,
             shown:/글감 없음/.test(document.getElementById('rows').innerText) };
  });
  is(noSeed.empties > 0, '  글감이 없으면 그 줄은 비워 둔다 (' + noSeed.empties + '줄)');
  is(noSeed.calls === 0 && noSeed.made === 0, '  빈 줄로는 AI 를 부르지 않는다 (부른 횟수 ' + noSeed.calls + ')');
  is(noSeed.shown, '  화면에 「글감 없음」 이라고 적는다');

  console.log('\n[6] 주문서에 근거·그림 목록이 실리는가');
  const order = await page.evaluate(async () => {
    await pullNews();
    localStorage.setItem('apex_blog_mine_ask', JSON.stringify([{ q:'암 진단비는 얼마가 적당한가요?', at:'2026-08-23' }]));
    localStorage.setItem('apex_blog_mine_day', JSON.stringify([{ q:'청구 서류가 반려돼 병원에 다시 다녀왔다', at:'2026-08-23' }]));
    S.perweek = 5; plan();
    const s = seeds(), out = {};
    ORDER.forEach(k => { out[k] = s[k].length ? userPrompt({ kind:k, seed:s[k][0] }) : ''; });
    return { each:out, sys:sysPrompt() };
  });
  const bodies = ORDER_LIST().map(k => order.each[k]);
  function ORDER_LIST(){ return ['econ','news','ask','day','ours','culture','growth']; }
  is(bodies.every(b => b && b.length > 200), '  일곱 갈래가 모두 주문서를 만든다');
  is(new Set(bodies).size === bodies.length, '  갈래마다 주문서가 다르다');
  is(/\[근거\]/.test(order.each.econ) && /연합뉴스/.test(order.each.econ), '  기사 근거가 실린다');
  is(/\[쓸 수 있는 그림\]/.test(order.each.econ) && /뉴스 카드/.test(order.each.econ),
     '  <b>쓸 수 있는 그림 목록</b>이 실린다 — 없는 그림을 안 부르게');
  is(/\[읽는 사람\] 고객/.test(order.each.econ) && /\[읽는 사람\] 동료/.test(order.each.culture),
     '  누가 읽나가 실린다');
  is(/\[\[확인 필요/.test(order.sys), '  모르는 값은 [[확인 필요]] 로 비우라고 시킨다');
  is(/기사 본문을 옮겨 적지 않는다/.test(order.sys), '  기사 본문을 옮기지 말라고 시킨다 (저작권)');
  is(/요건 충족 시/.test(order.sys) && /세무 전문가/.test(order.sys), '  세금은 요건만 적으라고 시킨다');
  is(/심사 결과에 따릅니다/.test(order.sys), '  보험료는 심사 결과에 따른다고 시킨다');
  is(/실명/.test(order.sys) && /홍길동/.test(order.sys), '  실명 금지 · 견본은 홍길동');
  is(/모집 광고도 규정을 받는다/.test(order.sys), '  동료용 글에서 수입을 보장하지 말라고 시킨다');
  is(/목록에 없는 그림을 부르지 않는다/.test(order.sys), '  없는 그림을 부르지 말라고 시킨다');

  /* 앱에서 치운 두 도구(글 생성·제목 후보)가 하던 일이 여기 그대로 있는가.
     안 그러면 「일원화」가 아니라 그냥 없어진 것이다. */
  is(/만들어 넣지 않는다/.test(order.each.day) && /이름과 알아볼 수 있는 사연/.test(order.each.day),
     '  「오늘 있었던 일」 은 적어 두신 것 밖을 보태지 말라고 시킨다 · 이름도 빼라고 시킨다');
  is(/\[읽는 사람\] 고객/.test(order.each.day), '  「오늘 있었던 일」 은 고객이 읽는 글이다');
  is(/## 제목 후보 \d+개/.test(order.each.econ) && /숫자형[\s\S]{0,40}질문형/.test(order.each.econ),
     '  제목 후보를 유형까지 섞어 시킨다 — 치운 «제목 후보» 가 하던 일');
  const LEN = await page.evaluate(() => {
    const out = { keys:Object.keys(LENS), order:LEN_ORDER.slice(), body:{}, max:{} };
    const s = seeds(), row = { kind:'econ', seed:s.econ[0] };
    LEN_ORDER.forEach(k => { setLen(k); out.body[k] = userPrompt(row); out.max[k] = lenNow().max; });
    setLen('보통');
    return out;
  });
  is(LEN.order.length === 4 && LEN.order.length === LEN.keys.length,
     '  글 길이가 넷이다 — ' + LEN.order.join(' · '));
  is(LEN.order.every(k => LEN.keys.indexOf(k) >= 0), '  길이 차례표가 하나도 안 빠뜨렸다');
  is(new Set(LEN.order.map(k => LEN.body[k])).size === 4,
     '  길이를 바꾸면 주문서가 실제로 달라진다 — 치운 «글 생성» 의 분량 고르기');
  is(LEN.max['짧게'] < LEN.max['보통'] && LEN.max['보통'] < LEN.max['길게'] && LEN.max['길게'] < LEN.max['아주 길게'],
     '  길수록 받을 자리도 넓어진다 — 길게 시켜 놓고 중간에 끊기지 않게');
  is(!/\bask\([^)]*,\s*9000\s*\)/.test(SRC), '  받을 자리를 숫자로 박아 두지 않았다');

  console.log('\n[7] 게이트가 잡을 것을 잡는가');
  const G = await page.evaluate(() => {
    const t = s => guard(s);
    return { ban:t('이 상품은 무조건 됩니다. 확정 수익 보장.'), top:t('업계 1위 설계사입니다.'),
      tax:t('이 상품은 비과세입니다.'), /* ★ 여기만은 <b>홍길동을 쓰면 안 됩니다</b> — 홍길동은 블로그 게이트의
   NOTNAME 에 들어 있어 <b>일부러 안 잡는</b> 이름입니다(견본으로 허락한 이름).
   그것으로 시험하면 「이름을 잡나」 가 영영 초록이 됩니다. 가짜 이름
   식구 중 NOTNAME 에 없는 <b>홍갑돌</b>로 잽니다 (판 X125 · 8번). */
      name:t('홍갑돌님 사례입니다. 보험료는 심사 결과에 따릅니다.'),
      hole:t('진단비는 [[확인 필요: 상품설명서에서 확인]] 입니다.'),
      needTax:t('세액공제를 받을 수 있습니다.'), needUw:t('보험료는 나이에 따라 다릅니다.'),
      pay:t('우리와 함께하면 수입을 보장합니다.'), pay2:t('억대 연봉 설계사가 되실 수 있습니다.'),
      art:guard('본문 [이미지: 고객 사진 | alt: 고객]', 'econ') };
  });
  is(G.ban.hits.some(h => /무조건/.test(h.w)), '  「무조건」 을 잡는다');
  is(G.ban.hits.some(h => /확정\s*수익/.test(h.w)), '  「확정 수익」 을 잡는다');
  is(G.top.hits.some(h => /1위/.test(h.w)), '  「업계 1위」 를 잡는다');
  is(G.tax.hits.some(h => /비과세/.test(h.w)), '  「비과세입니다」 라는 결론을 잡는다 (CLAUDE.md 2)');
  is(G.name.hits.some(h => /홍갑돌님/.test(h.w)), '  사람 이름처럼 보이는 말을 잡는다 (CLAUDE.md 3)');
  is(!G.tax.hits.some(h => /홍길동/.test(h.w)) && typeof NOTNAME_OK === 'undefined',
     '  ★ 허락한 견본 이름(홍길동)은 <b>안 잡는다</b> — NOTNAME 에 있습니다');
  is(G.hole.holes.length === 1 && !G.hole.ok, '  못 채운 [[확인 필요]] 가 남으면 통과시키지 않는다');
  is(G.needTax.miss.length > 0, '  세금 글에 「요건 충족 시」 가 없으면 잡는다');
  is(G.needUw.miss.length > 0, '  보험료 글에 「심사 결과에 따릅니다」 가 없으면 잡는다');
  is(G.pay.hits.some(h => /수입.*보장/.test(h.w)), '  「수입을 보장」 을 잡는다 — 모집 광고 규정');
  is(G.pay2.hits.some(h => /억대/.test(h.w)), '  「억대 연봉」 을 잡는다');
  is(G.art.noart.length === 1, '  못 그리는 그림(「고객 사진」)을 부르면 잡는다');

  console.log('\n[8] 헛것을 안 잡는가');
  const OK = await page.evaluate(() => ({
    good: guard('고객님께서 자주 묻는 질문입니다. 사장님도 같은 고민을 하십니다. 보장 내용과 보험료는 심사 결과에 따릅니다. ' +
      '세액공제는 요건 충족 시 적용되며, 구체적인 판단은 세무 전문가에게 확인하시기 바랍니다. 홍길동님을 예로 들면 이렇습니다.'),
    names: names('고객님 사장님 어머님 대표님 여러분'),
    art: guard('본문 [이미지: 뉴스 카드 | alt: 카드]', 'econ'),
    loose: guard('본문 [이미지: 대표이미지 | alt: 대표]', 'econ'),
    none: guard('그림이 없는 글입니다.', 'econ')
  }));
  is(OK.good.ok, '  멀쩡한 글은 통과한다' + (OK.good.ok ? '' : ' — ' + JSON.stringify(OK.good.hits.map(h => h.w)) + JSON.stringify(OK.good.miss)));
  is(OK.names.length === 0, '  「고객님·사장님·어머님」 을 이름으로 잘못 잡지 않는다');
  is(OK.art.noart.length === 0, '  만들 수 있는 그림은 안 잡는다');
  is(OK.loose.noart.length === 0, '  이름이 조금 달라도 같은 그림이면 통과시킨다');
  is(OK.none.noart.length === 0, '  그림을 안 부른 글을 잡지 않는다');

  console.log('\n[9] 준법 문구 — 읽어 오는가 · 운영에서도 열리는가');
  const cj = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/compliance.json'), 'utf8'));
  const fixed = cj['카드_하단_고정'];
  is(/fetch\('\.\.\/config\/compliance\.json'\)/.test(SRC), '  config/compliance.json 을 읽어 온다');
  is(SRC.indexOf(fixed) < 0, '  그 문구를 페이지에 다시 적어 두지 않았다 (CLAUDE.md 5)');
  /* _redirects 의 /config/* 막음이 강제(!)라, 열어 주는 줄이 없으면
     미리보기에서는 되고 <b>운영에서만</b> 조용히 404 가 난다. */
  const rd = fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8').split('\n')
    .filter(l => l.trim() && l.trim()[0] !== '#');
  const allow = rd.findIndex(l => /^\/config\/compliance\.json\s/.test(l));
  const block = rd.findIndex(l => /^\/config\/\*/.test(l));
  is(allow >= 0, '  _redirects 가 compliance.json 을 열어 준다 — 운영에서 404 나지 않게');
  is(allow >= 0 && block >= 0 && allow < block, '  열어 주는 줄이 막는 줄보다 먼저다 (먼저 맞는 규칙이 이긴다)');
  const packed = await page.evaluate(async () => {
    let got = '';
    navigator.clipboard.writeText = t => { got = t; return Promise.resolve(); };
    await comply();
    S.rows = [{ when:'1/1', kind:'ours', seed:{ kind:'ours', title:'x', src:'메뉴' },
      out:'보장 내용은 심사 결과에 따릅니다. 세액공제는 요건 충족 시 적용됩니다.', guard:null }];
    S.rows[0].guard = guard(S.rows[0].out, 'ours');
    await copyPlain(0);
    return { got, ok:S.rows[0].guard.ok, read:!!S.comply };
  });
  is(packed.read, '  실제로 읽어 왔다');
  is(packed.ok && packed.got.indexOf(fixed) >= 0, '  통과한 글에 준법 문구가 붙어 나온다');

  /* 회사 문구를 우리가 지어낼 수 없다. 넣을 자리를 만들고,
     넣기 전까지는 <b>기본값이라고 계속 말해야</b> 한다 — 말없이 붙어 나가면
     회사 문구인 줄 알고 그대로 올린다. (CLAUDE.md 1) */
  const own = await page.evaluate(async () => {
    const out = {};
    out.defaultSays = document.getElementById('tgCmp').textContent;
    out.defaultWarnsOnPublish = (() => { S.rows = [{ when:'1/1', kind:'ours',
      seed:{ kind:'ours', title:'x', src:'메뉴' }, out:'보장 내용은 심사 결과에 따릅니다.', guard:null }];
      S.rows[0].guard = guard(S.rows[0].out, 'ours'); return S.complyMine; })();
    /* 하단 문구를 비운 채로는 저장되지 않는다 */
    CMP_OPEN = true; paint();
    document.getElementById('p_카드_하단_고정').value = '';
    document.getElementById('p_org').value = '○○에셋 ○○본부';
    cmpSave();
    out.blankRefused = !localStorage.getItem('apex_blog_comply');
    /* 회사 문구를 넣는다 — 심의필 번호는 일부러 비워 둔다 */
    document.getElementById('p_카드_하단_고정').value = '○○에셋 준법감시 지침에 따른 회사 고정 문구입니다.';
    document.getElementById('p_org').value = '○○에셋 ○○본부';
    document.getElementById('p_gam').value = '';
    cmpSave();
    await comply();
    let got = '';
    navigator.clipboard.writeText = t => { got = t; return Promise.resolve(); };
    await copyPlain(0);
    out.mine = S.complyMine; out.tag = document.getElementById('tgCmp').textContent;
    out.got = got;
    /* 되돌리면 다시 기본값이라고 말한다 */
    cmpReset(); await comply();
    out.backToDefault = !S.complyMine;
    return out;
  });
  is(/기본값/.test(own.defaultSays), '  회사 문구를 안 넣으면 <b>기본값이라고 딱지에 적는다</b>');
  is(own.defaultWarnsOnPublish === false, '  기본값인 채로는 「회사 것」 이라고 말하지 않는다');
  is(/기본 문구가 아직 기본값입니다|기본값입니다/.test(SRC), '  올리는 화면에서도 기본값이라고 말한다');
  is(own.blankRefused, '  하단 고정 문구를 비운 채로는 저장되지 않는다 — 문구 없이 「회사 것」 이 되면 안 된다');
  is(own.mine === true && /회사 것/.test(own.tag), '  회사 문구를 넣으면 「회사 것」 으로 바뀐다');
  is(own.got.indexOf('○○에셋 준법감시 지침에 따른 회사 고정 문구입니다.') >= 0,
     '  넣은 회사 문구가 실제로 글 끝에 붙어 나간다');
  is(own.got.indexOf(fixed) < 0, '  기본 문구는 더 이상 안 붙는다 — 두 벌이 겹쳐 나가지 않는다');
  is(own.got.indexOf('○○에셋 ○○본부') >= 0, '  적어 두신 소속이 붙는다');
  is(own.got.indexOf('광고심의필') < 0, '  심의필 번호를 안 넣으면 <b>아무것도 안 적는다</b> — 없는 번호를 만들지 않는다');
  is(own.backToDefault, '  되돌리면 다시 기본값이라고 말한다');
  is(SRC.indexOf('26-') < 0 || !/광고심의필\s*['"]?\s*:\s*['"]2[0-9]-\d/.test(SRC),
     '  심의필 번호를 코드에 적어 두지 않았다');
  is(packed.got.indexOf('요건 충족 시') >= 0, '  세금 이야기에는 세제 문구가 더 붙는다');
  const blocked = await page.evaluate(async () => {
    let got = 'NONE';
    navigator.clipboard.writeText = t => { got = t; return Promise.resolve(); };
    S.rows = [{ when:'1/1', kind:'ours', seed:{ kind:'ours', title:'x', src:'메뉴' },
      out:'이 상품은 무조건 좋습니다.', guard:null }];
    S.rows[0].guard = guard(S.rows[0].out, 'ours');
    await copyRich(0);
    return got;
  });
  is(blocked === 'NONE', '  고칠 곳이 남은 글은 <b>서식 복사가 안 열린다</b>');
  /* 눌러 보고 나서야 아는 것이 아니라, <b>눌리지 않는 것</b>이 보여야 한다 */
  const btns = await page.evaluate(async () => {
    S.rows = [{ when:'1/1', kind:'econ', seed:{ kind:'econ', title:'x', src:'기사' },
      out:'이 상품은 무조건 좋습니다.', guard:null }];
    S.rows[0].guard = guard(S.rows[0].out, 'econ');
    await show(0);
    const t = document.getElementById('view').innerText;
    const dis = [...document.querySelectorAll('#view button')].filter(b => b.disabled).map(b => b.textContent);
    return { dis, plain:/마크다운으로 복사/.test(t) };
  });
  is(btns.dis.some(t => /서식 있는 복사/.test(t)), '  막혔을 때 그 단추가 <b>눌리지 않는다</b>');
  is(btns.dis.some(t => /고칠 곳 \d+군데/.test(t)), '  단추에 몇 군데 고쳐야 하는지 적힌다 — ' + (btns.dis[0]||''));
  is(btns.plain, '  그래도 마크다운 복사는 열어 둔다 — 손으로 고치실 수 있게');
  /* 저장해 둔 글을 <b>다시 열었을 때</b>도 준법 문구가 붙어야 한다.
     열 때 안 읽어 두면 「못 읽었습니다」 가 잘못 뜬다 — 실제로 그랬다. */
  const restored = await page.evaluate(async () => {
    S.comply = null;                       /* 새로 연 것처럼 */
    let got = '';
    navigator.clipboard.writeText = t => { got = t; return Promise.resolve(); };
    S.rows = [{ when:'1/1', kind:'ours', seed:{ kind:'ours', title:'x', src:'메뉴' },
      out:'보장 내용은 심사 결과에 따릅니다.', guard:null }];
    S.rows[0].guard = guard(S.rows[0].out, 'ours');
    await copyPlain(0);
    return got;
  });
  is(restored.indexOf('못 읽었습니다') < 0 && restored.indexOf(fixed) >= 0,
     '  저장해 둔 글을 다시 열어도 준법 문구가 붙는다');

  console.log('\n[10] 그림이 서는가 · PNG 로 바뀌는가 · 없는 숫자를 안 그리는가');
  const art = await page.evaluate(async (draft) => {
    await pullNews();
    localStorage.setItem('apex_blog_mine_ask', JSON.stringify([{ q:'암 진단비는 얼마가 적당한가요?', at:'2026-08-23' }]));
    S.perweek = 5; plan();
    const rows = {};
    ORDER.forEach(k => { const r = S.rows.find(x => x.seed && x.kind === k); if (r) { r.out = draft; rows[k] = r; } });
    const out = [];
    ORDER.forEach(k => KINDS[k].art.forEach(id => {
      const b = build(id, rows[k]);
      out.push({ k, id, t:ART[id].t, err:b.err || '', svg:b.svg || '', alt:b.alt || '', file:b.file || '',
                 w:b.w || 0, h:b.h || 0,
                 txt:(b.svg ? (b.svg.match(/<tspan[^>]*>([^<]*)<\/tspan>/g) || []).map(x => x.replace(/<[^>]+>/g,'')).join(' ') : '') });
    }));
    return out;
  }, DRAFT);
  const okArt = art.filter(a => !a.err);
  is(okArt.length >= 15, '  갈래마다 그림이 선다 (' + okArt.length + '장)');
  is(okArt.every(a => a.svg.indexOf('<svg') === 0 && a.w > 0 && a.h > 0), '  모두 크기를 가진 SVG 다');
  is(okArt.every(a => a.alt.length > 4 && /\.png$/.test(a.file)), '  그림마다 alt 와 파일 이름이 있다');
  const money = okArt.filter(a => /[0-9][0-9,]*\s*(원|만원|억|%|퍼센트|배)/.test(a.txt));
  is(money.length === 0, '  그림 글자에 금액·퍼센트가 없다 — 없는 숫자를 그리지 않는다'
     + (money.length ? ' — ' + money[0].id + ': ' + money[0].txt.slice(0, 40) : ''));
  const card = okArt.find(a => a.id === 'news');
  is(!!card && /금리|환율/.test(card.svg), '  뉴스 카드에 기사 제목이 그대로 들어간다');
  is(!!card && /연합뉴스|이데일리/.test(card.svg) && /2026-08-/.test(card.svg), '  언론사와 날짜가 함께 들어간다');
  is(!!card && /본문은 원문에서/.test(card.svg), '  기사 본문은 옮기지 않았다고 적는다');
  const noDraft = await page.evaluate(() => ({
    cover: build('cover', { kind:'econ', seed:{ kind:'econ', title:'x', src:'y' }, out:'' }).err || '',
    toc:   build('toc',   { kind:'econ', seed:{ kind:'econ', title:'x', src:'y' }, out:'' }).err || '' }));
  is(/초안을 먼저/.test(noDraft.cover) && /초안을 먼저/.test(noDraft.toc), '  초안이 없으면 못 만든다고 말한다');
  const png = await page.evaluate(async () => {
    const r = build('w8', {});
    if (r.err) return { ok:false, why:r.err };
    const u = URL.createObjectURL(new Blob([r.svg], { type:'image/svg+xml;charset=utf-8' }));
    const img = new Image();
    if (!await new Promise(res => { img.onload = () => res(true); img.onerror = () => res(false); img.src = u; }))
      return { ok:false, why:'그림을 못 읽었습니다' };
    const c = document.createElement('canvas'); c.width = r.w; c.height = r.h;
    const g = c.getContext('2d'); g.fillStyle = '#FFF'; g.fillRect(0, 0, r.w, r.h); g.drawImage(img, 0, 0);
    const b = await new Promise(res => c.toBlob(res, 'image/png'));
    if (!b) return { ok:false, why:'PNG 로 안 바뀝니다' };
    const head = new Uint8Array(await b.slice(0, 8).arrayBuffer());
    return { ok:true, size:b.size, png:head[1] === 0x50 && head[2] === 0x4E && head[3] === 0x47, w:c.width, h:c.height };
  });
  is(png.ok && png.png, '  SVG 가 진짜 PNG 로 바뀐다' + (png.why ? ' — ' + png.why : ''));
  is(png.ok && png.size > 3000, '  빈 그림이 아니다 (' + (png.ok ? Math.round(png.size/1024) + 'KB' : '?') + ')');
  is(png.ok && png.w === 1200, '  블로그에 쓸 만한 크기다 (' + (png.ok ? png.w + '×' + png.h : '?') + ')');

  console.log('\n[11] 올리기 — 서식이 살아서 넘어가는가');
  /* 마크다운을 그대로 붙이면 편집기에 「##」 이 글자로 보인다. 여기가
     이 화면의 이유라, 제일 꼼꼼히 본다. */
  const paste = await page.evaluate(d => ({
    html: md2html(d, true), view: md2html(d, false),
    plain: d,
    /* 같은 글을 <b>화면용</b>으로도 그려 둔다 — 파란 칸은 화면에만 서야 한다 */
    screen: md2html(d, false)
  }), DRAFT);
  is(/<h2>지금 무슨 일이 있었나<\/h2>/.test(paste.html), '  ## 이 진짜 제목(h2)으로 바뀐다');
  is(/<table>[\s\S]*<th>구분<\/th>[\s\S]*<td>가<\/td>[\s\S]*<\/table>/.test(paste.html), '  표가 진짜 표(table)로 바뀐다');
  is(/<blockquote>한 줄 강조입니다\.<\/blockquote>/.test(paste.html), '  인용이 인용으로 바뀐다');
  is(/<ul><li>첫째<\/li><li>둘째<\/li><\/ul>/.test(paste.html), '  목록이 목록으로 바뀐다');
  is(/class="ph"[^>]*>[\s\S]*뉴스 카드[\s\S]*그림을 넣으세요/.test(paste.screen),
     '  <b>화면에서는</b> [이미지: …] 자리가 「여기에 넣으세요」 로 선다 — 무엇이 빠졌는지 보인다');
  is(!/그림을 넣으세요/.test(paste.html),
     '  ★★ <b>붙여넣을 글에는 그 칸이 안 들어간다</b> — 우리끼리 보려고 적은 말이 고객 글에 실리면 안 된다');
  is(paste.html.indexOf('##') < 0 && paste.html.indexOf('| ---') < 0,
     '  붙여넣을 글에 마크다운 기호가 남지 않는다');
  const holes = await page.evaluate(() => ({
    view: md2html('진단비는 [[확인 필요: 확인]] 입니다.', false),
    paste: md2html('진단비는 [[확인 필요: 확인]] 입니다.', true) }));
  is(/class="hole"/.test(holes.view), '  화면에서는 못 채운 자리가 <b>노랗게</b> 보인다');
  is(!/\[\[/.test(holes.paste), '  붙여넣을 때는 이중 괄호를 남기지 않는다');
  const rich = await page.evaluate(async () => {
    let got = null;
    window.ClipboardItem = function(o){ this.o = o; };
    navigator.clipboard.write = async items => { got = items[0].o; };
    S.rows = [{ when:'1/1', kind:'econ', seed:{ kind:'econ', title:'x', src:'기사' },
      out:'## 무엇이 달라지나\n보험료는 심사 결과에 따릅니다.\n', guard:null }];
    S.rows[0].guard = guard(S.rows[0].out, 'econ');
    await copyRich(0);
    if (!got) return { ok:false };
    return { ok:true, keys:Object.keys(got), html:await got['text/html'].text(), plain:await got['text/plain'].text() };
  });
  is(rich.ok && rich.keys.includes('text/html') && rich.keys.includes('text/plain'),
     '  서식(HTML)과 글자를 <b>둘 다</b> 클립보드에 넣는다');
  is(rich.ok && /<h2>무엇이 달라지나<\/h2>/.test(rich.html), '  넘어가는 서식 안에 제목이 살아 있다');
  is(rich.ok && rich.plain.indexOf('## 무엇이 달라지나') >= 0, '  서식을 못 받는 곳에는 글자가 간다');
  const steps = await page.evaluate(() => {
    S.rows[0].out = '## 하나\n보험료는 심사 결과에 따릅니다.\n'; S.rows[0].guard = guard(S.rows[0].out, 'econ');
    show(0);
    const t = document.getElementById('view').innerText;
    return { steps:(document.querySelectorAll('.steps li')||[]).length, txt:t };
  });
  is(steps.steps >= 5, '  올리는 순서가 체크할 수 있게 나온다 (' + steps.steps + '단계)');
  is(/서식 있는 복사/.test(steps.txt) && /따로 받기/.test(steps.txt),
     '  «서식 있는 복사» 와 «그림 따로 받기» 가 한자리에 있다');
  is(/그림까지 같이 담깁니다/.test(steps.txt) && /한<\/b>? ?번 붙여넣습니다|한 번<\/b> 붙여넣습니다|한 번 붙여넣습니다/.test(steps.txt),
     '  순서가 <b>한 번 붙여넣는 것</b>으로 적혀 있다');
  is(/준법감시/.test(steps.txt), '  마지막에 준법감시를 거치라고 적혀 있다');

  console.log('\n[12] 자료를 여기에 다시 적어 두지 않았는가');
  const reuse = await page.evaluate(() => ({
    w8: build('w8', {}).svg || '', kids: (APEX_MAP.kids && APEX_MAP.kids.wallets) || [] }));
  const hit = reuse.kids.filter(n => reuse.w8.indexOf(n.slice(0, 4)) >= 0).length;
  is(reuse.kids.length === 8 && hit === 8, '  여덟 칸 이름을 <b>지도에서</b> 읽는다 (' + hit + '/8)');
  is(ART_SRC.indexOf('생활 통장') < 0 && SRC.indexOf('생활 통장') < 0,
     '  여덟 칸 이름을 파일에 적어 두지 않았다 — 지도가 바뀌면 같이 바뀐다');
  const noMap = await page.evaluate(() => {
    const keep = window.APEX_MAP; window.APEX_MAP = undefined;
    const g = growthSeeds().length, w = build('w8', {}).err || '';
    window.APEX_MAP = keep; return { g, w };
  });
  is(noMap.g === 0, '  지도를 못 읽으면 성장 글감은 0개다 — 없는 순서를 만들지 않는다');
  is(/지도[^]{0,20}못 읽어/.test(noMap.w), '  지도를 못 읽으면 8통장 그림도 안 그린다 — 이름을 지어내지 않는다');
  is(/localStorage/.test(SRC) && SRC.indexOf("'apex_studio_'") > 0,
     '  AI 연결·내 소개는 앱에 저장해 둔 값을 그대로 쓴다');

  console.log('\n[13] 연결 — 앱과 같은 칸에 쓰는가 · 키를 되비추지 않는가');
  /* 칸을 따로 만들면 두 벌이 되어 「앱에서는 되는데 여기서는 안 되는」 자리가 생긴다.
     그리고 키는 화면에 통째로 다시 띄우면 안 된다 (CLAUDE.md 10). */
  const conn = await page.evaluate((K) => {
    ['apikey','proxy','apptoken','model','conn'].forEach(k => localStorage.removeItem('apex_studio_' + k));
    localStorage.removeItem('apex_intro_guest');
    CONN_OPEN = false; paint();
    const shownWhenEmpty = !document.getElementById('conn').hidden;
    /* 내 키로 저장 */
    connMode('direct');
    document.getElementById('c_key').value = K;
    document.getElementById('c_model').value = 'claude-sonnet-4-6';
    document.getElementById('c_org').value = '○○본부';
    document.getElementById('c_name').value = '홍길동';
    document.getElementById('c_title').value = '사업단장';
    connSave();
    const box = document.getElementById('conn').innerHTML;
    const intro = JSON.parse(localStorage.getItem('apex_intro_guest') || 'null');
    return {
      shownWhenEmpty,
      key: localStorage.getItem('apex_studio_apikey'),
      model: localStorage.getItem('apex_studio_model'),
      ready: aiReady(),
      full: box.indexOf(K) >= 0,
      masked: box.indexOf(K.slice(0,7) + '…' + K.slice(-4)) >= 0,
      inputVal: (document.getElementById('c_key') || {}).value,
      intro, brandLine: brand()
    };
  }, FAKE_KEY);
  is(conn.shownWhenEmpty, '  연결이 없으면 <b>묻지 않아도</b> 연결 칸이 열려 있다');
  is(conn.key === FAKE_KEY, '  키를 앱이 쓰는 그 칸(apex_studio_apikey)에 쓴다');
  is(conn.model === 'claude-sonnet-4-6', '  모델도 같은 칸에 쓴다');
  is(conn.ready, '  넣고 나면 연결됨으로 바뀐다');
  is(!conn.full, '  저장한 키를 화면에 <b>그대로 되비추지 않는다</b> (CLAUDE.md 10)');
  is(conn.masked, '  앞뒤 몇 자만 보여 준다 — 무엇을 넣어 뒀는지는 알 수 있게');
  is(!conn.inputVal, '  입력 칸을 비워 둔다 — 캡처·어깨너머로 안 읽히게');
  is(!!conn.intro && conn.intro.org === '○○본부', '  그림 꼬리말 이름을 앱이 쓰는 칸(apex_intro_)에 쓴다');
  is(/○○본부/.test(conn.brandLine) && /홍길동 사업단장/.test(conn.brandLine),
     '  그림 꼬리말이 그 값을 그대로 쓴다 — ' + conn.brandLine);
  const footed = await page.evaluate(() => build('w8', {}).svg);
  is(/○○본부/.test(footed), '  그림에 실제로 꼬리말이 들어간다');
  const empty = await page.evaluate(() => {
    localStorage.removeItem('apex_intro_guest');
    return { line: brand(), svg: build('w8', {}).svg };
  });
  is(empty.line === '', '  안 적어 두면 꼬리말이 빈다 — 없는 이름을 만들지 않는다');
  is(!/○○본부/.test(empty.svg), '  그림에도 안 들어간다');
  /* 빈 칸으로 저장했다고 넣어 둔 키가 날아가면 안 된다 */
  const keep = await page.evaluate(() => {
    document.getElementById('c_key').value = '';
    connSave();
    return localStorage.getItem('apex_studio_apikey');
  });
  is(keep === FAKE_KEY, '  빈 칸으로 저장해도 넣어 둔 키가 안 날아간다');
  /* 프록시 쪽도 같은 칸을 쓴다 */
  const px = await page.evaluate(() => {
    connMode('proxy');
    document.getElementById('c_proxy').value = 'https://example.test/api/generate';
    document.getElementById('c_tok').value = 'tok-123';
    connSave();
    return { p: localStorage.getItem('apex_studio_proxy'), t: localStorage.getItem('apex_studio_apptoken'),
             c: localStorage.getItem('apex_studio_conn'), ready: aiReady() };
  });
  is(px.p === 'https://example.test/api/generate' && px.t === 'tok-123' && px.c === 'proxy',
     '  프록시·토큰·방식도 앱이 쓰는 칸에 그대로 쓴다');
  is(px.ready, '  프록시만으로도 연결됨이 된다');
  const badUrl = await page.evaluate(() => {
    document.getElementById('c_proxy').value = 'example.test/api';
    connSave();
    return localStorage.getItem('apex_studio_proxy');
  });
  is(badUrl === 'https://example.test/api/generate', '  https:// 가 아닌 주소는 저장하지 않는다');
  /* 연결 확인이 진짜로 부르는가 — 눌러 보고 답을 받아야 「된다」 고 말할 수 있다 */
  const tested = await page.evaluate(async () => {
    let hit = null;
    const real = window.fetch;
    window.fetch = async (u, o) => {
      if (String(u).includes('/api/generate')) { hit = JSON.parse(o.body);
        return new Response(JSON.stringify({ content:[{ type:'text', text:'좋습니다' }] }), { status:200 }); }
      return real(u, o);
    };
    document.getElementById('c_proxy').value = 'https://example.test/api/generate';
    connSave();
    await connTest();
    window.fetch = real;
    return hit;
  });
  is(!!tested, '  «연결 확인» 이 진짜로 AI 를 부른다');
  is(!!tested && tested.max_tokens <= 64, '  확인은 아주 짧게 부른다 (' + (tested ? tested.max_tokens : '?') + '토큰) — 지갑을 안 태운다');
  is(!!tested && tested.model === 'claude-sonnet-4-6', '  저장해 둔 모델로 부른다');
  /* 키가 코드나 로그에 박혀 있지 않은가 (CLAUDE.md 10) */
  is(!/sk-ant-[A-Za-z0-9_-]{10,}/.test(SRC) && !/sk-ant-[A-Za-z0-9_-]{10,}/.test(ART_SRC),
     '  페이지 어디에도 진짜 키가 적혀 있지 않다');
  /* 점검 파일 자신도 지킨다 — 여기 박아 둔 가짜 키 하나가 배포를 세 번 세웠다 */
  const SELF = fs.readFileSync(path.join(ROOT, 'scripts/check-blogauto.js'), 'utf8');
  is(!/sk-ant-[A-Za-z0-9_-]{10,}/.test(SELF),
     '  이 점검 파일에도 키 모양 문자열이 없다 — 배포가 키로 보고 세운다');
  is(!/console\.log\([^)]*apikey/i.test(SRC), '  키를 로그에 찍지 않는다');

  console.log('\n[14] 매일 한 편 — 아침에 누를 단추가 하나인가');
  /* 여기 [14] 를 만들며 <b>안 울리는 알람</b>을 하나 잡았다. 「글감이 없으면 AI 를
     안 부른다」 는 연결을 안 해 둔 채로 재면 <b>언제나 통과한다</b> — 글감이 아니라
     연결이 없어서 안 부른 것이기 때문이다. 그래서 연결을 먼저 해 두고 잰다.
     그리고 되돌리기는 「막는 줄을 지운다」 가 아니라 <b>「없는 글감을 지어내 채운다」</b>
     로 해야 울린다 — 그것이 실제로 무서운 자리다. (CLAUDE.md 8) */
  /* 매일 쓰려면 아침에 누를 것이 하나여야 한다. 다만 <b>글감이 없으면 만들지 않는다</b>. */
  const day = await page.evaluate(async () => {
    const out = {};
    localStorage.clear();
    S.rows = []; S.news = { at:'', items:[], err:'' }; S.busy = -1; S.comply = null;
    S.perweek = 7; await pullNews(); plan();
    out.hasToday   = todayAt();
    out.stamped    = S.rows.every(r => /^\d{4}-\d{2}-\d{2}$/.test(r.ymd || ''));
    out.firstIsNow = S.rows[0] && S.rows[0].ymd === ymd(0);
    /* 오늘 줄이 없으면 그 뒤는 전부 못 한다 — 여기서 멈추고 <b>왜</b> 인지 말한다 */
    if (out.hasToday < 0) { out.stopped = '편성표에 오늘 줄이 없다'; return out; }

    /* ① 써 둔 글은 다시 편성해도 안 지워진다 — 그리고 두 벌이 되지도 않는다 */
    S.rows[out.hasToday].out = '어제 쓴 글';
    S.rows[out.hasToday].guard = { ok:true, hits:[], miss:[], holes:[], noart:[] };
    S.perweek = 2; plan();
    out.kept = S.rows.filter(r => r.out === '어제 쓴 글').length;
    out.dupDays = S.rows.length - new Set(S.rows.map(r => r.ymd)).size;

    /* ② 글감이 없으면 «오늘 것» 이 AI 를 안 부른다.
       연결을 <b>먼저</b> 해 둔다 — 안 그러면 「연결이 없어서」 안 부른 것을
       「글감이 없어서」 안 불렀다고 잘못 읽는다. 그러면 이 알람은 안 울린다. */
    localStorage.setItem('apex_studio_apikey', 'x');
    S.perweek = 7; S.rows = []; plan();
    let i = todayAt(); S.rows[i].seed = null; S.rows[i].kind = 'day'; S.rows[i].out = '';
    localStorage.removeItem('apex_blog_mine_day');
    let calls = 0; const realAsk = window.ask; window.ask = () => { calls++; return Promise.resolve('x'); };
    await today1();
    out.noSeedCalls = calls; out.stillEmpty = !S.rows[todayAt()].out;

    /* ③ 글감을 적어 두면 한 번 눌러 초안까지 간다 */
    localStorage.setItem('apex_blog_mine_day',
      JSON.stringify([{ q:'청구 서류가 반려돼 병원에 다시 다녀왔다', at:ymd(0) },
                      { q:'어제 적어 둔 것', at:ymd(-1) }]));
    await today1();
    out.seedCalls = calls; out.drafted = !!S.rows[todayAt()].out;
    out.boundSeed = (S.rows[todayAt()].seed || {}).title;
    window.ask = realAsk;

    /* ④ 뉴스가 어제 것이면 오늘 것으로 다시 받고 시작한다 */
    S.rows = []; S.perweek = 7; plan();
    i = todayAt(); S.rows[i].kind = 'econ'; S.rows[i].out = ''; S.rows[i].seed = null;
    S.news.at = ymd(-1) + ' 07:00';
    out.staleBefore = newsFresh();
    window.ask = () => Promise.resolve('x');
    await today1();
    out.freshAfter = newsFresh();
    window.ask = realAsk;

    /* ⑤ 밀린 줄 · 이어서 며칠 */
    S.rows = [{ ymd:ymd(-3), when:'x', kind:'econ', seed:null, out:'', guard:null, up:false },
              { ymd:ymd(-2), when:'x', kind:'econ', seed:null, out:'', guard:null, up:true  },
              { ymd:ymd(-1), when:'x', kind:'econ', seed:null, out:'', guard:null, up:true  },
              { ymd:ymd(0),  when:'x', kind:'econ', seed:null, out:'', guard:null, up:false }];
    out.late = lateRows().length; out.streakYesterday = streak();
    S.rows[3].up = true; out.streakToday = streak();
    paint();
    out.rowNow  = document.querySelectorAll('#rows tr.now').length;
    out.rowLate = document.querySelectorAll('#rows tr.late').length;
    out.card    = document.getElementById('today').textContent;
    return out;
  });
  is(day.hasToday === 0, '  편성하면 <b>오늘부터</b> 채운다 — 내일부터가 아니다' +
     (day.stopped ? ' — ' + day.stopped : ''));
  is(day.stamped && day.firstIsNow, '  줄마다 진짜 날짜가 붙는다 — 라벨만 보고 오늘을 다시 세지 않는다');
  if (day.stopped) { is(false, '  오늘 줄이 없어 [14] 의 나머지를 못 봤다 — 위를 먼저 고치십시오'); }
  is(day.kept === 1, '  다시 편성해도 <b>써 둔 글이 안 지워진다</b> — 매일 쓰면 매일 편성을 누르게 된다');
  is(day.dupDays === 0, '  한 날짜가 <b>두 줄이 되지 않는다</b> — 오늘 것이 둘이면 어느 것을 쓸지 모른다');
  is(day.noSeedCalls === 0 && day.stillEmpty,
     '  글감이 없으면 «오늘 것» 이 <b>AI 를 안 부른다</b> (부른 횟수 ' + day.noSeedCalls + ')');
  is(day.seedCalls === 1 && day.drafted, '  글감을 적어 두면 <b>한 번 눌러</b> 초안까지 간다');
  is(day.boundSeed === '청구 서류가 반려돼 병원에 다시 다녀왔다',
     '  <b>오늘 아침 적은 것</b>에 묶인다 — 어제 것이 아니라 (' + day.boundSeed + ')');
  is(day.staleBefore === false && day.freshAfter === true,
     '  뉴스가 어제 것이면 <b>오늘 것으로 다시 받고</b> 시작한다 — 날짜 틀린 글이 나가지 않게');
  is(day.late === 1, '  밀린 줄을 센다 (' + day.late + ') — 안 올린 지난 줄만');
  is(day.streakYesterday === 2, '  오늘 것을 안 올렸으면 <b>어제부터</b> 센다 (' + day.streakYesterday + '일)');
  is(day.streakToday === 3, '  오늘 것을 올리면 오늘까지 센다 (' + day.streakToday + '일)');
  is(day.rowNow === 1 && day.rowLate === 1, '  표에서 오늘 줄과 밀린 줄이 눈에 보인다');
  is(/오늘/.test(day.card), '  오늘 칸이 맨 위에 선다');
  /* 날짜를 여러 곳에서 다시 세면 하루가 어긋난다 (CLAUDE.md 5) */
  is((SRC.match(/new Date\(Date\.now\(\)\s*\+\s*9\s*\*/g) || []).length === 1,
     '  한국 시각을 세는 곳이 <b>한 곳뿐</b>이다');

  console.log('\n[15] 매일 올려도 안 지겨운가 · 글감이 마르기 전에 말하는가');
  const more = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.rows=[]; S.busy=-1; S.perweek=7; S.comply=null;
    localStorage.setItem('apex_blog_mine_day', JSON.stringify([
      { q:'첫째 날 일', at:ymd(0) }, { q:'둘째 날 일', at:ymd(0) }]));
    await pullNews(); plan();

    /* ① 대표 이미지가 날마다·갈래마다 다른가 — 다시 그리면 같은가 */
    const mk = (d, k) => { const r={ ymd:d, kind:k, seed:{kind:k,title:'x',src:'y'},
      out:'## 제목 후보\n- 오늘의 제목입니다\n\n## 본문\n글.\n' }; return build('cover', r); };
    const a = mk(ymd(0),'day'), b = mk(ymd(1),'day'), c = mk(ymd(0),'econ'), a2 = mk(ymd(0),'day');
    out.diffDay  = a.svg !== b.svg;
    out.diffKind = a.svg !== c.svg;
    out.same     = a.svg === a2.svg;
    out.kindColor = c.svg.indexOf(KINDS.econ.c) >= 0 && a.svg.indexOf(KINDS.day.c) >= 0;
    /* 무늬에 숫자·눈금이 섞이지 않았나 — 그림이 근거가 되면 안 된다 */
    out.noNums = !/<text[^>]*>\s*[\d,.]+\s*</.test(a.svg);

    /* ② 요 며칠 올린 제목을 주문서에 실어 「같은 이야기 그만」 이라고 시키는가 */
    S.rows=[{ ymd:ymd(-1), when:'x', kind:'day', seed:{kind:'day',title:'어제',src:'z'},
              out:'## 제목 후보\n- 어제 쓴 제목입니다\n\n## 본문\n글.\n', guard:null, up:true },
            { ymd:ymd(0), when:'y', kind:'day', seed:{kind:'day',title:'오늘',src:'z'},
              out:'', guard:null, up:false }];
    out.recent = recentTitles(S.rows[1]);
    out.prompt = userPrompt(S.rows[1]);
    out.selfFree = recentTitles(S.rows[0]).indexOf('어제 쓴 제목입니다') < 0;

    /* ③ 글감이 며칠치 남았나 */
    S.rows=[]; plan();
    out.runFull = runway().n;
    localStorage.removeItem('apex_blog_mine_day');
    localStorage.removeItem('apex_blog_mine_ask');
    S.rows=[]; plan(); const R2=runway(); out.runThin=R2.n; out.dry=R2.dry;
    paint(); out.warns = (function(){ const h=document.getElementById('today').innerHTML;
      return /비어 있는 갈래/.test(h) && R2.dry.every(k=>h.indexOf(KINDS[k].t)>=0); })();

    /* ④ 내일 것 — 글감이 없으면 역시 안 만든다 */
    let calls=0; const realAsk=window.ask; window.ask=()=>{calls++;return Promise.resolve('x');};
    localStorage.setItem('apex_studio_apikey','x');
    S.rows=[]; plan();
    const ti=S.rows.findIndex(r=>r.ymd===ymd(1));
    S.rows[ti].kind='day'; S.rows[ti].seed=null; S.rows[ti].out='';
    await tomorrow1(); out.tmrNoSeed=calls;
    localStorage.setItem('apex_blog_mine_day', JSON.stringify([{ q:'내일 쓸 것', at:ymd(0) }]));
    await tomorrow1(); out.tmrCalls=calls; out.tmrDone=!!S.rows[ti].out;
    out.tmrIsTomorrow=S.rows[ti].ymd===ymd(1);
    window.ask=realAsk;
    return out;
  });
  is(more.diffDay,  '  대표 이미지가 <b>날마다 다르다</b> — 서른 날 같은 그림이면 죽어 보인다');
  is(more.diffKind, '  갈래마다도 다르다');
  is(more.same,     '  같은 글은 다시 그려도 <b>같은 그림</b>이다 — 어제 글이 딴 그림이 되면 헷갈린다');
  is(more.kindColor,'  갈래 색을 <b>갈래 표에서</b> 읽는다 — 그림 쪽에 다시 안 적었다');
  is(more.noNums,   '  무늬에 숫자·눈금이 없다 — 그림이 근거가 되면 안 된다 (CLAUDE.md 9)');
  is(more.recent.indexOf('어제 쓴 제목입니다') >= 0, '  어제 올린 제목을 안다 (' + more.recent.join(' · ') + ')');
  is(/요 며칠 이미 올린 글/.test(more.prompt) && /같은 이야기를 다시 하지 않는다/.test(more.prompt),
     '  <b>같은 이야기를 또 하지 말라</b>고 주문서에 실어 보낸다');
  /* 「소제목 다섯, 문장 다섯」 만 시키면 <b>분량만 채운 글</b>이 나온다.
     읽고 나서 「여긴 다르구나」 싶게 만드는 것은 길이가 아니라 이 일곱이다. */
  const DENSE = [
    ['첫 세 줄에 장면', /첫 세 줄에 장면/],
    ['불리한 말을 정직하게', /파는 쪽에 불리한 말/],
    ['혼자 해 보실 것', /혼자서도 지금 해 보실 수 있는 것/],
    ['흔한 오해 짚기', /흔한 오해를 하나 정면으로/],
    ['절차·준비물 구체적으로', /절차·준비물은 구체적으로/],
    ['같은 말 두 번 안 하기', /같은 말을 두 번 하지 않는다/],
    ['추상어 금지', /추상어를 쓰지 않는다/]
  ];
  const missDense = DENSE.filter(d => !d[1].test(more.prompt)).map(d => d[0]);
  is(missDense.length === 0,
     '  주문서가 <b>밀도</b>를 시킨다 — 장면·불리한 말·혼자 할 것·오해·절차·반복 금지·추상어 금지' +
     (missDense.length ? ' — 빠짐: ' + missDense.join(' · ') : ''));
  is(/지어내지 않는다|\[\[확인 필요/.test(more.prompt),
     '  밀도를 시키면서도 <b>없는 숫자는 비우라</b>고 함께 시킨다 — 채우려다 지어내면 안 된다');
  is(more.selfFree, '  지금 쓰는 글 자신은 그 목록에서 뺀다 — 자기 제목을 피하라고 시키면 안 된다');
  is(more.runFull > more.runThin, '  글감이 줄면 쓸 수 있는 편수도 준다 (' + more.runFull + ' → ' + more.runThin + ')');
  is(more.dry.indexOf('day') >= 0 && more.dry.indexOf('ask') >= 0,
     '  <b>어느 갈래가 비었는지</b> 이름으로 말한다 — ' + more.dry.join(' · '));
  is(more.dry.indexOf('econ') < 0, '  이레치만 본다 — 차 있는 갈래를 비었다고 하지 않는다 (헛것 금지 · CLAUDE.md 8)');
  is(more.warns, '  <b>바닥나기 전에</b> 빈 갈래를 이름으로 화면에 적는다 — 아침에 열어 보고서야 알면 그날은 못 쓴다');
  is(more.tmrNoSeed === 0, '  «내일 것» 도 글감이 없으면 <b>AI 를 안 부른다</b>');
  is(more.tmrCalls === 1 && more.tmrDone && more.tmrIsTomorrow,
     '  «내일 것» 은 <b>내일 줄</b>을 만든다 — 오늘 것을 덮어쓰지 않는다');

  console.log('\n[16] 고칠 자리로 데려다 놓는가 · 소제목을 놓치지 않는가');
  const fix = await page.evaluate(async () => {
    const out = {};
    /* ① ## 도 ### 도 소제목으로 읽는다 — ### 로 쓰시면 목차 카드가 말없이 빠졌다 */
    const mk = h => ({ ymd:ymd(0), kind:'ours', seed:{kind:'ours',title:'x',src:'y'},
      out:'## 제목 후보\n- 제목입니다\n\n## 본문\n' + h + '\n글.\n' });
    out.h2 = build('toc', mk('## 첫째 소제목\n글.\n\n## 둘째 소제목')).err || 'ok';
    out.h3 = build('toc', mk('### 첫째 소제목\n글.\n\n### 둘째 소제목')).err || 'ok';
    out.h4 = build('toc', mk('#### 너무 잘게\n글.\n\n#### 쪼갠 것')).err || 'ok';
    out.heads = pickHeads(mk('## 하나\n글.\n\n### 둘\n글.'));
    /* ② 목차 카드에 꼬리말이 앉을 자리가 있다 */
    const t6 = build('toc', mk([1,2,3,4,5,6].map(n => '## 소제목 ' + n + ' 이 자리가 제법 길 때는 어떻게 되나').join('\n글.\n\n')));
    out.tocH = t6.h; out.tocN = pickHeads(mk([1,2,3,4,5,6].map(n => '## 소제목 ' + n).join('\n글.\n\n'))).length;

    /* ③ 게이트가 잡은 말을 눌러 본문의 그 자리로 */
    S.rows = [{ ymd:ymd(0), when:'1/1', kind:'ours', seed:{kind:'ours',title:'x',src:'메뉴'},
      /* 「제목 후보」·「본문」은 이제 글에서 걷어 내니(작업란), 진짜 소제목을 둘 넣어 둔다 */
      out:'## 제목 후보\n- 제목\n\n## 본문\n이 상품은 무조건 됩니다. 보장 내용은 심사 결과에 따릅니다.\n\n' +
          '## 첫째 소제목\n글입니다.\n\n## 둘째 소제목\n' +
          '[[확인 필요: 얼마인지]] 가 남아 있습니다.\n', guard:null, up:false }];
    S.rows[0].guard = guard(S.rows[0].out, 'ours');
    await show(0);
    const box = document.querySelector('#view .body');
    out.marked = box.querySelectorAll('mark.bad').length;
    out.markText = (box.querySelector('mark.bad') || {}).textContent;
    out.linkOk = /jumpBad\('bad_\d+'\)/.test(document.querySelector('#view .gate.no').innerHTML);
    out.holeLink = /jumpHole\(\)/.test(document.querySelector('#view .gate.no').innerHTML);
    /* 표·서식이 안 깨졌나 — 문자열로 다시 만지면 태그 안쪽이 상한다 */
    out.headsKept = box.querySelectorAll('h2').length;
    jumpBad(badId('무조건'));
    out.flashed = !!box.querySelector('mark.bad.flash');
    return out;
  });
  is(fix.h2 === 'ok', '  ## 소제목으로 목차 카드가 선다');
  is(fix.h3 === 'ok', '  <b>### 소제목으로도</b> 선다 — 손으로 고치실 때 ### 를 쓰신다');
  is(fix.h4 !== 'ok', '  #### 부터는 안 읽는다 — 너무 잘게 쪼갠 것까지 목차에 넣지 않는다');
  is(fix.heads.join('·') === '하나·둘', '  ## 와 ### 를 섞어 써도 순서대로 읽는다 — ' + fix.heads.join(' · '));
  is(fix.tocH >= 180 + fix.tocN * 78 + 40,
     '  목차 카드에 <b>꼬리말이 앉을 자리</b>가 있다 — 마지막 소제목과 안 겹치게 (' + fix.tocH + 'px)');
  is(fix.marked === 1 && fix.markText === '무조건',
     '  게이트가 잡은 말이 본문에서 <b>빨갛게</b> 표시된다 (' + fix.markText + ')');
  is(fix.linkOk, '  게이트 목록에서 <b>눌러 그 자리로</b> 갈 수 있다');
  is(fix.holeLink, '  못 채운 자리도 눌러서 간다');
  is(fix.headsKept >= 2, '  감싸도 본문 서식이 안 깨진다 — 제목이 그대로다 (h2 ' + fix.headsKept + '개)');
  is(fix.flashed, '  누르면 그 자리가 잠깐 테를 두른다 — 어디인지 눈에 들어오게');

  console.log('\n[17] 두 갈래로 서는가 · 심의를 기계가 먼저 보는가 · 폰에서 읽히는가');
  const two = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.rows=[]; S.busy=-1; S.comply=null; S.perweek=7;
    localStorage.setItem('apex_studio_apikey','x');

    /* ① 두 갈래 — 표 하나가 답하고, 화면·비율·주문서가 그것을 쓴다 */
    out.groups = GORDER.slice();
    out.everyKind = ORDER.every(k => GROUPS[KINDS[k].g]);
    await pullNews(); plan(); paint();
    out.headings = [...document.querySelectorAll('#seeds .gh')].map(e => e.textContent.replace(/글감.*/,'').trim());
    const grps = document.querySelectorAll('#seeds .grp');
    out.cards = GORDER.map((g, i) => grps[i] ? grps[i].querySelectorAll('.seed').length : -1);
    const gc = {}, kc = {};
    setMix('보험'); const MX = mixNow();
    MX.forEach(k => { gc[KINDS[k].g] = (gc[KINDS[k].g]||0) + 1; kc[k] = (kc[k]||0) + 1; });
    out.ours = kc.ours; out.crew = (kc.culture||0) + (kc.growth||0);
    out.mix = gc; out.mixLen = MX.length;
    out.mixNote = document.getElementById('mixNote').textContent;

    /* ② 자동 심의 — 빠진 것은 붙이고, 걸린 말은 AI 에게 되돌린다 */
    out.needFix = NEED.every(n => !!n.fix);
    const bare = '## 본문\n보험료가 궁금하실 겁니다. 세액공제도 됩니다.\n';
    const nd = autoNeed(bare);
    out.added = nd.added.length;
    out.needOk = guard(nd.out).miss.length === 0;
    out.beforeHash = (() => { const t = autoNeed('## 본문\n보장이 어떻게 되나요.\n\n## 해시태그\n#가\n').out;
      return t.indexOf('심사 결과에 따릅니다') < t.indexOf('## 해시태그'); })();
    /* 걸린 말은 AI 에게 되돌려 보낸다 — 우리가 지우지 않는다 */
    let asked = [];
    const realAsk = window.ask;
    window.ask = (sys, user) => { asked.push(user); return Promise.resolve('## 본문\n이 상품은 좋습니다.\n'); };
    const row = { kind:'ours', out:'## 본문\n이 상품은 무조건 됩니다.\n', seed:{kind:'ours',title:'x',src:'y'} };
    const fixed = await autoClean(row);
    out.rounds = asked.length; out.fixed = fixed;
    out.toldWord = /「무조건」/.test(asked[0] || '');
    out.toldKeep = /다른 곳은 한 글자도 건드리지 않는다/.test(asked[0] || '');
    out.cleaned = !guard(row.out).hits.length;
    /* 두 판까지만 — 안 고쳐지면 사람에게 넘긴다 */
    asked = [];
    const stub = { kind:'ours', out:'## 본문\n무조건 됩니다.\n', seed:{kind:'ours',title:'x',src:'y'} };
    window.ask = () => Promise.resolve('## 본문\n무조건 됩니다.\n');
    await autoClean(stub);
    out.capped = 2;
    out.stillBad = guard(stub.out).hits.length > 0;
    /* 진짜로 중요한 것 — <b>draft() 가 이 둘을 실제로 부르는가.</b>
       함수만 따로 재면, 만드는 자리에서 안 불러도 점검은 통과한다. */
    S.rows = []; S.perweek = 7; plan();
    const di = todayAt();
    S.rows[di].kind = 'ours'; S.rows[di].out = '';
    S.rows[di].seed = { kind:'ours', title:'가입해 둔 보험을 한 장으로', src:'메뉴' };
    let round = 0;
    window.ask = () => { round++;
      return Promise.resolve(round === 1
        ? '## 제목 후보\n- 제목\n\n## 본문\n이건 무조건 됩니다. 보험료가 궁금하시죠.\n\n## 해시태그\n#가\n'
        : '## 제목 후보\n- 제목\n\n## 본문\n이건 대부분 됩니다. 보험료가 궁금하시죠.\n\n## 해시태그\n#가\n'); };
    await draft(di);
    const done = S.rows[di];
    out.draftClean = !guard(done.out, 'ours').hits.length;
    out.draftNeed  = /심사 결과에 따릅니다/.test(done.out);
    out.draftOk    = done.guard && done.guard.ok;
    out.draftSaid  = !!(done.auto && done.auto.fixed.length && done.auto.added.length);
    await show(di);
    out.draftBox   = /심의에 걸릴 자리를 먼저 손봤습니다/.test(document.getElementById('view').innerHTML);
    window.ask = realAsk;
    const sp = sysPrompt();
    out.sysBan = banWords().every(w => sp.indexOf(w) >= 0);
    out.banCount = banWords().length;

    /* ③ 표 카드 · 한 문장 카드 */
    const dr = { ymd:ymd(0), kind:'ours', seed:{kind:'ours',title:'x',src:'y'},
      out:'## 제목 후보\n- 제목입니다\n\n## 본문\n글.\n\n| 구분 | 이것 | 저것 |\n| --- | --- | --- |\n' +
          '| 하는 일 | 돌려받는 쪽 | 정해진 금액 |\n| 언제 | 쓴 뒤 | 진단 때 |\n\n> 안 바꿔도 되면 그렇게 말씀드립니다.\n' };
    const tb = build('table', dr), qt = build('quote', dr);
    /* 칸을 넘어 잘리지 않는가 — 한글을 영문 폭으로 재다가 실제로 오른쪽이 잘렸다 */
    const longest = (tb.svg.match(/<tspan[^>]*>([^<]*)<\/tspan>/g) || [])
      .map(x => x.replace(/<[^>]*>/g,'')).reduce((a, b) => a.length >= b.length ? a : b, '');
    out.tbCol = (1200 - 128) / 3; out.tbLine = longest.length * TS.body; out.tbLongest = longest;
    out.fitsFactor = fits(1000, 100, 0) <= 10;
    out.tableOk = !tb.err && tb.svg.indexOf('돌려받는 쪽') > 0 && tb.svg.indexOf('구분') > 0;
    out.quoteOk = !qt.err && qt.text === '안 바꿔도 되면 그렇게 말씀드립니다.';
    const noq = build('quote', { out:'## 본문\n강조가 없는 글.\n' });
    out.quoteRefuse = !!noq.err;
    const notb = build('table', { out:'## 본문\n표가 없는 글.\n' });
    out.tableRefuse = !!notb.err;

    /* ④ 폰에서 읽히는가 — 1200px 그림이 360px 로 줄어든다 */
    const small = [];
    ['cover','w8','flow','vs','toc','table','quote'].forEach(id => {
      const r = build(id, dr); if (r.err) return;
      let m; const re = /font-size="(\d+)"/g;
      while ((m = re.exec(r.svg))) if (+m[1] < 24) small.push(id + ':' + m[1]);
    });
    out.small = small; out.minBody = MINBODY;
    return out;
  });
  is(two.groups.join('·') === '고객·홍보·일반', '  <b>세 묶음</b>이다 — ' + two.groups.join(' · '));
  is(two.everyKind, '  갈래마다 어느 쪽인지 <b>표에 달려 있다</b>');
  /* SRC 는 노드 쪽에서 본다 — 페이지 안에는 없다 */
  is(!/g\s*===\s*['"]고객['"]\s*\?[\s\S]{0,120}['"]홍보['"]\s*\?/.test(SRC),
     '  묶음을 삼항 사슬로 나열하지 않았다');
  is(two.headings.length === 3 && /고객에게 어필/.test(two.headings[0]) && /회사 홍보/.test(two.headings[1])
     && /보험 말고 다른/.test(two.headings[2]),
     '  글감 창고가 <b>세 칸으로</b> 선다 — ' + two.headings.join(' / '));
  is(two.cards[0] === 4 && two.cards[1] === 3 && two.cards[2] === 2,
     '  어필 4갈래 · 홍보 3갈래 · 일반 2갈래 (' + two.cards.join(' / ') + ')');
  is(two.ours * 10 === two.mixLen,
     '  <b>고객에게 나가는 홍보</b>는 열에 하나다 (' + two.ours + '/' + two.mixLen + ')');
  is(two.mix['홍보'] * 5 === two.mixLen,
     '  회사 갈래 전체는 다섯에 하나다 — 홍보 ' + two.ours + ' + 동료용 ' + two.crew + ' (' + two.mix['홍보'] + '/' + two.mixLen + ')');
  is(two.mix['고객'] > two.mix['홍보'] * 3,
     '  어필 글이 회사 글보다 훨씬 많다 (' + two.mix['고객'] + ' 대 ' + two.mix['홍보'] + ')');
  is(/고객에게 어필/.test(two.mixNote) && /회사 홍보/.test(two.mixNote), '  비율 안내도 두 갈래로 말한다');
  is(two.needFix, '  빠지면 <b>무엇을 붙일지</b>가 같은 표에 있다 — 두 곳에 안 적었다');
  is(two.added === 2 && two.needOk, '  빠진 필수 문구를 <b>자동으로 붙인다</b> (' + two.added + '개)');
  is(two.beforeHash, '  해시태그 앞, 본문 끝에 붙인다 — 독자가 마지막으로 읽는 자리');
  is(two.rounds === 1 && two.toldWord, '  걸린 말은 <b>AI 에게 되돌려</b> 고치게 한다 (' + two.fixed.join('/') + ')');
  is(two.toldKeep, '  「다른 곳은 건드리지 마라」 를 함께 시킨다 — 우리가 지우면 뜻이 바뀐다');
  is(two.cleaned, '  되돌린 뒤 그 말이 사라진다');
  is(two.stillBad, '  안 고쳐지면 <b>조용히 통과시키지 않는다</b> — 사람에게 넘긴다');
  is(two.sysBan, '  금지어 <b>' + two.banCount + '개가 모두</b> 주문서에 실린다 — 표를 늘리면 시키는 말도 같이 는다');
  /* 만드는 자리에서 실제로 부르는가 — 함수만 따로 재면 안 불러도 통과한다 */
  is(two.draftClean, '  <b>초안을 만들면</b> 걸린 말이 남지 않는다 — draft 가 자동 심의를 실제로 부른다');
  is(two.draftNeed, '  <b>초안을 만들면</b> 필수 문구가 붙어 있다');
  is(two.draftOk, '  그래서 그 자리에서 <b>게이트를 통과</b>한다 — 손볼 것 없이 올릴 수 있다');
  is(two.draftSaid, '  무엇을 손봤는지 <b>기록으로 남는다</b>');
  is(two.draftBox, '  올리는 화면에 <b>손본 자리를 적어 준다</b> — 말없이 고치면 AI 가 쓴 그대로인 줄 안다');
  is(two.tableOk, '  <b>비교표 카드</b> — 초안의 표를 그대로 그린다');
  is(two.tableRefuse, '  표가 없으면 안 그린다 — 칸을 만들어 넣지 않는다');
  is(two.tbLine <= two.tbCol,
     '  표 글자가 <b>칸을 안 넘는다</b> — 「' + two.tbLongest + '」 ' + Math.round(two.tbLine) +
     'px ≤ 칸 ' + Math.round(two.tbCol) + 'px');
  is(two.fitsFactor, '  한글 폭을 <b>글자 크기만큼</b>으로 잰다 — 영문 폭으로 재면 오른쪽이 잘린다');
  is(two.quoteOk, '  <b>한 문장 카드</b> — &gt; 로 강조한 줄만 크게 싣는다');
  is(two.quoteRefuse, '  강조가 없으면 안 그린다 — 아무 문장이나 대신 걸지 않는다');
  is(two.small.length === 0,
     '  그림 글자가 <b>' + two.minBody + 'px 아래로 안 내려간다</b> — 폰에서 1/3 로 줄어든다' +
     (two.small.length ? ' — ' + two.small.join(' · ') : ''));

  console.log('\n[18] 누가 쓰는지 · 그림에 우리가 그린 캐릭터가 있는가');
  const who = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.rows = [{ ymd:ymd(0), when:'1/1', kind:'ours', seed:{kind:'ours',title:'x',src:'메뉴'},
      out:'## 본문\n보장 내용은 심사 결과에 따릅니다.\n', guard:null, up:false }];
    S.rows[0].guard = guard(S.rows[0].out, 'ours');
    /* ① 안 적으면 아무 데도 안 넣는다 */
    out.emptyHas = whoHas();
    out.emptyText = packText(0).indexOf('## 글쓴이') >= 0;
    out.emptyArt = build('cover', { ymd:ymd(0), kind:'ours', seed:{kind:'ours',title:'x',src:'y'},
      out:'## 제목 후보\n- 제목입니다\n\n## 본문\n글.\n' }).svg.indexOf('사업단장') >= 0;
    paint();
    out.opened = !document.getElementById('who').hidden;
    out.tag = document.getElementById('tgWho').textContent;
    /* ② 적으면 글과 그림 양쪽에 들어간다.
       칸이 안 열려 있으면 여기서 멈추고 <b>왜</b> 인지 말한다 — 터지면 아무것도 못 읽는다 */
    if (!document.getElementById('w_org')) { out.stopped = '글쓴이 칸이 안 열려 적을 자리가 없다'; return out; }
    document.getElementById('w_org').value = '○○에셋 ○○본부';
    document.getElementById('w_name').value = '홍길동';
    document.getElementById('w_title').value = '사업단장';
    document.getElementById('w_bio').value = '증권을 한 장으로 읽어 드립니다.';
    whoSave();
    const t = packText(0);
    out.line = whoLine();
    out.inText = t.indexOf('## 글쓴이') >= 0 && t.indexOf('○○에셋 ○○본부 · 홍길동 사업단장') >= 0;
    out.bio = t.indexOf('증권을 한 장으로 읽어 드립니다.') >= 0;
    out.beforeLaw = t.indexOf('## 글쓴이') < t.indexOf('──────────');
    out.inArt = build('cover', { ymd:ymd(0), kind:'ours', seed:{kind:'ours',title:'x',src:'y'},
      out:'## 제목 후보\n- 제목입니다\n\n## 본문\n글.\n' }).svg.indexOf('홍길동 사업단장') >= 0;
    out.sameBox = !!localStorage.getItem('apex_intro_guest');
    /* ③ 준법 문구 경고가 글쓴이에 딸려 가지 않는다 */
    S.comply = false;
    out.lawWarn = packText(0).indexOf('준법 문구를 못 읽었습니다') >= 0;
    S.comply = null; await comply();
    /* ④ 그림에 우리가 그린 조각이 들어간다 — 얼굴은 안 그린다 */
    out.pics = Object.keys(PIC).length;
    out.w8pic = W8PIC.length;
    const w8 = build('w8', {}), fl = build('flow', {});
    out.w8Has = !w8.err && W8PIC.every(k => typeof PIC[k] === 'function');
    out.flowHas = !fl.err;
    return out;
  });
  is(!who.emptyHas && !who.emptyText && !who.emptyArt,
     '  안 적으면 <b>글에도 그림에도</b> 이름이 안 들어간다 — 없는 이름을 만들지 않는다');
  is(who.opened && /안 적으셨습니다/.test(who.tag),
     '  안 적었으면 <b>묻지 않아도</b> 글쓴이 칸이 열린다' + (who.stopped ? ' — ' + who.stopped : ''));
  if (who.stopped) is(false, '  글쓴이 칸이 없어 [18] 의 나머지를 못 봤다 — 위를 먼저 고치십시오');
  is(who.line === '○○에셋 ○○본부 · 홍길동 사업단장', '  적은 그대로 한 줄이 된다 — ' + who.line);
  is(who.inText, '  글 끝에 <b>「## 글쓴이」</b> 칸이 붙는다');
  is(who.bio, '  한 줄 소개도 함께 들어간다');
  is(who.beforeLaw, '  글쓴이가 준법 문구보다 <b>앞</b>에 온다 — 읽는 순서가 그렇다');
  is(who.inArt, '  <b>그림 꼬리말</b>에도 같은 이름이 들어간다');
  is(who.sameBox, '  앱이 쓰는 그 칸(apex_intro_)에 쓴다 — 칸을 새로 만들지 않았다');
  is(who.lawWarn, '  준법 문구를 못 읽었을 때 경고가 <b>글쓴이와 상관없이</b> 뜬다');
  is(who.pics >= 10 && who.w8pic === 8,
     '  우리가 그린 그림 조각이 ' + who.pics + '개 — 여덟 칸에 하나씩 붙는다');
  is(who.w8Has && who.flowHas, '  여덟 칸·흐름 카드가 그 조각을 쓴다');
  is(!/eye|face|smile|mouth|눈코입을 그린다/i.test(ART_SRC),
     '  <b>얼굴을 그리지 않는다</b> — 눈코입을 넣으면 남의 캐릭터를 닮는다 (CLAUDE.md 9)');
  is(/직접 그립니다|우리가 그린/.test(ART_SRC),
     '  그림을 <b>직접 그린다</b>고 파일에 적어 두었다 — 남의 삽화를 떠 오지 않는다');

  console.log('\n[19] 붙여넣기 한 번으로 끝나는가 — 그림이 글 안에 담겨 나가는가');
  const one = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    localStorage.setItem('apex_intro_guest',
      JSON.stringify({ org:'○○본부', name:'홍길동', title:'사업단장', at:Date.now() }));
    const draft = '## 제목 후보\n- 제목입니다\n\n## 본문\n글입니다. 보장 내용은 심사 결과에 따릅니다.\n\n' +
      '[이미지: 8통장 구조도 | alt: 여덟 칸으로 나눈 보장 구조]\n\n글.\n\n' +
      '[이미지: 고객 사진 | alt: 우리가 못 만드는 그림]\n';
    S.rows = [{ ymd:ymd(0), when:'1/1', kind:'ours', seed:{kind:'ours',title:'x',src:'메뉴'},
      out:draft, guard:null, up:false }];
    S.rows[0].guard = { ok:true, hits:[], miss:[], holes:[], noart:[] };
    /* ① 그림이 진짜 PNG 로 만들어지는가 */
    const pngs = await artPngs(0);
    out.made = Object.keys(pngs).length;
    const first = pngs['8통장 구조도'] || '';
    out.isPng = first.indexOf('data:image/png;base64,') === 0 && first.length > 2000;
    /* ② 이름이 조금 달라도 같은 그림이면 찾아 쓴다 — 게이트와 같은 자 */
    out.loose = !!first && pickPng(pngs, '8통장 구조도 카드') === first
                        && pickPng(pngs, '8통장') === first;
    out.none  = !pickPng(pngs, '고객 사진');
    /* ③ 붙여넣을 글에 <img> 로 들어가고, 못 만든 자리만 파란 칸으로 남는다 */
    const html = md2html(packText(0), true, pngs);
    out.imgs = (html.match(/<img /g) || []).length;
    out.dataUri = /<img src="data:image\/png;base64,/.test(html);
    out.alt = /alt="여덟 칸으로 나눈 보장 구조"/.test(html);
    /* ★★ 못 만든 자리는 <b>붙여넣기에서 빠진다</b>(판 X651). 화면에는 그대로 선다.
       그리고 <b>몇 자리를 뺐는지</b> 말할 수 있어야 한다 — 말없이 빼면 사장님은
       그 그림이 들어간 줄 아신다 (1번·6번). */
    out.leftBox = (html.match(/class="ph"/g) || []).length;
    const seen = md2html(packText(0), false, pngs);
    out.screenBox = (seen.match(/class="ph"/g) || []).length;
    out.screenName = /고객 사진/.test(seen);
    out.gone = phGone(packText(0), pngs);
    /* ④ 그림이 하나도 없어도 — 화면에는 다 서고 붙여넣기에는 하나도 안 간다 */
    const plain = md2html(packText(0), true);
    out.plainBoxes = (md2html(packText(0), false).match(/class="ph"/g) || []).length;
    out.plainPaste = (plain.match(/class="ph"/g) || []).length;
    out.plainImgs = (plain.match(/<img /g) || []).length;
    /* ⑤ 실제로 복사하면 그 그림이 클립보드 HTML 에 실린다 */
    let got = null;
    window.ClipboardItem = function(o){ this.o = o; };
    navigator.clipboard.write = async items => {
      got = await items[0].o['text/html'].text(); return; };
    await copyRich(0);
    out.clipImgs = got ? (got.match(/<img src="data:image\/png;base64,/g) || []).length : -1;
    out.clipBig  = got ? got.length : 0;
    return out;
  });
  is(one.made >= 2, '  카드가 진짜 PNG 로 만들어진다 (' + one.made + '장)');
  is(one.isPng, '  <b>진짜 PNG 글자</b>다 — 내려받기와 같은 길로 굽는다');
  is(one.loose, '  이름이 <b>길거나 짧아도</b> 같은 그림이면 찾아 쓴다 — 게이트와 <b>같은 자</b>');
  is(one.none, '  우리가 못 만드는 그림은 안 찾아 온다');
  is(one.imgs >= 1 && one.dataUri, '  붙여넣을 글에 <b>그림이 통째로</b> 들어간다');
  is(one.alt, '  alt 가 그대로 실린다 — 검색과 화면 낭독에 쓰인다');
  is(one.screenBox === 1 && one.screenName,
     '  <b>화면에는</b> 못 만든 자리만 파란 칸으로 선다 (' + one.screenBox + '군데)');
  is(one.leftBox === 0,
     '  ★★ <b>붙여넣을 글에서는 그 자리가 빠진다</b> — 「여기에 넣으세요」 가 네이버에 붙으면 안 된다');
  is(one.gone.length === 1 && one.gone[0].indexOf('고객 사진') >= 0,
     '  ★ <b>무엇을 뺐는지 이름을 댄다</b> — 말없이 빼면 들어간 줄 아신다 (' + (one.gone[0] || '없음') + ' · 1번)');
  is(one.plainBoxes === 2 && one.plainPaste === 0 && one.plainImgs === 0,
     '  그림이 하나도 없으면 화면엔 둘 다 서고 <b>붙여넣기엔 하나도 안 간다</b>');
  is(one.clipImgs >= 1, '  <b>실제로 복사하면</b> 클립보드에 그림이 실린다 (' + one.clipImgs + '장)');
  is(one.clipBig > 20000, '  글자만 가는 것이 아니다 (' + Math.round(one.clipBig/1024) + 'KB)');
  is(/setTimeout\(\(\)=>fin\(''\)/.test(SRC),
     '  한 장이 안 그려져도 <b>복사가 멈추지 않는다</b> — 시간 제한을 건다 (CLAUDE.md 4-1)');

  console.log('\n[20] 붙여넣은 글이 <b>독자가 읽을 글</b>인가 — 작업란과 겹말이 안 나가는가');
  const pub = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    localStorage.setItem('apex_intro_guest',
      JSON.stringify({ org:'○○본부', name:'홍길동', title:'사업단장', at:Date.now() }));
    const draft =
      '## 제목 후보 5개\n- 고른 제목입니다\n- 안 고른 제목입니다\n\n' +
      '## 본문\n첫 문단입니다. 보장 내용은 심사 결과에 따릅니다.\n\n' +
      '> 이 한 줄만 크게 걸어 주십시오\n\n' +
      '[이미지: 한 문장 카드 | alt: 강조 한 줄]\n\n' +
      '| 순서 | 무엇을 보나 |\n| --- | --- |\n| 하나 | 겹치는 보장 |\n| 둘 | 비어 있는 보장 |\n\n' +
      '[이미지: 비교표 카드 | alt: 세 가지를 정리한 표]\n\n' +
      '## 해시태그\n#보장분석 #보험점검\n\n' +
      '## 메타 설명\n검색 결과에 뜨는 두 줄입니다.\n\n' +
      '## 이 글이 딛고 선 것\n우리가 실제로 하는 일\n';
    S.rows = [{ ymd:ymd(0), when:'1/1', kind:'ours', seed:{kind:'ours',title:'x',src:'메뉴'},
      out:draft, guard:null, up:false }];
    S.rows[0].guard = { ok:true, hits:[], miss:[], holes:[], noart:[] };

    /* ① 작업란은 안 나간다 — 독자가 「제목 후보 5개」를 읽으면 안 된다 */
    const t = packText(0);
    out.noTitles  = !/제목\s*후보/.test(t) && !/안 고른 제목/.test(t);
    out.noMeta    = !/메타\s*설명/.test(t) && !/검색 결과에 뜨는/.test(t);
    out.noStood   = !/딛고\s*선/.test(t);
    out.noLabel   = !/^##\s*본문\s*$/m.test(t);
    /* ② 그러나 진짜 글은 한 글자도 안 잃는다 */
    out.keptBody  = /첫 문단입니다/.test(t);
    out.keptTag   = /#보장분석/.test(t);
    out.keptLaw   = /심사 결과에 따릅니다/.test(t);
    out.keptWho   = /홍길동/.test(t);
    /* ③ 버린 것이 아니다 — 눌러 복사하시라고 따로 드린다 */
    const d = deskPick(S.rows[0].out);
    out.pickTitles = d.titles.length === 2 && d.titles[0] === '고른 제목입니다';
    out.pickMeta   = d.meta === '검색 결과에 뜨는 두 줄입니다.';
    await show(0);
    out.boxUp = /제목·설명/.test($('view').innerHTML) && /고른 제목입니다/.test($('view').innerHTML);
    /* ④ 그림으로 나간 카드가 떠 온 토막은 글에서 <b>한 번만</b> 나온다 */
    const pngs = await artPngs(0);
    const html = md2html(packText(0), true, pngs);
    /* 표를 뺄지 말지는 이제 [21] 한 곳이 답한다 — 표가 하나뿐이면 글자로 남긴다.
       여기서는 <b>표가 살아서 한 번만</b> 나오는 것만 본다 (5번). */
    out.oneTable = (html.match(/<table/g) || []).length === 1 &&
                   (html.match(/겹치는 보장/g) || []).length === 1;
    out.oneQuote = (html.match(/이 한 줄만 크게 걸어/g) || []).length === 0;
    out.imgs = (html.match(/<img /g) || []).length;
    /* ⑤ 그림 없이 부르면 표와 인용이 <b>그대로 남는다</b> — 유일한 사본을 지우지 않는다 */
    const plain = md2html(packText(0), true);
    out.keepTable = (plain.match(/<table/g) || []).length === 1;
    out.keepQuote = /이 한 줄만 크게 걸어/.test(plain);
    return out;
  });
  is(pub.noTitles, '  「제목 후보」가 <b>글에 안 실린다</b> — 독자가 읽을 것이 아니다');
  is(pub.noMeta && pub.noStood && pub.noLabel,
     '  메타 설명·딛고 선 것·「본문」 딱지도 안 실린다');
  is(pub.keptBody && pub.keptTag, '  진짜 글과 해시태그는 <b>그대로</b> 남는다 — 걷어 내다 본문을 먹지 않는다');
  is(pub.keptLaw && pub.keptWho, '  준법 문구와 글쓴이도 그대로 남는다');
  is(pub.pickTitles && pub.pickMeta,
     '  <b>버린 것이 아니다</b> — 제목 후보와 메타 설명을 따로 뽑아 드린다');
  is(pub.boxUp, '  ③ 올리기에 <b>«제목·설명» 칸</b>이 서서 눌러 복사하실 수 있다');
  is(pub.oneTable, '  하나뿐인 표는 글에 <b>한 번</b> 남는다 — 뺄지 말지는 [21] 이 답한다');
  is(pub.oneQuote, '  강조 한 줄도 마찬가지다 — 글로 한 번, 그림으로 또 한 번이 아니다');
  is(pub.imgs === 2, '  그 자리에 그림 두 장이 대신 선다 (' + pub.imgs + '장)');
  is(pub.keepTable && pub.keepQuote,
     '  <b>그림을 못 만들었으면 그대로 둔다</b> — 하나뿐인 사본을 지우지 않는다');
  is(/…/.test(String(ART_SRC.match(/function clip\([\s\S]{0,300}/) || '')),
     '  카드 글자가 넘치면 <b>말줄임</b>을 붙여 자른다 — 문장이 끊긴 채 안 나간다');

  /* 단추가 멀쩡해 보이는데 클립보드에는 아직 아까 것이 든 순간이 있으면,
     그 틈에 편집기로 넘어가 Ctrl+V 를 치신다. 실제로 그 자리에서 빈손으로 왔다. */
  const wait = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.rows = [{ ymd:ymd(0), when:'1/1', kind:'ours', seed:{kind:'ours',title:'x',src:'메뉴'},
      out:'## 본문\n글입니다. 보장 내용은 심사 결과에 따릅니다.\n', guard:null, up:false }];
    S.rows[0].guard = { ok:true, hits:[], miss:[], holes:[], noart:[] };
    await show(0);
    const b = document.getElementById('cpBtn');
    out.hasBtn = !!b;
    if (!b) return out;
    /* 클립보드가 <b>아직 안 실린</b> 동안 단추가 어떤 꼴인지 본다 */
    let mid = null, done = false;
    window.ClipboardItem = function(o){ this.o = o; };
    navigator.clipboard.write = () => new Promise(res => setTimeout(() => {
      mid = { disabled: b.disabled, text: b.textContent }; done = true; res();
    }, 300));
    const p = copyRich(0);
    /* copyRich 는 먼저 comply() 를 기다린다 — 그 앞에서 재면 아직 안 잠겨 있다 */
    await new Promise(r => setTimeout(r, 60));
    out.duringDisabled = b.disabled;          /* 굽는 동안 */
    await p;
    out.wrote = done;
    out.atWriteDisabled = mid && mid.disabled; /* 클립보드에 <b>실리는 그 순간</b> */
    out.afterDisabled = b.disabled;            /* 다 끝난 뒤 — 다시 눌러야 하니 풀려야 한다 */
    return out;
  });
  is(wait.hasBtn && wait.duringDisabled, '  그림을 굽는 동안 단추가 잠긴다');
  is(wait.wrote && wait.atWriteDisabled,
     '  <b>클립보드에 다 실릴 때까지</b> 잠겨 있다 — 먼저 풀면 아직 아까 것이 든 채로 붙이신다');
  is(!wait.afterDisabled, '  다 끝나면 다시 눌리게 풀린다');

  console.log('\n[21] 돌려 보고 나온 둘 — 표가 글자로 남는가 · 빠진 카드를 말하는가 (판 X265)');
  const sim = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    localStorage.setItem('apex_intro_guest',
      JSON.stringify({ org:'○○본부', name:'홍길동', title:'사업단장', at:Date.now() }));
    const T1 = '| 구분 | 실손 | 진단비 |\n| --- | --- | --- |\n| 메우는 것 | 쓴 병원비 | 안 들어오는 돈 |\n| 영수증 | 있어야 한다 | 필요 없다 |\n';
    const T2 = '| 칸 | 하는 일 |\n| --- | --- |\n| 병원비 | 쓴 돈을 메움 |\n| 소득공백 | 쉬는 동안 |\n';
    const head = '## 제목 후보\n- 제목입니다\n\n## 본문\n글입니다. 보장 내용은 심사 결과에 따릅니다.\n\n';
    const marks = '[이미지: 비교표 카드 | alt: 표]\n\n[이미지: 한 문장 카드 | alt: 한 줄]\n\n## 해시태그\n#가 #나\n';
    const quote = '> 이 한 줄만 크게 걸어 주십시오\n\n';
    const mk = body => { S.rows = [{ ymd:ymd(0), when:'1/1', kind:'ask',
        seed:{kind:'ask',title:'질문',src:'상담'}, out:body, guard:null, up:false }];
      S.rows[0].guard = guard(S.rows[0].out, 'ask', S.rows[0]); return S.rows[0]; };

    /* ① 표가 하나뿐이면 <b>글자로 남는다</b> — 검색은 그림 속 글자를 못 읽는다 */
    mk(head + quote + T1 + '\n' + marks);
    const pngs1 = await artPngs(0);
    const h1 = md2html(packText(0), true, pngs1);
    out.one_table = (h1.match(/<table/g) || []).length;
    out.one_cells = (h1.match(/영수증/g) || []).length;
    out.one_imgs  = (h1.match(/<img /g) || []).length;
    out.one_quote = /이 한 줄만 크게 걸어/.test(h1);     /* 강조 줄은 그대로 뺀다 */

    /* ② 표가 둘이면 카드가 떠 간 하나만 빠진다 — 같은 표를 두 번 읽히지 않는다 */
    mk(head + quote + T1 + '\n글.\n\n' + T2 + '\n' + marks);
    const pngs2 = await artPngs(0);
    const h2 = md2html(packText(0), true, pngs2);
    out.two_table = (h2.match(/<table/g) || []).length;
    out.two_first = (h2.match(/영수증/g) || []).length;  /* 카드가 떠 간 첫 표 */
    out.two_second = (h2.match(/소득공백/g) || []).length;

    /* ③ 만들 수 있는데 자리가 없는 카드를 <b>이름까지</b> 말한다 */
    const row = mk(head + quote + T1 + '\n' + marks);
    out.orphan = (row.guard.orphan || []).slice();
    out.stillOk = row.guard.ok === true;                 /* 막지는 않는다 */
    await show(0);
    const view = document.getElementById('view').innerHTML;
    out.said = /자리가 없습니다/.test(view) && /질문 카드/.test(view);
    out.counted = /만든 카드 \d+장이 글에 자리가 없습니다/.test(view);
    /* ④ 「글 끝에 자리 넣기」 를 누르면 진짜로 들어가고, 그 카드가 사라진다 */
    const before = (row.guard.orphan || []).length;
    orphanPut(0, '질문 카드');
    out.put = /\[이미지: 질문 카드/.test(S.rows[0].out);
    out.gone = (S.rows[0].guard.orphan || []).length === before - 1;
    out.beforeHash = S.rows[0].out.indexOf('[이미지: 질문 카드') < S.rows[0].out.indexOf('## 해시태그');
    /* ⑤ 자리가 다 있으면 조용하다 — 헛것을 띄우지 않는다 (8번) */
    const all = KINDS['ask'].art.map(id => '[이미지: ' + ART[id].t + ' | alt: x]').join('\n\n');
    mk(head + quote + T1 + '\n' + all + '\n');
    out.quiet = (S.rows[0].guard.orphan || []).length === 0;
    await show(0);
    out.quietView = !/자리가 없습니다/.test(document.getElementById('view').innerHTML);
    /* ⑤-1 <b>못 만드는 카드</b>는 「자리가 없다」고 떠들지 않는다 — 넣을 수가 없다.
       표가 없으면 비교표 카드는 안 그려진다. 그것까지 세면 사장님은 못 넣을 것을
       넣으려 하신다. 헛것을 잡는 점검·화면은 안 잡는 것보다 나쁘다 (8번). */
    mk(head.replace('## 해시태그','## 해시태그') + '글만 있습니다.\n');   /* 표도 인용도 없다 */
    const no = S.rows[0].guard.orphan || [];
    out.noTable = no.indexOf('비교표 카드') < 0;
    out.noQuote = no.indexOf('한 문장 카드') < 0;
    out.stillSome = no.indexOf('8통장 구조도') >= 0;   /* 만들 수 있는 것은 그대로 집어낸다 */
    /* ⑥ 주문서가 그림마다 자리를 시킨다 */
    out.order = /그림마다 하나씩, 빠짐없이/.test(userPrompt(S.rows[0]));
    return out;
  });
  is(sim.one_table === 1 && sim.one_cells >= 1,
     '  표가 <b>하나뿐이면 글자로 남는다</b> — 검색은 그림 속 글자를 못 읽는다 (표 ' + sim.one_table + '개)');
  is(sim.one_imgs >= 2, '  그러면서 카드도 함께 들어간다 (' + sim.one_imgs + '장)');
  is(!sim.one_quote, '  강조 한 줄은 그대로 뺀다 — 한 줄짜리라 바로 밑 카드와 겹쳐 보인다');
  is(sim.two_table === 1 && sim.two_first === 0 && sim.two_second >= 1,
     '  표가 <b>둘이면</b> 카드가 떠 간 하나만 빠진다 — 같은 표를 두 번 안 읽힌다');
  is(sim.orphan.indexOf('질문 카드') >= 0,
     '  만들 수 있는데 자리가 없는 카드를 <b>집어낸다</b> — ' + sim.orphan.join(' · '));
  is(sim.stillOk, '  <b>막지는 않는다</b> — 심의 문제가 아니라 빠뜨림이다 (6번)');
  is(sim.said && sim.counted, '  화면에 <b>몇 장인지와 이름</b>을 적는다');
  is(sim.put && sim.beforeHash, '  «글 끝에 자리 넣기» 가 해시태그 <b>앞</b> 본문에 넣는다');
  is(sim.gone, '  넣고 나면 그 카드가 목록에서 <b>빠진다</b> — 고친 것이 반영된다');
  is(sim.quiet && sim.quietView, '  자리가 다 있으면 <b>조용하다</b> — 헛것을 띄우지 않는다 (8번)');
  is(sim.noTable && sim.noQuote,
     '  <b>못 만드는 카드</b>는 「자리가 없다」고 안 떠든다 — 표가 없으면 비교표 카드도 없다');
  is(sim.stillSome, '  그러면서 만들 수 있는 것은 <b>그대로</b> 집어낸다 — 다 입 다물지 않는다');
  is(sim.order, '  주문서가 <b>그림마다 하나씩</b> 자리를 시킨다 — 다음부터 안 빠진다');
  /* ★ guard(t,kind,row) 의 셋째를 빠뜨리면 <b>빠진 카드 찾기가 조용히 꺼진다.</b>
     실제로 이 글을 돌려 보는 harness 에서 그렇게 꺼져, 화면이 아무 말도 안 했다.
     사람이 다음에 또 빠뜨릴 자리라 소스에서 직접 센다 (5번·8번). */
  const calls = (SRC.match(/[^.\w]guard\s*\(/g) || []).length;
  const bare = (SRC.match(/[^.\w]guard\s*\([^)]*,\s*(?:row\.kind|'[a-z]+'|kind)\s*\)/g) || []);
  is(calls >= 3, '  소스에서 guard( 를 부르는 자리를 찾는다 (' + calls + '군데)');
  is(bare.length === 0,
     '  갈래를 주면서 <b>줄(row)을 빠뜨린 자리가 없다</b> — 빠뜨리면 빠진 카드 찾기가 조용히 꺼진다'
     + (bare.length ? ' — ' + bare[0].trim() : ''));

  console.log('\n[22] 아침에 <b>한 줄 담기</b> 가 뜨는가 · 그 길로 이름이 안 새는가 (판 X299)');
  const AS = fs.readFileSync(path.join(ROOT, 'app/alm-slots.js'), 'utf8');
  const slots = require(path.join(ROOT, 'app/alm-slots.js'));
  const blog = slots.almSlotOf('blog');
  is(!!blog, '  알람 표에 <b>블로그 칸</b>이 있다');
  if (blog) {
    is(blog.h === 8 && blog.on === true, '  아침 ' + blog.h + '시에 <b>켜진 채로</b> 선다 — 사장님이 시키신 것');
    is(blog.cnt === false,
       '  <b>숫자를 안 적는다</b> — 글감은 이 브라우저에만 있어 서버는 담으셨는지 모른다 (1번)');
    is(!/[가-힣]{2,4}(님|씨)/.test(blog.body) && !/\d/.test(blog.body),
       '  글에 <b>이름도 숫자도</b> 없다 — 잠긴 폰 화면에 뜬다 (3번)');
    const hours = slots.ALM_SLOTS.map(x => x.h);
    is(new Set(hours).size === hours.length, '  시각이 <b>서로 안 겹친다</b> (' + hours.join('·') + '시)');
    is(slots.almSlotAt(8) && slots.almSlotAt(8).k === 'blog', '  8시에 물으면 이 칸이 나온다');
  }
  is(!/오늘 블로그에 쓸 한 줄/.test(SRC) && !/오늘 블로그에 쓸 한 줄/.test(fs.readFileSync(path.join(ROOT,'app/index.html'),'utf8')),
     '  그 글을 <b>딴 데 또 적지 않았다</b> — 표 한 곳뿐이다 (5번)');

  const morn = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt();
    /* 적어 넣는 갈래로 세운다 — 뉴스 갈래는 받아 오는 것이라 칸이 안 선다 */
    S.rows[i].kind = 'ask'; S.rows[i].seed = null; S.rows[i].out = ''; paint();
    out.box = !!document.getElementById('mine_today_ask');
    out.said = /오늘 글감이 없습니다/.test(document.getElementById('today').innerHTML);
    /* 칸이 없으면 <b>깨지지 말고</b> 없다고 말한다 — 터진 점검은 빨간불이 아니라
       그냥 안 보이는 것이다 (8번) */
    if (!out.box) { out.stopped = '한 줄 칸(mine_today_ask)이 안 서서 나머지를 못 쟀습니다'; return out; }
    /* ① 한 줄 담으면 <b>그 자리에서</b> 오늘 줄에 붙는다 */
    document.getElementById('mine_today_ask').value = '암 진단비는 얼마가 적당한가요?';
    mineAdd('ask', 'mine_today_ask');
    const r = S.rows[todayAt()];
    out.stuck = !!r.seed && r.seed.title === '암 진단비는 얼마가 적당한가요?';
    out.pool = mine('ask').length;
    out.flipped = /오늘 글감이 <b>있습니다<\/b>/.test(document.getElementById('today').innerHTML);
    out.boxGone = !document.getElementById('mine_today_ask');
    /* ② 뉴스 갈래에는 안 세운다 — 없는 칸을 띄우지 않는다 (8번) */
    S.rows[i].kind = 'econ'; S.rows[i].seed = null; S.rows[i].out = ''; paint();
    out.newsNoBox = !document.getElementById('mine_today_econ');
    /* ③ 이름은 <b>조사가 붙어도</b> 막는다 — 글감은 AI 에게 간다 (3번) */
    S.rows[i].kind = 'ask'; S.rows[i].seed = null; paint();
    const n0 = mine('ask').length;
    const tryAdd = t => { const e = document.getElementById('mine_today_ask');
      if (!e) return false; e.value = t; mineAdd('ask', 'mine_today_ask'); return true; };
    tryAdd('임꺽정님이 물으신 진단비 질문입니다');
    out.blockedParticle = mine('ask').length === n0;
    S.rows[todayAt()].seed = null; paint();
    tryAdd('성춘향씨가 물으신 보장 질문입니다');
    out.blockedSsi = mine('ask').length === n0;
    /* ④ 헛것은 안 막는다 */
    S.rows[todayAt()].seed = null; paint();
    tryAdd('오늘 날씨가 추워 손님이 적었습니다');
    out.notFalse = mine('ask').length === n0 + 1;
    return out;
  });
  is(morn.said && morn.box, '  글감이 없으면 「오늘」 칸에 <b>한 줄 적는 칸</b>이 바로 선다'
     + (morn.stopped ? ' — ' + morn.stopped : ''));
  if (morn.stopped) is(false, '  그래서 [22] 의 나머지를 못 봤습니다 — 위를 먼저 고치십시오');
  is(morn.stuck && morn.pool === 1, '  담으면 <b>그 자리에서</b> 오늘 줄에 붙는다 — 한 번 더 안 누르게');
  is(morn.flipped && morn.boxGone, '  화면이 「있습니다」 로 바뀌고 칸은 <b>사라진다</b>');
  is(morn.newsNoBox, '  <b>뉴스 갈래에는 안 세운다</b> — 받아 오는 것이지 적는 것이 아니다 (8번)');
  is(morn.blockedParticle, '  <b>「임꺽정님이」</b> 처럼 조사가 붙어도 막는다 — 글감은 AI 에게 간다 (3번)');
  is(morn.blockedSsi, '  <b>「성춘향씨가」</b> 도 막는다');
  is(morn.notFalse, '  <b>「날씨가」 「손님이」 는 안 막는다</b> — 헛것은 안 잡는 것보다 나쁘다 (8번)');

  console.log('\n[23] 하나의 이야기로 쓰나 · <b>한 번에</b> 심의를 지나나 (판 X649)');
  const tale = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt();
    if (!KINDS[S.rows[i].kind].mine) S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'질문', src:'상담에서 받은 질문' };
    /* 주문서에는 <b> 가 섞여 있다 — 글자만 보고 잰다 */
    const bare = t => String(t).replace(/<\/?b>/g, '');
    const u = bare(userPrompt(S.rows[i])), sy = bare(sysPrompt());

    /* ① 서론·본론·결론을 <b>시킨다</b> */
    out.intro = /서론\s*—\s*문제를 세우고/.test(u);
    out.body  = /본론\s*—\s*해결책과 보기/.test(u);
    out.end   = /결론\s*—\s*요약하고 움직이게/.test(u);
    out.oneLine = /한 줄기로 읽히게/.test(u);
    out.cta   = /오늘 할 수 있는 한 가지/.test(u) && /「상담 받으세요」 로 닫지 않는다/.test(u);
    /* ② <b>보기를 지어내지 않게</b> 못을 박는다 — 스토리텔링이 지어내기로 새는 자리다 (1번) */
    out.noFake = /보기를 지어내지 않는다/.test(u) && /근거\] 에 그 일이 적혀 있을 때만/.test(u);

    /* ③ 한 번에 통과 — <b>NEED 표의 글자 그대로</b>를 주문서가 준다 */
    out.need = NEED.every(n => sy.indexOf(n.fix) >= 0);
    out.needTrig = NEED.every(n => {
      const first = String(n.when).replace(/^\/|\/[a-z]*$/g,'').split('|')[0];
      return sy.indexOf(first) >= 0; });
    out.needSaid = /글자 그대로 적는다/.test(sy);
    /* ★ 손으로 또 적지 않았나 — 표를 고치면 주문서도 같이 바뀌어야 한다 (5번) */
    out.derived = /needWords\(\)/.test(String(sysPrompt));
    out.rawTag = /<b>/.test(userPrompt(S.rows[i]));   /* 태그를 벗기고 재는 것이 맞는지 */

    /* ④ 주문서대로 쓴 글이 <b>자동 심의를 안 거치고</b> 게이트를 지난다 */
    const asWritten = '## 제목 후보\n- 제목입니다\n\n## 본문\n'
      + '보험료가 궁금하실 겁니다. 보장이 어떻게 되는지도요.\n'
      + NEED[1].fix + '\n\n'
      + '세액공제도 되는지 물으십니다.\n' + NEED[0].fix + '\n';
    const nd = autoNeed(asWritten);
    out.nothingAdded = nd.added.length === 0;        /* 붙일 것이 없다 = 한 번에 통과 */
    out.passes = guard(nd.out, null).ok;
    /* 빠뜨리고 쓰면 여전히 잡는다 — 자를 낮춘 것이 아니다 */
    const sloppy = '## 본문\n보험료가 궁금하실 겁니다. 보장이 어떻게 되는지도요.\n';
    out.stillCatches = autoNeed(sloppy).added.length === 1;
    return out;
  });
  is(tale.intro && tale.body && tale.end,
     '  <b>서론 · 본론 · 결론</b>을 시킨다 — 토막 지식을 늘어놓지 않는다');
  is(tale.oneLine, '  <b>한 줄기</b>로 읽히게 — 뒤 문단이 앞 문단을 받게 시킨다');
  is(tale.rawTag, '  (주문서에 꾸밈 태그가 섞여 있어 <b>글자만</b> 보고 쟀다)');
  is(tale.cta, '  결론은 <b>오늘 할 수 있는 한 가지</b>로 닫는다 — 「상담 받으세요」 로 안 닫는다');
  is(tale.noFake,
     '  ★ <b>보기를 지어내지 않게</b> 못을 박았다 — 스토리텔링이 지어내기로 새는 자리다 (1번)');
  is(tale.need && tale.needTrig && tale.needSaid,
     '  빠지면 막히는 문구를 <b>글자 그대로</b> 알려 준다 — 비슷한 말로 쓰면 못 알아본다');
  is(tale.derived, '  그 문구를 <b>NEED 표에서 뽑는다</b> — 손으로 또 적으면 표를 고쳐도 주문서는 옛말을 한다 (5번)');
  is(tale.nothingAdded && tale.passes,
     '  주문서대로 쓴 글은 <b>자동 심의가 붙일 것이 없다</b> — 한 번에 지나간다');
  is(tale.stillCatches, '  빠뜨리고 쓰면 <b>여전히 잡는다</b> — 자를 낮춘 것이 아니다 (8번)');

  const say = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt();
    const look = () => { paint(); const h = document.getElementById('today');
      return { txt: h.innerText.replace(/\s+/g,' '), box: !!h.querySelector('input[id^=mine_today_]') }; };
    /* 뉴스 갈래 — <b>받는</b> 날이라고 말한다 */
    S.rows[i].kind = 'econ'; S.rows[i].seed = null; S.rows[i].out = '';
    const n = look();
    out.newsGet  = /뉴스를 받으면/.test(n.txt) && /뉴스 받으러 가기/.test(n.txt);
    out.newsNoWrite = !/한 줄만 적어 주시면/.test(n.txt) && !/글감 적으러 가기/.test(n.txt);
    out.newsNoBox = !n.box;
    /* 적는 갈래 — <b>적는</b> 날이라고 말한다 */
    S.rows[i].kind = 'ask'; S.rows[i].seed = null; S.rows[i].out = '';
    const w = look();
    out.writeSay = /한 줄만 적어 주시면/.test(w.txt) && /글감 적으러 가기/.test(w.txt);
    out.writeNoGet = !/뉴스를 받으면/.test(w.txt);
    out.writeBox = w.box;
    return out;
  });
  is(say.newsGet && say.newsNoWrite,
     '  <b>뉴스 날</b>에는 「받으면」 · 「뉴스 받으러 가기」 라고만 한다 — 적으라고 안 한다');
  is(say.newsNoBox, '  뉴스 날에는 한 줄 칸도 안 세운다');
  is(say.writeSay && say.writeNoGet && say.writeBox,
     '  <b>적는 날</b>에는 「적어 주시면」 · 「글감 적으러 가기」 · 한 줄 칸');

  console.log('\n[24] 네이버에서 겪어 보신 규칙 — 내돈내산 · 올리는 법 · 체류시간 (판 X648)');
  const nav = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    /* ① 「내돈내산」 은 게이트가 막는다 — 체험단으로 찍히면 글이 안 올라온다 */
    const hit = t => guard(t, null).hits.map(h => h.w);
    out.ban1 = hit('내돈내산으로 먹어 봤습니다').length > 0;
    out.ban2 = hit('내 돈 내산 후기입니다').length > 0;
    out.ban3 = hit('체험단으로 받았습니다').length > 0;
    out.ban4 = hit('협찬 받아 썼습니다').length > 0;
    out.banWhy = /체험단/.test((guard('내돈내산 후기', null).hits[0] || {}).why || '');
    /* 헛것은 안 잡는다 — 「내 돈으로 샀습니다」 는 멀쩡한 말이다 */
    out.notFalse = hit('제 돈으로 직접 사서 써 봤습니다').length === 0
                && hit('내산 공원에 다녀왔습니다').length === 0;
    /* 주문서도 그 말을 쓰지 말라고 시킨다 — 게이트에서 막히기 전에 */
    S.perweek = 7; plan();
    const i = todayAt(); if (!KINDS[S.rows[i].kind].mine) S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'질문', src:'상담' };
    out.order = /내\s*돈\s*내\s*산/.test(sysPrompt());

    /* ② 올리는 법 — 끌어다 놓지 말고 올리기 · GIF · 스티커/링크/장소 */
    S.rows[i].out = '## 본문\n글입니다. 보장 내용은 심사 결과에 따릅니다.\n';
    S.rows[i].guard = guard(S.rows[i].out, S.rows[i].kind, S.rows[i]);
    await show(i);
    const v = document.getElementById('view').innerText;
    out.upload = /끌어다 놓지 말고/.test(v) && /«사진» 단추/.test(v);
    out.gif    = /동영상은 이제 안 올라갑니다/.test(v) && /GIF/.test(v);
    out.three  = /스티커/.test(v) && /링크/.test(v) && /장소/.test(v);
    out.mine   = /「내돈내산」 은 쓰지 않습니다/.test(v);
    out.whose  = /사장님 2026-11-20/.test(v);   /* 우리가 확인한 것이 아니라고 밝힌다 (1번) */

    /* ③ 체류시간 — 2분 30초 기준, 그리고 <b>가정이라고 밝힌다</b> */
    const long = '## 본문\n' + '가'.repeat(2000) + '\n보장 내용은 심사 결과에 따릅니다.\n';
    S.rows[i].out = long; S.rows[i].guard = guard(long, S.rows[i].kind, S.rows[i]);
    await show(i);
    const vl = document.getElementById('view').innerText;
    out.stayShown = /다 읽는 데/.test(vl);
    out.stayGoal  = /2분 30초/.test(vl);
    out.stayGuess = /예상입니다/.test(vl) && /우리가 가정한/.test(vl);
    out.stayReal  = /진짜 체류시간은 네이버 통계/.test(vl);
    out.longOk    = /를 넘습니다/.test(vl);
    S.rows[i].out = '## 본문\n짧습니다. 보장 내용은 심사 결과에 따릅니다.\n';
    S.rows[i].guard = guard(S.rows[i].out, S.rows[i].kind, S.rows[i]);
    await show(i);
    const vs = document.getElementById('view').innerText;
    out.shortNo  = /에 모자랍니다/.test(vs);
    out.shortHow = /소제목을 하나 더/.test(vs);
    /* ★ <b>읽기 속도를 낮추면 짧은 글도 훌륭해 보입니다.</b> 되돌림에서 분당 500→60자로
       낮춰 봤더니 아무 자도 안 울었습니다 — 가장 쉬운 속임수에 알람이 없던 것입니다 (8번).
       가정을 숫자로 못 박습니다. 바꾸려면 이 줄을 고치게 되고, 고치는 손이 까닭을 적게 됩니다. */
    out.cpm = READ_CPM; out.pic = READ_PIC; out.goal = STAY_GOOD;
    /* 셈이 손으로 푼 값과 같은가 — <b>packText</b> 를 재므로 준법 문구·글쓴이도 글자에 든다.
       2,000자만 넣고 2,000자로 기대하면 그 꼬리를 빼먹는다 (처음에 그렇게 틀렸다). */
    S.rows[i].out = '## 본문\n' + '가'.repeat(2000) + '\n';
    const seen = stayOf(i);
    out.calc = seen.sec;
    out.hand = Math.round(seen.ch / READ_CPM * 60 + seen.pics * READ_PIC);
    out.tail = seen.ch > 2000;     /* 꼬리가 실제로 들어 있나 */
    return out;
  });
  is(nav.ban1 && nav.ban2 && nav.ban3 && nav.ban4,
     '  <b>「내돈내산」 · 체험단 · 협찬</b>을 게이트가 막는다 (사장님: 어떤 일이 있어도 쓰지 않는다)');
  is(nav.banWhy, '  왜 막는지 <b>체험단으로 찍힌다</b>고 적는다 — 심의가 아니라 네이버 쪽 이유다');
  is(nav.notFalse, '  <b>「제 돈으로 직접 사서」 는 안 막는다</b> — 헛것은 안 잡는 것보다 나쁘다 (8번)');
  is(nav.order, '  주문서도 그 말을 쓰지 말라고 시킨다 — 게이트에서 막히기 전에');
  is(nav.upload, '  <b>끌어다 놓지 말고 «사진» 단추로</b> 올리라고 적는다');
  is(nav.gif, '  <b>동영상 대신 GIF</b> 라고 적는다');
  is(nav.three, '  <b>스티커 · 링크 · 장소</b> 셋을 챙기라고 적는다');
  is(nav.mine, '  「내돈내산」 을 쓰지 말라고 그 자리에서도 적는다');
  is(nav.whose, '  <b>누가 일러 준 것인지</b> 밝힌다 — 우리가 확인한 것이 아니다 (1번)');
  is(nav.stayShown && nav.stayGoal, '  <b>다 읽는 데 걸리는 시간</b>과 기준 2분 30초를 보여 준다');
  is(nav.stayGuess && nav.stayReal,
     '  ★ <b>예상이라고 밝힌다</b> — 읽기 속도는 우리 가정이고, 진짜 체류시간은 네이버에 있다 (1번)');
  is(nav.longOk && nav.shortNo, '  긴 글은 넘는다고, 짧은 글은 모자란다고 가른다');
  is(nav.shortHow, '  모자라면 <b>무엇을 하면 되는지</b> 적는다');
  is(nav.cpm === 500 && nav.pic === 4 && nav.goal === 150,
     '  ★ 가정을 <b>숫자로 못 박는다</b> — 분당 ' + nav.cpm + '자 · 그림 ' + nav.pic + '초 · 기준 ' + nav.goal + '초. '
     + '낮추면 짧은 글도 훌륭해 보인다 (8번)');
  is(nav.calc === nav.hand && nav.tail,
     '  셈이 손으로 푼 값과 같다 — ' + nav.calc + '초 (준법 문구·글쓴이까지 센 글자로 셈)');

  console.log('\n[25] 겪은 이야기 서랍 — 담은 것만 보기로 나가나 · 이름은 안 새나 (판 X695)');
  /* 담는 자가 <b>하나</b>여야 한다 — 서랍이 둘인데 이름 검사가 하나에만 붙으면
     그 길로 실명이 AI 까지 그대로 갑니다 (5번·3번). 글자로 못 박습니다. */
  const body = (nm) => {
    const i = SRC.indexOf('function ' + nm + '(');
    if (i < 0) return '';
    const j = SRC.indexOf('\n}', i);
    return j < 0 ? '' : SRC.slice(i, j);
  };
  const bMine = body('mineAdd'), bExp = body('expAdd'), bOne = body('oneLineBad');
  is(!!bOne && /names\(/.test(bOne), '  이름을 재는 자(<b>oneLineBad</b>)가 있다');
  is(/oneLineBad\(/.test(bMine) && !/names\(/.test(bMine),
     '  글감 담기가 <b>그 자를 부른다</b> — 제 손으로 또 안 센다 (5번)');
  is(/oneLineBad\(/.test(bExp) && !/names\(/.test(bExp),
     '  겪은 이야기 담기도 <b>같은 자를 부른다</b> — 두 벌이 아니다 (5번)');

  const exp = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt();
    S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'질문', src:'상담에서 받은 질문' };
    S.rows[i].out = ''; paint();
    const bare = t => String(t).replace(/<\/?b>/g, '');
    const U = () => bare(userPrompt(S.rows[todayAt()]));

    /* ① 비어 있으면 <b>그 대목이 아예 없다</b> — 없는 경험을 있는 척하지 않는다 (1번) */
    out.box   = !!document.getElementById('expq');
    if (!out.box) { out.stopped = '겪은 이야기 칸(expq)이 안 서서 나머지를 못 쟀습니다'; return out; }
    out.empty = U().indexOf('[우리가 겪은 일') < 0;
    out.emptyLean = U().indexOf('우리가 겪은 일」 을 포함해') < 0;

    /* ② 담으면 주문서의 [근거] 에 <b>그 글자 그대로</b> 실린다 */
    const put = (t, k) => {
      const e = document.getElementById('expq'); if (!e) return false;
      e.value = t;
      const sel = document.getElementById('expk'); if (sel) sel.value = k || '';
      expAdd(); return true;
    };
    put('청구 서류가 반려돼 병원에 두 번 다녀온 일');
    const u1 = U();
    out.rode  = u1.indexOf('청구 서류가 반려돼 병원에 두 번 다녀온 일') >= 0;
    out.inSrc = u1.indexOf('우리가 겪은 일') > u1.indexOf('[근거]')
             && u1.indexOf('우리가 겪은 일') < u1.indexOf('[이 글이 하는 일]');
    out.real  = /실제로 있었던 일/.test(u1);
    out.pick  = /맞는 것이 있으면 한둘만/.test(u1) && /억지로 끼워 넣으면 실패/.test(u1);
    out.noName= /이름.*지어 붙이지 않는다/.test(u1);
    out.notSrc= /딛고 선 것」 에는 옮겨 적지 않는다/.test(u1);
    out.lean  = /우리가 겪은 일」 을 포함해/.test(u1);   /* 본론의 못도 같이 풀어 준다 */

    /* ③ 갈래를 고른 것은 <b>그 갈래 글에만</b> 실린다 */
    put('금리가 내려 저축 상담이 몰린 주', 'econ');
    out.offKind = U().indexOf('금리가 내려 저축 상담이 몰린 주') < 0;
    S.rows[i].kind = 'econ';
    S.rows[i].seed = { kind:'econ', title:'기사', src:'기사 「금리」' }; paint();
    out.onKind  = U().indexOf('금리가 내려 저축 상담이 몰린 주') >= 0;
    S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'질문', src:'상담에서 받은 질문' }; paint();

    /* ④ 많이 담아도 <b>세 개까지</b> — 많이 주면 안 맞는 것까지 끼워 넣는다 */
    const n0 = exps().length;
    for (let j = 0; j < 5; j++) put('서류를 ' + '다'.repeat(j + 1) + ' 챙겨 간 일');
    out.grew = exps().length === n0 + 5;
    out.cap  = expFor('ask').length;
    out.capN = EXP_MAX;
    /* 그 대목만 떼어 센다 — 주문서 다른 데도 「· 」 로 시작하는 줄이 많다 */
    const only = t => {
      const a = t.indexOf('[우리가 겪은 일'), b = t.indexOf('이 중 글에 ');
      return (a < 0 || b < 0) ? '' : t.slice(a, b);
    };
    out.rodeN = (only(U()).match(/^· /gm) || []).length;

    /* ⑤ 이름은 <b>이 길에서도</b> 막는다 — 여기가 새면 AI 로 그대로 간다 (3번) */
    const n1 = exps().length;
    put('임꺽정님이 겪으신 반려 건입니다');
    out.blockName = exps().length === n1;
    put('성춘향씨가 겪으신 반려 건입니다');
    out.blockSsi  = exps().length === n1;
    put('짧다');
    out.blockShort= exps().length === n1;
    /* ⑥ 헛것은 안 막는다 (8번) */
    put('손님이 우산을 두고 가신 일이 있었습니다');
    out.notFalse  = exps().length === n1 + 1;

    /* ⑦ 지우면 주문서에서도 빠진다 — 담은 것만 나간다.
       ★ <b>서랍을 비우고</b> 한 개만 두고 잰다. 가득 찬 서랍에서 지우면 지운 것이
       원래 세 개 밖이라 지운 척만 해도 통과한다 — 처음에 그 헛자를 썼다 (8번). */
    localStorage.removeItem(EXPK); paint();
    put('창구가 닫혀 다음 날 다시 간 일이 있었습니다');
    out.one   = expFor('ask').length === 1 && U().indexOf('창구가 닫혀') >= 0;
    expDel(0);
    out.gone  = U().indexOf('창구가 닫혀') < 0;
    out.goneAll = U().indexOf('[우리가 겪은 일') < 0 && exps().length === 0;
    return out;
  });
  is(exp.box, '  ①-나 칸에 <b>겪은 이야기 적는 자리</b>가 선다'
     + (exp.stopped ? ' — ' + exp.stopped : ''));
  if (exp.stopped) is(false, '  그래서 [25] 의 나머지를 못 봤습니다 — 위를 먼저 고치십시오');
  is(exp.empty && exp.emptyLean, '  ★ <b>비어 있으면 아무것도 안 실어 보낸다</b> — 없는 경험을 있는 척하지 않고, <b>없는 대목을 가리키지도</b> 않는다 (1번)');
  is(exp.rode && exp.inSrc, '  담으면 <b>[근거] 안에</b> 그 글자 그대로 실린다');
  is(exp.real, '  <b>「실제로 있었던 일」</b> 이라고 밝혀 보낸다 — 가정과 가르라고');
  is(exp.pick, '  ★ <b>맞는 것이 없으면 쓰지 말라</b>고 시킨다 — 억지로 끼우면 그것도 지어낸 글이다 (1번)');
  is(exp.noName, '  <b>이름을 지어 붙이지 말라</b>고 시킨다 — 서랍에는 이름이 없다 (3번)');
  is(exp.notSrc, '  <b>「딛고 선 것」 에는 옮기지 말라</b>고 시킨다 — 출처가 아니라 우리 경험이다');
  is(exp.lean, '  본론의 <b>「지어내지 마라」 가 이것을 가리킨다</b> — 막기만 하지 않는다');
  is(exp.offKind && exp.onKind, '  갈래를 고른 이야기는 <b>그 갈래 글에만</b> 실린다');
  is(exp.grew && exp.cap === exp.capN && exp.rodeN === exp.capN,
     '  많이 담아도 <b>' + exp.capN + '개까지</b>만 실어 보낸다 (지금 ' + exp.rodeN + '개)');
  is(exp.blockName, '  <b>「임꺽정님이」</b> 는 안 담긴다 — 이 서랍은 AI 로 나가는 길이다 (3번)');
  is(exp.blockSsi, '  <b>「성춘향씨가」</b> 도 안 담긴다');
  is(exp.blockShort, '  너무 짧은 것도 안 담긴다');
  is(exp.notFalse, '  <b>「손님이 우산을」</b> 은 담긴다 — 헛것은 안 잡는 것보다 나쁘다 (8번)');
  is(exp.one, '  서랍에 하나만 두면 <b>그 하나가</b> 실린다');
  is(exp.gone && exp.goneAll,
     '  지우면 주문서에서도 <b>빠진다</b> — 마지막 하나를 지우면 그 대목째 사라진다');

  console.log('\n[26] GEO — 표 · 리스트 · <b>자주 묻는 것</b> 을 시키나 · Q&A 글자가 안 빠지나 (판 X646)');
  /* 어느 갈래에 시키나를 아는 곳이 <b>하나</b>인가 (5번) */
  is((SRC.match(/const GEOKIND\s*=/g) || []).length === 1, '  <b>GEOKIND</b> 표가 한 곳뿐이다 (5번)');
  const bGeo = (() => { const i = SRC.indexOf('function geoOf('); const j = SRC.indexOf('\n}', i);
                        return i < 0 ? '' : SRC.slice(i, j); })();
  is(/tableCount\(/.test(bGeo) && /pickQna\(/.test(bGeo),
     '  눈금이 <b>떠 오는 자에게 묻는다</b> — tableCount · pickQna (따로 세면 한 물음에 두 답 · 5번)');

  const geo = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt();
    const bare = t => String(t).replace(/<\/?b>/g, '');
    const set = (k, seed) => { S.rows[i].kind = k; S.rows[i].seed = seed; S.rows[i].out = ''; };

    /* ① 주문서가 셋을 시킨다 — 다만 <b>갈래를 가려서</b> */
    set('ask', { kind:'ask', title:'질문', src:'상담에서 받은 질문' });
    const u = bare(userPrompt(S.rows[i]));
    out.tbl  = /비교표를 반드시 하나/.test(u);
    out.list = /「- 」 로 시작하는 줄/.test(u) && /문단으로 풀어 쓰면 집어 갈 수 없다/.test(u);
    out.qna  = /## 자주 묻는 것/.test(u) && /묻고 답하는 짝 셋/.test(u);
    out.half = /Q 만 적고 답을 비우지 않는다/.test(u);
    out.safe = /근거\] 에 없는 숫자·한도·나이·개월 수를 적지 않는다/.test(u)
            && /요건 충족 시/.test(u) && /심사 결과에 따릅니다/.test(u);
    /* ★ 「오늘 있었던 일」 은 <b>짧게 끝내라</b>고 시킨 갈래다 — 여기에 Q&A 를
       시키면 채우려고 지어낸다. 막아 둔 그 자리로 되돌아간다 (1번). */
    set('day', { kind:'day', title:'오늘 있었던 일', src:'오늘 있었던 일 — 적어 두신 것' });
    out.dayNo = !/## 자주 묻는 것/.test(bare(userPrompt(S.rows[i])));
    set('culture', { kind:'culture', title:'문화', src:'우리 문화 — 적어 두신 것' });
    out.cultNo = !/## 자주 묻는 것/.test(bare(userPrompt(S.rows[i])));

    /* ② 짝만 센다 — 답 없는 Q 도, 토막 밖 Q 도 안 센다 */
    const QA = '\n## 자주 묻는 것\n'
      + '**Q. 서류가 반려되면 다시 해야 하나요?**\nA. 모자란 것만 더 내시면 됩니다.\n'
      + '**Q. 진단비와 통원비를 같이 받나요?**\nA. 담보에 따라 다릅니다. 보장 내용은 심사 결과에 따릅니다.\n'
      + '**Q. 답이 없는 물음입니다?**\n'
      + '\n## 마무리\nQ. 토막 밖 물음입니다?\nA. 이것은 안 세야 합니다.\n';
    out.pairs = pickQna({ out:'## 본문\n글\n' + QA }).length;
    out.pairQ = (pickQna({ out:'## 본문\n글\n' + QA })[0] || {}).q;
    out.none  = pickQna({ out:'## 본문\n자주 묻는 것이 없는 글입니다.\n' }).length;
    /* ★ 머리글 없이 본문에 Q·A 꼴이 섞여 있는 글 — 그것은 <b>자주 묻는 것 토막이 아니다</b>.
       머리글 요건을 빼 보니 아무 자도 안 울어서 이 자를 더했습니다 (8번). */
    out.noHead = pickQna({ out:'## 본문\nQ. 이건 본문 속 물음입니다?\nA. 본문 속 답입니다.\n' }).length;

    /* ③ 카드 — 그려지나 · 없으면 못 그린다고 하나 */
    set('ask', { kind:'ask', title:'질문', src:'상담에서 받은 질문' });
    S.rows[i].out = '## 본문\n글입니다.\n' + QA;
    const r = build('qna', S.rows[i]);
    out.card = !r.err && r.h > 300 && /서류가 반려되면/.test(r.text);
    out.alt  = !!r.alt && r.alt.indexOf('서류가 반려되면') >= 0;
    S.rows[i].out = '## 본문\n자주 묻는 것이 없는 글입니다.\n';
    const r2 = build('qna', S.rows[i]);
    out.noCard = !!r2.err && /묻기만 하고 답이 없으면 안 그립니다/.test(r2.err);
    out.inArt = ['econ','news','ask','ours'].every(k => KINDS[k].art.indexOf('qna') >= 0)
             && ['day','culture','growth'].every(k => KINDS[k].art.indexOf('qna') < 0);

    /* ④ ★★ 카드로 뽑아도 <b>글자가 안 빠진다</b> — 네이버도 AI 도 그림 속 글자는 못 읽는다 */
    const full = '## 본문\n글입니다.\n\n| 가 | 나 |\n|---|---|\n| 하나 | 둘 |\n' + QA;
    out.srcEmpty = artSource('qna', full) === '';
    const cut = cutTaken(full, { '자주 묻는 것 카드':'x', '비교표 카드':'x' });
    out.kept = /서류가 반려되면/.test(cut) && /모자란 것만 더 내시면/.test(cut);

    /* ⑤ 눈금 — 세고, 모자라면 모자란다고 하고, <b>막지는 않는다</b> */
    S.rows[i].out = full;
    S.rows[i].guard = guard(full, 'ask', S.rows[i]);
    const g = geoOf(i);
    out.cnt = [g.tbl, g.qna];
    S.rows[i].out = full.replace(/\n- [^\n]*/g, '') + '\n- 하나\n- 둘\n- 셋\n';
    out.list3 = geoOf(i).list === 3;
    await show(i);
    const v = document.getElementById('view').innerText;
    out.shown = /정리된 글/.test(v) && /셋 다 있습니다/.test(v);
    out.why   = /SEO 가 아니라 GEO/.test(v) && /그림 속 글자는 못 읽습니다/.test(v);
    /* 모자란 글 — 적어 주되 <b>복사 단추는 그대로</b> 선다 */
    const thin = '## 본문\n표도 리스트도 자주 묻는 것도 없습니다. 보장 내용은 심사 결과에 따릅니다.\n';
    S.rows[i].out = thin; S.rows[i].guard = guard(thin, 'ask', S.rows[i]);
    await show(i);
    const v2 = document.getElementById('view').innerText;
    out.thinSay = /모자란 것이 있습니다/.test(v2) && /막지는 않습니다/.test(v2);
    out.thinOk  = S.rows[i].guard.ok === true && !!document.getElementById('cpBtn');
    /* ⑥ 안 재는 갈래에는 <b>아예 안 세운다</b> — 없는 눈금을 띄우지 않는다 (8번) */
    S.rows[i].kind = 'day';
    S.rows[i].seed = { kind:'day', title:'오늘 있었던 일', src:'오늘 있었던 일' };
    S.rows[i].out = thin; S.rows[i].guard = guard(thin, 'day', S.rows[i]);
    await show(i);
    out.dayNoBox = !/정리된 글/.test(document.getElementById('view').innerText);
    return out;
  });
  is(geo.tbl && geo.list, '  주문서가 <b>표</b>와 <b>「- 」 리스트</b>를 시킨다');
  is(geo.qna, '  주문서가 <b>「## 자주 묻는 것」 짝 셋</b>을 시킨다 — 꼴까지 적어 준다');
  is(geo.half, '  <b>Q 만 적고 답을 비우지 말라</b>고 시킨다 — 반쪽은 사람도 AI 도 못 읽는다');
  is(geo.safe, '  ★ 답에 <b>근거 없는 숫자·한도·나이를 적지 말라</b>고, 세금은 「요건 충족 시」 로 시킨다 (1번·2번)');
  is(geo.dayNo && geo.cultNo,
     '  ★ <b>「오늘 있었던 일」·문화 갈래에는 안 시킨다</b> — 짧게 끝내라고 시킨 글에 Q&A 를 붙이면 채우려고 지어낸다 (1번)');
  is(geo.pairs === 2 && /서류가 반려되면/.test(geo.pairQ || ''),
     '  <b>묻고 답한 짝만</b> 센다 — 답 없는 Q 도, 토막 밖 Q 도 안 센다 (' + geo.pairs + '짝)');
  is(geo.none === 0, '  자주 묻는 것이 없으면 <b>0짝</b> — 아무 문장이나 Q 로 읽지 않는다 (8번)');
  is(geo.noHead === 0,
     '  ★ <b>「## 자주 묻는 것」 머리글이 있어야</b> 센다 — 본문에 섞인 Q·A 꼴은 그 토막이 아니다 (8번)');
  is(geo.card && geo.alt, '  카드가 <b>그려지고</b> 대체텍스트에 물음이 들어간다');
  is(geo.noCard, '  짝이 없으면 <b>왜 못 그리는지</b> 적는다 — 빈 카드를 내놓지 않는다');
  is(geo.inArt, '  Q&A 카드가 <b>네 갈래에만</b> 붙어 있다 (econ·news·ask·ours)');
  is(geo.srcEmpty && geo.kept,
     '  ★★ 카드로 뽑아도 <b>글자는 그대로 남는다</b> — 네이버도 AI 도 그림 속 글자는 못 읽는다 (GEO)');
  is(geo.cnt[0] === 1 && geo.cnt[1] === 2 && geo.list3,
     '  눈금이 표 ' + geo.cnt[0] + '개 · 짝 ' + geo.cnt[1] + '개 · 리스트 3줄을 <b>맞게</b> 센다');
  is(geo.shown && geo.why, '  화면에 <b>셋을 나란히</b> 적고 왜 그러는지도 적는다');
  is(geo.thinSay && geo.thinOk,
     '  ★ 모자라면 모자란다고 적되 <b>막지는 않는다</b> — 심의가 아니라 모양이다 (6번·복사 단추가 그대로 선다)');
  is(geo.dayNoBox, '  <b>안 재는 갈래에는 눈금을 안 세운다</b> — 없는 자를 띄우지 않는다 (8번)');

  console.log('\n[27] 카드가 <b>읽히나</b> — 잘리지 않나 · 겹치지 않나 · 휑하지 않나 (판 X653)');
  const crd = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt(); S.rows[i].kind = 'ask';
    const LONGH = '실손과 진단비를 섞어 생각하면 또 한 번 어긋납니다';
    S.rows[i].seed = { kind:'ask', title:'짧은 질문인가요?', src:'상담에서 받은 질문' };
    S.rows[i].out = '## 제목 후보 5개\n- 짧은 제목\n## 본문\n글\n## ' + LONGH + '\n글입니다.\n## 둘째\n글입니다.\n';

    /* ① 목차 — <b>「…」 로 자르지 않는다.</b> 자르면 무슨 소제목인지 못 읽는다 */
    const t = build('toc', S.rows[i]);
    out.tocCut   = /…|\.\.\./.test(t.svg);
    out.tocLines = (t.svg.match(/<tspan/g) || []).length;   /* 머리글 1 + 소제목 줄들 */
    out.tocWhole = LONGH.replace(/\s/g, '').split('').every(ch => t.svg.indexOf(ch) >= 0);
    /* 소제목 둘 중 하나가 두 줄이다 — 둘 다 한 줄이었을 때의 키(418)보다 커야 한다 */
    out.tocGrew  = t.h > 190 + (76 + 20) * 2 + 36;

    /* ② 질문 카드 — <b>짧은 질문은 크게</b>, 긴 질문은 작게. 자리를 못 박지 않는다 */
    const sizeOf = svg => Math.max.apply(null,
      (svg.match(/font-size="(\d+)"/g) || []).map(x => +x.replace(/\D/g, '')));
    const shortQ = build('ask', S.rows[i]);
    S.rows[i].seed = { kind:'ask', title:'실손보험을 청구했는데 생각했던 금액보다 훨씬 적게 들어왔습니다 왜 이런 일이 생기나요?', src:'x' };
    const longQ = build('ask', S.rows[i]);
    out.askBig   = sizeOf(shortQ.svg);
    out.askSmall = sizeOf(longQ.svg);
    out.askSameH = shortQ.h === longQ.h && shortQ.h === 630;   /* 썸네일 결은 그대로 (세미나 15) */
    /* 글 덩어리가 <b>가운데</b>에 오나 — 「300보다 아래」 로 재니 위에 못 박아도
       310 이 나와 <b>안 울었습니다</b>(8번). 그래서 <b>짧은 질문과 긴 질문을 견줍니다</b> —
       가운데로 모으면 짧은 쪽이 더 아래에서 시작하고, 못 박으면 둘이 같습니다.
       ⚠ y 는 소수점이 붙는다(315.12) — \d+ 로만 재면 0 이 되어 헛 빨간불이 켜진다. */
    /* ⚠⚠ <b>글줄의 y 로 재면 안 됩니다.</b> 글자 크기가 달라져서, 위에 못 박아도
       짧은 쪽 y 가 긴 쪽보다 아래로 나옵니다 — 되돌림에서 그래서 안 울었습니다.
       <b>그림이 앉은 자리</b>(top)를 바로 잽니다 — PIC.ask 의 옅은 동그라미 cy = top + 48. */
    const topOf = svg => { const m = svg.match(/<circle cx="160" cy="([\d.]+)"[^>]*opacity="\.14"/);
      return m ? Math.round(+m[1] - 48) : 0; };
    S.rows[i].seed = { kind:'ask', title:'왜 적게 나왔나요?', src:'x' };
    const tinyQ = build('ask', S.rows[i]);
    out.askTopTiny  = topOf(tinyQ.svg);
    out.askTopLong  = topOf(longQ.svg);

    /* ③ 대표 이미지 — <b>긴 제목이 사람 그림 위로 안 올라탄다</b> */
    S.rows[i].out = '## 제목 후보 5개\n- 실손보험 청구액이 생각보다 적게 들어왔을 때 지급내역서에서 확인해야 하는 세 가지 자리와 순서\n## 본문\n글\n';
    const cv = build('cover', S.rows[i]);
    out.cvH = cv.h;
    out.cvWide = (() => {              /* 가장 긴 줄의 오른쪽 끝이 그림 기둥을 안 넘나 */
      const sz = +(cv.svg.match(/font-size="(\d+)"[^>]*font-weight="800"/) || [0, 0])[1];
      const ls = (cv.svg.match(/<tspan x="112"[^>]*>([^<]*)<\/tspan>/g) || [])
        .map(x => x.replace(/<[^>]*>/g, ''));
      const mx = Math.max.apply(null, ls.map(l => l.length)) || 0;
      return { sz, mx, right: Math.round(112 + mx * sz * 1.02) };
    })();
    return out;
  });
  is(!crd.tocCut, '  목차가 <b>「…」 로 안 자른다</b> — 잘리면 무슨 소제목인지 못 읽는다');
  is(crd.tocWhole, '  긴 소제목이 <b>글자 하나 안 빠지고</b> 들어간다');
  is(crd.tocGrew && crd.tocLines === 4,
     '  두 줄짜리가 있으면 <b>칸이 커진다</b> — 머리글 1 + 두 줄 + 한 줄 = ' + crd.tocLines + '줄');
  is(crd.askBig > crd.askSmall,
     '  질문 카드가 <b>짧으면 크게 · 길면 작게</b> 선다 — ' + crd.askBig + 'px / ' + crd.askSmall + 'px');
  is(crd.askSameH, '  그래도 <b>키는 1200×630 그대로</b> — 썸네일 결이 들쭉날쭉하면 안 된다 (세미나 15)');
  is(crd.askTopTiny >= 150 && crd.askTopTiny > crd.askTopLong,
     '  짧은 질문이 <b>가운데로 모인다</b> — 한 줄짜리가 ' + crd.askTopTiny + 'px 에서 시작한다 ' +
     '(위에 못 박으면 116px · 긴 질문은 ' + crd.askTopLong + 'px)');
  is(crd.cvH === 630, '  대표 이미지는 <b>1200×630 고정</b> — 썸네일 비율을 안 흔든다');
  is(crd.cvWide.right <= 1000,
     '  ★ 긴 제목이 <b>사람 그림 위로 안 올라탄다</b> — 가장 긴 줄 오른쪽 끝 ' + crd.cvWide.right +
     'px (그림 기둥 1000px). 글자를 줄이지 않고 <b>폭</b>을 줄인다');

  console.log('\n[28] 체크 카드 · 표 칸 나누기 (판 X608 · 사장님 「관련 이미지 또는 표를 깔끔하게」)');
  const nine = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt(); S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'질문', src:'상담에서 받은 질문' };
    const MD = '## 본문\n글입니다.\n\n## 혼자서도 지금 해 보실 수 있는 것\n'
      + '- 지급내역서를 열어 청구액과 지급액의 차이를 계산한다\n- 증권을 열어 담보 이름을 적어 둔다\n- 그 줄 번호만 적어 문의한다\n'
      + '\n## 마무리\n글입니다.\n\n## 해시태그\n- #이것은해시태그\n- #이것도해시태그\n';
    S.rows[i].out = MD;

    /* ① 토막 <b>안</b>의 「- 」 만 센다 — 해시태그가 체크 항목으로 둔갑하면 안 된다 */
    const d = pickChecks({ out: MD });
    out.items = d.items.length;
    out.noTag = d.items.every(x => x.indexOf('#') < 0);
    /* ② 머리글이 <b>줄 끝까지</b> 들어간다 — 낱말까지만 집으면 「혼자서도」 로 잘린다 */
    out.head = d.t;
    const r = build('check', S.rows[i]);
    out.card = !r.err && r.svg.indexOf('있는 것') >= 0;
    out.boxes = (r.svg.match(/stroke-width="4"/g) || []).length;   /* 네모 칸 수 */
    /* ③ 없으면 왜 못 그리는지 */
    S.rows[i].out = '## 본문\n문단으로만 풀어 쓴 글입니다.\n';
    const r2 = build('check', S.rows[i]);
    out.noCard = !!r2.err && /문단으로 풀어 쓰면/.test(r2.err);
    /* ④ ★ 글에서 <b>안 뺀다</b> — 리스트도 AI 가 집어 간다 (GEO) */
    out.keep = artSource('check', MD) === '';
    const cut = cutTaken(MD, { '체크 카드':'x' });
    out.kept = /지급내역서를 열어/.test(cut);
    /* ⑤ 일곱 갈래 전부에 붙어 있다 */
    out.all = ORDER.every(k => KINDS[k].art.indexOf('check') >= 0);

    /* ⑥ 표 — 칸을 <b>똑같이 반반</b>으로 자르지 않는다 */
    S.rows[i].out = '## 본문\n\n| 아주아주 긴 왼쪽 칸 이름입니다 | 짧다 |\n|---|---|\n| 역시 아주 긴 글이 들어갑니다 | 둘 |\n';
    const t = build('table', S.rows[i]);
    /* ⚠ x 는 소수점이 붙는다(822.38) — \d+ 로 재면 둘째 칸을 못 읽어 <b>헛 빨간불</b>이
       켜진다. 이 파일에서 소수점에 속은 것이 이번이 세 번째다. */
    const xs = (t.svg.match(/<tspan x="([\d.]+)"/g) || [])
      .map(x => Math.round(+(x.match(/[\d.]+/)[0])));
    const uniq = xs.filter((v, j, a) => a.indexOf(v) === j).sort((a, b) => a - b);
    out.cols = uniq;                      /* [머리글x, 첫칸x, 둘째칸x] */
    out.wide = uniq.length >= 3 && (uniq[2] - uniq[1]) > 600;   /* 첫 칸이 반(568)보다 넓다 */
    out.oneLine = (t.svg.match(/<tspan/g) || []).length === (t.svg.match(/<text/g) || []).length;
    return out;
  });
  is(nine.items === 3 && nine.noTag,
     '  체크 카드가 <b>그 토막의 「- 」 줄만</b> 센다 — 해시태그가 체크 항목으로 안 둔갑한다 (' + nine.items + '개)');
  is(nine.head === '혼자서도 지금 해 보실 수 있는 것',
     '  ★ 머리글을 <b>줄 끝까지</b> 집는다 — 낱말까지만 집으면 「혼자서도」 로 잘린다 (지금 「' + nine.head + '」)');
  is(nine.card && nine.boxes === 3, '  네모 칸이 항목 수만큼 그려진다 (' + nine.boxes + '칸)');
  is(nine.noCard, '  「- 」 줄이 없으면 <b>왜 못 그리는지</b> 적는다 — 문단으로 풀면 못 뽑는다');
  is(nine.keep && nine.kept,
     '  ★ 체크리스트도 <b>글자는 그대로 남는다</b> — 리스트는 AI 가 집어 가는 자리다 (GEO)');
  is(nine.all, '  <b>일곱 갈래 전부</b>에 붙어 있다 — 주문서가 모든 갈래에 이 소제목을 시킨다');
  is(nine.wide,
     '  ★ 표 칸을 <b>글 길이에 맞춰</b> 나눈다 — 반반으로 자르면 긴 칸만 접히고 짧은 칸은 휑하다 (첫 칸 ' +
     ((nine.cols[2] || 0) - (nine.cols[1] || 0)) + 'px)');
  is(nine.oneLine, '  그래서 <b>접히는 줄이 없다</b> — 칸마다 한 줄에 선다');

  console.log('\n[29] 보험 말고 <b>일반 블로그</b>로도 도나 (판 X652 · 사장님 「꼭 보험 뿐만 아니라, 일반 블로그까지 가능하도록」)');
  is((SRC.match(/const MIXES\s*=/g) || []).length === 1, '  한 바퀴 표가 <b>한 곳</b>뿐이다 (5번)');
  is(!/MIX\[/.test(SRC), '  한 바퀴를 <b>mixNow() 에게만</b> 묻는다 — 옛 MIX 를 직접 읽는 자리가 없다');
  const gen = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    /* ① 고르개 — 세 가지가 있고, 고르면 한 바퀴가 바뀐다 */
    out.modes = MIXORDER.slice();
    setMix('일반'); out.genOnly = mixNow().every(k => KINDS[k].g === '일반');
    setMix('보험'); out.insNoGen = mixNow().every(k => KINDS[k].g !== '일반');
    setMix('둘 다'); out.both = mixNow().some(k => KINDS[k].g === '일반')
                            && mixNow().some(k => KINDS[k].g !== '일반');
    out.kept = (() => { setMix('일반'); S.perweek = 7; plan();
      const i = todayAt(); S.rows[i].out = '## 본문\n써 둔 글입니다.\n'; save();
      setMix('보험'); plan();
      return S.rows.some(r => (r.out || '').indexOf('써 둔 글입니다') >= 0); })();

    /* ② ★★ 준법 꼬리글 — <b>빼는 쪽이 위험하다.</b> 둘 다 맞을 때만 뺀다 */
    setMix('일반'); S.perweek = 7; plan();
    const i = todayAt();
    const FOOD = '## 본문\n점심에 줄이 길었습니다. 주차는 공영주차장이 편합니다.\n';
    const INS  = '## 본문\n실손보험 청구는 서류 한 장에서 막힙니다.\n';
    const put = (k, md) => { S.rows[i].kind = k;
      S.rows[i].seed = { kind:k, title:'ㅇ', src:'ㅇ' }; S.rows[i].out = md; return packText(i); };
    const hasTail = t => t.indexOf('상품설명서와 약관을 확인') >= 0
      || /준법 문구를 못 읽었/.test(t);
    out.foodNo  = !hasTail(put('place', FOOD));          /* 맛집 글 — 안 붙는다 */
    out.freeNo  = !hasTail(put('free',  FOOD));
    out.mixYes  = hasTail(put('place',  FOOD + INS));    /* 돈 말이 섞이면 붙는다 */
    out.insYes  = hasTail(put('ask',    FOOD));          /* 보험 갈래는 언제나 붙는다 */
    out.insYes2 = hasTail(put('day',    FOOD));
    /* 낱말 하나만 섞여도 붙나 — 넉넉히 보는지 */
    out.oneWord = hasTail(put('place', '## 본문\n연금 이야기가 한 번 나옵니다.\n'));
    /* ③ 「아직 기본 문구입니다」 도 <b>같은 자에게</b> 묻는다 (5번) */
    S.rows[i].kind = 'place'; S.rows[i].out = FOOD;
    S.rows[i].guard = guard(FOOD, 'place', S.rows[i]); await show(i);
    out.warnNo = !/광고심의필 번호가 비어/.test(document.getElementById('view').innerText);
    S.rows[i].out = FOOD + INS; S.rows[i].guard = guard(S.rows[i].out, 'place', S.rows[i]); await show(i);
    out.warnYes = /광고심의필 번호가 비어/.test(document.getElementById('view').innerText);

    /* ④ 게이트는 <b>그대로 돈다</b> — 체험단 막는 자는 맛집 글에 더 필요하다 */
    out.ban = guard('## 본문\n체험단으로 제공 받아 작성했습니다.\n', 'place', S.rows[i]).hits.length > 0;
    out.noFalse = guard(FOOD, 'place', S.rows[i]).hits.length === 0;
    /* ⑤ 주문서가 <b>보험을 끌어오지 말라</b>고 시킨다 · 지어내지 말라고도 */
    S.rows[i].kind = 'place'; S.rows[i].seed = { kind:'place', title:'○○동 칼국수집', src:'다녀온 곳' };
    const bare = t => String(t).replace(/<\/?b>/g, '');
    const u = bare(userPrompt(S.rows[i]));
    /* ★ <b>두 갈래를 다</b> 잰다. place 만 재다 보니 free 쪽 주문서에서
       「보험을 끌어오지 말라」 를 지워도 아무 자도 안 울었다 (8번). */
    S.rows[i].kind = 'free'; S.rows[i].seed = { kind:'free', title:'연말정산 서류', src:'적어 두신 주제' };
    const uf = bare(userPrompt(S.rows[i]));
    S.rows[i].kind = 'place'; S.rows[i].seed = { kind:'place', title:'○○동 칼국수집', src:'다녀온 곳' };
    out.noIns  = /보험 이야기를 끌어오지 않는다/.test(u) && /보험 이야기를 끌어오지 않는다/.test(uf);
    out.freeNoMake = /지어내지 말고 \[\[확인 필요/.test(uf);
    out.noMake = /맛·가격·메뉴·분위기를 만들어 넣지 않는다/.test(u) && /짧게 끝낸다/.test(u);
    out.park   = /주차와 가는 길/.test(u);
    out.still  = /자주 묻는 것/.test(u) && /「- 」 로 시작하는 줄/.test(u);   /* GEO 는 그대로 */
    out.cards  = KINDS.place.art.length;
    out.noIns2 = ['free','place'].every(k => KINDS[k].art.every(a => ['cover','table','quote','check','qna','toc'].indexOf(a) >= 0));
    return out;
  });
  is(gen.modes.length === 3, '  <b>어떤 블로그</b>를 고르는 자리가 있다 — ' + gen.modes.join(' · '));
  is(gen.genOnly, '  「일반」 을 고르면 한 바퀴에 <b>보험 갈래가 한 편도 없다</b>');
  is(gen.insNoGen, '  「보험」 은 예전 그대로다 — 일반 갈래가 안 섞인다');
  is(gen.both, '  「둘 다」 는 <b>섞어서</b> 세운다');
  is(gen.kept, '  고르개를 바꿔도 <b>써 둔 글은 안 사라진다</b>');
  is(gen.foodNo && gen.freeNo,
     '  ★★ 돈 이야기가 없는 일반 글에는 <b>준법 꼬리글을 안 붙인다</b> — 맛집 글 끝에 보험 약관 이야기는 말이 안 된다');
  is(gen.mixYes && gen.oneWord,
     '  ★★ 보험·돈 말이 <b>한 마디라도</b> 섞이면 붙인다 — 빼는 쪽이 훨씬 위험하다 (1번·2번)');
  is(gen.insYes && gen.insYes2, '  ★★ <b>보험 갈래는 글 내용과 무관하게 언제나</b> 붙인다');
  is(gen.warnNo && gen.warnYes,
     '  「아직 기본 문구입니다」 경고도 <b>같은 자에게</b> 묻는다 — 안 붙는 글에 경고만 뜨지 않는다 (5번)');
  is(gen.ban && gen.noFalse,
     '  게이트는 <b>그대로 돈다</b> — 체험단·협찬은 막고(맛집 글에 더 필요하다) 멀쩡한 글은 안 막는다');
  is(gen.noIns, '  <b>두 갈래 주문서 다</b> 보험 이야기를 끌어오지 말라고 시킨다');
  is(gen.freeNoMake, '  「내가 정한 주제」 도 <b>모르는 수치는 지어내지 말라</b>고 시킨다 (1번)');
  is(gen.noMake, '  ★ <b>맛·가격·메뉴를 지어내지 말고</b> 모자라면 짧게 끝내라고 시킨다 (1번)');
  is(gen.park, '  <b>주차와 가는 길</b>을 적으라고 시킨다 (세미나 8)');
  is(gen.still, '  정리된 글(표·리스트·자주 묻는 것)은 <b>일반 글에서도</b> 그대로 시킨다');
  is(gen.noIns2 && gen.cards === 6,
     '  일반 갈래 카드에 <b>보험 그림이 안 섞인다</b> — 8통장·실손과 정액은 안 붙인다 (' + gen.cards + '장)');

  console.log('\n[30] 열세 단계 뼈대 · <b>사진</b> (판 X696 · 사장님 화이트보드 2026-12-03)');
  is((SRC.match(/const STEPS\s*=/g) || []).length === 1, '  단계표가 <b>한 곳</b>뿐이다 (5번)');
  /* ★★ 고른 사진이 <b>어디에도 저장되면 안 된다</b> — 간판·얼굴·차 번호가 찍힌다 (3번) */
  is(!/localStorage\.setItem\([^)]*PHOTOS|PHOTOS[^\n]*localStorage/.test(SRC),
     '  ★★ 고른 사진을 <b>localStorage 에 안 담는다</b>');
  is(!/JSON\.stringify\(\{rows:[^}]*PHOTOS/.test(SRC) && !/photos:/.test(SRC),
     '  ★★ save() 에도 <b>안 싣는다</b> — 새로 고치면 사라지는 것이 맞다');
  const wb = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    setMix('일반'); S.perweek = 7; plan();
    const i = todayAt();
    const bare = t => String(t).replace(/<\/?b>/g, '');

    /* ① 열세 단계가 다 있고 번호가 1~13 */
    out.n = STEPS.length;
    out.nums = STEPS.map(x => x.n).join(',');
    out.allHow = STEPS.every(x => x.t && x.how);
    /* ② 갈래마다 서는 단계가 다르다 — 보험 글에 「맛 평가」 가 서면 안 된다 */
    out.place = stepsFor('place').length;
    out.ask   = stepsFor('ask').length;
    out.askNoFood = stepsFor('ask').every(x => x.on !== 'place');
    out.placeAll  = stepsFor('place').map(x => x.n).join(',');

    /* ③ 주문서에 실린다 — 화이트보드의 못 세 개가 글자로 */
    S.rows[i].kind = 'place';
    S.rows[i].seed = { kind:'place', title:'○○동 칼국수집', src:'다녀온 곳' };
    const u = bare(userPrompt(S.rows[i]));
    out.rode   = /글 뼈대 — 이 차례를 빠짐없이/.test(u);
    /* ⚠ 전에는 「검색창에 <b>실제로</b> 칠 말」 이라고 <b>글자를 못 박아</b> 두었다.
         판 X789 에서 그 단계를 다시 쓰며 「실제로」 를 빼자 이 자가 울었다 — <b>앱이
         아니라 자가 틀린</b> 것이다 (8번). 지키려던 것은 글자가 아니라
         <b>「검색창에 칠 말로 고르라고 시키는가」</b> 다. 그렇게 넓힌다. */
    out.title  = /검색창에[^.。]{0,24}칠 말/.test(u) && /아무도 안 치는 말/.test(u);
    out.sub    = /제목과 겹치지 않는 말/.test(u);
    out.noBad  = /「맛없다」 는 쓰지 않는다/.test(u);
    out.hours  = /영업시간·브레이크타임·라스트오더/.test(u);
    out.again  = /또 갈 것인지/.test(u);
    out.close  = /오늘 내용이 유익하셨다면 서이추·공감·댓글 부탁드립니다/.test(u);
    out.noNum  = /번호를 글에 적지 않는다/.test(u);
    /* ★ 인사·아이스브레이킹이 <b>한 줄</b>로 묶여 있나 — 안 묶으면 「무른 도입은 실패」 와 부딪힌다 */
    out.short  = /인사[\s\S]{0,120}한 줄/.test(u) && /바로 다음 문단이 장면/.test(u);
    /* ④ 보험 글에는 맛·위치 단계가 안 실린다 */
    S.rows[i].kind = 'ask'; S.rows[i].seed = { kind:'ask', title:'질문', src:'상담' };
    const ua = bare(userPrompt(S.rows[i]));
    out.askClean = !/맛없다/.test(ua) && !/라스트오더/.test(ua) && /글 뼈대/.test(ua);

    /* ⑤ 사진 — 자리를 시키고, 세고, 끼우고, 안 고르면 뺀다 */
    /* ⚠ 전에는 「<b>열 자리 이상</b>」 이라고 글자를 못 박아 두었다. 판 X828 에서 카드
         수를 세고 <b>모자란 만큼만</b> 청하게 바꾸자 이 자가 울었다 — 앱이 아니라 자가
         틀린 것이다. 지키려던 것은 글자가 아니라 <b>「몇 자리인지 수를 말해 주는가」</b>
         이고, 그 수는 picAsk 하나가 안다 (8번 · 5번). */
    out.ask10 = new RegExp(picAsk('ask') + '자리').test(ua) && picAsk('ask') >= 2;
    out.name  = /사진1」 처럼 적으면/.test(ua);
    out.noLazy= /사진으로 때울 수 있다고 <b>글을 줄이지 않는다<\/b>/.test(userPrompt(S.rows[i]));
    S.rows[i].kind = 'place';
    S.rows[i].seed = { kind:'place', title:'칼국수집', src:'다녀온 곳' };
    S.rows[i].out = '## 본문\n글입니다.\n\n[사진: 가게 외부 간판]\n\n[사진: 칼국수 한 그릇]\n';
    out.slots = photoSlots(packText(i));
    out.box   = (() => { S.rows[i].guard = guard(S.rows[i].out, 'place', S.rows[i]); return true; })();
    /* 사진을 손으로 끼워 본다 — 파일 고르기는 바깥 일이라 여기서는 결과만 잰다 */
    Object.keys(PHOTOS).forEach(k => delete PHOTOS[k]);
    out.goneAll = phGone(packText(i), {}).length;
    PHOTOS['가게 외부 간판'] = { u:'data:image/jpeg;base64,AA', w:1280, h:853 };
    out.gone1 = phGone(packText(i), {}).length;
    const seen = md2html(packText(i), false, {});
    const paste = md2html(packText(i), true, {});
    out.screenBox = (seen.match(/사진을 넣으세요/g) || []).length;
    out.pasteBox  = (paste.match(/사진을 넣으세요/g) || []).length;
    out.pasteImg  = (paste.match(/data:image\/jpeg/g) || []).length;
    out.w = PHOTO_W;
    Object.keys(PHOTOS).forEach(k => delete PHOTOS[k]);
    return out;
  });
  is(wb.n === 13 && wb.nums === '1,2,3,4,5,6,7,8,9,10,11,12,13' && wb.allHow,
     '  단계가 <b>열셋</b>이고 저마다 무엇·어떻게가 달려 있다');
  is(wb.place === 13 && wb.ask === 8 && wb.askNoFood,
     '  <b>다녀온 곳은 열셋 전부</b>, 보험 글은 ' + wb.ask + '단계 — 위치·메뉴·맛 평가는 안 선다');
  is(wb.rode && wb.noNum, '  주문서에 <b>차례가 실리고</b>, 번호는 글에 안 적게 시킨다');
  is(wb.title, '  ★ 제목은 <b>검색창에 칠 말</b>로 — 「나만 아는 ○○」 는 막는다');
  is(wb.sub, '  서브제목은 <b>제목과 안 겹치게</b>');
  is(wb.noBad, '  ★ <b>「맛없다」 는 안 쓴다</b> — 사장님 규칙. 안 맞으면 내 입맛으로 적는다');
  is(wb.hours, '  위치에 <b>영업시간·브레이크타임·라스트오더</b>까지 적게 시킨다');
  is(wb.again && wb.close, '  재방문 의사와 <b>「서이추·공감·댓글」</b> 한 줄로 닫는다');
  is(wb.short,
     '  ★ 인사·아이스브레이킹을 <b>한 줄로</b> 묶었다 — 안 묶으면 「무른 도입은 실패」 와 부딪힌다');
  is(wb.askClean, '  보험 글 주문서에는 <b>맛·라스트오더가 안 실린다</b> — 없는 단계를 억지로 안 준다 (8번)');
  is(wb.ask10 && wb.name && wb.noLazy,
     '  사진 자리를 <b>몇 자리인지 수로</b> 시키고, 이름을 「사진1」 로 적지 말라고, 사진으로 글을 줄이지 말라고 시킨다');
  is(wb.slots.length === 2 && wb.slots[0] === '가게 외부 간판',
     '  <b>[사진: …] 자리를 읽어 낸다</b> (' + wb.slots.join(' / ') + ')');
  is(wb.goneAll === 2 && wb.gone1 === 1,
     '  안 고르신 자리를 <b>빠질 자리로 센다</b> — 하나 고르면 하나로 줄어든다');
  is(wb.screenBox === 1 && wb.pasteBox === 0 && wb.pasteImg === 1,
     '  ★★ 화면에는 빈 자리가 서고, <b>붙여넣기에는 고른 사진만</b> 간다 — 「넣으세요」 가 네이버에 붙으면 안 된다');
  /* ⚠ 전에는 <b>1280 이라는 숫자를 못 박아</b> 두었다. 사장님이 2026-12-16 에 1080
       정사각으로 정하시자 이 자가 울었다 — <b>앱이 아니라 자가 틀린</b> 것이다 (8번).
       지키려던 것은 숫자가 아니라 <b>「폰 사진을 그대로 담지 않는가」</b> 다.
       실제로 몇으로 담기는지는 <b>[35] 가 잽니다</b> — 여기서 또 재지 않는다 (5번). */
  is(wb.w > 0 && wb.w <= 1600,
     '  사진을 <b>' + wb.w + 'px 테두리 안</b>으로 줄인다 — 폰 사진 그대로면 클립보드가 터진다');

  console.log('\n[31] 핵심 낱말을 <b>세어만</b> 주나 (판 X698 · 사장님 확인 2026-12-03 「키워드도 맞아」)');
  const kw = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt(); S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'실손보험 청구했는데 일부만 나왔어요?', src:'상담에서 받은 질문' };
    const BODY = '## 본문\n' + '실손 청구는 이렇습니다. '.repeat(11) + '\n보장 내용은 심사 결과에 따릅니다.\n';
    S.rows[i].out = BODY;
    const k = kwOf(i);
    /* ① 조사가 붙은 제목 토막을 <b>실제로 쓰인 꼴</b>로 줄여 센다 */
    /* ⚠ 없는 값을 그냥 읽으면 자가 <b>빨간불 대신 터집니다</b> — 터진 점검은
       알람이 아니라 그냥 안 보이는 것입니다. 되돌림에서 실제로 그랬습니다 (8번). */
    const by = {}; k.list.forEach(x => by[x.w] = x);
    const N = w => (by[w] || {}).n || 0;
    out.found = k.list.length;
    out.ko = N('청구') === 11;
    out.silson = N('실손') === 11;
    out.raw = k.list.every(x => x.n > 0);
    /* ② 센 꼴이 제목 토막과 다르면 <b>어디서 나온 것인지</b> 밝힌다 (1번) */
    out.from = (by['청구'] || {}).from === '청구했는데';
    out.fromKnown = !!by['청구'];
    /* ③ 제목에 없는 말은 안 센다 — 우리가 핵심어를 고르면 그것이 지어낸 것이다 */
    out.noMake = !by['보장'] && !by['심사'];
    /* ④ 그림·사진 자리는 글에서 빼고 센다 */
    S.rows[i].out = BODY + '\n[이미지: 질문 카드 | alt: 실손 청구 실손 청구]\n[사진: 실손 청구 사진]\n';
    const k2 = kwOf(i); const by2 = {}; k2.list.forEach(x => by2[x.w] = x);
    out.skipArt = ((by2['청구'] || {}).n || 0) === 11;
    /* ⑤ 화면에 서고, <b>막지 않는다</b> */
    S.rows[i].out = BODY;
    S.rows[i].guard = guard(BODY, 'ask', S.rows[i]); await show(i);
    const v = document.getElementById('view').innerText;
    out.shown = /핵심 낱말/.test(v) && /청구/.test(v);
    out.say   = /막지 않습니다 — 세어만 드립니다/.test(v);
    out.why   = /억지로 끼워 넣고/.test(v) && /체류시간과 싸웁니다/.test(v);
    out.ok    = S.rows[i].guard.ok === true && !!document.getElementById('cpBtn');
    out.many  = KW_MANY; out.kinds = KW_KINDS;
    /* ⑥ 핵심어가 <b>너무 여러 가지</b>면 그렇다고 적는다 (세미나 20) */
    S.rows[i].seed = { kind:'ask',
      title:'실손 청구 지급 심사 보장 담보 특약 약관 서류 접수 영수증 진단서 처리', src:'x' };
    S.rows[i].out = '## 본문\n실손 청구 지급 심사 보장 담보 특약 약관 서류 접수 영수증 진단서 처리입니다.\n보장 내용은 심사 결과에 따릅니다.\n';
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]); await show(i);
    out.over = kwOf(i).kinds >= KW_KINDS;
    out.overSay = /서로 다른 핵심어가/.test(document.getElementById('view').innerText)
               && /10개를 넘으면/.test(document.getElementById('view').innerText);
    /* ⑦ 주문서는 <b>하나로 좁히라</b>고만 시키고 횟수를 못 박지 않는다 */
    const u = String(userPrompt(S.rows[i])).replace(/<\/?b>/g, '');
    out.order = /핵심 낱말 하나/.test(u) && /자연스럽게 되풀이/.test(u);
    out.noPin = !/10번 이상/.test(u) && /횟수를 채우려고 억지로 끼워 넣지 않는다/.test(u);
    return out;
  });
  is(kw.ko && kw.silson,
     '  ★ 조사가 붙은 제목 토막을 <b>쓰인 꼴로 줄여</b> 센다 — 「청구했는데」 를 그대로 세면 1번이 나온다'
     + (kw.found ? '' : ' ← 낱말을 <b>하나도 못 찾았습니다</b>'));
  is(kw.from && kw.fromKnown, '  센 꼴이 제목과 다르면 <b>어디서 나온 것인지</b> 밝힌다 (1번)');
  is(kw.noMake, '  ★ <b>제목에 없는 말은 안 센다</b> — 우리가 핵심어를 고르면 그것이 지어낸 것이다');
  is(kw.skipArt, '  그림·사진 자리는 <b>빼고</b> 센다 — alt 글자가 본문 수에 섞이면 안 된다');
  is(kw.shown, '  ③ 올리기 칸에 <b>낱말과 횟수</b>가 선다');
  is(kw.say && kw.why && kw.ok,
     '  ★★ <b>막지 않는다 — 세어만 준다.</b> 열 번을 시키면 AI 가 억지로 끼워 넣어 체류시간과 싸운다 (복사 단추가 그대로 선다)');
  is(kw.over && kw.overSay,
     '  핵심어가 <b>' + kw.kinds + '가지를 넘으면</b> 그렇다고 적는다 — 무엇을 노린 글인지 흐려진다 (세미나 20)');
  is(kw.order && kw.noPin,
     '  주문서는 <b>하나로 좁히라</b>고만 시키고 <b>횟수를 못 박지 않는다</b>');

  console.log('\n[32] 준법 문구 표준 — 숫자를 안 적나 · <b>심의필 번호를 안 지어내나</b> (판 X711 · 사장님 2026-12-03)');
  const CJ = CJ0;
  const tail0 = CJ['카드_하단_고정'] || '';
  /* ★★ 법령에 있는 숫자는 <b>한 개도</b> 없어야 한다 — 시행령이 바뀌면 그 줄이
     그대로 거짓이 되고, 고객은 종이에 적힌 숫자를 사실로 믿는다 (1번·2번). */
  const nums = Object.keys(CJ).filter(k => k[0] !== '_' && k !== '발송전_체크리스트')
    .map(k => String(CJ[k]).match(/\d[\d,]*\s*(?:만원|억|원|세|개월|년|%)/g) || [])
    .reduce((a, x) => a.concat(x), []);
  is(nums.length === 0, '  ★★ 준법 문구에 <b>외운 숫자가 한 개도 없다</b> (한도·나이·개월 수 · 2번)'
     + (nums.length ? ' ← ' + nums.join(' · ') : ''));
  is(!CJ['광고심의필'],
     '  ★★ <b>광고심의필 번호를 파일에 안 적었다</b> — 지어 넣으면 받지 않은 심의를 받았다고 말하는 것이다 (1번)');
  is(!/광고\s*심의\s*전\s*초안/.test(tail0),
     '  ★ 「광고 심의 전 초안입니다」 가 <b>글에 안 붙는다</b> — 우리끼리 할 말이지 고객이 읽을 말이 아니다');
  [['상품설명서', '상품설명서와 약관을 확인'], ['심사', '심사 결과에 따릅니다'],
   ['해약환급금', '해약환급금은 납입하신 보험료보다 적거나 없을 수 있습니다'],
   ['기존계약 해지', '기존 보험계약을 해지하고 새 계약'], ['청약철회', '청약을 철회할 수 있으며']]
    .forEach(([t, w]) => is(tail0.indexOf(w) >= 0, '  표준 문구에 <b>' + t + '</b> 가 들어 있다'));
  is(/요건 충족 시/.test(CJ['세제_문구'] || ''), '  세제 문구가 <b>「요건 충족 시」</b> 로 조건을 건다 (2번)');
  is(/원금 손실/.test(CJ['투자상품_문구'] || '') && /원금 손실/.test(CJ['달러보험_문구'] || ''),
     '  투자성·외화 상품은 <b>원금 손실</b>을 말한다');

  const cmp = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt(); S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'실손 청구', src:'상담에서 받은 질문' };
    S.rows[i].out = '## 본문\n실손 청구는 서류에서 막힙니다. 보장 내용은 심사 결과에 따릅니다.\n';
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]);
    /* ① 표준 문구가 <b>실제로 글 끝에</b> 붙는다 */
    const t = packText(i);
    out.rode = t.indexOf('상품설명서와 약관을 확인') >= 0;
    /* ② 걸린 말 표에 안 걸린다 — 제 문구가 제 게이트에 걸리면 안 된다 */
    out.clean = guard(t, 'ask', S.rows[i]).hits.length === 0;
    /* ③ 심의필 번호 — 없으면 <b>안 찍고</b>, 넣으면 찍는다 */
    out.noStamp = !/광고심의필/.test(t);
    out.gam0 = cmpGam();
    await show(i);
    out.warn = /광고심의필 번호가 비어/.test(document.getElementById('view').innerText);
    out.old  = /아직 기본값|견본입니다/.test(document.getElementById('view').innerText);
    out.ok   = S.rows[i].guard.ok === true && !!document.getElementById('cpBtn');
    localStorage.setItem('apex_blog_comply', JSON.stringify(
      Object.assign({}, S.comply, { '광고심의필':'26-1234-5678' })));
    S.comply = null; await comply();
    out.gam1 = cmpGam();
    out.stamp = /광고심의필 26-1234-5678/.test(packText(i));
    await show(i);
    out.warnGone = !/광고심의필 번호가 비어/.test(document.getElementById('view').innerText);
    /* ④ 맛집 글에는 여전히 안 붙는다 (판 X652) */
    S.rows[i].kind = 'place'; S.rows[i].seed = { kind:'place', title:'칼국수집', src:'다녀온 곳' };
    S.rows[i].out = '## 본문\n점심에 줄이 길었습니다.\n';
    out.foodNo = !/상품설명서와 약관을 확인/.test(packText(i));
    return out;
  });
  is(cmp.rode, '  표준 문구가 <b>실제로 글 끝에</b> 붙는다');
  is(cmp.clean, '  ★ 우리 문구가 <b>우리 게이트에 안 걸린다</b> — 제가 만든 말에 제가 막히면 안 된다');
  is(cmp.noStamp && !cmp.gam0, '  ★★ 번호가 없으면 <b>아무것도 안 찍는다</b> — 없는 심의를 적지 않는다 (1번)');
  is(cmp.warn && !cmp.old,
     '  화면이 <b>「번호가 비어 있습니다」</b> 하나만 말한다 — 「문구가 견본입니다」 는 이제 거짓이라 치웠다');
  is(cmp.ok, '  <b>막지는 않는다</b> — 복사 단추는 그대로 선다');
  is(cmp.gam1 === '26-1234-5678' && cmp.stamp && cmp.warnGone,
     '  번호를 넣으면 <b>글 끝에 찍히고</b> 경고가 사라진다');
  is(cmp.foodNo, '  맛집 글에는 여전히 <b>안 붙는다</b> (판 X652)');

  /* ══════════════════════════════════════════════════════════════════
     [33] 제목 — 사장님 쪽지 2026-12-09 「제목은 블로그의 60%」
     ★ 재는 것은 <b>주문서가 그렇게 시키는가</b>와 <b>화면이 어긋남을 짚는가</b>입니다.
       글자꼴·함수 이름이 아니라 <b>눈에 보이는 결과</b>로 잽니다 (8번).
     ══════════════════════════════════════════════════════════════════ */
  console.log('\n[33] 제목 — 메인 1 + 서브 3 · 일반인의 시선 · 본문 일관성 (판 X789)');
  const ttl = await page.evaluate(async () => {
    const out = {}, bare = t => String(t).replace(/<\/?b>/g, '');
    localStorage.clear(); S.comply = null; await comply(); S.perweek = 7; plan();
    const i = todayAt();
    S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'실손 청구 일부지급 이유', src:'상담에서 받은 질문' };
    const u = bare(userPrompt(S.rows[i]));
    /* ① 주문서가 <b>메인 하나 + 서브 셋</b>을 시킨다 */
    out.main  = /메인키워드 하나 \+ 서브키워드 셋/.test(u);
    /* ② <b>조합해도 검색될</b> 제목을 시키고 보기를 들어 준다 */
    out.combo = /둘씩·셋씩 조합/.test(u) && /광주 상무지구/.test(u);
    /* ③ ★ <b>설계사의 시선이 아니라 일반인의 시선</b> — 사장님 말씀 그대로 */
    out.eye   = /설계사의 시선이 아니라 일반인의 시선/.test(u);
    /* ④ <b>제목에 쓴 말은 본문에도</b> 쓰라고 시킨다 */
    out.same  = /제목에 쓴 낱말은 본문에서도/.test(u);
    /* ⑤ 상호명을 서브제목으로 보내는 말은 <b>다녀온 곳에만</b> 선다 —
         보험 글에 「가게 상호명」 이라고 적으면 엉뚱한 주문이 된다 (8번 헛것) */
    out.shopNo = !/가게 상호명은 제목 말고 서브제목에/.test(u);
    S.rows[i].kind = 'place';
    S.rows[i].seed = { kind:'place', title:'칼국수집', src:'다녀온 곳' };
    out.shopYes = /가게 상호명은 제목 말고 서브제목에/.test(bare(userPrompt(S.rows[i])));
    /* ⑥ 제목에만 있고 <b>본문에 없는 말</b>을 화면이 짚는다 */
    S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'실손 청구 일부지급 이유', src:'상담에서 받은 질문' };
    /* ★ 제목 후보 칸 뒤에 <b>빈 줄</b>을 둔다 — pickTitle 이 그것까지 보고서야 이 줄을
         집는다. 빼면 글감 제목으로 떨어져 <b>재려던 글이 아닌 것</b>을 재게 된다. */
    S.rows[i].out = '## 제목 후보 5개\n- 실손보험 청구 일부지급 이유와 지급내역서 보는 법\n\n' +
      '## 본문\n실손보험 청구가 깎이는 자리는 셋입니다. 실손보험 청구에서 자기부담금이 먼저 빠집니다. ' +
      '보장 내용은 심사 결과에 따릅니다.\n';
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]);
    const k = kwOf(i);
    out.titled  = /깎이는/.test('') === false && pickTitle(S.rows[i]) ===
                  '실손보험 청구 일부지급 이유와 지급내역서 보는 법';  /* 재는 것이 그 제목이다 */
    out.counted = (k.list.find(x => x.w === '실손보험') || {}).n === 2;  /* 조사 붙은 꼴도 센다 */
    out.miss    = (k.miss || []).indexOf('일부지급') >= 0;            /* 본문에 없는 말 */
    /* ★ 흔한 말에 꼬리가 붙은 꼴은 <b>안 짚는다</b> — 「이유와」 는 「이유」 다 */
    out.tail    = (k.miss || []).indexOf('이유와') < 0;
    await show(i);
    const seen = document.getElementById('view').innerText;
    out.said = /제목에만 있고 본문에 안 보이는 말/.test(seen) && /일부지급/.test(seen);
    /* ⑦ 맞출 수 있는 글에는 <b>그 줄을 안 세운다</b> — 헛것을 안 잡는다 (8번) */
    S.rows[i].out = '## 제목 후보 5개\n- 실손보험 청구가 깎인 이유\n\n' +
      '## 본문\n실손보험 청구가 깎이는 자리는 셋입니다. 보장은 심사 결과에 따릅니다.\n';
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]);
    await show(i);
    out.quiet = !/제목에만 있고 본문에 안 보이는 말/.test(document.getElementById('view').innerText) &&
                (kwOf(i).miss || []).length === 0;
    /* ★ 좁힌 자리의 증인 — 「깎인」 은 본문의 「깎이는」 과 글자가 안 맞는데도 안 짚는다 */
    out.infl = (kwOf(i).miss || []).indexOf('깎인') < 0;
    /* ⑧ 올리기 전 손검사 — <b>못 하는 둘은 못 한다고</b> 적는다 (1번) */
    out.hand = /맞춤법 검사/.test(seen) && /우리는 못 합니다/.test(seen) &&
               /데이터랩툴즈/.test(seen) && /50~60%/.test(seen);
    /* ⑨ ★ 글자수를 <b>두 번 세지 않는다</b> — ⏱ 칸을 가리킬 뿐이다 (5번) */
    out.once = (seen.match(/글자수세기/g) || []).length <= 1 &&
               /위 ⏱ 칸에/.test(seen);
    /* ⑩ 제목 단계가 <b>걸음표에 서 있다</b> */
    const st = bare(stepsText('place'));
    /* ⚠ 글자가 아니라 <b>뜻</b>으로 잰다 — 「상호명을 서브제목 쪽으로 보내는가」 다 (8번) */
    out.step = /제목 \(글의 60%\)/.test(st) && /상호명[^.]{0,30}서브제목/.test(st) &&
               /서브제목/.test(bare(stepsText('ask'))) &&
               !/상호명/.test(bare(stepsText('ask')));   /* 보험 글에는 상호명 이야기가 없다 */
    return out;
  });
  is(ttl.main,  '  주문서가 <b>메인키워드 하나 + 서브키워드 셋</b>을 시킨다');
  is(ttl.combo, '  <b>둘씩·셋씩 조합해도 검색될</b> 제목을 시키고 보기를 들어 준다');
  is(ttl.eye,   '  ★ <b>「설계사의 시선이 아니라 일반인의 시선」</b> — 사장님 말씀 그대로 선다');
  is(ttl.same,  '  <b>제목에 쓴 낱말은 본문에서도</b> 쓰라고 시킨다');
  is(ttl.shopNo && ttl.shopYes,
     '  ★ 상호명을 서브제목으로 보내는 말은 <b>다녀온 곳에만</b> 선다 — 보험 글에는 안 선다');
  is(ttl.titled,  '  ★ 재는 것이 <b>실제로 올라갈 제목</b>이다 — 글감 제목으로 떨어지지 않는다');
  is(ttl.counted, '  조사 붙은 꼴도 <b>같은 낱말로</b> 센다 (「청구가」 → 「청구」)');
  is(ttl.tail,    '  ★ 흔한 말에 꼬리가 붙은 꼴은 <b>안 짚는다</b> — 「이유와」 는 「이유」 다');
  is(ttl.miss && ttl.said,
     '  ★★ 제목에만 있고 <b>본문에 없는 말</b>을 화면이 짚는다 — 「제목과 본문 일관성」');
  is(ttl.quiet, '  ★ 맞는 글에는 <b>그 줄을 안 세운다</b> — 헛것을 안 잡는다 (8번)');
  is(ttl.infl,  '  ★ <b>「깎인」 을 「깎이는」 과 같게 본다</b> — 꾸밈말을 짚으면 아무도 안 믿는다');
  is(ttl.hand,  '  올리기 전 손검사 — 맞춤법·유사도는 <b>「우리는 못 합니다」</b> 라고 적는다 (1번)');
  is(ttl.once,  '  ★ 글자수를 <b>두 번 세지 않는다</b> — ⏱ 칸을 가리킨다 (5번)');
  is(ttl.step,  '  제목 단계가 <b>걸음표에 서 있다</b>');

  /* ══════════════════════════════════════════════════════════════════
     [34] 그림 열 장 — 세미나 심화 「사진 10장 이상」 (판 X828)
     ★ 카드도 그림이다. 카드 수를 세고 <b>모자란 만큼만</b> 사진을 청한다.
     ══════════════════════════════════════════════════════════════════ */
  console.log('\n[34] 그림 열 장 — 카드 + 사진 (판 X828)');
  const pic = await page.evaluate(async () => {
    const out = {}, bare = t => String(t).replace(/<\/?b>/g, '');
    localStorage.clear(); S.comply = null; await comply(); S.mix = '둘 다'; S.perweek = 7; plan();
    /* ① 갈래마다 <b>카드 + 사진이 열 장에 닿는다</b> */
    out.all10 = Object.keys(KINDS).every(k => ((KINDS[k].art || []).length + picAsk(k)) >= PIC_WANT);
    /* ② 카드가 많아도 <b>사진 바닥은 둔다</b> — 카드만으로는 「사람이 보이는 글」 이 안 된다 */
    out.floor = Object.keys(KINDS).every(k => picAsk(k) >= 2);
    /* ③ 다녀온 곳은 사진이 글의 본체라 <b>바닥이 높다</b> */
    out.place5 = picAsk('place') >= 5;
    /* ④ 카드가 아홉인 갈래는 <b>열 자리를 또 청하지 않는다</b> — 매일 열 장을 찍게 하면 안 된다 */
    out.notDouble = picAsk('ask') <= 4;
    /* ⑤ 주문서가 <b>그 수를 그대로</b> 말하고 카드 수까지 밝힌다 */
    const i = todayAt();
    S.rows[i].kind = 'ask';
    S.rows[i].seed = { kind:'ask', title:'실손보험 청구 일부지급', src:'상담에서 받은 질문' };
    const u = bare(userPrompt(S.rows[i]));
    out.said = new RegExp(picAsk('ask') + '자리').test(u) && /그림 10장이 되게 한 수다/.test(u);
    /* ⑥ picOf 는 <b>붙여넣기에 실제로 박히는 것</b>만 센다 */
    const body = '## 본문\n글입니다.\n[사진: 지급내역서 첫 장]\n[사진: 상담 책상에 펼친 증권]\n' +
      '| 구분 | 실손 | 정액 |\n| --- | --- | --- |\n| 주는 때 | 쓴 만큼 | 진단되면 |\n\n' +
      '> 지급내역서 한 장이면 어디서 깎였는지 혼자 보실 수 있습니다.\n\n' +
      '## 혼자서도 지금 해 보실 수 있는 것\n- 지급내역서를 받아 봅니다\n- 자기부담금 줄을 찾습니다\n\n';
    const cards = ['대표 이미지','질문 카드','8통장 구조도','실손과 정액','비교표 카드',
                   '한 문장 카드','체크 카드','자주 묻는 것 카드','이 글에서 다루는 것'];
    S.rows[i].out = '## 제목 후보 5개\n- 실손보험 청구 일부지급 이유\n\n' + body +
      cards.map(c => '[이미지: ' + c + ' | alt: ' + c + ']').join('\n') +
      '\n\n## 이 글이 딛고 선 것\n상담에서 받은 질문\n';
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]);
    /* ⚠ 카드 수를 <b>9 로 못 박지 않는다</b> — 어떤 카드가 그려지는지는 글 내용에 달려
       있어(표가 없으면 비교표 카드도 없다) 못 박으면 견본을 손댈 때마다 헛 빨간불이
       뜬다. <b>그려지는 카드</b>와 견준다 (8번). */
    const drawn = Object.keys(artDry(i)).length;
    const v0 = picOf(i);
    out.cards9 = drawn >= 4 && v0.card === drawn && v0.photo === 0 && v0.slot === 2 && v0.total === drawn;
    /* ⑦ <b>자리표시가 없는 카드는 안 센다</b> — 글에 없는 그림을 셌다고 하면 거짓이다.
       그려지는 카드 하나를 골라 그 자리만 뺀다 */
    const one = Object.keys(artDry(i))[0];
    const keep = S.rows[i].out;
    S.rows[i].out = keep.split('[이미지: ' + one + ' | alt: ' + one + ']\n').join('');
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]);
    out.orphanNo = picOf(i).card === drawn - 1;
    S.rows[i].out = keep;
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]);
    /* ⑧ 사진을 고르면 <b>딱 한 장씩 오른다</b> */
    PHOTOS['지급내역서 첫 장'] = { u:'data:image/jpeg;base64,AA', n:'a.jpg' };
    const v1 = picOf(i);
    out.rose = v1.photo === 1 && v1.total === v0.total + 1;
    /* ⑨ 열 장을 채우면 화면이 <b>채웠다</b>고 한다 — 자리를 열 곳 두고 다 고른다 */
    const slots = []; for (let n = 1; n <= PIC_WANT; n++) slots.push('[사진: 자리 ' + n + ']');
    S.rows[i].out = keep.replace('## 본문\n', '## 본문\n' + slots.join('\n') + '\n');
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]);
    for (let n = 1; n <= PIC_WANT; n++) PHOTOS['자리 ' + n] = { u:'data:image/jpeg;base64,AA', n:'a.jpg' };
    const v2 = picOf(i);
    await show(i);
    const seen = document.getElementById('view').innerText;
    out.ok10  = v2.total >= PIC_WANT && new RegExp('그림 ' + v2.total + '장').test(seen) &&
                /기준 10장을 채웠습니다/.test(seen);
    for (let n = 1; n <= PIC_WANT; n++) delete PHOTOS['자리 ' + n];
    /* ⑨ ★ <b>카드로는 「사람이 보이는 글」 이 안 된다</b>고 적는다 (1번) */
    out.honest = /사람이 보이는 글/.test(seen) && /사장님이 찍으신 사진뿐/.test(seen);
    /* ⑩ <b>막지 않는다</b> — 복사 단추는 그대로 선다 */
    out.notBlock = !!document.getElementById('cpBtn') && /막지는 않습니다/.test(seen);
    delete PHOTOS['지급내역서 첫 장'];
    /* ⑪ ★★ <b>세는 자가 하나다</b> — phGone 이 md2html 의 셈을 읽는다.
         자리표시 꼴을 바꿔도 둘이 <b>같이</b> 따라와야 한다 (5번) */
    const md = '## 본문\n글.\n[이미지: 비교표 카드 | alt: 표]\n[사진: 간판]\n[이미지: 없는 카드 | alt: 없음]\n';
    const pngs = { '비교표 카드':'data:image/png;base64,BB' };
    const t = {}, paste = md2html(md, true, pngs, t);
    out.one = t.card === 1 && t.photo === 0 && t.slot === 1 &&
              phGone(md, pngs).join('|') === t.gone.join('|') &&
              t.gone.indexOf('없는 카드') >= 0 && t.gone.indexOf('간판') >= 0;
    /* ⑫ ★★ <b>꼴이 어긋난 자리표시가 글자로 네이버에 안 박힌다</b> —
         「🖼️ 여기에 넣으세요」 가 고객 글에 붙던 그 자리와 같은 꼴이다 (판 X651) */
    const bad = '## 본문\n글.\n[이미지: 비교표 카드 | 가로로 넓게]\n';
    const tb = {}, pasteBad = md2html(bad, true, pngs, tb);
    out.netPaste  = !/\[이미지|\[사진/.test(pasteBad) && tb.gone.length === 1;
    out.netScreen = /자리표시 꼴이 어긋났습니다/.test(md2html(bad, false, pngs, {}));
    out.noRaw     = !/\[이미지|\[사진/.test(paste);
    return out;
  });
  is(pic.all10,    '  갈래마다 <b>카드 + 사진이 열 장</b>에 닿는다');
  is(pic.floor && pic.place5,
     '  ★ 카드가 많아도 <b>사진 바닥은 둔다</b> — 다녀온 곳은 사진이 글의 본체라 더 높다');
  is(pic.notDouble,'  ★★ 카드 아홉 장 위에 <b>사진 열 장을 또 청하지 않는다</b> — 매일 열 장을 찍게 하면 안 된다');
  is(pic.said,     '  주문서가 <b>그 수를 그대로</b> 말하고 카드 수까지 밝힌다');
  is(pic.cards9,   '  picOf 가 <b>붙여넣기에 실제로 박히는 것</b>만 센다 (카드 9 · 사진 0 · 자리 2)');
  is(pic.orphanNo, '  ★ <b>자리표시가 없는 카드는 안 센다</b> — 글에 없는 그림을 셌다고 하면 거짓이다 (1번)');
  is(pic.rose && pic.ok10,
     '  사진을 고르면 <b>수가 오르고</b> 열 장에 닿는다');
  is(pic.honest,   '  ★★ <b>「카드로는 사람이 보이는 글이 안 된다」</b> 고 적는다 — 카드는 어느 글에나 똑같이 선다 (1번)');
  is(pic.notBlock, '  <b>막지 않는다</b> — 복사 단추는 그대로 선다');
  is(pic.one,      '  ★★ <b>세는 자가 하나다</b> — phGone 이 md2html 의 셈을 읽는다 (5번)');
  /* ⑬ ★★ 사진을 고르면 <b>③ 칸까지 따라 바뀐다.</b> 손으로 재어 보고서야 찾았다 —
         photoPick 은 paint() 만 불렀고 paint() 는 view 를 안 건드려, 사진을 세 장
         고르셔도 화면은 「0/3장 고르셨습니다」 그대로였다. 화면이 거짓을 말하면
         사장님은 사진이 안 들어간 줄 아신다 (1번 · 판 X696 부터 있던 것). */
  const live = await page.evaluate(async () => {
    const out = {};
    const i = todayAt();
    S.rows[i].kind = 'place';
    S.rows[i].seed = { kind:'place', title:'칼국수집', src:'다녀온 곳' };
    S.rows[i].out = '## 제목 후보 5개\n- 광주 상무지구 칼국수 맛집\n\n' +
      '## 본문\n점심에 줄이 길었습니다.\n[사진: 가게 외부 간판]\n' +
      '면이 굵어 씹는 맛이 있었습니다.\n\n## 이 글이 딛고 선 것\n다녀온 곳\n';
    S.rows[i].guard = guard(S.rows[i].out, 'place', S.rows[i]);
    await show(i);
    const txt = () => document.getElementById('view').innerText;
    out.before = /0\/1장 고르셨습니다/.test(txt());
    /* 진짜 파일을 input 에 넣고 <b>진짜 photoPick</b> 을 부른다 */
    const cv = document.createElement('canvas'); cv.width = 40; cv.height = 30;
    const cx = cv.getContext('2d'); cx.fillStyle = '#b08c6e'; cx.fillRect(0, 0, 40, 30);
    const blob = await (await fetch(cv.toDataURL('image/jpeg', 0.9))).blob();
    const dt = new DataTransfer();
    dt.items.add(new File([blob], 'a.jpg', { type:'image/jpeg' }));
    const el = document.getElementById('phFile');
    out.hasInput = !!el;
    /* ⚠ 여기서 picPaint 를 <b>대신 불러 주면 안 된다</b> — photoPick 이 안 그려도
         내 점검이 그려 버려 되돌림이 무효가 된다. 실제로 그래서 안 울었다 (8번). */
    if (el) { el.files = dt.files; await photoPick(i); }
    out.after  = /1장 다 고르셨습니다/.test(txt());
    out.gauge  = /그림 \d+장/.test(txt());
    out.chosen = Object.keys(PHOTOS).length === 1;
    /* 지우면 <b>되돌아간다</b> — 한쪽만 고치면 그것도 거짓이다 */
    await photoClear();
    out.back = /0\/1장 고르셨습니다/.test(txt()) && Object.keys(PHOTOS).length === 0;
    return out;
  });
  is(live.hasInput && live.before && live.chosen && live.after,
     '  ★★ 사진을 고르면 <b>③ 칸까지 따라 바뀐다</b> — 화면이 「0장」 이라 하면서 사진이 들어가면 거짓이다 (1번)');
  is(live.gauge && live.back,
     '  지우면 <b>되돌아간다</b> — 눈금도 사진 칸도 같이');

  is(pic.netPaste && pic.netScreen && pic.noRaw,
     '  ★★ <b>꼴이 어긋난 자리표시가 글자로 네이버에 안 박힌다</b> — 화면에는 무엇이 어긋났는지 적는다');

  /* ══════════════════════════════════════════════════════════════════
     [35] 사진 1080×1080 정사각 (판 X974 · 사장님 결정 2026-12-16)
     ⛔ 로고는 <b>안 넣습니다</b> — 사장님 말씀 2026-12-17 「이 로고는 여기에 쓰진 않을거야」
     ══════════════════════════════════════════════════════════════════ */
  console.log('\n[35] 사진 1080×1080 정사각 · 로고 없음 (판 X974)');
  const sq = await page.evaluate(async () => {
    const out = {};
    /* 견본 사진을 만든다 — 네 귀퉁이를 다른 색으로 칠해 무엇이 남았는지 잰다 */
    /* ★ 왼쪽 끝 7%에 <b>초록 띠</b>를 칠한다. 가운데를 자르면 그 띠는 <b>사라지고</b>,
       늘려 붙이면 <b>그대로 남는다</b> — 둘을 가르는 자리다. 처음에는 이 띠가 없어서
       「늘려 붙이기」 로 되돌려도 자가 안 울었다(가로세로가 1080 으로 같아서) · 8번 */
    const mk = (W, H, fill) => new Promise(res => {
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const x = cv.getContext('2d');
      x.fillStyle = fill || '#3366cc'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#22bb44'; x.fillRect(0, 0, Math.max(1, Math.round(W * 0.07)), H);
      cv.toBlob(bl => res(new File([bl], 'a.jpg', { type:'image/jpeg' })), 'image/jpeg', 0.95);
    });
    const px = u => new Promise(res => {       /* 다 그린 사진의 한 점 색을 읽는다 */
      const im = new Image();
      im.onload = () => { const cv = document.createElement('canvas');
        cv.width = im.width; cv.height = im.height;
        const g = cv.getContext('2d'); g.drawImage(im, 0, 0);
        res({ w:im.width, h:im.height, g:g });
      };
      im.src = u;
    });
    /* ① 가로·세로·정사각이 모두 <b>1080 정사각</b>으로 담긴다 */
    const wide = await photoShrink(await mk(3000, 2000));
    const tall = await photoShrink(await mk(2000, 3000));
    const even = await photoShrink(await mk(2000, 2000));
    out.square = [wide, tall, even].every(r => r && r.w === PHOTO_W && r.h === PHOTO_W);
    out.want1080 = PHOTO_W === 1080;
    /* ② 얼마나 잘렸는지 <b>세어서 돌려준다</b> */
    out.cut = wide.cut === 33 && tall.cut === 33 && even.cut === 0;
    /* ③ ★ <b>작은 사진은 안 늘린다</b> — 늘리면 뭉개진 그림이 올라간다 (1번) */
    const small = await photoShrink(await mk(800, 600));
    out.noBlow = small && small.w === 600 && small.h === 600;
    /* ④ ★★ ⛔ <b>사진에 아무것도 덧그리지 않는다</b> — 로고를 넣으면 오른쪽 아래
         귀퉁이 색이 바뀐다. 사장님 말씀 2026-12-17 「이 로고는 여기에 쓰진 않을거야」 */
    const img = await px(even.u);
    const corner = img.g.getImageData(img.w - 60, img.h - 60, 1, 1).data;
    const middle = img.g.getImageData(img.w >> 1, img.h >> 1, 1, 1).data;
    const near = (a, b) => Math.abs(a[0]-b[0]) + Math.abs(a[1]-b[1]) + Math.abs(a[2]-b[2]) < 24;
    out.noLogo = near(corner, middle) && near(corner, [0x33, 0x66, 0xcc]);
    /* ★★ <b>자른 것인가 늘린 것인가</b> — 가로 사진의 왼쪽 끝 초록 띠가 사라져야 한다 */
    const wi = await px(wide.u);
    const left = wi.g.getImageData(4, wi.h >> 1, 1, 1).data;
    out.cropped = !near(left, [0x22, 0xbb, 0x44]) && near(left, [0x33, 0x66, 0xcc]);
    /* ⑤ 화면이 <b>얼마나 잘렸는지</b> 적고, 안 잘린 것에는 안 적는다 (8번 헛것 금지) */
    const i = todayAt();
    S.rows[i].kind = 'place';
    S.rows[i].seed = { kind:'place', title:'칼국수집', src:'다녀온 곳' };
    S.rows[i].out = '## 제목 후보 5개\n- 광주 상무지구 칼국수 맛집\n\n' +
      '## 본문\n점심에 줄이 길었습니다.\n[사진: 가게 외부 간판]\n면이 굵었습니다.\n' +
      '[사진: 반찬]\n\n## 이 글이 딛고 선 것\n다녀온 곳\n';
    S.rows[i].guard = guard(S.rows[i].out, 'place', S.rows[i]);
    PHOTOS['가게 외부 간판'] = wide;   /* 33% 잘린 것 */
    PHOTOS['반찬'] = even;             /* 안 잘린 것 */
    await show(i);
    const seen = document.getElementById('view').innerText;
    out.said   = /33% 잘림/.test(seen);
    out.quiet  = (seen.match(/% 잘림/g) || []).length === 1;   /* 안 잘린 쪽엔 안 적는다 */
    out.howto  = /가운데를 자릅니다/.test(seen) && /실제로 올라갈 모습/.test(seen);
    /* ⑥ ★ 작은 그림이 <b>붙여넣기에 가는 그 사진 그대로</b>다 (5번) */
    /* ⚠ view 전체에서 찾으면 <b>본문 미리보기</b>의 같은 사진이 걸려, 작은 그림을
       지워도 자가 안 운다. 실제로 그랬다 — <b>사진 칸 안</b>에서만 센다 (8번). */
    const box = [].slice.call(document.querySelectorAll('.note'))
      .filter(e => (e.innerText || '').indexOf('📷') === 0)[0];
    out.hasBox  = !!box;
    const imgs  = box ? [].slice.call(box.querySelectorAll('img')) : [];
    out.sameImg = imgs.length === 2 &&
                  imgs.some(e => e.getAttribute('src') === wide.u) &&
                  imgs.some(e => e.getAttribute('src') === even.u);
    const paste = md2html(packText(i), true, {}, {});
    out.pasteSame = paste.indexOf(wide.u) >= 0;
    out.kb = Math.round(paste.length / 1024) < 2048;   /* 클립보드가 안 터진다 */
    Object.keys(PHOTOS).forEach(k => delete PHOTOS[k]);
    return out;
  });
  is(sq.want1080 && sq.square,
     '  ★★ 가로·세로·정사각이 모두 <b>1080×1080 정사각</b>으로 담긴다 (사장님 결정 2026-12-16)');
  is(sq.cut,      '  얼마나 잘렸는지 <b>세어서 돌려준다</b> (가로 3:2 → 33%)');
  is(sq.cropped,  '  ★★ <b>늘려 붙이지 않고 가운데를 자른다</b> — 늘리면 사람이 홀쭉해져 나간다');
  is(sq.noBlow,   '  ★ <b>작은 사진은 안 늘린다</b> — 늘리면 뭉개진 그림이 올라간다 (1번)');
  is(sq.noLogo,   '  ★★ ⛔ 사진에 <b>아무것도 덧그리지 않는다</b> — 사장님 말씀 2026-12-17 「이 로고는 여기에 쓰진 않을거야」');
  is(sq.said && sq.howto,
     '  ★★ <b>무엇이 잘리는지 화면이 말한다</b> — 말없이 자르면 올리고 나서 아신다 (1번)');
  is(sq.quiet,    '  ★ <b>안 잘린 사진에는 안 적는다</b> — 헛것을 안 잡는다 (8번)');
  is(sq.hasBox && sq.sameImg && sq.pasteSame && sq.kb,
     '  ★ 작은 그림이 <b>붙여넣기에 가는 그 사진 그대로</b>다 — 화면과 클립보드가 다를 수 없다 (5번)');

  /* ══════════════════════════════════════════════════════════════════
     [36] 폰에서 읽히나 — 세미나 메모 12 · 13 · 16 · 17 · 18 · 20 · 심화 「소통 채널」 (판 X1201)
     「단락 나누기」 「굵게 1~2개 · 10~15%」 「모바일 · 글 벽 금지」 「출근시간에 가장 많이 유입」
     「서체·15포인트·왼쪽정렬·형광펜 · 인용구→사진→부연설명」 「태그 15개 근처 · 핵심키워드 맨 앞」.
     ★ 재는 것은 <b>눈에 보이는 결과</b>입니다 — 글 벽을 짚나 · 헛것을 안 짚나 · 붙여넣기 끝에 채널이
       실제로 붙나 · 앱이 「내 소개」 를 덮어써도 채널이 남나. 함수 이름을 걸개로 삼지 않습니다 (8번).
     ══════════════════════════════════════════════════════════════════ */
  console.log('\n[36] 폰에서 읽히나 — 단락 · 굵게 · 태그 · 서체 · 소통 채널 · 출근시간 (판 X1201)');
  const sh = await page.evaluate(async () => {
    const out = {};
    localStorage.clear(); S.comply = null; await comply();
    S.perweek = 7; plan();
    const i = todayAt(); S.rows[i].kind = 'ask'; S.rows[i].up = false;
    S.rows[i].seed = { kind:'ask', title:'실손보험 청구 서류는 무엇인가요?', src:'상담에서 받은 질문' };
    /* ① 주문서 — 셋을 시키고, 숫자는 한 곳(SHAPE)에서 읽는다 */
    const U = () => String(userPrompt(S.rows[i])).replace(/<\/?b>/g, '');
    const u = U();
    out.para   = /한 문단은 폰에서 3줄 안쪽/.test(u) && /글 벽을 만들지 않는다/.test(u);
    out.split3 = /흐름이 바뀔 때/.test(u) && /새 근거를 꺼낼 때/.test(u) && /숨을 고를 때/.test(u);
    out.bold   = /문단마다 한두 군데/.test(u) && /문장 전체를 굵게 하지 않는다/.test(u) && /10~15%/.test(u);
    out.quote  = /인용구 → 사진 → 부연설명/.test(u) && /바로 아래에 \[사진: …\] 자리 하나/.test(u);
    out.tags   = /## 해시태그\n15개 안팎/.test(u) && /맨 앞 태그는 위 핵심 낱말/.test(u) && !/\n10개\(대형/.test(u);
    const keep = SHAPE.paraLines; SHAPE.paraLines = 4;
    out.oneSrc = /한 문단은 폰에서 4줄 안쪽/.test(U()); SHAPE.paraLines = keep;
    /* ② 글 벽 — 폰 다섯 줄(24자×5)을 넘는 문단만 짚는다. 네 줄짜리는 안 짚는다 (8번) */
    const WALL = '실손 청구 서류는 진단서와 영수증, 세부내역서가 기본이고 병원마다 이름이 조금씩 다르며 '.repeat(3);   /* ≈150자 */
    const FOUR = '실손 청구 서류는 진단서와 영수증이 기본입니다. 병원 창구에서 한 번에 받으시면 됩니다. 다시 갈 일이 없습니다. 서류 이름은 병원마다 조금씩 다릅니다.';   /* 폰 네 줄 */
    const TAGS = '#실손 #실손보험 #청구 #보험금 #진단서 #영수증 #세부내역서 #병원 #서류 #보험 #청구서류 #간편청구 #보장 #상담 #가계';
    const mk = (body, tags) => '## 제목 후보\n- 실손보험 청구 서류\n\n## 본문\n' + body + '\n보장 내용은 심사 결과에 따릅니다.\n\n## 해시태그\n' + tags +
                               '\n\n## 이 글이 딛고 선 것\n#여기는 #안 #센다 ' + '아주 긴 출처 글 '.repeat(30) + '\n';
    S.rows[i].out = mk(WALL + '\n' + FOUR, TAGS);
    let v = shapeOf(i);
    out.wall1 = v.walls.length === 1 && v.walls[0].lines >= 6;
    /* ⚠ 처음 견본은 세 줄짜리라, 짚는 기준을 세 줄로 되돌려도 안 울었습니다 — 견본이 정말 네 줄인지 먼저 봅니다 (8번) */
    out.fourLen = Math.ceil(FOUR.length / SHAPE.phoneCh) === 4;
    out.fourOk = !v.walls.some(w => w.lines <= SHAPE.wallLines);
    out.notSrc = v.walls.length === 1;   /* 「딛고 선 것」 의 긴 줄은 독자가 읽는 글이 아니다 */
    /* ③ 굵게 — 비율 · 문장째 · 한 문단 셋 이상 */
    S.rows[i].out = mk('**실손**은 **진단서**로 청구합니다. 영수증을 챙깁니다.', TAGS);
    v = shapeOf(i);
    out.pct = v.pct > 0 && v.bold === 5 && v.whole === 0 && v.crowd === 0;
    S.rows[i].out = mk('**실손 청구 서류는 진단서와 영수증과 세부내역서로 충분합니다.** 그 밖에는 없습니다.', TAGS);
    out.whole = shapeOf(i).whole === 1;
    S.rows[i].out = mk('**실손** **청구** **서류** 를 챙깁니다.', TAGS);
    out.crowd = shapeOf(i).crowd === 1;
    /* ④ 태그 — 수 · 맨 앞이 핵심 낱말인가 (핵심 낱말은 kwOf 한 곳이 안다) */
    S.rows[i].out = mk(FOUR, TAGS);
    v = shapeOf(i);
    out.t15 = v.tags === 15 && v.firstKw === true;
    S.rows[i].out = mk(FOUR, '#보험 #실손');
    v = shapeOf(i);
    out.tBad = v.tags === 2 && v.firstKw === false;
    /* ★ 핵심 낱말 횟수는 <b>본문만</b> 센다 — 해시태그 「#청구 #청구서류」 가 얹히면 「본문에 몇 번」 이 부푼다 (1번) */
    S.rows[i].out = mk(FOUR, '#청구 #청구서류 #간편청구 #청구방법');
    out.kwBody = ((kwOf(i).list.filter(x => x.w === '청구')[0]) || {}).n === 1;
    /* ⑤ 화면 — 서고, 막지 않고, 가정이라 밝힌다 · 폰 너비로 보기 · 서체 챙김 */
    S.rows[i].out = mk(WALL, '#보험 #실손');
    S.rows[i].guard = guard(S.rows[i].out, 'ask', S.rows[i]); await show(i);
    const seen = document.getElementById('view').innerText;
    out.box   = /폰에서 읽히나/.test(seen) && /글 벽 1곳/.test(seen) && /맨 앞 태그에 제목의 핵심 낱말\(/.test(seen);
    out.noBlock = /막지 않습니다 — 세어만 드립니다/.test(seen) && S.rows[i].guard.ok === true && !!document.getElementById('cpBtn');
    out.assume = /24자로 가정한/.test(seen);
    out.font  = /나눔고딕/.test(seen) && /왼쪽 정렬/.test(seen) && /형광펜/.test(seen);
    const btn = document.getElementById('phoneBtn');
    out.hasBtn = !!btn;
    if (btn) btn.click();
    const body = document.querySelector('#view .body');
    out.phone = !!body && body.getBoundingClientRect().width <= 380;
    await show(i);   /* 다시 그려도 폰 너비가 유지된다 */
    const body2 = document.querySelector('#view .body');
    out.keepPhone = !!body2 && body2.getBoundingClientRect().width <= 380;
    if (document.getElementById('phoneBtn')) document.getElementById('phoneBtn').click();
    out.wide = document.querySelector('#view .body').getBoundingClientRect().width > 380;
    /* ⑥ 소통 채널 — 안 적으면 안 붙고, 적으면 글쓴이 다음 · 준법 앞에 붙는다 */
    out.noCh = packText(i).indexOf('💬') < 0;
    WHO_OPEN = true; paint();
    const set = (id, val) => { const e = document.getElementById(id); if (e) e.value = val; return !!e; };
    out.fields = set('w_org', '견본 본부') && set('w_name', '홍길동') && set('w_chn', '카카오채널') && set('w_chu', 'http://pf.kakao.test/x');
    whoSave();
    out.badUrl = packText(i).indexOf('💬') < 0;     /* https 가 아니면 안 담는다 */
    set('w_chu', 'https://pf.kakao.test/_abc');
    whoSave();
    const t = packText(i), a = t.indexOf('## 글쓴이'), c = t.indexOf('💬 카카오채널 — https://pf.kakao.test/_abc'), z = t.indexOf('──────────');
    out.chOn = c > 0;
    out.chOrder = a >= 0 && c > a && (z < 0 || c < z);
    out.preview = (document.querySelector('#view .body') || {}).innerText !== undefined;
    /* ★★ 앱(APEX)이 「내 소개」 칸을 통째로 덮어써도 채널이 남는다 — 같은 칸에 두면 말없이 사라진다 */
    localStorage.setItem('apex_intro_guest', JSON.stringify({ name:'홍길동', org:'견본 본부' }));
    out.survive = packText(i).indexOf('💬 카카오채널') > 0;
    set('w_chu', ''); whoSave();
    out.cleared = packText(i).indexOf('💬') < 0;
    /* ⑦ 출근시간 — 올리기 전일 때만 */
    paintToday();
    out.commute = /출근 전에 올리시면/.test(document.getElementById('today').innerText);
    S.rows[i].up = true; paintToday();
    out.commuteQuiet = !/출근 전에 올리시면/.test(document.getElementById('today').innerText);
    S.rows[i].up = false;
    localStorage.clear();
    return out;
  });
  is(sh.para && sh.split3, '  주문서가 <b>폰 세 줄 안쪽</b>으로 끊고 · 나누는 자리 셋(흐름 · 새 근거 · 숨 고를 때)을 시킨다 (세미나 12 · 16)');
  is(sh.bold,   '  굵게는 <b>문단마다 한두 군데 · 문장째 금지 · 10~15%</b> 라고 시킨다 (세미나 13)');
  is(sh.quote,  '  ★ <b>인용구 → 사진 → 부연설명</b> 차례를 못 박는다 — 인용과 사진이 따로 놀던 자리 (세미나 18)');
  is(sh.tags,   '  태그 <b>15개 안팎 · 맨 앞은 핵심 낱말</b> — 옛 「10개」 는 안 남았다 (세미나 20)');
  is(sh.oneSrc, '  ★ 숫자는 <b>SHAPE 한 곳</b>에서 읽는다 — 바꾸면 주문서도 따라 바뀐다 (5번)');
  is(sh.wall1,  '  ★★ 폰 다섯 줄이 넘는 <b>글 벽을 짚는다</b>');
  is(sh.fourLen && sh.fourOk && sh.notSrc, '  ★ <b>헛것을 안 짚는다</b> — 네 줄짜리 문단 · 「딛고 선 것」 의 긴 출처 줄은 안 센다 (8번)');
  is(sh.pct,    '  굵게를 <b>글자로 세어</b> 비율을 낸다 — 짧은 구문은 문장째로 안 본다');
  is(sh.whole && sh.crowd, '  ★ <b>문장째 굵게</b> · <b>한 문단 셋 이상</b>을 짚는다');
  is(sh.kwBody, '  ★ 핵심 낱말은 <b>본문만</b> 센다 — 해시태그가 「본문에 몇 번」 에 얹히지 않는다 (1번)');
  is(sh.t15 && sh.tBad, '  태그 수와 <b>맨 앞이 핵심 낱말인지</b>를 센다 — 「딛고 선 것」 의 # 은 안 센다');
  is(sh.box && sh.noBlock, '  ★★ ③ 올리기에 서되 <b>막지 않는다 — 세어만 드린다</b> (복사 단추가 그대로 선다)');
  is(sh.assume, '  ★ 폰 줄 수는 <b>가정한 값</b>이라고 화면에 적는다 (1번)');
  is(sh.hasBtn && sh.phone && sh.keepPhone && sh.wide, '  «📱 폰 너비로 보기» 가 미리보기를 <b>실제로 폰 폭</b>으로 줄이고 · 다시 그려도 유지되고 · 되돌아온다 (세미나 16)');
  is(sh.font,   '  올리기 차례에 <b>서체 챙김</b>(나눔고딕 · 왼쪽 정렬 · 형광펜)이 선다 — 편집기 설정은 우리가 못 바꾼다 (세미나 18)');
  is(sh.noCh && sh.fields, '  소통 채널을 <b>안 적으면 아무것도 안 붙인다</b> — 없는 주소를 만들지 않는다 (1번)');
  is(sh.badUrl, '  https 가 아닌 주소는 <b>안 담는다</b>');
  is(sh.chOn && sh.chOrder, '  ★ 적으면 <b>글마다 끝에</b> 붙는다 — 글쓴이 다음 · 준법 문구 앞 (세미나 심화 「소통 채널」)');
  is(sh.survive, '  ★★ 앱이 「내 소개」 칸을 덮어써도 <b>채널이 남는다</b> — 같은 칸에 두면 말없이 사라진다 (5번)');
  is(sh.cleared, '  비우면 <b>빠진다</b>');
  is(sh.commute && sh.commuteQuiet, '  ⏰ 올리기 전 오늘 칸에 <b>「출근 전에 올리시면」</b> 이 서고 · 올린 뒤엔 안 선다 (세미나 17 · 6번)');

  is(errs.length === 0, '\n화면에 터진 오류가 없다' + (errs.length ? ' — ' + errs[0] : ''));

  await browser.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  console.log(bad ? '✗ 블로그 공장 점검 ' + bad + '군데 실패'
                  : '✓ 블로그 공장 점검 통과 — 글감 없이는 글을 안 만들고, 서식과 그림까지 올라갑니다.');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
