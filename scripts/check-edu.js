/* ══════════════════════════════════════════════════════════════════
   check-edu.js — 🌱 <b>성장</b> — 입사부터 경력자까지 한 길로
   (판 X379 · X380 → X409 → X467 → X475)

   사장님 말씀 (2026-11-06) — 「큰 카테고리에서 <b>교육</b>도 하나 만들어줘
   <b>도구 밑에</b> 거기에 교육자료 쓸것들 다 정리해서 넣어주고」.
   사장님 말씀 (2026-11-10) — 「입사부터, 과정, 경력자까지 레벨업이 되도록 …
   교육이나 지식에 관련된 엄청난 내용들 싹 정리해서 하나로 만들고,
   <b>단순화</b>하는 과정과 <b>숙지</b>하는 과정을 「성장」 칸이라는 아래 다
   만들고 정리」.

   ── 재어 보고 안 것 ───────────────────────────────────────────────
   과정이 셋(마스터 과정 14일 · 90일 아카데미 · 보험 마스터 아카데미)인데
   서로 몰랐고, 90일 아카데미는 「APEX 본인 점검란」 이라는 이름 뒤에 숨어
   있었습니다. 숙지하는 틀(열두 주제 · 교재 장 · 스스로 합격)은 숨은
   성장판 안에 이미 있었습니다. 지식은 서랍 다섯 갈래에 흩어져 있었습니다.

   ── 이 자가 지키는 것 ─────────────────────────────────────────────
     [1] 「성장」 묶음이 <b>상담 도구 바로 밑</b>이다 — 옛 이름 「교육」 이 안 남았다.
     [2] 교재 일곱이 <b>성장</b>에 있고, 현장에서 쥐는 일곱은 <b>상담 도구</b>에 남았다.
     [3] ★ <b>길이 하나도 안 사라졌다</b> (6번) — 일곱과 90일 아카데미가 그대로 열린다.
     ★ 판 X888 — 사장님 말씀 (2026-12-14) 「성장로드맵 다 지워버리고, 이거로(신입 4주 교과서) 하나
       만들고 … 이어서 더욱 더 전문가로 성장하도록 변액교육 보험마스터아카데미에 변액교육으로」.
       옛 [4]~[8] · [12](레벨 다섯 · 열두 주제 · 매번 찾기 · 고객 앞 분류)는 화면과 함께 걷었습니다.
     ★ 판 X939 — 사장님 말씀 (2026-12-14) 「복잡하게 숨어있잖아. 성장과정 그딴거 없이 신입 4주 교과서
       대표메뉴로 만들어라」. 🌱 성장 과정 화면은 걷고 메뉴 「성장」 에는 🎓 정착 4주 교과서 한 칸만.
     [4] 🎓 대표 칸 — 성장 묶음에 서는 칸은 교과서 <b>하나</b> · 누르면 바로 교과서 · 옛 이름 edu 도 교과서로 ·
         성장 과정 화면(지금 할 것 · 길 둘)은 <b>없다</b> · 전체 과목은 교과서 맨 아래 접혀.
     [5] 교재 장 이름(GR_ACAD)은 <b>교재 원본</b>과 같다 (1번).
     [6] ★ 지금 할 것 하나(grNow — 홈 「📚 공부」 가 부름) — 안 연 기기는 「아직 시작 전」(수를 지어내지 않음) ·
         교과서 다음 과제 · 통과하면 변액 과정 다음 걸음 · 그 문은 아카데미 #VAR 로 · 서버 0번.
     [7] ★ 진도는 그 화면이 남긴 요약을 읽기만 — 성장 과정은 과제 수 · 기준 · 걸음 표를 안 든다 (5번).
     [9] <b>등급 문</b>이 산다 — 전체 과목에서 설계사에게는 EM 두 칸이 안 서고, 교육매니저에게는 선다.
    [10] 「언제 쓰는지」 분류(NAV_WHEN)는 <b>안 건드렸다</b>.
    [11] 누르는 칸 44px 이상 · 글씨 13px 이상 · 그림 파일 0 · 서버는 합격 한 줄을
         처음 한 번만 · 콘솔 조용 · 폰 폭에서 옆으로 안 밀린다.

   ★ 네 자리 등록(메뉴·분류표·지도 사전·지도 그림)은 <b>check-newscr</b> 가
     봅니다 — 여기서 또 보지 않습니다 (5번).
   ★ ✍️ 콘텐츠 갈래는 <b>check-conthub</b> 가 봅니다.
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = process.cwd(), PORT = 9221;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
             '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8' };
const srv = http.createServer((q, s) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  try { if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); } catch (e) {}
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
const GROW = fs.readFileSync(path.join(ROOT, 'app', 'apex-grow.js'), 'utf8');
const ACAD = ['data1.js', 'data2.js', 'index.html']
  .map(f => fs.readFileSync(path.join(ROOT, 'app', '보험아카데미', f), 'utf8')).join('\n');

/* 옮긴 교재 일곱 — 말씀하신 「교육자료 쓸것들」 */
const 옮긴것 = ['bohum', 'ta_train', 'jiin_grow', 'ta_say', 'rej_gym', 'bcd_lec', 'fp_talk'];
/* 현장에서 고객 앞에 쥐는 것 — 상담 도구에 <b>남아야</b> 합니다 */
const 남을것 = ['ta_script', 'saybook', 'silson5', 'mikki_talk', 'dz_guide', 'kijun', 'sangdam'];

