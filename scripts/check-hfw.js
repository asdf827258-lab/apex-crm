/* 🙋 check-hfw — 「오늘 따라가기」: 따라만 가면 하루가 끝나나 (판 X1088)
 *
 * 사장님 말씀 (2026-12-20) 「따라만 가면 고객 한명 한명 제대로 관리 되도록해」
 *
 * ⚠ 이 자가 왜 또 있나 — check-follow1 은 cmTouchAdd(...) 를 <b>직접 불러</b> 재었습니다.
 *   그래서 「적으면 600클럽이 오른다」 는 초록이었는데, <b>화면에서 누르는 길이 끊겨</b> 있었습니다.
 *   실제로 눌러 보니 따라가기가 <b>첫 분에서 멈췄습니다</b>. 이 자는 함수를 안 부릅니다 —
 *   <b>화면이 주는 단추만</b> 누르고, 화면에 찍힌 글자만 읽습니다 (CLAUDE.md 8번).
 *
 * 재는 것 — 여덟 분을 「따라만」 가서
 *   ① 여덟 분이 다 넘어가나 (「✅ 이분 끝」 이 죽은 단추가 아닌가)
 *   ② 「오늘 볼 분 N분」 이 줄지 않나 (챙긴 분이 사라지지 않나)
 *   ③ 번호가 1 → 8 로 차나
 *   ④ 600클럽 점수가 1 → 8 로 <b>저절로</b> 오르나 (손으로 다시 안 그려도)
 *   ⑤ 창에 「오늘 이분께 무엇을 하나」 한 줄이 서나
 *   ⑥ 다 돌면 「다 보셨습니다」 라고 하나
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };

/* 옛이야기 이름만 — 실제 고객 이름 금지 (CLAUDE.md 3번) */
const NM = ['홍길동', '홍길순', '임꺽정', '변학도', '심청', '춘향', '방자', '향단'];

