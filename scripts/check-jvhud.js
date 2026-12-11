/* 🛰 <b>자비스 HUD · 목소리 · 「모든 내용을 이어서」</b> (판 X336)

   사장님 말씀 2026-11-04 —
   「자비스를 완전 대폭 업그레이드 해줘, 마치 아이언맨 나오는 자비스처럼 화면을 만들고
    목소리를 개조해. 그리고, 어떤 질문을 하든, 메인세션에 있는 모든 내용을 연결해서 찾아줘」
   고르신 것 — 바탕은 「자비스만 검은 HUD」 · 목소리는 「AI 남자 목소리」.

   ── 여기서 지키는 것 ──────────────────────────────────────────
     [1] HUD 가 선다 — 원자로 · 이름 · 상태 · 이어 둔 곳의 수. 상태(data-st)를 칠하는 곳은
         <b>hudSet 하나</b>다 (5번). 물으면 「찾는 중」 이 되었다가 답이 서면 돌아온다
     [2] 고객 수 · 보험 자료 수는 <b>읽은 뒤에만</b> — 안 읽었으면 「아직 안 읽음」 (0 이 아니다 · 1번)
     [3] ★★ AI 목소리로 <b>고객 실명 · 전화번호를 안 보낸다</b> (3번) — 그런 말 · 앱에 시켜
         읽어 온 값이 든 답은 서버를 안 부른다. 보낸 글에도 실명 0
     [4] ★ 서버를 아낀다 (7번) — 같은 말은 다시 안 받는다 · 160자까지만 보낸다 ·
         한도(429)에 막히면 그 창에서는 더 안 부르고 <b>기기 목소리로</b> 돌아간다
     [5] 모델 이름이 「없다」(404 not found) 면 <b>다음 모델</b>로 — 막힘과 없음은 다르다
     [6] 받은 소리(PCM)를 <b>울림 사슬</b>로 낸다 · 기기 목소리는 남자 목소리를 먼저 고른다 ·
         🤖 사이보그 결(판 X413 · 「목소리만 조금 더 사이보그 같이」) — 금속 공명 · 링 변조 · 디지털 결 · 「삐릭」 ·
         소리가 찢어지지 않고(최대 < 1) 은은하게보다 너무 크거나 작지 않다 · 결 고르개 둘 · 고른 결이 담긴다
     [7] 📢 공지 — 본체가 받아 둔 공지(OS_NTC)를 찾는다 · 「공지」 를 물었을 때만 ·
         안 받았으면 「안 읽음」 · 다른 물음(스물네 가지)에 끼지 않는다 (8번)
     [8] 🔭 찾아본 곳 — 갈래 수가 JV_FIND 와 같다 · 갈래 이름은 <b>펼칠 때</b>만 채운다
     [10] 📅 📝 🌱 (판 X337 · 사장님 말씀 2026-11-05 「일정이랑 상담카드 코칭도 자비스에 연결해줘」)
          — 일정은 내 캘린더와 <b>같은 한 벌</b>(mcalItems) · 이름으로 물으면 그 분 것만 ·
          안 읽은 갈래는 「빠졌다」 고 밝힌다 · 상담카드 · 내 코칭 · 팀 코칭 · 안 열었으면 「안 읽음」 ·
          「쓰는 법」 물음 스물넷에 안 낀다 · ★★ AI · AI 목소리로 그 글(병력 · 이름)이 안 간다 (3번)
     [11] 🗂 메뉴(TABS)의 화면 <b>전부</b>를 이름만 말해도 자비스가 그 화면을 연다 — 메뉴를 줄이는 전제
     [12] 🛰 MARK II(판 X347 · 「아이언맨처럼 !!」) — 판 셋 · 시계 · 부팅 장면(센 수 그대로 · 한 창에 한 번) · 말로 묻기 단추
     [13] 🔎 라이브에서 물어 보고 고친 것(판 X352) — 「읽는 중」 쪽지 · 연금 물음의 곁가지 · DB/GMDB · 「도구」 · 인사/고마워/감사로그
     [14] 💬 답 칸 흰 바탕 · 도현체 · Pretendard · Tossface(판 X353 · 「대답 하는 부분은 흰색 배경으로 … 도현체, 토스 글씨체 및 아이콘」)
     [9] 콘솔 오류 0 · 바깥 주소 0
   ★ 이름은 「홍길동」 (3번).                                                     */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9083;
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
const SRC = fs.readFileSync(path.join(ROOT, 'app/apex-map.html'), 'utf8');

/* check-jvfind 의 「어디서 · 어떻게」 물음과 같은 결 — 여기서 공지가 끼면 헛것입니다 */
const HOWTO = ['고객 등록은 어디서 해?', '청구 서류 어떻게 받아?', '보장분석 어떻게 해?', '증권 PDF 를 받았어',
  '고객이 보험을 정리하고 싶대', '아침에 뭐부터 해?', '연금 상담 하려면?', '팀원 실적은 어디서 봐?',
  '보험료 비교해달래', '폰에 앱 설치 어떻게 해', '실비 계산 어떻게 해', '교통사고 났대', '법인 대표 상담',
  'DB 배정 받은 거 어디서 봐', '약속 잡힌 고객 일정 넣기', '신상품 나왔는데 뭐 권하지', '질병코드 찾기',
  '재무설계 계산기 어떻게 써?', '인스타 올릴 거 만들기', '거절한 고객 다시 연락하고 싶어', '화면이 이상해',
  '상속 증여 상담', '오늘 챙길 고객 누구야', '교육 일정 알려줘'];

const SEED = () => {
  try { localStorage.setItem('apex_login_ok','1'); } catch(e){}
  window.osLoadProfile=function(){}; window.osProfileApply=function(){};
  window.osShowLoginGate=function(){}; window.arLoad=function(){};
  window.osLoadClients=function(){}; window.cmLoadAll=function(cb){ if(cb)cb(); };
  window.toast=function(){};
  window.setupDone=function(){return true;}; window.setupCanRun=function(){return true;};
  window.osTabAllowed=function(){return true;};
  OS.profile={id:'me',user_id:'me',name:'윤설계',role:'fp',team:'A',active:true};
  OS.session={user:{id:'me'}};
  OSC.loaded=true; OSC.busy=false; OSC.err='';
  CM.loaded=true; AR.loaded=true; AR.busy=''; AR.cliRows=[]; AR.db=[];
  OSC.list=[{id:'c0',name_masked:'홍○○',advisor_id:'me',stage:'AP',created_at:'2026-08-01',phone:'010-1234-5678'}];
  try{ cmRealSet('c0','홍길동'); }catch(e){}
  OS_NTC.loaded=true;
  OS_NTC.list=[{id:'n1',text:'11월 교육 안내\n화요일 오전 10시 본사 3층에서 신상품 교육이 있습니다.',on:true,ts:'2026-11-03T01:00:00Z',by:'지점장',mustAck:true},
               {id:'n2',text:'주차 안내\n지하 2층은 공사 중입니다.',on:true,ts:'2026-11-01T01:00:00Z',by:'총무'},
               {id:'n3',text:'내린 공지',on:false,ts:'2026-11-04T01:00:00Z',by:'총무'}];
  try{ osHideLoginGate(); }catch(e){}
  try{ renderNav(); }catch(e){}
  go('home');
};

