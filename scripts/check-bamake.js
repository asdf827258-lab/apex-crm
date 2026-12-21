/* ══════════════════════════════════════════════════════════════════
   보장분석 전 · 후 만들기 — 메뉴를 누르면 <b>바로</b> 이 화면이 뜨는가.
   그리고 고객 365일에 <b>한 고객 한 줄</b>로 저장되는가.

   ■ 이 화면은 app/ba.html 한 파일이다. 앱은 <b>띄우고 저장만</b> 한다.
   ■ 아무 창이나 보낸 쪽지로 고객 파일에 글이 써지면 안 된다.
   ────────────────────────────────────────────────────────────────── */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);

const srv = http.createServer((rq, rs) => {
  let pn = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, pn);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.html$/.test(f) ? 'text/html; charset=utf-8' : 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});

(async () => {
  console.log('보장분석 전 · 후 만들기 — 메뉴에서 바로 뜨는가 · 고객에게 저장되는가');
  is(fs.existsSync(path.join(ROOT, 'app/ba.html')), 'app/ba.html 파일이 있다');
  const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');

  sec('[1] 이 화면이 들고 있어야 할 것 — 하나라도 빠지면 안 된다');
  [['자동 보장분석', 'function fitCalc('], ['윤시현의 두뇌', 'function brainPick('],
   ['상담 포인트', 'function pointCalc('], ['연령대별 기준', 'var AGE_GUIDE='],
   ['보장분석 기준', 'var STUDY_DOC'], ['사용방법', 'function guideHtml('],
   ['시뮬레이션', 'function simCalc('], ['경제활동기', 'function lifeCalc('],
   ['인체 해부도', 'function anatSvg('], ['납입 보험료', 'function premCalc('],
   ['표준 담보표', 'function stBody('], ['KB 보장분석 읽기', 'function kbParse('],
   ['셈하는 기준(가정치)', 'function assumeHtml('], ['더 넣을 것', 'function needList('],
   ['옛 자료 되살리기', 'function migrate('],
   ['상담 흐름', 'function flowCalc('], ['왜 나에게 맞는가', 'function whyHtml(']
  ].forEach(function (x) { is(BA.indexOf(x[1]) >= 0, x[0] + ' 이 들어 있다'); });
  is(/AI\s*를 부르지 않는다|AI 판단/.test(BA), 'AI 를 부르지 않는다고 적혀 있다');
  is(!/callAI\s*\(|generateContent|api\.openai/.test(BA), '실제로 <b>AI 를 부르지 않는다</b>');

  await new Promise(r => srv.listen(0, r));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 950 } }); await page.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://127.0.0.1:' + srv.address().port + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2200);

  sec('[2] 메뉴를 누르면 바로 뜨는가');
  const m = await page.evaluate(() => {
    let it = null, grp = null;
    TABS.forEach(g => (g.items || []).forEach(x => { if (x.id === 'frmake') { it = x; grp = g.group; } }));
    /* 판 X887 — 「증권 분석」 이 「🛡 보장분석」 묶음 판 한 칸이 되어 이 줄은 목록에서 숨고 판에 섭니다.
       지키는 것은 「메뉴에서 그 자리로 가는 길」 — 제 줄이 보이거나, 같은 칸에 <b>보이는</b> 묶음 판의 줄(HUB_MAP)로 서 있거나 */
    const host = (typeof csgHostOf === 'function') ? csgHostOf('frmake') : '';
    let hostVis = false; TABS.forEach(g => { if (g.group === grp) (g.items || []).forEach(x => { if (x.id === host && !x.hide) hostVis = true; }); });
    const row = !!(host && typeof csgMembers === 'function' && csgMembers(host).indexOf('frmake') >= 0);
    return { has: !!it, title: it && it.title, grp: grp, hide: !!(it && it.hide), host: host, hostVis: hostVis, row: row,
             opens: (typeof openBa === 'function'),
             wired: /openBa\(\)/.test(String(go)) };
  });
  is(m.has && (!m.hide || (m.hostVis && m.row)), '메뉴에서 「' + (m.title || '?') + '」 로 가는 길이 보인다 (' + m.grp + ' — ' +
     (!m.hide ? '제 줄' : ('「' + m.host + '」 묶음 판 ' + (m.hostVis ? '보임' : '숨음 ✗') + ' · 판의 줄 ' + (m.row ? '있음' : '없음 ✗'))) + ')');
  is(m.opens && m.wired, '그 메뉴가 <b>이 화면</b>을 연다 — 옛 리포트가 아니다');

  const opened = await page.evaluate(() => {
    OSC.current = { id: 'c-test', name_masked: '홍○동' };
    openBa();
    return { on: document.getElementById('baScreen').classList.contains('on'),
             src: document.getElementById('baFrame').getAttribute('src'),
             cid: BA.cid };
  });
  is(opened.on && opened.src === 'ba.html', '누르면 <b>바로</b> 전용 화면이 뜬다 (' + opened.src + ')');
  is(opened.cid === 'c-test', '보던 고객을 <b>들고</b> 연다');
  /* 「바로」 라는 말은 <b>싣기를 기다리지 않는다</b>는 뜻이다 */
  const fast = await page.evaluate(() => {
    document.getElementById('baScreen').classList.remove('on');
    const f = document.getElementById('baFrame');
    f._mounted = false; f.removeAttribute('src');
    openBa();
    /* 부른 <b>그 순간</b> 화면이 이미 서 있어야 한다 */
    return { on: document.getElementById('baScreen').classList.contains('on'),
             hash: location.hash };
  });
  is(fast.on, '누른 <b>그 순간</b> 화면이 선다 — 싣기를 기다리지 않는다');
  is(fast.hash === '#frmake', '주소가 <b>#frmake</b> 로 남아 새로고침해도 돌아온다');
  const boot = await page.evaluate(() => (typeof baBoot === 'function') && /frmake/.test(String(baBoot)));
  is(boot, '주소로 바로 들어와도 <b>그 화면</b>이 뜬다 (baBoot)');
  const keep = await page.evaluate(() => /_mounted/.test(String(exitBa)) === false);
  is(keep, '나갔다 들어와도 <b>틀을 안 내린다</b> — 두 번째부터는 즉시 뜨고 적은 것도 안 사라진다');

  await page.waitForTimeout(2200);
  const fr = page.frames().filter(f => /ba\.html/.test(f.url()))[0];
  is(!!fr, '화면이 실제로 실린다');
  if (fr) {
    /* ★ 「1초 기다렸으니 다 실렸겠지」 로 재지 않는다. ba.html 은 6천 줄이
       넘어서, 느린 기계에서는 그 사이에 스크립트가 아직 안 돈다. 그러면
       <b>화면은 멀쩡한데 점검만</b> 「INFRAME is not defined」 로 터진다 —
       기계가 느리다는 이유로 우는 알람은 사람이 점검을 안 믿게 만든다 (8번).
       실려야 할 것이 <b>실제로 실렸는지</b>를 기다리고, 그래도 안 실리면
       터지지 말고 <b>못 실렸다고 말한다.</b>                              */
    let ready = true;
    try {
      await fr.waitForFunction(
        () => typeof INFRAME !== 'undefined' && !!document.getElementById('baSaveBtn'),
        { timeout: 20000 });
    } catch (e) { ready = false; }
    is(ready, '화면 안의 스크립트가 <b>끝까지 돈다</b>' + (ready ? '' : ' — 20초를 기다려도 안 돌았다'));
    const inside = ready ? await fr.evaluate(() => ({
      alive: typeof S === 'object' && S !== null,
      inframe: INFRAME === true,
      btn: !!document.getElementById('baSaveBtn'),
      shown: document.getElementById('baSaveBtn').style.display !== 'none'
    })) : { alive: false, inframe: false, btn: false, shown: false };
    is(inside.alive, '화면 안이 <b>멈추지 않고</b> 살아 있다');
    is(inside.inframe && inside.btn && inside.shown, '워크스페이스 안이라 <b>「고객 365일에 저장」</b> 단추가 선다');

    /* ══ 🔁 갱신주기 — 판 X423 ═══════════════════════════════════════════
       판 X131 이 「갱신일은 못 합니다」 라고 화면에 적어 둔 자리입니다.
       보험 한 줄에 그 칸이 없었기 때문입니다. 칸을 만들었으니, 이제
       <b>적은 것만</b> 셈이 되는지 · <b>안 적은 것은 안 세우는지</b> 를 봅니다.
       ★ 셈을 여기서 베껴 적지 않습니다 — 「7해 전에 들고 3년마다면
         <b>2해 뒤</b>」 라는 것은 손으로 셀 수 있는 사실이고, 그것만 견줍니다.
       ★ 오늘이 언제든 같은 답이 나오게 <b>오늘에서 거꾸로</b> 세웁니다.    */
    sec('[2-1] 🔁 갱신 — 적어 두신 계약만 · 날짜는 가입일+주기로 (판 X423)');
    const RN = ready ? await fr.evaluate(() => {
      const d = new Date(), ty = d.getFullYear(), mm = ('0' + (d.getMonth() + 1)).slice(-2);
      const put = (rnw, start) => {
        S.before = [{ id: 'p1', co: '삼성', nm: '암보험', term: '', start: start,
                      years: '', rnw: rnw, premMan: '', act: 'keep', kb: false,
                      cov: {}, cov2: {} }];
        const e = baEndOf();
        return (e && e.rnw) ? (e.rnw.ym + '/' + e.rnw.every) : null;
      };
      /* 칸을 <b>진짜로 그려</b> 봅니다 — 손으로 만든 반쪽 계약이 아니라
         addPol 이 만드는 그 줄로 (그래야 이 자가 화면과 같은 것을 봅니다) */
      let row = '';
      try {
        S.before = []; addPol('before'); S.before[0].rnw = '5';
        row = polHtml(S.before[0], 'before', 0);
      } catch (e) { row = 'ERR ' + e; }
      return {
        칸: /갱신주기/.test(row) && /'rnw'/.test(row),
        줄: row.slice(0, 120),
        고를것: /value="no"[^>]*>비갱신</.test(row) && /value="3"/.test(row),
        고른것: /value="5" selected/.test(row),
        기본모름: (typeof addPol === 'function') ? (function () {
            const keep = S.before.slice(); addPol('before');
            const v = S.before[S.before.length - 1].rnw; S.before = keep; return v;
          })() : 'x',
        셋:       put('3',  (ty - 7) + '-' + mm),
        모름:     put('',   (ty - 7) + '-' + mm),
        비갱신:   put('no', (ty - 7) + '-' + mm),
        가입일없음: put('3', ''),
        해지한것: (function () {
            S.before = [{ id: 'p1', co: '삼성', nm: '암보험', start: (ty - 7) + '-' + mm,
                          rnw: '3', act: 'cancel', cov: {}, cov2: {} }];
            const e = baEndOf(); return (e && e.rnw) ? e.rnw.ym : null;
          })(),
        바람: (ty + 2) + '-' + mm + '/3'
      };
    }) : null;
    is(!!RN && RN.칸, '계약 적는 칸에 <b>갱신주기</b> 가 선다' +
       (RN && !RN.칸 ? ' — ' + RN.줄 : ''));
    is(!!RN && RN.고를것 && RN.고른것,
       '고를 것에 <b>비갱신</b>·햇수가 있고, 적어 둔 것이 골라져 있다');
    is(!!RN && RN.기본모름 === '',
       '새 계약은 <b>「모름」 으로 시작한다</b> — 「비갱신」 으로 짐작해 두지 않는다 (1번)');
    is(!!RN && RN.셋 === RN.바람,
       '7해 전 가입 · 3년 갱신 → <b>2해 뒤 그 달</b>이다 (받음 ' +
       (RN && RN.셋) + ' · 바람 ' + (RN && RN.바람) + ')');
    is(!!RN && RN.모름 === null,
       '<b>주기를 안 적으면 아무 날도 안 만든다</b> (1번) — 받음 ' + (RN && RN.모름));
    is(!!RN && RN.비갱신 === null,
       '<b>「비갱신」 은 아는 답</b>이라 역시 안 세운다 — 받음 ' + (RN && RN.비갱신));
    is(!!RN && RN.가입일없음 === null,
       '가입 달을 모르면 <b>주기만으로 날을 만들지 않는다</b> (1번) — 받음 ' +
       (RN && RN.가입일없음));
    is(!!RN && RN.해지한것 === null,
       '<b>해지할 보험</b>의 갱신은 안 세운다 — 없어질 보험입니다 (받음 ' +
       (RN && RN.해지한것) + ')');

    sec('[3] 저장 — 한 고객에 한 줄, 아무나 못 쓴다');
    const said = await page.evaluate(async () => {
      window.__t = [];
      const o = window.toast; window.toast = function (x) { window.__t.push(x); };
      /* ① 남의 창이 보낸 쪽지 — <b>받으면 안 된다</b> */
      window.postMessage({ type: 'apexBaSave', title: '나쁜 저장', state: {} }, '*');
      await new Promise(r => setTimeout(r, 300));
      const bad = window.__t.slice();
      window.toast = o;
      return { bad: bad };
    });
    is(said.bad.length === 0, '<b>우리가 띄운 틀이 아닌 곳</b>에서 온 쪽지는 안 받는다');

    const said2 = await page.evaluate(() => {
      window.__t = [];
      const o = window.toast; window.toast = function (x) { window.__t.push(x); };
      baSave({ title: 't', state: { v: 3 } });
      window.toast = o;
      return window.__t.join(' | ');
    });
    is(/로그인/.test(said2), '로그인 없이 저장하면 <b>그렇다고 말한다</b> — 조용히 실패하지 않는다');

    const src = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
    const seg = src.slice(src.indexOf('function baSave('), src.indexOf('function baAskSave('));
    /* ⚠ <b>2026-11-15 (판 X458) — 재는 법을 고쳤습니다. 약속은 그대로입니다.</b>
       여기는 날글자 <b>kind:'ba_state'</b> 가 있는지를 보고 있었습니다. 그런데 바로 그
       <b>날글자로 흩어 적은 것</b>이 사장님 말씀 「보장분석 전후에서 어디서든 공유가
       안되잖아」 의 원인이었습니다 — 담는 쪽은 'ba_state', 꺼내는 쪽은 'baba' 라
       고객 창이 <b>있는 것을 없다고</b> 적었습니다. 이제 갈래를 <b>대장(CHK_KIND)</b>
       한 곳에서만 알고, 담는 쪽도 그것을 부릅니다.
       ★ 그래서 <b>셋을 봅니다</b> — 있는 표에 담는가 · 갈래를 대장에게 묻는가 ·
         <b>날글자를 다시 박지 않았는가</b>. 마지막이 없으면 누가 도로 박아도 조용합니다. */
    is(/from\('saved_reports'\)/.test(seg),
       '저장은 <b>이미 있는 표</b>(saved_reports)에 한다 — 새 표를 안 만든다');
    is(/kind:\s*CHK_KIND/.test(seg),
       '  ★ 갈래는 <b>대장(CHK_KIND)</b>에게 묻는다 — 여기 글자를 적으면 꺼내는 쪽과 갈립니다 (5번)');
    is(!/'ba_state'/.test(seg),
       '  ★ 날글자 <b>\'ba_state\'</b> 를 여기 다시 박지 않았다 (판 X458 에서 데인 자리)');
    is(/BA\.rid[\s\S]{0,200}update\(/.test(seg), '두 번 저장해도 <b>한 고객에 한 줄</b>이다 — 쌓지 않는다');
    is(/osRepMask/.test(seg), '제목은 <b>가린 이름</b>으로 저장한다');
    /* ── 실명이 <b>정말</b> 안 나가는지 서버로 가는 것을 잡아 본다 ──
       osRepMask 는 CRM 이 아는 이름만 가린다. 화면에 손으로 적은 이름은
       모르니 그대로 나갔다 — 「홍철호 보장 전·후」 가 실제로 찍혔다.  */
    const leak = await page.evaluate(async () => {
      const bak = { p: OS.profile, s: OS.session };
      OS.profile = { id:'x', role:'advisor' }; OS.session = { user:{ id:'adv-1' } };
      BA.cid='c-test'; BA.name=''; BA.rid=null;
      let sent=null; const rc=window.osClient, rt=window.toast;
      /* 가짜 서버는 <b>진짜 클라이언트만큼</b> 갖춰야 한다. 이 창이 열려 있는
         동안 앱은 표 열여덟 개를 건드린다 — 출근표·오늘 점검·설정값·통화…
         메서드가 하나라도 빠지면 그 배경 쓰기가 터지고, 재려는 것과 아무
         상관 없는 자리에서 [5] 「오류가 없다」 가 빨개진다. 어느 표에 쓰기가
         떨어지는지는 타이밍이라 판마다 켜졌다 꺼졌다 했다 — 그런 알람은
         안 잡는 것보다 나쁘다 (CLAUDE.md 8).
         그리고 <b>재는 표만</b> 기록한다. 배경 쓰기가 sent 에 들어앉으면
         엉뚱한 줄을 놓고 「실명이 안 나갔다」 고 답하게 된다. */
      const fake=function(val){
        const q=val||{data:[],error:null};
        const o={ then:function(f,g){ return Promise.resolve(q).then(f,g); },
                  catch:function(f){ return Promise.resolve(q).catch(f); } };
        ['select','eq','neq','in','is','gt','gte','lt','lte','like','ilike','or','not',
         'order','limit','range','single','maybeSingle'].forEach(function(k){ o[k]=function(){ return o; }; });
        return o;
      };
      window.osClient=function(){ return { from:function(t){
        const put=function(row){ if(t==='saved_reports') sent={t:t,row:row};
                                 return fake({data:[{id:'r1'}],error:null}); };
        const o=fake();
        o.insert=put; o.update=put; o.upsert=put; o.delete=function(){ return fake(); };
        return o;
      } }; };
      window.toast=function(){};
      baSave({ title:'홍철호 보장 전·후', state:{ v:3, who:{ name:'홍철호', age:'45' } }, sum:{ name:'홍철호' } });
      /* 판 X478 — 이제 누를 때마다 고르는 창이 뜹니다. 지금 고객(맨 위)을 그대로 누릅니다 */
      await new Promise(r=>setTimeout(r,300));
      const cr=document.querySelector('#osCliPick .osCliPickRow.cur'); if(cr)cr.click();
      await new Promise(r=>setTimeout(r,400));
      window.osClient=rc; window.toast=rt; OS.profile=bak.p; OS.session=bak.s;
      if(!sent)return { none:true };
      const str=JSON.stringify(sent.row);
      return { real: str.indexOf('홍철호')>=0, title: sent.row.title, name:(sent.row.content.state.who||{}).name };
    });
    is(!leak.none && leak.real === false,
       '화면에 <b>손으로 적은 실명</b>도 서버로 안 나간다 — 제목 「' + (leak.title||'?') + '」 · 자료 안 「' + (leak.name||'?') + '」');

    /* ── 판 X478 · 사장님 말씀 2026-11-18 「고객 365일에 저장하는 거 클릭하면 다시 재선택할 수 있도록」 ──
       전에는 한 번 정해진 고객이 있으면 고르는 창 없이 그분께 바로 저장해, 잘못 고른 고객을 바꿀 길이 없었습니다.
       ① 정해진 고객이 있어도 <b>누를 때마다</b> 고르는 창이 뜨고, 그분이 맨 위에 「지금 저장된 곳」 으로 표시된다
       ② 다른 고객을 고르면 <b>그분</b>에게 저장되고, 그분의 줄이 이미 있으면 새로 쌓지 않고 <b>그 줄을 고친다</b>
       ③ 다음에 누르면 이번엔 바꾼 고객이 맨 위다                                                                    */
    const RP = await page.evaluate(async () => {
      const bak = { p: OS.profile, s: OS.session };
      OS.profile = { id:'x', role:'advisor' }; OS.session = { user:{ id:'adv-1' } };
      BA.cid='c-a'; BA.name='김○○'; BA.rid='r-a';
      const log=[]; const rc=window.osClient, rt=window.toast; const toasts=[];
      const fake=function(val,t){
        const q=val||{data:[],error:null}; const eqs=[];
        const o={ then:function(f,g){ return Promise.resolve(typeof q==='function'?q(eqs):q).then(f,g); },
                  catch:function(f){ return Promise.resolve(q).catch(f); } };
        ['select','neq','in','is','gt','gte','lt','lte','like','ilike','or','not',
         'order','limit','range','single','maybeSingle'].forEach(function(k){ o[k]=function(){ return o; }; });
        o.eq=function(k,v){ eqs.push([k,v]); return o; };
        return o;
      };
      window.osClient=function(){ return { from:function(t){
        let o;
        if(t==='clients') o=fake({data:[{id:'c-b',name_masked:'이○○'},{id:'c-a',name_masked:'김○○'}],error:null});
        else if(t==='saved_reports') o=fake(function(eqs){
          const c=(eqs.find(e=>e[0]==='client_id')||[])[1];
          return {data:c==='c-b'?[{id:'r-b'}]:[],error:null}; });
        else o=fake();
        const put=function(kind){ return function(row){ const eqs=[]; const r=fake({data:[{id:'new'}],error:null});
          const eq0=r.eq; r.eq=function(k,v){ if(t==='saved_reports')log.push({kind:kind,row:row,where:[k,v]}); return eq0(k,v); };
          if(t==='saved_reports'&&kind==='insert')log.push({kind:kind,row:row});
          return r; }; };
        o.insert=put('insert'); o.update=put('update'); o.upsert=put('upsert'); o.delete=function(){ return fake(); };
        return o;
      } }; };
      window.toast=function(x){ toasts.push(x); };
      const wait=ms=>new Promise(r=>setTimeout(r,ms));
      const st={ v:3, who:{ name:'', age:'45' } };
      /* ① */
      baSave({ title:'t', state:st, sum:{} }); await wait(300);
      const box1=document.getElementById('osCliPick');
      const rows1=box1?[...box1.querySelectorAll('.osCliPickRow')]:[];
      const first1=rows1[0]?{id:rows1[0].getAttribute('data-id'),cur:rows1[0].classList.contains('cur'),txt:rows1[0].textContent}:null;
      const head1=box1?box1.querySelector('#osCliPickList').textContent:'';
      /* ② 다른 고객(이○○)을 고른다 */
      const other=rows1.find(b=>b.getAttribute('data-id')==='c-b'); if(other)other.click();
      await wait(400);
      const after={cid:BA.cid,name:BA.name,rid:BA.rid,log:log.slice(),toast:toasts.join(' | ')};
      /* ③ 다시 누른다 */
      baSave({ title:'t', state:st, sum:{} }); await wait(300);
      const box3=document.getElementById('osCliPick');
      const r3=box3&&box3.querySelector('.osCliPickRow');
      const first3=r3?{id:r3.getAttribute('data-id'),cur:r3.classList.contains('cur')}:null;
      const x=document.getElementById('osCliPickX'); if(x)x.click();
      window.osClient=rc; window.toast=rt; OS.profile=bak.p; OS.session=bak.s;
      return { open1:!!box1, first1, head1, n1:rows1.length, after, first3 };
    });
    is(RP.open1 && RP.first1 && RP.first1.id==='c-a' && RP.first1.cur && /지금 저장된 곳/.test(RP.first1.txt) && RP.n1===2,
       '정해진 고객이 있어도 <b>누를 때마다 고르는 창</b>이 뜨고, 그분이 맨 위 「지금 저장된 곳」 (한 번씩만 · ' + RP.n1 + '줄)');
    is(/지금은 김○○님에게 저장됩니다/.test(RP.head1), '창 위에 「지금은 ○○님에게 저장됩니다」 라고 먼저 말한다');
    const L=RP.after.log;
    is(RP.after.cid==='c-b' && L.length===1 && L[0].kind==='update' && L[0].where[1]==='r-b',
       '다른 고객을 고르면 <b>그분의 줄(r-b)</b>을 고친다 — 김○○ 줄(r-a)도 안 건드리고 새로 쌓지도 않는다 — ' + JSON.stringify(L.map(l=>[l.kind,l.where&&l.where[1]])));
    is(/이○○님 자료로 저장/.test(RP.after.toast), '저장 알림이 <b>바꾼 고객</b> 이름으로 나온다 — ' + RP.after.toast);
    is(RP.first3 && RP.first3.id==='c-b' && RP.first3.cur, '다음에 누르면 <b>바꾼 고객</b>이 맨 위다');
  }

  sec('[4] 혼자서도 열리는가 — 파일을 그냥 열었을 때');
  const solo = await browser.newPage({ viewport: { width: 1400, height: 900 } }); await solo.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  const se = []; solo.on('pageerror', e => se.push(e.message));
  await solo.goto('http://127.0.0.1:' + srv.address().port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await solo.waitForTimeout(1200);
  const s2 = await solo.evaluate(() => {
    const b = document.getElementById('baSaveBtn');
    const cs = b ? getComputedStyle(b) : null;
    const r = b ? b.getBoundingClientRect() : null;
    return {
      app: document.getElementById('app').innerHTML.length,
      inframe: INFRAME,
      섰나: !!(cs && cs.display !== 'none' && r.width > 0),
      흐린가: !!(b && b.className.indexOf('baOut') >= 0),
      귀띔: b ? (b.title || '') : ''
    };
  });
  is(s2.app > 5000, '워크스페이스 <b>없이도</b> 그대로 열린다 (' + s2.app + '자)');
  /* ★★ 판 X541 — 이 자는 「혼자 열면 저장 단추를 <b>안 세운다</b>」 를 지키고 있었습니다.
     그래서 사장님이 「파일로저장 옆에 원래 고객 파일에 저장 있었는데」 하고 찾으셨습니다 —
     밖에서 열면 그 칸이 <b>아예 사라져</b> 있었기 때문입니다.
     숨기는 것이 옳지 않습니다 (CLAUDE.md 6번 — 단추는 <b>정말로 할 일이 없을 때만</b>
     감춥니다). 저장할 데가 아주 없는 것이 아니라 <b>워크스페이스에서 열면 됩니다</b>.
     그 길을 그 자리에서 말해 주는 것이 맞습니다. 자를 그렇게 고칩니다. */
  is(s2.inframe === false, '혼자 연 것이 맞다 (INFRAME=false)');
  is(s2.섰나 === true, '혼자 열어도 <b>고객 저장 단추가 선다</b> — 숨기지 않습니다 (6번)');
  is(s2.흐린가 === true, '다만 <b>흐리게</b> 둔다 — 지금은 담을 수 없음을 눈으로 알립니다');
  is(/워크스페이스/.test(s2.귀띔), '<b>귀띔</b>이 까닭을 말한다 — 「' + s2.귀띔.slice(0, 28) + '…」');

  sec('[5] 화면이 멈추지 않는가');
  is(errs.length === 0, '워크스페이스에서 오류가 없다' + (errs.length ? ' — ' + errs[0] : ''));
  is(se.length === 0, '혼자 열 때 오류가 없다' + (se.length ? ' — ' + se[0] : ''));

  await browser.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(bad ? ('✗ ' + bad + '군데가 걸렸습니다.') : '보장 전 · 후 만들기 점검 통과 — 메뉴에서 바로 뜨고, 고객에게 한 줄로 저장됩니다.');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