const SEED = () => {
  try { localStorage.setItem('apex_login_ok','1'); localStorage.removeItem('apex_grow_v1'); } catch(e){}
  ['osLoadProfile','osProfileApply','osShowLoginGate','arLoad','osLoadClients',
   'osCliInfoLoad','osRepListLoad'].forEach(n => { window[n] = function(){}; });
  window.cmLoadAll = function(cb){ CM.loaded=true; if(cb)cb(); };
  window.setupDone = function(){return true;}; window.setupCanRun = function(){return true;};
  window.osTabAllowed = function(){return true;}; window.toast = function(){};
  OS.profile={id:'me',user_id:'me',name:'홍길동',role:'fp',team:'A',active:true};
  OS.session={user:{id:'me'}};
  OSC.loaded=true; OSC.list=[]; CM.loaded=true; CM.meta={};
  /* 서버 대신 — 어떤 사슬로 불러도 빈 답을 주고, <b>합격 줄(scope pass)을 읽은
     횟수</b>만 셉니다 (7번). 다른 화면도 이 문을 쓰므로 사슬이 끊기면 안 됩니다. */
  window.__sbCalls = 0;
  window.osClient = function(){
    const mk = () => { let pass = false, sel = false;
      const p = new Proxy(function(){}, {
        get(t, k){
          if (k === 'then') return (ok, no) => { if (pass && sel) window.__sbCalls++;
            return Promise.resolve({ data: pass && sel ? [{ items: {} }] : [], error: null }).then(ok, no); };
          return (...a) => { if (k === 'eq' && a[0] === 'scope' && a[1] === 'pass') pass = true;
                             if (k === 'select') sel = true; return p; };
        } });
      return p; };
    return { from(){ return mk(); }, auth: { getSession(){ return Promise.resolve({ data: {} }); } } };
  };
  try{ osHideLoginGate(); }catch(e){}
};