const SEED = (NM) => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'chkLoad'].forEach(k => { window[k] = function () {}; });
  window.osLoadClients = function () {}; window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); }; window.toast = function () {};
  localStorage.setItem('apex_home_v2', '1');
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'owner', user_role: 'owner', team: 'A', active: true };
  /* 서버는 한 번도 안 부릅니다 — 사장님 진짜 서버를 점검이 읽지 않습니다 */
  window.osClient = function () {
    const mk = function (t) {
      const a = {};
      ['select', 'eq', 'order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter'].forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'update', 'delete'].forEach(k => { a[k] = function () { return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: t => mk(t), rpc: () => Promise.resolve({ data: null, error: null }), storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true; OSC.loaded = true; OSC.busy = false; OSC.err = '';
  OSC.list = NM.map((n, i) => ({ id: 'c' + (i + 1), advisor_id: 'me', name_masked: n[0] + '*' + n[n.length - 1], phone: '010-1111-' + (1000 + i), consent_status: 'none', created_at: '2026-09-0' + ((i % 9) + 1) }));
  try { OSC.list.forEach((r, i) => cmRealSet(r.id, NM[i])); cmRecentAdd(OSC.list[0]); } catch (e) {}
  AR.loaded = true; AR.calls = []; AR.db = []; AR.cliRows = [];
  go('home');
};

const out = [];
const ok = (name, pass, info) => { out.push({ name: name, pass: !!pass, info: info === undefined ? '' : String(info) }); };

(async () => {
  const srv = http.createServer((rq, rs) => {
    const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
    const f = path.join(ROOT, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
    fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;
  const b = await chromium.launch();
  const errs = [];

  /* 화면 하나를 열어 SEED 를 뿌립니다 — 함수는 한 번도 안 부릅니다 (8번) */
  async function open(w) {
    const ctx = await b.newContext({ viewport: { width: w, height: 1000 } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    pg.on('pageerror', e => errs.push(String(e).slice(0, 120)));
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 180000 });
    await pg.waitForTimeout(2500);
    await pg.evaluate(SEED, NM);
    await pg.waitForTimeout(2500);
    return pg;
  }
  /* 화면에 찍힌 것만 읽습니다 */
  const look = pg => pg.evaluate((WHO) => {
    const q = s => { const e = document.querySelector(s); return e ? (e.innerText || '').replace(/\s+/g, ' ').trim() : ''; };
    /* ★ <b>눈에 보이는</b> 카드 — DOM 첫 카드가 아니라, 레일에서 지금 앞에 선 것 (8번) */
    const rail = document.getElementById('hv2Rail');
    let card = null;
    if (rail) {
      const rr = rail.getBoundingClientRect();
      card = [...rail.querySelectorAll('.qc')].find(e => {
        const b = e.getBoundingClientRect();
        return b.width && b.left >= rr.left - 8 && b.left < rr.left + Math.max(40, rr.width * 0.5);
      }) || rail.querySelector('.qc');
    }
    const cardT = card ? (card.innerText || '').replace(/\s+/g, ' ') : '';
    const side = document.getElementById('cusOver');
    const sideT = side ? (side.innerText || '').replace(/\s+/g, ' ').slice(0, 150) : '';
    const who = t => { for (let j = 0; j < WHO.length; j++) if (t.indexOf(WHO[j]) >= 0) return WHO[j]; return ''; };
    return {
      머리: q('.hv2 .hfw'),
      장: (q('.hv2 .hfw-n') || '').replace(/\s/g, ''),
      단추: [...document.querySelectorAll('.hv2 .hfw-go button')].map(x => (x.innerText || '').trim()),
      시작단추: [...document.querySelectorAll('.hv2 .hfw-b button')].map(x => (x.innerText || '').trim()),
      카드: who(cardT),
      오른쪽: who(sideT),
      오른쪽띠: q('#cusQ .cusq-n'),
      오른쪽끝: !!document.querySelector('#cusQ button'),
      겹침: (q('.hv2 .qhd span') || '').replace(/[◀▶\s]/g, ''),
      미룬: (function () { var m = (q('.hv2 .hfw') || '').match(/미룬 것 (\d+)가지/); return m ? +m[1] : 0; })(),
      높이: (function () { var e = document.querySelector('.hv2 .hfw'); return e ? Math.round(e.getBoundingClientRect().top + scrollY) : -1; })(),
      /* 🙋 판 X1090 — ②f 의 걸개를 <b>눈에 보이는 결과</b>로 옮겼습니다 (CLAUDE.md 8번).
         예전에는 「칸 꼭대기가 화면의 45% 위인가」 라는 <b>꼴</b>이었는데, 그 자가 지키려던 것은
         주석대로 「<b>열자마자 보여야 따라갈 수 있다</b>」 입니다. 이제 「✅ 했어요 · ⏭ 못 했어요」
         <b>단추가 스크롤 없이 화면 안에 온전히 들어오고, 그 자리를 눌렀을 때 정말 그 단추가 잡히나</b>
         를 봅니다 — 45% 보다 <b>엄격합니다</b>(아래 띠에 덮이면 45% 안이어도 웁니다). */
      누를수있나: (function () {
        var H = innerHeight, bs = [].slice.call(document.querySelectorAll('.hv2 .hfw-go button'));
        if (!bs.length) return { n: 0, bad: '단추가 없음' };
        var bad = [];
        bs.forEach(function (e) {
          var q = e.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2;
          var nm = (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 10);
          if (q.top < 0 || q.bottom > H) { bad.push(nm + ' 화면 밖(' + Math.round(q.top) + '~' + Math.round(q.bottom) + '/' + H + ')'); return; }
          var top = document.elementFromPoint(cx, cy);
          if (!(top && (e === top || e.contains(top) || top.contains(e)))) bad.push(nm + ' 가림(' + ((top && top.className) || '?') + ')');
        });
        return { n: bs.length, bad: bad.join(' · ') };
      })(),
      클럽: (function () {
        /* 「고객관리 [600클럽] … N / 30P」 가 적힌 칸 — 따라가기 카드 안에도 「600클럽」 글자가
           있어서(🏆 얼찍 3P 600클럽) 글자만으로 고르면 엉뚱한 칸을 집습니다 */
        var t = [...document.querySelectorAll('.hv2 .cms, .hv2 .c6s, .hv2 [class*="c6"]')]
          .map(e => (e.innerText || '').replace(/\s+/g, ' '))
          .find(x => /600클럽/.test(x) && /\d+\s*\/\s*\d+P/.test(x)) || '';
        var m = t.match(/(\d+)\s*\/\s*\d+P/); return m ? +m[1] : -1;
      })(),
      첫판: innerHeight,
      단계별자리: (function () { var e = document.querySelector('.hv2-stm'); return e ? Math.round(e.getBoundingClientRect().top) : -1; })(),
      따라가기자리: (function () { var e = document.querySelector('.hv2 .hfw'); return e ? Math.round(e.getBoundingClientRect().top) : -1; })()
    };
  }, NM);
  const click = (pg, sel) => pg.evaluate(s => { const b = document.querySelector(s); if (!b) return 0; b.click(); return 1; }, sel);

  try {
    /* ───── 넓은 화면 (1440) ───── */
    const pg = await open(1440);
    /* ★ 일부러 <b>다른 분</b>을 먼저 열어 둡니다 — 첫 카드의 분을 열어 두면
       시작할 때 안 바꿔도 맞아 버려, 「따라오는가」 를 못 잽니다 (8번) */
    await pg.evaluate(() => { try { cusGo({ cli: 'c7' }); } catch (e) {} });
    await pg.waitForTimeout(1600);

    const a0 = await look(pg);
    ok('①c 시작 전에는 <b>먼저 열어 둔 그 분</b>이 그대로 (멋대로 안 바꿈)',
      !!a0.오른쪽 && a0.오른쪽 !== a0.카드, '오른쪽 ' + a0.오른쪽 + ' / 첫 카드 ' + a0.카드);
    ok('① 시작 전 — 「오늘 영업, 제가 도와드릴게요?」 와 시작 단추가 섬',
      /도와드릴게요/.test(a0.머리) && a0.시작단추.some(t => /시작할게요/.test(t)) && a0.시작단추.some(t => /그냥 볼게요/.test(t)),
      a0.시작단추.join(' · ') || a0.머리.slice(0, 50));
    ok('①b 시작 전에는 「했어요 · 못 했어요」 가 안 섬 (고를 것이 하나)',
      a0.단추.length === 0, a0.단추.join(' '));

    await click(pg, '.hv2 .hfw-b .go');
    await pg.waitForTimeout(1700);
    const a1 = await look(pg);
    ok('② 시작하면 「M / N장」 과 「✅ 했어요 · ⏭ 못 했어요」 둘만 섬',
      /^1\/\d+장$/.test(a1.장) && a1.단추.length === 2 && /했어요/.test(a1.단추[0]) && /못 했어요/.test(a1.단추[1]),
      a1.장 + ' · ' + a1.단추.join(' '));
    ok('②b 그 장의 <b>누구</b>를 머리가 말함 — 카드와 같은 분',
      !!a1.카드 && a1.머리.indexOf(a1.카드) >= 0, a1.카드 + ' / ' + a1.머리.slice(0, 40));
    ok('②c 따라가는 중에는 「지금 이분」 설명줄이 겹치지 않음 (0-1 · 5번)',
      a1.겹침 === '', '「' + a1.겹침 + '」');
    ok('②d 따라가는 중 넓은 화면에서는 오른쪽 띠가 같은 단추를 또 안 세움',
      !a1.오른쪽끝, a1.오른쪽띠);
    /* ★ 시작하자마자 오른쪽이 그 첫 분이어야 합니다 — 「했어요」 를 한 번도 안 누른 때 */
    ok('②e <b>시작을 누른 그 순간</b> 오른쪽이 첫 장의 그 분 (아직 아무것도 안 눌렀을 때)',
      !!a1.카드 && a1.오른쪽 === a1.카드, a1.카드 + ' / 오른쪽 ' + (a1.오른쪽 || '(다른 분)'));

    /* ★ 사장님 말씀 「기존 오늘에서 <b>칸을 맨 위에</b>」 — 열자마자 보여야 따라갈 수 있습니다 */
    ok('②f 따라가는 중 <b>「했어요 · 못 했어요」 가 스크롤 없이 눌린다</b> (열자마자 따라갈 수 있나)',
      a1.누를수있나.n >= 2 && !a1.누를수있나.bad, a1.누를수있나.bad || (a1.누를수있나.n + '개 다 눌림'));
    /* 📋 판 X1090 — 그 위에 📋 단계별도 같이 섭니다. 사장님 말씀 (2026-12-19) 「단계별 맨위로 하고」 와
       (2026-12-20) 「칸을 맨 위에」 가 부딪히지 않게 <b>인사 → 단계별 → 따라가기</b> 차례입니다. */
    ok('②g 따라가는 중에도 📋 단계별이 <b>따라가기 위에</b> 함께 섬 (두 말씀을 다 지킴)',
      a1.단계별자리 >= 0 && a1.따라가기자리 >= 0 && a1.단계별자리 < a1.따라가기자리,
      '단계별 ' + a1.단계별자리 + ' / 따라가기 ' + a1.따라가기자리);

    /* ★ 사장님 말씀의 고갱이 — 오른쪽이 그 카드의 그 분인가 */
    const seen = [];
    for (let i = 0; i < 3; i++) {
      const s = await look(pg);
      seen.push({ c: s.카드, r: s.오른쪽, n: s.장 });
      await click(pg, '.hv2 .hfw-go .y');
      await pg.waitForTimeout(1800);
    }
    const s3 = await look(pg);
    seen.push({ c: s3.카드, r: s3.오른쪽, n: s3.장 });
    ok('③ <b>오른쪽이 그 카드의 그 분</b> — 넘어갈 때마다 같이 따라옴 (사장님 말씀)',
      seen.every(x => x.c && x.r && x.c === x.r) && new Set(seen.map(x => x.c)).size === seen.length,
      seen.map(x => x.n + ' ' + x.c + '→' + (x.r || '?')).join(' · '));
    ok('③b 「했어요」 를 누를 때마다 장 수가 오름',
      seen.map(x => parseInt(x.n, 10)).every((v, j) => v === j + 1), seen.map(x => x.n).join(' '));

    /* 못 했어요 — 미루기 */
    const before = (await look(pg)).카드;
    await click(pg, '.hv2 .hfw-go .n');
    await pg.waitForTimeout(1800);
    const m1 = await look(pg);
    ok('④ 「못 했어요」 → 다음 분으로 가고 <b>미뤘다고 말함</b> (지우지 않음)',
      m1.카드 && m1.카드 !== before && /미룬 것 1가지/.test(m1.머리), before + '→' + m1.카드);
    ok('④b 미뤄도 장 수는 그대로 (한 것이 아니므로)',
      m1.장 === seen[seen.length - 1].n, seen[seen.length - 1].n + ' → ' + m1.장);

    /* ④c 한 번 더 미뤄 둘로 만든 뒤, 끝까지 가며 「미룬 것」 수가 줄어드는지 */
    await click(pg, '.hv2 .hfw-go .n');
    await pg.waitForTimeout(1800);
    const m2 = await look(pg);
    ok('④c 두 번 미루면 「미룬 것 2가지」', m2.미룬 === 2, '미룬 ' + m2.미룬);

    /* 끝까지 — 미뤘던 분을 하시면 그 수가 줄어야 합니다 (거짓이 안 되게 · 1번) */
    const 미룬흐름 = [m2.미룬];
    for (let i = 0; i < 12; i++) {
      if (!await click(pg, '.hv2 .hfw-go .y')) break;
      await pg.waitForTimeout(1700);
      const st = await look(pg);
      if (!st.장) break;          /* 끝 판에는 「미룬 것」 글이 없어 0 — 섞으면 헛 초록 (8번) */
      미룬흐름.push(st.미룬);
    }
    ok('④d 미뤘다가 <b>나중에 하시면 「미룬 것」 수가 줄어듦</b> (거짓이 안 되게 · 1번)',
      미룬흐름.some((v, j) => j > 0 && v < 미룬흐름[j - 1]), 미룬흐름.join('→'));
    /* 남은 장을 마저 — 끝 판까지 갑니다 */
    for (let i = 0; i < 12; i++) {
      if (!await click(pg, '.hv2 .hfw-go .y')) break;
      await pg.waitForTimeout(1700);
    }
    const e1 = await look(pg);
    ok('⑤ 다 하면 「🎉 오늘 할 일 끝!」 과 한 것 수가 섬',
      /오늘 할 일 끝/.test(e1.머리) && /한것\d+가지/.test(e1.머리.replace(/\s/g, '')) , e1.머리.slice(0, 60));
    ok('⑤b 미뤘다가 나중에 한 것을 <b>「못 한 것」 이라 적지 않음</b> (1번)',
      !/못 한 것/.test(e1.머리), e1.머리.slice(0, 70));

    /* ⑪ ★ 사장님 말씀의 또 한 축 — <b>오른쪽에서 적으면</b> 왼쪽도 다음 장이 되고
       오른쪽도 그 분으로 따라오며, <b>오늘 활동량(600클럽)</b>도 그때 오릅니다.
       「✅ 했어요」 는 기록 없이 넘기는 길이라 활동량이 안 오릅니다 — 지어내지 않습니다 (1번). */
    const pgR = await open(1440);
    await pgR.evaluate(() => { try { cusGo({ cli: 'c7' }); } catch (e) {} });
    await pgR.waitForTimeout(1500);
    await click(pgR, '.hv2 .hfw-b .go');
    await pgR.waitForTimeout(2000);
    const r0 = await look(pgR);
    const 눌렀나 = await pgR.evaluate(() => {
      const pick = [...document.querySelectorAll('#cusOver button')].find(e => /통화됐어요/.test(e.innerText));
      if (pick) pick.click();
      return !!pick;
    });
    await pgR.waitForTimeout(900);
    await pgR.evaluate(() => {
      const t = document.querySelector('#cusOver textarea, #cusOver input[type=text]');
      if (t) { t.value = '안부 전화드렸습니다'; t.dispatchEvent(new Event('input', { bubbles: true })); }
    });
    await pgR.waitForTimeout(600);
    await pgR.evaluate(() => { const b = [...document.querySelectorAll('#cusOver button')].find(e => /남기기/.test(e.innerText)); if (b) b.click(); });
    await pgR.waitForTimeout(3400);
    const r1 = await look(pgR);
    ok('⑪ 오른쪽 창에서 기록을 남기면 <b>왼쪽도 다음 장</b>이 됨 (판 X1102 와 맞물림)',
      눌렀나 && r0.장 !== r1.장 && /^2\//.test(r1.장), r0.장 + ' → ' + r1.장);
    ok('⑪b 그때 <b>오른쪽도 그 다음 분</b>으로 따라옴 (한 화면에 한 답 · 0-1)',
      !!r1.카드 && r1.오른쪽 === r1.카드 && r1.오른쪽 !== r0.오른쪽,
      r0.오른쪽 + ' → 카드 ' + r1.카드 + ' / 오른쪽 ' + r1.오른쪽);
    ok('⑪c 적으면 <b>오늘 활동량(600클럽)</b>도 그때 오름 (사장님 말씀 「활동량하고 맞추어서」)',
      r1.클럽 > r0.클럽, r0.클럽 + 'P → ' + r1.클럽 + 'P');

    /* ⑥ 「그냥 볼게요」 로 길을 되돌릴 수 있나 (6번) */
    const pg2 = await open(1440);
    await pg2.evaluate(() => { try { cusGo({ cli: 'c1' }); } catch (e) {} });
    await pg2.waitForTimeout(1600);
    await click(pg2, '.hv2 .hfw-b .gr');
    await pg2.waitForTimeout(1500);
    const o1 = await look(pg2);
    ok('⑥ 「그냥 볼게요」 를 누르면 지금 꼴 그대로 — 오른쪽 띠도 다시 섬 (6번)',
      o1.단추.length === 0 && o1.시작단추.length === 0 && o1.오른쪽끝 && /번째/.test(o1.오른쪽띠),
      o1.오른쪽띠 || '(띠 없음)');

    /* ⑥b 끈 뒤에도 그날 다시 시작할 길이 있나 (6번 — 길을 지우지 않는다) */
    await click(pg2, '.hv2 .hfw.re button');
    await pg2.waitForTimeout(1700);
    const o2 = await look(pg2);
    ok('⑥b 끈 뒤에도 「🙋 따라가기」 로 다시 시작할 수 있음 (길을 지우지 않음 · 6번)',
      /^1\/\d+장$/.test(o2.장) && o2.단추.length === 2, o2.장 + ' · ' + o2.단추.join(' '));

    /* ⑥c 끄면 그 칸이 <b>제자리로</b> 내려감 — 올려 둔 채로 두지 않습니다 (6번) */
    await click(pg2, '.hv2 .hfw-go .n');   /* 켰다가 */
    await pg2.waitForTimeout(1500);
    await click(pg2, '.hv2 .hfw-x');       /* 「그냥 볼게요」 로 다시 끔 */
    await pg2.waitForTimeout(1700);
    const o3 = await look(pg2);
    ok('⑥c 끄면 그 칸이 <b>제자리로</b> 내려감 (올려 둔 채로 안 둠 · 6번)',
      o3.높이 > o3.첫판 * 0.45, o3.높이 + 'px / 화면 ' + o3.첫판 + 'px');

    /* ⑦ 폰 — 오른쪽 창이 없어 늘 그대로 */
    const pg3 = await open(390);
    await pg3.waitForTimeout(800);
    const p0 = await look(pg3);
    ok('⑦ 폰에서도 따라가기가 섬',
      /도와드릴게요/.test(p0.머리), p0.머리.slice(0, 40));
    await click(pg3, '.hv2 .hfw-b .go');
    await pg3.waitForTimeout(1600);
    const p1 = await look(pg3);
    ok('⑦b 폰에서도 「했어요 · 못 했어요」 둘', p1.단추.length === 2, p1.단추.join(' '));
    /* ★ 폰에는 오른쪽 창이 없어 <b>레일이 유일한 길</b>입니다 — 「했어요」 뒤에도
       머리가 말한 그 분이 눈앞에 서야 합니다 (0-1) */
    const 폰흐름 = [];
    for (let i = 0; i < 3; i++) {
      const st = await look(pg3);
      폰흐름.push((st.장 || '?') + ' ' + (st.카드 || '?') + (st.머리.indexOf(st.카드) >= 0 ? '✓' : '✗ 머리=' + st.머리.slice(0, 18)));
      await click(pg3, '.hv2 .hfw-go .y');
      await pg3.waitForTimeout(1800);
    }
    ok('⑦c 폰에서도 넘길 때마다 <b>머리가 말한 그 분이 눈앞에</b> 섬 (레일이 유일한 길)',
      폰흐름.every(t => t.indexOf('✓') > 0), 폰흐름.join(' · '));
    /* ⑦d ◀ ▶ 로 둘러보시다 「했어요」 를 누르시면 — <b>지금 장으로 돌아와야</b> 합니다 */
    await click(pg3, '.hv2 .qnv button:last-child');   /* ▶ 한 장 둘러보기 */
    await pg3.waitForTimeout(2200);
    const 둘러 = await look(pg3);
    await click(pg3, '.hv2 .hfw-go .y');
    await pg3.waitForTimeout(2200);
    const 돌아 = await look(pg3);
    /* ★ 걸개는 「머리와 눈앞이 같은가」 하나입니다. 「둘러본 분과 다른가」 로 재면
       둘러본 다음 장이 바로 지금 장이 되는 <b>정상인 때</b>를 틀렸다고 합니다 (8번). */
    ok('⑦d ◀ ▶ 로 둘러보는 길은 살아 있음 (그 사이엔 머리와 눈앞이 다름 · 6번)',
      !!둘러.카드 && 둘러.머리.indexOf(둘러.카드) < 0, '머리 ' + 둘러.머리.slice(0, 16) + ' / 눈앞 ' + 둘러.카드);
    ok('⑦e 둘러보신 뒤 「했어요」 를 누르면 <b>머리와 눈앞이 다시 같아짐</b> (0-1)',
      !!돌아.카드 && 돌아.머리.indexOf(돌아.카드) >= 0, 돌아.장 + ' ' + 돌아.카드 + ' / 머리 ' + 돌아.머리.slice(0, 16));

    /* ⑧ 글씨 15px 아래 없음 (판 X1071) */
    const small = await pg.evaluate(() => {
      const bad = [];
      document.querySelectorAll('.hv2 .hfw, .hv2 .hfw *').forEach(e => {
        const t = (e.textContent || '').trim(); if (!t) return;
        const f = parseFloat(getComputedStyle(e).fontSize || '16');
        if (f && f < 15) bad.push(Math.round(f) + 'px ' + t.slice(0, 12));
      });
      return bad.slice(0, 3);
    });
    ok('⑧ 따라가기에 15px 아래 글씨 없음 (판 X1071)', small.length === 0, small.join(' · '));

    /* ⑨ 누르는 칸 44px 이상 */
    const tiny = await pg3.evaluate(() => {
      const bad = [];
      document.querySelectorAll('.hv2 .hfw button').forEach(e => {
        const r = e.getBoundingClientRect();
        if (r.height && r.height < 44) bad.push(Math.round(r.height) + 'px ' + (e.innerText || '').slice(0, 10));
      });
      return bad;
    });
    ok('⑨ 폰에서 따라가기 단추가 44px 이상', tiny.length === 0, tiny.join(' · '));

    const bad = errs.filter(e => !/ERR_FAILED|ERR_ABORTED|ERR_BLOCKED|Failed to fetch/.test(e));
    ok('⑩ 따라가는 동안 터진 데 없음', bad.length === 0, bad.slice(0, 2).join(' | '));
  } catch (e) {
    ok('⛔ 재다가 터졌습니다', false, String(e).slice(0, 200));
  }

  await b.close();
  srv.close();
  const nope = out.filter(x => !x.pass);
  out.forEach(x => console.log((x.pass ? '  ✓ ' : '  ✗ ') + x.name + (x.pass ? (x.info ? '  — ' + x.info : '') : '  ← ' + x.info)));
  console.log(nope.length ? '\ncheck-hfw: ' + nope.length + '개 틀림' : '\ncheck-hfw: ' + out.length + '개 다 맞음');
  process.exit(nope.length ? 1 : 0);
})();