/* 가짜 소리 — 0.1초짜리 16비트 PCM. 구글이 돌려주는 꼴 그대로입니다 */
const PCM_B64 = Buffer.alloc(4800).toString('base64');
const TTS_OK = JSON.stringify({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'audio/L16;codec=pcm;rate=24000', data: PCM_B64 } }] } }] });

(async () => {
  console.log('자비스 HUD · 목소리 · 모든 내용을 이어서 (판 X336)');
  await new Promise(r => srv.listen(PORT, r));
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const outside = [], TTS = [], CHAT = [];
  let ttsMode = 'ok';
  await ctx.route('**://**', rt => { const u = rt.request().url();
    if (u.indexOf('127.0.0.1:' + PORT + '/api/gemini') >= 0) {
      let body = {}; try { body = JSON.parse(rt.request().postData() || '{}'); } catch (e) {}
      /* 목소리 부름만 셉니다 — AI 의견을 묻는 부름(글)은 check-jvfind 가 봅니다 */
      const audio = !!(body.generationConfig && (body.generationConfig.responseModalities || []).indexOf('AUDIO') >= 0);
      if (!audio) CHAT.push(JSON.stringify(body));
      if (!audio) return rt.fulfill({ status: 200, contentType: 'application/json',
        body: JSON.stringify({ candidates: [{ content: { parts: [{ text: '{"answer":"","steps":[],"next":[]}' }] } }] }) });
      TTS.push(body);
      if (ttsMode === '404' && body.model === 'gemini-2.5-flash-preview-tts')
        return rt.fulfill({ status: 404, contentType: 'application/json', body: JSON.stringify({ error: { message: 'models/gemini-2.5-flash-preview-tts is not found for API version v1beta' } }) });
      if (ttsMode === '504') return rt.fulfill({ status: 504, contentType: 'application/json', body: JSON.stringify({ message: 'Task timed out after 10.00 seconds' }) });
      if (ttsMode === '429') return rt.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify({ error: { message: 'Resource has been exhausted' } }) });
      return rt.fulfill({ status: 200, contentType: 'application/json', body: TTS_OK });
    }
    if (u.indexOf('127.0.0.1:' + PORT) >= 0) return rt.continue();
    outside.push(u);
    return rt.fulfill({ status: 200, contentType: 'application/javascript', body: '' }); });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push('' + (e && e.message)));
  await p.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  await p.evaluate(SEED);
  await p.waitForTimeout(800);
  await p.evaluate(() => go('apexmap'));
  await p.waitForTimeout(2200);
  const f = p.frame({ url: /apex-map\.html/ });
  is(!!f, '자비스 모드가 <b>앱 안에서</b> 열린다');
  if (!f) { await b.close(); srv.close(); process.exit(1); }
  await f.evaluate(() => { ['gproxy','proxy','apikey','gkey'].forEach(k => LS.del(k)); modeLabel(); });
  outside.length = 0;

  sec('[1] HUD 가 선다 · 상태를 칠하는 곳은 하나');
  const H = await f.evaluate(() => ({
    hud: !!document.getElementById('hud'), svg: !!document.querySelector('#hud svg .core'),
    name: (document.querySelector('.hud-name') || {}).textContent || '', st: document.getElementById('hud').getAttribute('data-st'),
    stat: document.getElementById('hudStat').innerText.replace(/\s+/g, ' '),
    bg: getComputedStyle(document.body).backgroundColor }));
  is(H.hud && H.svg && /J\.A\.R\.V\.I\.S/.test(H.name), 'HUD — 원자로(SVG 직접 그림) · 이름 「' + H.name + '」');
  is(/\(\s*[0-9]\s*,\s*[0-9]{1,2}\s*,\s*[0-9]{1,2}/.test(H.bg) || /rgb\(3, 11, 22\)/.test(H.bg), '바탕이 <b>검은 HUD</b> — ' + H.bg + ' (사장님이 고르신 것)');
  const nSet = (SRC.match(/setAttribute\('data-st'/g) || []).length;
  is(nSet === 1 && /function hudSet\(st\)\{[^}]*setAttribute\('data-st'/.test(SRC), '상태(data-st)를 칠하는 곳 <b>' + nSet + '</b> — hudSet 하나 (5번)');
  const S1 = await f.evaluate(() => { ask('보장분석 어떻게 해?'); return document.getElementById('hud').getAttribute('data-st'); });
  await p.waitForTimeout(1300);
  const S2 = await f.evaluate(() => document.getElementById('hud').getAttribute('data-st'));
  is(S1 === 'think' && S2 === 'idle', '물으면 「찾는 중」(' + S1 + ') → 답이 서면 「대기」(' + S2 + ')');
  is(/화면 \d+/.test(H.stat) && /자료 갈래 \d+/.test(H.stat), '이어 둔 곳의 수 — ' + H.stat);

  sec('[2] 안 읽은 것은 「아직 안 읽음」 (1번)');
  const U = await f.evaluate(() => { var P = kbApp(), o = P.OSC.loaded, d = P.DZ_DATA;
    /* 판 X347 — 시스템 판은 이름과 값을 양 끝에 세워 innerText 에 줄바꿈이 섞입니다. 빈칸을 하나로 접어 잽니다 */
    var T = function(){ return document.getElementById('hudStat').innerText.replace(/\s+/g, ' '); };
    P.OSC.loaded = false; P.DZ_DATA = null; hudStats(); var t = T();
    P.OSC.loaded = o; P.DZ_DATA = d; hudStats(); return {off:t, on:T()}; });
  is(/고객 아직 안 읽음/.test(U.off) && /보험 자료 아직 안 읽음/.test(U.off) && !/고객 0/.test(U.off), '안 읽었을 때 — 「고객 아직 안 읽음 · 보험 자료 아직 안 읽음」 (0 이 아닙니다)');
  is(/고객 1명/.test(U.on), '읽은 뒤에는 센 수 — 「고객 1명」');

  sec('[3] ★★ AI 목소리로 고객 실명 · 번호를 안 보낸다 (3번)');
  /* 누르기 전에는 AI 목소리를 안 부른다 — 열 때마다 서는 인사말이 서버를 부르면 안 됩니다 (7번) */
  TTS.length = 0;
  await f.evaluate(() => { LS.set('gproxy', '/api/gemini'); JV_VOX.pick = 'ai:Charon'; JV_VOX.dead = ''; JV_VOX.model = ''; JV_VOX.cache = {}; JV_VOX.keys = [];
    TTS.on = true; JV_VOX.armed = false; speak(jvHello().answer); });
  await p.waitForTimeout(500);
  is(TTS.length === 0, '누르시기 전(창을 막 연 인사말) — AI 목소리 부름 <b>' + TTS.length + '</b>');
  await p.mouse.click(200, 300);
  const ARM = await f.evaluate(() => JV_VOX.armed);
  is(ARM, '한 번 누르시면 그때부터 AI 목소리를 씁니다');
  await f.evaluate(() => { JV_VOX.armed = true; voxCtx(); });
  TTS.length = 0;
  await f.evaluate(() => { speak('홍길동님 다음 할 일은 증권 전달입니다.'); speak('연락처는 010-1234-5678 입니다.'); speak('보장 점검 하시면 됩니다.', {priv:1}); });
  await p.waitForTimeout(600);
  is(TTS.length === 0, '실명 · 전화번호 · 일꾼 값이 든 말 — 서버 부름 <b>' + TTS.length + '</b> (기기 목소리가 읽습니다)');
  const C = await f.evaluate(async () => { var c0 = JV_VOX.dead; ask('홍길동 연락처 알려줘'); await new Promise(r => setTimeout(r, 400)); return c0; });
  is(TTS.length === 0, '「홍길동 연락처」 답을 읽을 때도 서버 부름 <b>' + TTS.length + '</b>');

  sec('[4] ★ 서버를 아낀다 (7번)');
  TTS.length = 0;
  const LONG = '보장분석은 증권을 넣고 담보를 견주는 일입니다. ' + '그다음에는 빠진 담보를 짚고 고객께 보여 드리면 됩니다. '.repeat(8);
  await f.evaluate((t) => speak(t), LONG);
  await p.waitForTimeout(900);
  const sent = TTS[0] ? (TTS[0].contents[0].parts[0].text || '') : '';
  is(TTS.length === 1 && TTS[0].model === 'gemini-2.5-flash-preview-tts' &&
     TTS[0].generationConfig.responseModalities[0] === 'AUDIO' &&
     TTS[0].generationConfig.speechConfig.voiceConfig.prebuiltVoiceConfig.voiceName === 'Charon',
     '처음 한 번 — 회사 통로로 AI 목소리(' + (TTS[0] ? TTS[0].model + ' · Charon' : '없음') + ')');
  const body = sent.replace(/^[\s\S]*?Text:\s*/, '');
  is(body.length <= 160 && body.length >= 30, '보낸 글 <b>' + body.length + '</b>자 — 머리 한두 문장만(160자까지 · 원래 ' + LONG.length + '자)');
  await f.evaluate((t) => speak(t), LONG);
  await p.waitForTimeout(500);
  is(TTS.length === 1, '같은 말을 다시 읽어도 서버 부름 그대로 <b>' + TTS.length + '</b> — 받아 둔 소리를 씁니다');
  const PL = await f.evaluate(() => ({ via: JV_VOX.via, an: !!JV_VOX.an || HUD.st === 'talk' || JV_VOX.via === 'ai' }));
  is(PL.via === 'ai', '받은 소리를 냈다 — ' + PL.via);
  ttsMode = '429'; TTS.length = 0;
  await f.evaluate(() => speak('한도 시험 첫 마디입니다.'));
  await p.waitForTimeout(700);
  await f.evaluate(() => speak('한도 시험 둘째 마디입니다.'));
  await p.waitForTimeout(500);
  const D = await f.evaluate(() => ({ dead: JV_VOX.dead, st: document.getElementById('hudStat').innerText.replace(/\s+/g, ' ') }));
  is(TTS.length === 1 && /429/.test(D.dead), '한도(429)에 막히면 그 창에서는 더 안 부른다 — 부름 <b>' + TTS.length + '</b> · 까닭 「' + D.dead + '」');
  is(/목소리 기기\(AI 막힘\)/.test(D.st), 'HUD 에 「목소리 기기(AI 막힘)」 — 막힌 것을 숨기지 않습니다');
  ttsMode = '504'; TTS.length = 0;
  await f.evaluate(() => { JV_VOX.dead = ''; JV_VOX.slow = 0; JV_VOX.cache = {}; JV_VOX.keys = []; speak('느린 첫 마디입니다.'); });
  await p.waitForTimeout(600);
  const D1 = await f.evaluate(() => JV_VOX.dead);
  await f.evaluate(() => speak('느린 둘째 마디입니다.'));
  await p.waitForTimeout(600);
  const D2 = await f.evaluate(() => JV_VOX.dead);
  is(!D1 && /504/.test(D2) && TTS.length === 2, '회사 통로가 늦어 끊으면(504) 한 번은 봐주고 두 번째에 막힘 — 「' + D1 + '」 → 「' + D2 + '」');

  sec('[5] 모델이 「없다」 면 다음 모델로 — 막힘과 없음은 다르다');
  ttsMode = '404'; TTS.length = 0;
  await f.evaluate(() => { JV_VOX.dead = ''; JV_VOX.model = ''; JV_VOX.cache = {}; JV_VOX.keys = []; speak('모델 시험입니다.'); });
  await p.waitForTimeout(900);
  const M = await f.evaluate(() => ({ model: JV_VOX.model, dead: JV_VOX.dead }));
  is(TTS.length === 2 && TTS[1].model === 'gemini-2.5-flash-tts' && M.model === 'gemini-2.5-flash-tts' && !M.dead,
     '404 not found → 다음 모델 「' + M.model + '」 · 부름 ' + TTS.length);
  ttsMode = 'ok';

  sec('[6] 울림 사슬 · 기기 목소리는 남자 먼저');
  is(/createConvolver\(\)/.test(SRC) && /createDelay\(/.test(SRC) && /createDynamicsCompressor\(\)/.test(SRC) && /createAnalyser\(\)/.test(SRC),
     '울림 — 메아리(Delay) · 잔향(Convolver) · 압축 · 파형(Analyser)');
  const V = await f.evaluate(() => VOICE_PREF.indexOf('InJoon') < VOICE_PREF.indexOf('Google 한국의'));
  is(V, '기기 목소리 차례 — 남자 목소리(InJoon 등)가 여자 목소리보다 앞');
  const O = await f.evaluate(() => { document.getElementById('aiBtn').click(); var s = document.getElementById('kVox');
    var r = {n:s.options.length, v:s.value, say:document.getElementById('kVoxSay').textContent}; document.getElementById('kCancel').click(); return r; });
  is(O.n === 4 && O.v === 'ai:Charon' && O.say.length > 10, '「AI 연결」 창에 목소리 고르개 ' + O.n + '가지 · 지금 「' + O.v + '」');
  /* 🤖 사이보그 결 (판 X413) — 같은 소리를 두 결로 <b>실제로 그려</b> 견줍니다(OfflineAudioContext) */
  const CY = await f.evaluate(async () => {
    const o = { def: JV_VOX.fx, cy: voxCyborg() };
    const n = 24000, pcm = new Float32Array(n);
    for (let i = 0; i < n; i++){ const t = i / 24000; pcm[i] = 0.5 * Math.sin(2 * Math.PI * 140 * t) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 4 * t)) + 0.2 * Math.sin(2 * Math.PI * 1100 * t); }
    const keep = voxCtx, kHud = hudSet, used = {};
    const render = async (fx) => {
      JV_VOX.fx = fx; const ctx = new OfflineAudioContext(1, 24000 * 1.3, 24000);
      ['createWaveShaper', 'createOscillator', 'createConvolver', 'createDelay'].forEach(k => { const f0 = ctx[k].bind(ctx); ctx[k] = function(){ used[fx + ':' + k] = (used[fx + ':' + k] || 0) + 1; return f0.apply(null, arguments); }; });
      voxCtx = function(){ return ctx; }; hudSet = function(){};
      voxPlay({ pcm, rate: 24000 }, JV_VOX.seq);
      const b = await ctx.startRendering(), d = b.getChannelData(0);
      let pk = 0, ss = 0; for (let i = 0; i < d.length; i++){ const v = Math.abs(d[i]); if (v > pk) pk = v; ss += d[i] * d[i]; }
      return { pk, rms: Math.sqrt(ss / d.length) };
    };
    try { o.c = await render('cyborg'); o.s = await render('soft'); } finally { voxCtx = keep; hudSet = kHud; JV_VOX.fx = o.def; }
    o.used = used;
    /* 고르개 */
    document.getElementById('aiBtn').click();
    const fx = document.getElementById('kVoxFx'); o.opts = [].map.call(fx.options, x => x.value).join(','); o.sel = fx.value;
    fx.value = 'soft'; fx.onchange.call(fx); o.saved = LS.get('jv_vox_fx', ''); o.now = JV_VOX.fx; o.say = document.getElementById('kVoxSay').textContent;
    fx.value = 'cyborg'; fx.onchange.call(fx); o.back = LS.get('jv_vox_fx', '');
    document.getElementById('kCancel').click();
    return o;
  });
  is(CY.def === 'cyborg' && CY.cy, '처음 결은 「사이보그」 (사장님 말씀대로)');
  is(CY.used['cyborg:createWaveShaper'] === 1 && CY.used['cyborg:createOscillator'] >= 2 && !CY.used['soft:createWaveShaper'] && !CY.used['soft:createOscillator'],
     '사이보그 — 디지털 결(WaveShaper) · 링 변조 · 「삐릭」(Oscillator) 을 얹고, 은은하게는 예전 그대로 (' + JSON.stringify(CY.used) + ')');
  is(CY.c.pk > 0.05 && CY.c.pk < 1 && CY.c.pk <= CY.s.pk * 1.15, '사이보그 소리가 찢어지지 않는다 — 최대 ' + CY.c.pk.toFixed(3) + ' (< 1 · 은은하게 ' + CY.s.pk.toFixed(3) + ' 의 1.15배 안)');
  is(CY.c.rms / CY.s.rms > 0.7 && CY.c.rms / CY.s.rms < 1.3, '은은하게보다 너무 크거나 작지 않다 — 소리 크기 비 ' + (CY.c.rms / CY.s.rms).toFixed(2) + ' (0.7~1.3)');
  is(CY.opts === 'cyborg,soft' && CY.sel === 'cyborg', '「AI 연결」 창에 목소리 결 고르개 둘 — ' + CY.opts);
  is(CY.saved === 'soft' && CY.now === 'soft' && /울림/.test(CY.say) && CY.back === 'cyborg', '고르면 그 결이 이 기기에 담기고 안내 글도 따라온다');

  sec('[7] 📢 공지 — 받아 둔 것에서 · 물었을 때만');
  const N1 = await f.evaluate(() => { var F = jvFind('공지 뭐 있어'); var n = F.filter(x => x.k === 'ntc')[0]; return n ? {rows:(n.rows || []).map(r => r.t + ' | ' + (r.s || []).join(' | '))} : null; });
  is(N1 && N1.rows.length === 2 && /11월 교육 안내/.test(N1.rows[0]) && !N1.rows.some(r => /내린 공지/.test(r)),
     '「공지 뭐 있어」 → 걸린 공지 ' + (N1 ? N1.rows.length : 0) + '건 · 새것 먼저 · 내린 공지 0');
  is(N1 && /확인 요청/.test(N1.rows[0]) && /2026-11-03/.test(N1.rows[0]), '확인 요청 · 올린 날까지');
  const N2 = await f.evaluate(() => { var n = jvFind('주차 공지').filter(x => x.k === 'ntc')[0]; return n ? (n.rows || []).length : -1; });
  is(N2 === 1, '「주차 공지」 → 주차 공지 하나만 (' + N2 + ')');
  const N3 = await f.evaluate((L) => L.filter(q => jvFind(q).some(x => x.k === 'ntc')), HOWTO);
  is(N3.length === 0, '다른 물음 ' + HOWTO.length + '가지에 공지가 끼지 않는다' + (N3.length ? ' ← ' + N3.join(' · ') : ''));
  const N4 = await f.evaluate(() => { var P = kbApp(); P.OS_NTC.loaded = false; var n = jvFind('공지 뭐 있어').filter(x => x.k === 'ntc')[0]; P.OS_NTC.loaded = true; return n ? n.wait || '' : 'none'; });
  is(N4 === '공지사항', '공지를 아직 안 받았으면 「안 읽음」 — 「없다」 고 하지 않습니다');
  const N5 = await f.evaluate(async () => { ask('공지 뭐 있어'); await new Promise(r => setTimeout(r, 300));
    var c = [].slice.call(document.querySelectorAll('#jLog .msg.j')).pop(); return c ? c.innerText : ''; });
  is(/11월 교육 안내/.test(N5), '물으면 카드에 공지가 선다');

  sec('[8] 🔭 찾아본 곳');
  const SC = await f.evaluate(async () => {
    ask('뇌졸중 화법'); await new Promise(r => setTimeout(r, 300));
    var c = [].slice.call(document.querySelectorAll('#jLog .msg.j')).pop(), d = c.querySelector('.j-scan');
    var names = {}; JV_FIND.forEach(f => names[f.n] = 1);
    var before = c.textContent, sum = d ? d.querySelector('summary').innerText : '';
    if (d) d.open = true; await new Promise(r => setTimeout(r, 120));
    return { sum, n:Object.keys(names).length, before:/고객 명단/.test(before), after:d ? d.querySelectorAll('.js-list span').length : 0,
             hit:d ? d.querySelectorAll('.js-list span.hit').length : 0 };
  });
  is(new RegExp('찾아본 곳 ' + SC.n + '갈래').test(SC.sum), '머리 — 「' + SC.sum + '」 · 갈래 수가 JV_FIND 와 같다(' + SC.n + ')');
  is(!SC.before && SC.after === SC.n, '갈래 이름은 펼칠 때만 — 펴기 전 「고객 명단」 글 0 · 편 뒤 ' + SC.after + '갈래');


  sec('[10] 📅 📝 🌱 일정 · 상담카드 · 코칭 (판 X337)');
  /* 본 화면이 들고 있을 자료를 넣어 둡니다 — 이름은 홍길동 · 성춘향 (3번) */
  const DAY = await f.evaluate(() => { var P = kbApp(), TD = P.mcalToday(), T1 = P.mcalShift(TD, 1);
    P.CM.meta = {c0:{bd:'', nx:[{k:'nx1', what:'홍길순 서류 받기', due:T1}], touch:[]}};
    P.AR.db = [{name:'홍길동', appt:T1 + 'T14:00', region:'강남', who:'me'}];
    P.FACT.list = [{id:'fc1', name:'홍길동', goal:'은퇴자금 준비', family:'배우자 · 자녀 1', budget:'월 50만원',
                    health:'고혈압약 복용', cats:['pension'], ts:Date.now(), ai:''}];
    P.MC.loaded = true; P.MC.err = '';
    P.MC.logs = [{id:'l1', coach_date:'2026-11-03', strength:'첫 마디가 좋아졌습니다', weak:'약속으로 잇기', todo:'하루 통화 서른 통', recheck_date:'2026-11-10'}];
    P.MC.notes = [{log_id:'l1', body:'다음 주까지 해 보겠습니다', share:true}]; P.MC.sig = [];
    P.CO.loaded = true; P.CO.err = '';
    P.CO.rows = [{id:'m1', name:'성춘향', team:'A', says:[{body:'대본 연습 중입니다', share:true}], logs:[],
                  last:{coach_date:'2026-11-04', todo:'TA 대본 연습', recheck_date:'2026-11-11'}}];
    return {TD:TD, T1:T1}; });
  const C1 = await f.evaluate(() => { var n = jvFind('내일 일정 뭐 있어').filter(x => x.k === 'cal')[0];
    return n ? {rows:(n.rows || []).map(r => r.t + ' | ' + (r.s || []).join(' | ')), priv:n.priv} : null; });
  is(C1 && C1.rows.length === 1 && /내일/.test(C1.rows[0]) && /📌 약속 14:00 · 강남 — 홍길동/.test(C1.rows[0]) && /▶ 할 일 — 홍길동: 홍길순 서류 받기/.test(C1.rows[0]),
     '「내일 일정 뭐 있어」 → 내일 한 장 — 약속(14:00 · 강남) · 할 일(서류 받기)' + (C1 ? ' ← ' + C1.rows[0].slice(0, 90) : ''));
  const C2 = await f.evaluate((T1) => { var P = kbApp(), L = P.mcalMine(P.mcalItems()[T1] || []).filter(x => x.k !== 'rt');
    var n = jvFind('내일 일정 뭐 있어').filter(x => x.k === 'cal')[0]; var t = n ? n.rows[0].t : '';
    return {app:L.length, jv:+((/(\d+)건/.exec(t) || [0, -1])[1])}; }, DAY.T1);
  is(C2.app === C2.jv && C2.app >= 2, '내 캘린더와 같은 한 벌 — 캘린더 ' + C2.app + '건 · 자비스 ' + C2.jv + '건 (mcalItems · 5번)');
  const C3 = await f.evaluate(() => { var n = jvFind('홍길동 약속 언제야').filter(x => x.k === 'cal')[0];
    return n ? {rows:n.rows.map(r => r.t + ' | ' + r.s.join(' | ')), used:n.used} : null; });
  is(C3 && C3.rows.length >= 1 && C3.rows.every(r => /홍길동/.test(r)) && C3.used.indexOf('홍길동') >= 0,
     '「홍길동 약속 언제야」 → 그 분 것만 ' + (C3 ? C3.rows.length : 0) + '일 · 물음의 이름은 AI 로 가기 전에 가린다');
  const C4 = await f.evaluate(() => { var P = kbApp(), o = P.OSC.loaded; P.OSC.loaded = false;
    var n = jvFind('오늘 일정 알려줘').filter(x => x.k === 'cal')[0]; P.OSC.loaded = o; return n ? n.note : ''; });
  is(/고객 365일/.test(C4) && /안 읽어/.test(C4), '고객 목록을 안 읽었으면 「빠져 있습니다」 — 「없음」 으로 읽히지 않게 (1번)');
  const C5 = await f.evaluate(() => { var n = jvFind('이번 주 일정').filter(x => x.k === 'cal')[0]; return n ? n.rows.length : -1; });
  is(C5 >= 1, '「이번 주 일정」 → 일정이 있는 날만 ' + C5 + '일');
  const F1 = await f.evaluate(() => { var n = jvFind('상담카드 보여줘').filter(x => x.k === 'fact')[0];
    return n ? n.rows.map(r => r.t + ' | ' + r.s.join(' | ')).join(' || ') : ''; });
  is(/📝 홍길동/.test(F1) && /은퇴자금 준비/.test(F1) && /연금/.test(F1), '「상담카드 보여줘」 → 이 기기의 카드 — 이름 · 관심 · 목표');
  const F2 = await f.evaluate(() => { var F = jvFind('홍길동 상담 준비'), n = F.filter(x => x.k === 'fact')[0];
    return {hit:!!(n && n.rows.length), safe:jvSafeQ('홍길동 상담 준비', F)}; });
  is(F2.hit && !/홍길동/.test(F2.safe), '이름만 물어도 그 분 카드가 선다 · AI 로 갈 물음에서는 이름을 가린다 — 「' + F2.safe + '」');
  const M1 = await f.evaluate(() => { var n = jvFind('내 코칭 뭐 받았어').filter(x => x.k === 'coach')[0];
    return n ? n.rows.map(r => r.t + ' | ' + r.s.join(' | ')).join(' || ') : ''; });
  is(/2026-11-03 코칭/.test(M1) && /하루 통화 서른 통/.test(M1) && /내가 적은 말/.test(M1), '「내 코칭 뭐 받았어」 → 받은 코칭 · 할 일 · 내가 적은 말');
  /* 판 X352 — 팀 코칭은 <b>그 화면을 여는 계정</b>(지점장)으로 잽니다. 설계사는 그 화면이 잠겨 있어 「한 번 열면 찾습니다」
     라고 하면 거짓 길이라 아예 안 섭니다 — 아래 M4 가 봅니다 */
  const LOCK = await f.evaluate(() => { var P = kbApp(), r0 = P.OS.profile.role, p0 = P.OS.profile.plan;
    var a = jvWay('branch_coach').locked, n = jvFind('팀 코칭 보여줘').filter(x => x.k === 'coach').length;
    /* 팀 코칭은 지점장 · VIP 등급에서 열립니다(visibleTabs) — 둘 다 맞춰 엽니다 */
    P.OS.profile.role = 'branch_manager'; P.OS.profile.plan = 'vip'; var b = jvWay('branch_coach').locked;
    P.__jvRole = [r0, p0]; return {fp:a, fpN:n, mgr:b}; });
  is(LOCK.fp === true && LOCK.fpN === 0 && !LOCK.mgr,   /* 열린 길은 locked 를 아예 안 답니다 */
     '팀 코칭이 잠긴 계정(설계사)에는 코칭 갈래가 <b>안 선다</b> — 「한 번 열면」 이라는 거짓 길 0 · 지점장은 열림');
  const M2 = await f.evaluate(() => { var n = jvFind('팀 코칭 성춘향').filter(x => x.k === 'coach')[0];
    return n ? n.rows.map(r => r.t + ' | ' + r.s.join(' | ')).join(' || ') : ''; });
  is(/성춘향/.test(M2) && /TA 대본 연습/.test(M2) && /팀원이 적은 말/.test(M2), '「팀 코칭 성춘향」 → 그 팀원의 마지막 코칭');
  const M3 = await f.evaluate(() => { var P = kbApp(); P.MC.loaded = false; P.CO.loaded = false;
    var a = (jvFind('내 코칭 뭐 받았어').filter(x => x.k === 'coach')[0] || {}).wait, b = (jvFind('팀 코칭 보여줘').filter(x => x.k === 'coach')[0] || {}).wait;
    P.MC.loaded = true; P.CO.loaded = true; return [a, b]; });
  is(M3[0] === '내 코칭' && M3[1] === '팀 코칭', '그 화면을 아직 안 열었으면 「안 읽음」 — 서버를 따로 부르지 않습니다 (1번 · 7번)');
  const X = await f.evaluate((L) => L.filter(q => jvFind(q).some(x => x.k === 'cal' || x.k === 'fact' || x.k === 'coach')), HOWTO);
  is(X.length === 0, '「쓰는 법」 물음 ' + HOWTO.length + '가지에 안 낀다' + (X.length ? ' ← ' + X.join(' · ') : ''));
  /* ★★ 사람 이야기는 AI 로도 AI 목소리로도 안 간다 (3번)
     ⚠ 재는 말은 <b>이 자리에만 있는 글</b>로 둡니다 — 「증권 전달」 처럼 화면 이름과 같은 말로 재면
       시스템 안내 글에 원래 있는 그 낱말을 새어 나간 것으로 잘못 읽습니다(처음에 그렇게 헛것을 잡았습니다 · 8번).
       「홍길동」 도 사용가이드의 견본 이름이라 같은 까닭으로 안 씁니다 — 이름이 가려지는지는 위의 jvSafeQ 줄이 봅니다 */
  TTS.length = 0; CHAT.length = 0;
  await f.evaluate(async () => { JV_VOX.dead = ''; JV_VOX.armed = true; TTS.on = true; LS.set('gproxy', '/api/gemini');
    for (const q of ['내일 일정 뭐 있어', '상담카드 보여줘', '내 코칭 뭐 받았어', '홍길동 상담 준비']) {
      while (busy) await new Promise(r => setTimeout(r, 50));
      ask(q); await new Promise(r => setTimeout(r, 400)); } });
  await p.waitForTimeout(800);
  const leak = CHAT.filter(t => /홍길순 서류|고혈압약|하루 통화 서른 통|은퇴자금 준비|다음 주까지 해 보겠습니다/.test(t));
  is(CHAT.length >= 1 && leak.length === 0, 'AI 로 간 물음 ' + CHAT.length + '번 — 이름 · 병력 · 코칭 · 일정 글 0' + (leak.length ? ' ← ' + leak[0].slice(0, 120) : ''));
  is(TTS.length === 0, '그 답을 읽을 때 AI 목소리 부름 <b>' + TTS.length + '</b> — 기기 목소리가 읽습니다');
  const OPEN = await f.evaluate(async () => { ask('내일 일정 뭐 있어'); await new Promise(r => setTimeout(r, 300));
    var c = [].slice.call(document.querySelectorAll('#jLog .msg.j')).pop();
    var a = [].slice.call(c.querySelectorAll('.j-find a[data-id]')), n = (c.innerText.match(/내 캘린더 열기/g) || []).length;
    return {ids:a.map(x => x.getAttribute('data-id')), n:n}; });
  is(OPEN.ids.length === 1 && OPEN.ids[0] === 'mycal' && OPEN.n === 1, '「내 캘린더 열기」 단추 <b>하나</b> — 그 화면(mycal)으로 · 두 번 서지 않습니다 (' + OPEN.n + ')');
  const TOPEN = await f.evaluate(() => { var n = jvFind('팀 코칭 성춘향').filter(x => x.k === 'coach')[0]; return n ? n.id : ''; });
  is(TOPEN === 'branch_coach', '팀 코칭 답은 「팀 코칭」 화면으로 잇는다 — ' + TOPEN);
  await f.evaluate(() => { var P = kbApp(); if (P.__jvRole){ P.OS.profile.role = P.__jvRole[0]; P.OS.profile.plan = P.__jvRole[1]; } });


  sec('[11] 🗂 메뉴의 화면 전부를 <b>이름만 말해도</b> 자비스가 여는가 (메뉴 간소화의 전제 · 2026-11-05)');
  /* 사장님 말씀 「이제 메뉴 간소화해줘 자비스에서 모두 부를수 있다면」 — 그 「~라면」 을 잽니다.
     메뉴(TABS)의 화면 하나하나를 그 이름으로 물어, 자비스가 <b>그 화면</b>을 첫 걸음으로 세우나.
     처음 재었을 때 113칸 중 「홈」 하나가 한 글자라 걸러져 못 열었습니다(JV_ONE 에 더함). */
  const TB = await p.evaluate(() => { var o = []; TABS.forEach(g => g.items.forEach(it => o.push({id:it.id, t:it.title}))); return o; });
  const CV = await f.evaluate((L) => L.filter(x => { var r = offline(x.t), st = (r.steps || []).map(s => s.id).filter(Boolean);
    var r2 = offline(x.t + ' 열어줘'), st2 = (r2.steps || []).map(s => s.id).filter(Boolean);
    return !(st[0] === x.id || r.top === x.id || st2[0] === x.id || r2.top === x.id); }).map(x => x.id + '(' + x.t + ')'), TB);
  is(TB.length >= 100 && CV.length === 0, '메뉴 ' + TB.length + '칸 전부 — 이름만 말해도 그 화면이 첫 걸음' + (CV.length ? ' ← 못 여는 것 ' + CV.length + ': ' + CV.slice(0, 6).join(' · ') : ''));

  sec('[12] 🛰 MARK II — 판 셋 · 시계 · 부팅 장면 · 말로 묻기 (판 X347 · 2026-11-05 「아이언맨처럼 !!」)');
  const MK = await f.evaluate(async () => {
    var d = document.getElementById('deck');
    var o = { deck:!!d, l:!!(d && d.querySelector('.pane-l #hudStat')), /* 섞기(판 X775) — 묻는 칸은 판 셋 밖 <b>바닥</b>(새 판 · 사장님이 고르심). 가운데 판에 있거나 바닥 묻는 칸에 있으면 됩니다 */
             c:!!(d && (d.querySelector('.hud #ask') || (document.querySelector('body > .ask #ask') && getComputedStyle(document.querySelector('body > .ask')).position === 'fixed'))),
              r:!!(d && d.querySelector('.pane-r #chips')), chips:document.querySelectorAll('#chips .chip').length };
    /* 시계 — 이 기기 시각 · 한 번 더 그리면 바뀐다 */
    /* ⚠ 바쁜 CI 에서는 1.15초 안에 setInterval 이 한 번도 안 돌아 같은 초가 두 번 찍힌 적이 있습니다(판 X371 PR).
       그래서 「초가 바뀐 뒤 한 번 더 그리면 바뀐다」 를 직접 그려 재고, 1초마다 그리는지는 글자로 봅니다 */
    var c0 = document.getElementById('hudClock').textContent;
    await new Promise(r => setTimeout(r, 1100));
    hudClock();
    o.c0 = c0; o.c1 = document.getElementById('hudClock').textContent;
    /* 부팅 — 센 수 그대로 · 한 창에 한 번 */
    try { sessionStorage.removeItem('jv_boot'); } catch(e){}
    hudBoot();
    var b = document.getElementById('hudBoot'); o.bootOn = b.classList.contains('on'); o.bootTxt = b.textContent;
    var scr = 0, src = {}; kb().docs.forEach(x => { if (x.kind === 'scr') scr++; }); JV_FIND.forEach(x => src[x.n] = 1);
    o.scr = scr; o.src = Object.keys(src).length;
    await new Promise(r => setTimeout(r, 3000));
    o.bootOff = !b.classList.contains('on');
    hudBoot(); o.again = b.classList.contains('on');
    /* 말로 묻기 — 위 띠의 🎤 를 그대로 누른다(듣는 길은 하나) */
    var m = document.getElementById('jMic'), hit = 0;
    if (m){ var keep = m.onclick; m.onclick = function(){ hit++; }; document.getElementById('hudMic').click(); m.onclick = keep; }
    o.mic = m ? hit : -1;
    return o; });
  is(MK.deck && MK.l && MK.c && MK.r, '판 셋 — 왼쪽 시스템(#hudStat) · 가운데 원자로 · 오른쪽 명령(#chips) · 명령 칸(#ask)은 바닥 묻는 칸에(판 X775 섞기)');
  is(MK.chips >= 4, '명령 판에 상황 단추 ' + MK.chips + '개');
  is(/^\d{4}\.\d{2}\.\d{2} \([일월화수목금토]\) \d{2}:\d{2}:\d{2}$/.test(MK.c0) && MK.c0 !== MK.c1 && /setInterval\(hudClock,\s*1000\)/.test(SRC),
     '시계가 돈다 — 「' + MK.c0 + '」 → 「' + MK.c1 + '」 · 1초마다 그린다 (이 기기 시각 · 서버 0)');
  is(MK.bootOn && MK.bootTxt.indexOf('화면 ' + MK.scr + '개') >= 0 && MK.bootTxt.indexOf('자료 갈래 ' + MK.src + '곳') >= 0 && /ONLINE/.test(MK.bootTxt),
     '부팅 장면이 <b>센 수 그대로</b> — 화면 ' + MK.scr + '개 · 자료 갈래 ' + MK.src + '곳 (지어 적지 않음 · 1번)');
  is(MK.bootOff && !MK.again, '부팅 장면은 잠깐 서고 걷힌다 · 한 창에 <b>한 번</b>만');
  is(MK.mic === 1 || MK.mic === -1, '「말로 묻기」 큰 단추는 위 띠의 🎤 를 그대로 누른다 — 듣는 길은 하나 (5번)' + (MK.mic === -1 ? ' (이 브라우저는 듣기가 없어 단추가 감춰짐)' : ''));

  sec('[13] 🔎 라이브에서 물어 보고 고친 것 (판 X352 · 2026-11-05 「라이브 자비스 다양한 질문으로 확인해봐」)');
  const LV = await f.evaluate(async () => {
    var P = kbApp(), o = {};
    var card = async (q) => { while (busy) await new Promise(r => setTimeout(r, 50)); ask(q); await new Promise(r => setTimeout(r, 150));
      return [].slice.call(document.querySelectorAll('#jLog .msg.j')).pop(); };
    /* ① 제 갈래가 답했으면 「읽는 중」 쪽지 0 */
    var st0 = JV_EXT.st; JV_EXT.st = 'busy';
    o.cliWait = jvFind('홍길동 연락처 알려줘').filter(x => x.waitSay).length;
    o.calWait = jvFind('내일 일정 뭐 있어').filter(x => x.waitSay).length;
    o.knowWait = jvFind('뇌졸중 화법').filter(x => x.waitSay).length;   /* 보험 자료를 묻는 말에는 그대로 선다 */
    JV_EXT.st = st0; JV_EXT.pend = '';
    /* ② 연금을 셈하는 물음에는 보험 자료를 안 붙인다 */
    var c = await card('50세 남자 월 50만원 10년납 65세부터 연금 얼마');
    o.pen = !!c.querySelector('.j-pen'); o.penKnow = c.querySelectorAll('.j-find').length;
    /* ③ 짧은 영문은 통째로만 — DB 가 GMDB 에 안 걸린다 · 질병코드(I20)는 그대로 */
    o.gmdb = jvFind('DB 통합 CRM').some(x => (x.rows || []).some(r => /GMDB/.test(r.t)));
    o.kcd = jvFind('I20 이 뭐야').some(x => x.k === 'kcd' && (x.rows || []).length);
    /* ④ 「도구」 는 그 화면을 연다 */
    c = await card('도구'); o.toolSay = c.innerText; await new Promise(r => setTimeout(r, 300));
    o.toolTab = P.currentTab ? P.currentTab() : '';
    try { P.go('apexmap'); } catch(e){} await new Promise(r => setTimeout(r, 300));
    /* ⑤ 인사 · 고맙다는 말 · 화면 이름(감사로그)은 갈린다 */
    o.who = /저는 자비스입니다/.test(offline('너는 누구야').answer);
    o.thx = /언제든/.test(offline('감사합니다').answer);
    o.audit = !/언제든/.test(offline('감사로그').answer);
    /* ⑥ 「오늘 뭐부터」 는 「아침에 뭐부터」 와 같은 답 · 흐린 「뭐부터 하지」 는 그대로 되묻기 */
    var r1 = offline('오늘 뭐부터 해야 해?'), r2 = offline('뭐부터 하지');
    o.today = (r1.steps || []).filter(s => s.id)[0] ? (r1.steps || []).filter(s => s.id)[0].id : r1.how; o.vague = r2.how;
    /* ⑦ 일꾼이 답한 물음에는 「읽는 중」 쪽지 0 */
    JV_EXT.st = 'busy'; c = await card('오늘 남은 할 일'); o.workWait = /읽는 중/.test(c.innerText); JV_EXT.st = st0; JV_EXT.pend = '';
    return o; });
  is(LV.cliWait === 0 && LV.calWait === 0 && LV.knowWait === 1, '제 갈래(고객 · 일정)가 답했으면 「읽는 중」 쪽지 0 — 보험 자료를 묻는 말에는 그대로 선다 (' + [LV.cliWait, LV.calWait, LV.knowWait].join('·') + ')');
  is(LV.pen && LV.penKnow === 0, '연금을 셈하는 물음 — 계산 카드만 · 보험 자료 0 (「50세」 로 전립선비대증 슬라이드가 서던 자리)');
  is(!LV.gmdb && LV.kcd, '짧은 영문은 통째로만 — 「DB 통합 CRM」 에 GMDB 0 · 「I20」 질병코드는 그대로');
  is(LV.toolTab === 'tools' && /도구/.test(LV.toolSay), '「도구」 라고만 해도 도구 화면이 열린다 — ' + LV.toolTab);
  is(LV.today === 'home' && LV.vague === 'back', '「오늘 뭐부터 해야 해?」 → 하루 시작(홈) · 흐린 「뭐부터 하지」 는 그대로 고르게 (' + LV.today + ' · ' + LV.vague + ')');
  is(!LV.workWait, '일꾼이 답한 물음(「오늘 남은 할 일」)에 「읽는 중」 쪽지 0');
  is(LV.who && LV.thx && LV.audit, '「너는 누구야」 → 자기소개 · 「감사합니다」 → 짧은 답 · 「감사로그」 는 화면 이름으로 (갈린다)');

  sec('[14] 💬 답 칸은 흰 바탕 · 도현체 · 토스 글꼴 · Tossface (판 X353)');
  const FT = await f.evaluate(() => {
    /* 섞기(판 X775) — 말풍선은 걷고 ⭐ 한 장(.jf-best)이 흰 카드입니다. 카드가 있으면 카드를, 없으면 말풍선을 잽니다 */
    var m0 = [].slice.call(document.querySelectorAll('#jLog .msg.j')).pop(), c = m0 ? (m0.querySelector('.jf-best, .jv-today, .j-act, .j-pen') || m0.querySelector('.bub')) : null, cs = c ? getComputedStyle(c) : null;
    var links = [].slice.call(document.querySelectorAll('link[rel=stylesheet]')).map(l => l.href);
    return { bub:cs ? cs.backgroundColor : '', ink:cs ? cs.color : '', log:getComputedStyle(document.getElementById('jLog')).backgroundColor,
             name:getComputedStyle(document.querySelector('.hud-name')).fontFamily, body:getComputedStyle(document.body).fontFamily,
             head:getComputedStyle(document.querySelector('.ask-h')).fontFamily,
             pre:links.some(h => /pretendard/.test(h)), tf:links.some(h => /tossface/.test(h)), dh:links.some(h => /Do\+Hyeon/.test(h)),
             bodyBg:getComputedStyle(document.documentElement).backgroundColor };   /* 띠(독)에서는 body 가 투명이라 쪽 바탕(html)을 잽니다 */
  });
  is(FT.bub === 'rgb(255, 255, 255)' && /rgb\(25, 31, 40\)/.test(FT.ink) && FT.log === 'rgb(242, 244, 246)',
     '답 카드는 <b>흰 바탕</b> · 토스 잉크 글자 · 답 칸은 토스 회색 — ' + FT.bub + ' / ' + FT.ink + ' / ' + FT.log);
  is(/rgb\(3, 11, 22\)/.test(FT.bodyBg), '위(원자로 · 판 셋)는 검은 HUD 그대로 — ' + FT.bodyBg);
  is(/Do Hyeon/.test(FT.name) && /Do Hyeon/.test(FT.head), '제목은 <b>도현체</b> — 이름 · 묻는 말');
  is(/Pretendard/.test(FT.body) && /Tossface/.test(FT.body), '본문은 Pretendard · 그림글자는 Tossface');
  is(FT.pre && FT.tf && FT.dh, '글꼴은 앱이 이미 쓰는 그 주소에서 받는다 — Pretendard · Tossface · Do Hyeon');
  sec('[9] 콘솔 오류 · 바깥 주소');
  is(errs.length === 0, '콘솔 오류 0' + (errs.length ? ' ← ' + errs.slice(0, 3).join(' · ') : ''));
  is(outside.length === 0, '바깥 주소 0' + (outside.length ? ' ← ' + outside.slice(0, 3).join(' · ') : ''));

  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개' : '\n✓ 모두 통과');
  process.exit(bad ? 1 : 0);
})();