(async () => {
  console.log('🎓 성장 — 정착 4주 교과서가 대표 칸 (판 X379 · X380 → X409 → X475 → X888 → X939)');

  await new Promise(r => srv.listen(PORT, r));
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 390, height: 844 } });
  const 정적 = /fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr\.net|cdnjs\.cloudflare|unpkg\.com/;
  /* 바깥을 막습니다 — 안 막으면 CI 에서 진짜 자료가 그려집니다 (check-netblock) */
  await ctx.route('**://**', r => {
    const u = r.request().url();
    return (u.indexOf('127.0.0.1:' + PORT) >= 0 || 정적.test(u)) ? r.continue() : r.abort();
  });
  const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(String(e).slice(0, 160)));
  await pg.goto('http://127.0.0.1:' + PORT + '/app/', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof go === 'function' && typeof grAllPane === 'function', { timeout: 60000 });
  await pg.evaluate(SEED);

  sec('[1] 「성장」 묶음이 <b>상담 도구 바로 밑</b>이다');
  const 차례 = await pg.evaluate(() => TABS.map(g => g.group));
  const i도구 = 차례.indexOf('상담 도구'), i성장 = 차례.indexOf('성장');
  is(i성장 >= 0, '  「성장」 묶음이 있다' + (i성장 < 0 ? ' ← 없습니다' : ''));
  is(i도구 >= 0 && i성장 === i도구 + 1,
     '  차례가 <b>상담 도구 → 성장</b> 이다 ← ' + 차례.slice(Math.max(0, i도구 - 1), i도구 + 3).join(' → '));
  is(차례.indexOf('교육') < 0 && 차례.indexOf('교육 자료') < 0, '  옛 이름 「교육」 · 「교육 자료」 묶음이 남아 있지 않다');

  sec('[2] 교재 일곱은 <b>성장</b>에 · 현장에서 쥐는 것은 <b>상담 도구</b>에');
  const 자리 = await pg.evaluate(() => {
    const m = {};
    TABS.forEach(g => (g.items || []).forEach(it => { m[it.id] = g.group; }));
    return m;
  });
  const 안옮김 = 옮긴것.filter(id => 자리[id] !== '성장');
  is(안옮김.length === 0, '  교재 <b>일곱</b>이 성장 갈래에 있다' +
     (안옮김.length ? ' ← ' + 안옮김.map(x => x + '(' + (자리[x] || '없음') + ')').join(', ') : ''));
  const 끌려감 = 남을것.filter(id => 자리[id] !== '상담 도구');
  is(끌려감.length === 0, '  현장에서 쥐는 <b>일곱</b>은 상담 도구에 남았다' +
     (끌려감.length ? ' ← ' + 끌려감.map(x => x + '(' + (자리[x] || '없음') + ')').join(', ') : ''));

  sec('[3] ★ <b>길이 하나도 안 사라졌다</b> (6번)');
  for (const id of 옮긴것.concat(['academy'])) {
    const 열림 = await pg.evaluate((k) => new Promise(r => {
      go(k);
      setTimeout(() => r({
        글자: (document.querySelector('#dynPane') || { innerText: '' }).innerText.replace(/\s+/g, ' ').trim().length,
        덮개: /-mode\b/.test(document.body.className),
        메뉴: (typeof navItemOf === 'function' && navItemOf(k)) ? navItemOf(k).title : '' }), 900);
    }), id);
    is((열림.글자 > 40 || 열림.덮개) && !!열림.메뉴,
       '  ' + id + ' — 메뉴에 「' + (열림.메뉴 || '(없음)') + '」 로 있고 열린다');
  }
  const 이름 = await pg.evaluate(() => (navItemOf('academy') || {}).title);
  is(이름 === '90일 아카데미', '  「APEX 본인 점검란」 이 <b>90일 아카데미</b> 로 불린다 ← ' + 이름);
  const 옛낱말 = await pg.evaluate(() => /본인 점검란/.test((navItemOf('academy') || {}).ak || ''));
  is(옛낱말, '  옛 이름은 <b>찾기 낱말</b>에 남았다 — 옛 이름으로 찾아도 열린다');

  sec('[4] 🎓 대표 칸 — 정착 4주 교과서 하나 · 성장 과정 화면은 없다 (판 X939)');
  const E = await pg.evaluate(() => new Promise(r => {
    const g = TABS.filter(x => x.group === '성장')[0] || { items: [] };
    const 선칸 = g.items.filter(x => !x.hide).map(x => x.id);
    go('edu');
    setTimeout(() => {
      const all = document.querySelector('#dynPane details.gr-all');
      const pane = document.querySelector('#dynPane');
      try { if (typeof navMainPaint === 'function') navMainPaint(); } catch (e) {}
      const 기둥 = document.querySelector('#navMain [data-go="sinip"]');
      r({ 선칸, 기둥: 기둥 ? 기둥.innerText.replace(/\s+/g, ' ').trim() : '',
      제목: (document.querySelector('#dynPane .page-title') || {}).innerText || '',
      틀: !!document.querySelector('#dynPane iframe[src="sinip.html"]'),
      옛화면: document.querySelectorAll('#dynPane .gr-now, #dynPane .gr-pst, #dynPane .gr-seg, #dynPane .gr-lad').length,
      그리개: typeof renderGrow,
      전체: !!all, 접힘: all ? !all.open : false,
      맨아래: !!(all && pane && pane.querySelector('.tab-pane, .page-hd') && (all.compareDocumentPosition(document.querySelector('#dynPane iframe')) & Node.DOCUMENT_POSITION_PRECEDING)),
      글: pane ? pane.innerText : '',
      img: document.querySelectorAll('#dynPane img').length,
      sw: document.documentElement.scrollWidth, iw: innerWidth }); }, 900);
  }));
  is(E.선칸.length === 1 && E.선칸[0] === 'sinip', '  메뉴 「성장」 에 서는 칸은 <b>🎓 정착 4주 교과서 하나</b> ← ' + E.선칸.join(' · '));
  is(/정착 4주 교과서/.test(E.기둥), '  ☰ 서랍 맨 위 기둥(「오늘 하루」 위)에 <b>🎓 정착 4주 교과서</b>가 바로 선다 ← ' + (E.기둥 || '(없음)'));
  is(/정착 4주 교과서/.test(E.제목) && E.틀, '  옛 이름(edu)으로 불러도 <b>교과서가 바로</b> 열린다 ← ' + E.제목);
  is(E.옛화면 === 0 && E.그리개 === 'undefined', '  🌱 성장 과정 화면(지금 할 것 · 길 둘)이 <b>없다</b> (사장님 말씀 「성장과정 그딴거 없이」)');
  is(E.전체 && E.접힘 && E.맨아래, '  📚 전체 과목은 교과서 <b>맨 아래 접혀</b> 있다 — 띠가 이 표로 열넷을 엽니다');
  is(!/undefined|NaN|\[object/.test(E.글), '  화면에 <b>부서진 값</b>이 없다');
  is(E.img === 0, '  <b>그림 파일을 안 받아 온다</b> — img ' + E.img + '개 (9번)');
  is(E.sw <= E.iw, '  폰 폭(' + E.iw + 'px)에서 <b>옆으로 안 밀린다</b> ← ' + E.sw + 'px');

  /* ★ 판 X942 — 「서 있나」 가 아니라 <b>보이나</b>를 잽니다. 판 X939 에는 줄이 DOM 에 서 있어 [4] 가 초록이었는데,
     라이브 폰(iPhone 13 · 화면 안쪽 664)에서 공지 칸(약 60px)이 서자 서랍 아래 띠(로그인 · 건의함)에 <b>가려</b> 내려야만
     보였습니다. 공지 칸만큼 키를 세워 두고 서랍을 열어, 그 줄 한가운데를 누르면 <b>그 줄</b>이 받는지 봅니다 (8번). */
  sec('[4-1] 🎓 교과서 줄이 폰 서랍을 <b>열자마자 보인다</b> — 공지 칸이 서도 아래 띠에 안 가린다 (판 X942)');
  await pg.setViewportSize({ width: 390, height: 664 });   /* iPhone 13 브라우저 안쪽 높이 — 라이브에서 가린 그 키 */
  await pg.waitForTimeout(300);
  const V = await pg.evaluate(() => new Promise(r => {
    const vp = { w: innerWidth, h: innerHeight };
    const nt = document.getElementById('osNoticeNav');
    if (nt) { nt.innerHTML = '<div style="height:80px">공지 자리</div>'; }
    try { if (typeof navMainPaint === 'function') navMainPaint(); } catch (e) {}
    const sb = document.querySelector('.sidebar');
    const 열림전 = sb ? sb.className : '';
    try { if (typeof toggleNav === 'function' && !(sb && /open/.test(sb.className))) toggleNav(); } catch (e) {}
    setTimeout(() => {
      const row = document.querySelector('#navMain [data-go="sinip"]');
      const host = document.getElementById('navHost'); if (host) host.scrollTop = 0;
      let 받음 = '', 자리 = null;
      if (row) {
        const b = row.getBoundingClientRect(); 자리 = [Math.round(b.top), Math.round(b.bottom)];
        const el = document.elementFromPoint(Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2));
        받음 = el ? (row.contains(el) ? 'row' : ((el.id || el.className || el.tagName) + '').slice(0, 40) + ' · ' + (el.textContent || '').trim().slice(0, 16)) : '(없음)';
      }
      try { if (typeof toggleNav === 'function') toggleNav(); } catch (e) {}
      if (nt) nt.innerHTML = '';
      r({ 받음, 자리, vp, 열림전 });
    }, 700);
  }));
  await pg.setViewportSize({ width: 390, height: 844 });
  is(V.받음 === 'row', '  서랍을 열고 그 줄을 누르면 <b>교과서 줄</b>이 받는다 (공지 칸 80px · 화면 ' + V.vp.w + '×' + V.vp.h + ') ← ' + V.받음 + (V.자리 ? ' @' + V.자리.join('~') + 'px' : ''));

  sec('[5] 교재 장 이름은 <b>교재 원본</b>과 같다 (1번)');
  const 이름표 = {};
  (GROW.match(/GR_ACAD=\{[\s\S]*?\};/) || [''])[0].replace(/(\w+):'([^']+)'/g, (m, k, v) => { 이름표[k] = v; });
  const 어긋남 = Object.keys(이름표).filter(k => {
    const t = 이름표[k];
    return ACAD.indexOf('id:"' + k + '"') >= 0 ? ACAD.indexOf('title:"' + t + '"') < 0
         : ACAD.indexOf("id:'" + k + "',title:'" + t + "'") < 0;
  });
  is(Object.keys(이름표).length >= 11 && 어긋남.length === 0,
     '  교재 장 이름 ' + Object.keys(이름표).length + '개가 <b>교재 원본</b>과 같다' + (어긋남.length ? ' ← ' + 어긋남.join(', ') : ''));

  sec('[6] ★ <b>지금 할 것 하나</b>(grNow · 홈 「📚 공부」) — 교과서 다음 과제 → 다 마치면 🎓 전문가 2주(판 X1038) · 모르면 모른다고');
  const S = await pg.evaluate(() => {
    const 서버전 = window.__sbCalls;
    ['apex_sinip_sum_v1', 'apex_sinip_ex_sum_v1', 'bohum_var_sum_v1'].forEach(k => localStorage.removeItem(k));
    const a = grNow();
    localStorage.setItem('apex_sinip_sum_v1', JSON.stringify({ name: '홍길동', done: 12, of: 44, pass: false, text: '보완교육·재평가', next: { n: 13, t: '고객 니즈 질문' } }));
    const b = grNow();
    localStorage.setItem('apex_sinip_sum_v1', JSON.stringify({ name: '홍길동', done: 44, of: 44, pass: true, text: '통과', next: null }));
    localStorage.setItem('apex_sinip_ex_sum_v1', JSON.stringify({ name: '홍길동', done: 3, of: 10, pass: false, text: '진행 중', next: { k: 'D4', t: '🛏️ 4일차 · 4권 — 입원 · 간병과 생활 담보' } }));
    const c = grNow();
    let 연곳 = ''; const 옛 = window.bohumAt; window.bohumAt = h => { 연곳 = h; };
    try { (new Function(c.open))(); } catch (e) {} window.bohumAt = 옛;
    ['apex_sinip_sum_v1', 'apex_sinip_ex_sum_v1', 'bohum_var_sum_v1'].forEach(k => localStorage.removeItem(k));
    return { a, b, c, 연곳, 서버: window.__sbCalls - 서버전 };
  });
  is(/시작/.test(S.a.n) && /아직 시작 전/.test(S.a.d) && !/\d+ \/ \d+/.test(S.a.d), '  한 번도 안 연 기기 — 수를 <b>지어 적지 않고</b> 「아직 시작 전」 ← ' + S.a.n);
  is(/13번 · 고객 니즈 질문/.test(S.b.n) && /12 \/ 44/.test(S.b.d) && S.b.i === 0, '  교과서 중이면 <b>교과서가 남긴 다음 과제</b> ← ' + S.b.n);
  is(/4일차 · 4권/.test(S.c.n) && /3 \/ 10/.test(S.c.d) && S.c.i === 1, '  교과서를 통과하면 <b>전문가 2주의 다음 날</b> ← ' + S.c.n);
  is(S.연곳 === 'EX', '  그 문은 보험 마스터 아카데미의 <b>전문가 2주(#EX)</b>로 ← ' + (S.연곳 || '(안 감)'));
  is(S.서버 === 0, '  서버를 안 부른다 — ' + S.서버 + '번 (7번)');

  sec('[7] ★ 진도를 <b>여기서 세지 않는다</b> — 그 화면이 남긴 요약을 읽기만 (5번)');
  const SIN = fs.readFileSync(path.join(ROOT, 'app', 'sinip.html'), 'utf8');
  const VC = fs.readFileSync(path.join(ROOT, 'app', '보험아카데미', 'varcourse.js'), 'utf8');
  is(/function snSaveLocal\(\)\{[^\n]*snSumWrite\(\);\}/.test(SIN) && /var j=snJudge\(c\)/.test(SIN.slice(SIN.indexOf('function snSumWrite'))),
     '  교과서는 저장할 때마다 <b>판정(snJudge) 그대로</b> 요약을 남긴다');
  is(/function vcSave\(v[^)]*\)\{[^\n]*vcSumWrite\(v\b/.test(VC), '  변액 과정은 합격을 누를 때마다 요약을 남긴다');
  is(!/SN_RULE|SN_TASKS|VC_STEPS|>= ?3\b/.test(GROW), '  apex-grow.js 는 과제 수 · 판정 기준 · 걸음 표를 <b>따로 들고 있지 않다</b>');

  sec('[9] <b>등급 문</b> — 못 여는 칸은 안 그린다 (1번)');
  const 문 = await pg.evaluate(() => new Promise(r => {
    const 센다 = () => [].slice.call(document.querySelectorAll('#dynPane .gr-sb .n'))
                        .map(x => x.innerText.replace(/\s+/g, ' ').trim()).join(' | ');
    OS.profile.role = 'fp'; go('sinip'); GR.allOpen = true; GR.subj = {}; GR_SUBJ.forEach((x, i) => { GR.subj[i] = 1; }); grPaint();
    setTimeout(() => {
      const 설계사 = 센다();
      OS.profile.role = 'education_manager'; grPaint();
      setTimeout(() => { const em = 센다(); OS.profile.role = 'fp'; GR.subj = {}; GR.allOpen = false; grPaint(); r({ 설계사, 교육매니저: em }); }, 300);
    }, 300);
  }));
  is(!/운영센터|교육 캘린더/.test(문.설계사), '  설계사에게는 <b>EM 두 칸이 안 선다</b>');
  is(/운영센터/.test(문.교육매니저) && /교육 캘린더/.test(문.교육매니저), '  교육매니저에게는 <b>선다</b>');

  sec('[10] 「언제 쓰는지」 분류는 <b>안 건드렸다</b>');
  const W = await pg.evaluate((o) => {
    const out = {};
    o.forEach(id => { out[id] = NAV_WHEN[id] || '(없음)'; });
    return { 분류: out, sinip: NAV_WHEN['sinip'] || '(없음)' };
  }, 옮긴것);
  const 바뀜 = 옮긴것.filter(id => W.분류[id] !== (id === 'bohum' ? 'know' : 'meet'));
  is(바뀜.length === 0, '  옮긴 일곱의 「언제 쓰는지」 가 <b>그대로</b>다' +
     (바뀜.length ? ' ← ' + 바뀜.map(x => x + '→' + W.분류[x]).join(', ') : ''));
  is(W.sinip === 'know', '  🎓 정착 4주 교과서(옛 성장 칸 자리)는 <b>찾아보고 배우기</b> 다 ← ' + W.sinip);

  sec('[11] 읽히나 · 누를 수 있나 · 조용한가');
  const R = await pg.evaluate(() => new Promise(r => {
    const out = { h: [], fs: [] };
    const 잰다 = () => {
      [].slice.call(document.querySelectorAll('#grHost button, #grHost input')).forEach(b => {
        if (b.offsetParent) out.h.push(Math.round(b.getBoundingClientRect().height)); });
      [].slice.call(document.querySelectorAll('#grHost *')).forEach(e => {
        if (e.offsetParent && [].some.call(e.childNodes, n => n.nodeType === 3 && n.textContent.trim()))
          out.fs.push(parseFloat(getComputedStyle(e).fontSize)); });
    };
    go('sinip'); 잰다();
    GR.allOpen = true; GR.subj = { 0: 1, 1: 1 }; grPaint(); 잰다();
    GR.allOpen = false; GR.subj = {}; grPaint();
    r({ h: Math.min.apply(null, out.h), fs: Math.min.apply(null, out.fs) });
  }));
  is(R.h >= 44, '  누르는 칸이 <b>44px 이상</b> — 가장 낮은 칸 ' + R.h + 'px');
  is(R.fs >= 13, '  글씨가 <b>13px 이상</b> — 가장 작은 글씨 ' + R.fs + 'px');
  const 그리개 = ['grAllPane', 'grInnerHtml', 'grNow', 'grStage', 'grSum', 'grAllHtml', 'grAllRows'];
  const 조용 = 그리개.filter(n => {
    const i = GROW.indexOf('function ' + n + '(');
    if (i < 0) return true;
    const j = GROW.indexOf('\nfunction ', i + 10);
    return /osClient\(|sb\.from\(|fetch\(/.test(GROW.slice(i, j < 0 ? GROW.length : j));
  });
  is(조용.length === 0, '  그리는 함수가 <b>서버를 안 부른다</b> (7번)' + (조용.length ? ' ← ' + 조용.join(', ') : ''));
  is(errs.length === 0, '  콘솔이 조용하다' + (errs.length ? ' ← ' + errs[0] : ''));

  await br.close(); srv.close();
  console.log('\n──────────────────────────────');
  if (bad) { console.log('✗ ' + bad + '가지가 어긋납니다'); process.exit(1); }
  console.log('✓ 성장 — 도구 바로 밑에 🎓 정착 4주 교과서 한 칸 · 성장 과정 화면 없음 · 지금 할 것은 홈 공부가 · 전체 과목은 교과서 맨 아래, 길은 하나도 안 사라졌습니다.');
})();
