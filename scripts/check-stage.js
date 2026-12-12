/* 계약까지, 그리고 그 다음까지 이어지는가.

   지금까지 이 앱은 「상담」에서 멈췄다. 계약을 해도 화면은 여전히
   상담이라고 했고, 증권을 보냈는지는 아무 데도 안 남았다. 약속은
   고객 365일로 넘기는 순간 사라졌다. 그리고 한 달이 끝나면 다음 달은
   다시 맨바닥에서 시작했다.

   여기서 확인한다.

     1. 단계 — 계약완료 · 증권전달 자리가 실제로 생겼는가
     2. 단계를 손으로 정한 적이 없으면 예전처럼 짐작하는가 (하위호환)
     3. 약속 — dbs.next_appt 를 먼저 보는가, 넘길 때 들고 가는가
     4. TFA 가 단계마다 <b>다른 말</b>을 하는가
     5. 아침에 오늘·내일 약속을 시각까지 알려 주는가
     6. 다음 달에 손댈 사람이 뽑히는가
     7. 밖으로 나가는 그림에 고객 실명이 안 들어가는가                */
const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const path = require('path');
const ROOT = process.cwd(), PORT = 8873;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css' };

const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT);

const STUB = `
window.supabase={createClient:function(){
 var mk=function(){var one=false;var a={
   select:function(){return a},eq:function(){return a},gte:function(){return a},lte:function(){return a},
   is:function(){return a},neq:function(){return a},in:function(){return a},not:function(){return a},
   order:function(){return a},limit:function(){return a},range:function(){return a},
   single:function(){one=true;return a},insert:function(){return a},update:function(){return a},
   upsert:function(){return a},
   then:function(res){return Promise.resolve({data:one?null:[],error:null}).then(res)}};
  a['delete']=function(){return a};return a};
 return {from:mk,rpc:function(){return Promise.resolve({data:null,error:null})},
  storage:{from:function(){return {upload:function(){return Promise.resolve({data:null,error:null})},
    getPublicUrl:function(){return {data:{publicUrl:''}}}}}},
  auth:{getSession:function(){return Promise.resolve({data:{session:{user:{id:'u1'}}}})},
   getUser:function(){return Promise.resolve({data:{user:{id:'u1'}}})},
   onAuthStateChange:function(){return {data:{subscription:{unsubscribe:function(){}}}}},
   signOut:function(){return Promise.resolve({})}}};}};
`;

let pass = 0, fail = 0;
const ok = m => { pass++; console.log('  ✓ ' + m); };
const no = m => { fail++; console.log('  ✗ ' + m); };
const is = (c, m) => c ? ok(m) : no(m);

(async () => {
  const app = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  const crm = fs.readFileSync(path.join(ROOT, 'db-crm.html'), 'utf8');

  /* ═══ 1. 담을 자리 ═══ */
  console.log('\n[1] 약속을 고객 365일까지 들고 갈 자리가 있는가');
  const s42 = path.join(ROOT, 'migration_42_appt.sql');
  is(fs.existsSync(s42), 'migration_42_appt.sql 이 있다');
  const sql = fs.existsSync(s42) ? fs.readFileSync(s42, 'utf8') : '';
  is(/alter table public\.clients add column if not exists next_appt/.test(sql),
    'clients 에도 약속 자리를 만든다');
  is(/update public\.clients c[\s\S]{0,400}from public\.dbs d/.test(sql),
    '이미 넘어간 사람 것도 한 번 채운다');
  is(/c\.advisor_id = d\.assigned_to/.test(sql),
    '연락처가 같아도 <b>담당자까지</b> 같아야 잇는다 — 남의 고객과 안 섞인다');
  is(/information_schema\.columns[\s\S]{0,200}'phone'/.test(sql),
    'phone 칸이 없는 서버에서도 안 죽는다');
  is(!/--/.test(sql), 'SQL 에 -- 주석을 안 쓴다 (붙여넣을 때 깨진다)');

  /* ═══ 2. CRM 단계 — 규칙을 떼어 내 직접 돌린다 ═══ */
  console.log('\n[2] 계약완료 · 증권전달 단계가 도는가');
  /* 부재·거절이 <b>제 이름으로</b> 들어왔습니다. 예전에는 부재를 TA 로,
     거절을 미접촉으로 뭉개서 단계만 보면 안 받는 사람과 통화된 사람이
     같은 칸에 있었습니다 (5번). */
  /* 목록을 <b>글자 그대로 베껴 두면</b> 단계를 하나 더할 때마다 이 줄이
     빨개진다 — 고칠 것이 없는데 빨개지는 점검이다 (8번). 재야 하는 것은
     ① 뭉개던 두 가지가 제 이름으로 있는가 ② 두 파일이 같은 말을 하는가. */
  /* ── 단계 목록은 이제 <b>두 파일이 함께 싣는 한 곳</b>에 있다 ──────
     여태는 두 파일에 따로 적어 두고 여기서 <b>글자를 견주었다.</b> 견주는
     것은 갈린 뒤에야 안다 — 갈리기 전에 막는 것이 낫다. 이제 둘 다
     apex-stage.js 를 싣고 거기서 읽는다 (5번). 그래서 여기서 재는 것도
     「같은가」 가 아니라 <b>「정말로 그 파일에서 읽는가」</b> 로 바뀐다. */
  const stagePath=path.join(ROOT,'apex-stage.js');
  is(fs.existsSync(stagePath), '단계표가 <b>한 곳</b>에 있다 — apex-stage.js');
  const SHARED=(()=>{ try{
    const vm=require('vm'),ctx={window:{}}; ctx.globalThis=ctx; vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(stagePath,'utf8'),ctx);
    return ctx.window.APEX_STAGE||null;
  }catch(e){ return null; } })();
  is(!!SHARED, '그 표가 실제로 돈다 — '+(SHARED?SHARED.order.length+'가지':'못 읽음'));
  const CRM_S=SHARED?SHARED.order.slice():null, APP_S=CRM_S;
  const MUST=['미접촉','부재','거절','TA','AP','PC','CS','계약완료','증권전달','소개완료'];
  const miss=CRM_S?MUST.filter(k=>CRM_S.indexOf(k)<0):MUST;
  is(miss.length===0, '뭉개던 <b>부재·거절</b>도, <b>소개완료</b>도 제 이름으로 있다'+
     (miss.length?(' ← '+miss.join(',')+' 없음'):''));
  is(/<script src="apex-stage\.js"><\/script>/.test(crm), 'CRM 이 그 표를 <b>싣는다</b>');
  is(/<script src="\.\.\/apex-stage\.js"><\/script>/.test(app), '본체도 그 표를 <b>싣는다</b>');
  /* <b>다시 적어 두지 않았나.</b> 한쪽이 몰래 제 목록을 들고 있으면 공용
     표를 고쳐도 그 화면만 안 따라온다 — 예전에 그래서 갈렸다 (5번) */
  is(!/const STAGES\s*=\s*\[\s*["']미접촉/.test(crm),
     'CRM 이 단계를 <b>또 적어 두지 않았다</b>');
  is(!/var AR_STAGES\s*=\s*\[\s*["']미접촉/.test(app),
     '본체도 단계를 <b>또 적어 두지 않았다</b>');
  is(!/const STAGE_GO\s*=\s*\{/.test(crm),
     '다음으로 가는 길도 CRM 에 <b>또 적지 않았다</b> — APEX_STAGE.next 하나만 본다');
  /* 할 말(목표·방법)도 한 곳에서만 나오나 */
  is(!/aim:'<b>한 번은 받으시게<\/b> 한다'/.test(app),
     '본체 TDO 가 <b>할 말을 또 적어 두지 않았다</b> — apex-stage.js 에서 붙여 온다');
  is(/TDO\[k\]\.ch=m\.ch;/.test(app)&&/TDO\[k\]\.aim=m\.aim;/.test(app),
     '본체가 그 표에서 <b>수단·목표·방법·도구</b>를 붙여 온다');
  /* 도구 이름표가 <b>메뉴와 같은가</b> — 베낀 것은 갈린다. 여기서 묶어 둔다 */
  if(SHARED&&SHARED.tool){
    const tabsM=app.match(/var TABS=\[[\s\S]*?\n\];/);
    let TABS=null;
    try{ TABS=new Function(tabsM[0]+'\nreturn TABS;')(); }catch(e){ TABS=null; }
    const byId={};
    if(TABS)TABS.forEach(g=>(g.items||[]).forEach(it=>{byId[it.id]=it;}));
    const wrong=Object.keys(SHARED.tool).filter(id=>!byId[id]||byId[id].title!==SHARED.tool[id].t);
    is(!!TABS, '본체 메뉴를 떼어 낼 수 있다 — '+(TABS?Object.keys(byId).length+'개 화면':'못 찾음'));
    is(wrong.length===0,
       '도구 이름표가 <b>메뉴와 글자 하나 안 다르다</b> — '+Object.keys(SHARED.tool).length+'개'+
       (wrong.length?(' ← '+wrong.map(id=>id+'('+((byId[id]&&byId[id].title)||'메뉴에 없음')+')').join(', ')):''));
  }
  const stageSrc = crm.slice(crm.indexOf('const STAGES='), crm.indexOf('function nextAppt('));
  /* 마지막 통화 결과는 밖에서 넣어 준다 — 그래야 짐작 규칙을 그대로 돌려 볼 수 있다 */
  const mkS = res => {
    try {
      return new Function('__res','__SHARED',
        /* 브라우저에서는 window.APEX_STAGE 가 <b>맨 이름</b>으로도 잡힌다.
           떼어 내 돌릴 때는 그 둘을 손으로 넣어 준다 */
        'var APEX_STAGE=__SHARED,window={APEX_STAGE:__SHARED};\nfunction result(){return __res}\n' + stageSrc +
        '\nreturn {stageOf:stageOf,stageAuto:stageAuto,isWon:isWon,needPolicy:needPolicy,stageSet:stageSet};')(res,SHARED);
    } catch (e) { return null; }
  };
  const S = mkS('미진행');
  is(!!S, '단계 규칙을 떼어 낼 수 있다');
  if (S) {
    is(S.stageOf({ id: 'x', stage: '계약완료' }) === '계약완료', '손으로 정한 단계를 그대로 쓴다');
    is(S.stageOf({ id: 'x', stage: '증권전달' }) === '증권전달', '증권전달도 그대로 쓴다');
    is(S.stageOf({ id: 'x', stage: '없는단계' }) === '미접촉', '모르는 값이 들어오면 짐작으로 돌아간다');
    is(S.stageOf({ id: 'x' }) === '미접촉', '단계를 안 정했으면 통화 결과에서 짐작한다');
    is(mkS('상담').stageOf({ id: 'x' }) === 'AP', '상담까지 갔으면 AP 로 짐작한다 (하위호환)');
    is(mkS('부재').stageOf({ id: 'x' }) === '부재', '부재면 <b>부재</b>다 — TA 로 안 뭉갠다');
    is(mkS('거절').stageOf({ id: 'x' }) === '거절', '거절이면 <b>거절</b>이다 — 미접촉으로 안 뭉갠다');
    is(mkS('상담').stageOf({ id: 'x', stage: 'CS' }) === 'CS', '손으로 정한 값이 짐작을 이긴다');
    is(S.isWon({ id: 'x', stage: '계약완료' }) && S.isWon({ id: 'x', stage: '증권전달' }),
      '계약완료 · 증권전달 둘 다 계약으로 센다');
    /* 소개완료는 증권까지 드리고 <b>소개까지 받은</b> 자리다. 계약이 없어진
       것이 아닌데 여기서 빠지면, 단계를 올리는 순간 업적이 줄어든다 (1번) */
    is(S.isWon({ id: 'x', stage: '소개완료' }), '<b>소개완료</b>도 계약으로 센다 — 업적이 줄지 않는다');
    is(!S.isWon({ id: 'x', stage: 'CS' }), 'CS 는 아직 계약이 아니다');
    is(S.needPolicy({ id: 'x', stage: '계약완료' }) && !S.needPolicy({ id: 'x', stage: '증권전달' })
       && !S.needPolicy({ id: 'x', stage: '소개완료' }),
      '증권을 아직 안 보낸 사람만 골라낸다 — 소개완료는 이미 드린 뒤다');
    is(!S.stageSet({ id: 'x' }) && S.stageSet({ id: 'x', stage: 'PC' }),
      '짐작한 값과 손으로 정한 값을 구분한다');
  }
  is(/id="dbStage"/.test(crm) && /function stagePick\(/.test(crm), '수정 창에서 단계를 고를 수 있다');
  is(/id="contractedAt"/.test(crm) && /id="policySentAt"/.test(crm) && /id="policyNo"/.test(crm),
    '계약일 · 증권 전달일 · 증권번호를 적을 수 있다');
  is(/이면 계약일도 적어 주세요/.test(crm), '증권만 있고 계약일이 없는 일을 막는다');
  /* 계약일·증권일·증권번호를 <b>어느 단계가 들고 있나</b>. 여기가 한 자리에
     안 모여 있으면, 단계를 더할 때 조용히 빠져서 <b>저장하는 순간 계약일이
     null 로 지워진다.</b> 글자를 보지 않고 떼어 내 돌려 본다. */
  const keepM=crm.match(/function stageNeeds\(s\)\{[\s\S]{0,400}?\n\}/);
  is(!!keepM, '계약일·증권일을 들고 있는 단계가 <b>한 자리</b>에 적혀 있다 — stageNeeds');
  /* 한 곳에 적어 두기만 하고 <b>안 쓰면</b> 소용이 없다 — 두 자리가 정말 그것을 보나 */
  is(/const k=stageNeeds\(s\)/.test(crm)&&/k=stageNeeds\(st\)/.test(crm),
     '<b>수정 창과 저장</b>이 둘 다 그 한 곳을 본다 (5번) — 따로 적으면 한쪽만 늙는다');
  if(keepM){
    const keep=st=>{ try{ return new Function('st',
      keepM[0]+'\nreturn stageNeeds(st);')(st); }catch(e){ return null; } };
    const K=st=>keep(st)||{};
    is(K('계약완료').won===true && K('계약완료').pol===false,
      '계약완료 — <b>계약일·증권번호</b>는 들고, 증권 전달일은 아직 안 묻는다');
    is(K('증권전달').won===true && K('증권전달').pol===true, '증권전달 — 셋 다 들고 있다');
    is(K('소개완료').won===true && K('소개완료').pol===true,
      '<b>소개완료도 셋 다 들고 있다</b> — 단계를 올려도 계약일이 안 지워진다');
    is(K('CS').won===false && K('CS').pol===false, 'CS 는 아직 아무것도 안 묻는다 — 칸만 늘지 않는다');
  }
  is(/id="stageFilter"/.test(crm) && /__nopol__/.test(crm), '증권 미전달만 따로 뽑아 볼 수 있다');
  is(/migration_41_calls\.sql 을 한 번 실행하세요/.test(crm),
    'SQL 을 안 돌린 서버에서도 저장이 막히지 않는다 — 무엇을 해야 하는지 말한다');
  is(/delete p3\.stage/.test(crm), '단계 칸이 없으면 단계만 빼고 저장한다');

  /* ═══ 3. 약속 ═══ */
  console.log('\n[3] 약속 시각을 잃지 않는가');
  is(/function nextAppt\(/.test(crm), '약속을 한 곳에서 정한다');
  const naSrc = crm.slice(crm.indexOf('function nextAppt('), crm.indexOf('function nextAppt(') + 420);
  is(/d\.next_appt/.test(naSrc), 'dbs.next_appt 를 본다 — 마지막 통화에만 안 기댄다');
  is(/a>b\?a:b/.test(naSrc), '둘 중 <b>더 늦은</b> 약속을 쓴다');
  let NA = null;
  try {
    NA = new Function('CALLS', 'function getCalls(id){return CALLS}\n' +
      crm.slice(crm.indexOf('function nextAppt('), crm.indexOf('function nextAppt(') + 420)
        .replace(/\n\/\*[^]*$/, '') + '\nreturn nextAppt;');
  } catch (e) { NA = null; }
  if (NA) {
    /* 약속을 잡은 뒤 부재 통화가 한 번 더 들어간 상황 — 예전엔 여기서 약속이 사라졌다 */
    const f = NA([{ result: '부재', appointment_at: null }, { result: '상담', appointment_at: '2026-09-01T14:00:00Z' }]);
    is(f({ id: 'x', next_appt: '2026-09-01T14:00:00Z' }) === '2026-09-01T14:00:00Z',
      '약속 뒤에 부재가 한 번 더 들어와도 약속이 안 사라진다');
    const g = NA([]);
    is(g({ id: 'x', next_appt: '2026-09-01T14:00:00Z' }) === '2026-09-01T14:00:00Z',
      '통화 기록이 없어도 DB 에 적힌 약속은 보인다');
    is(g({ id: 'x' }) === '', '약속이 없으면 빈 값이다');
  }
  is(/if\(ap\)payload\.next_appt=ap;/.test(crm), '고객 365일로 넘길 때 약속을 실어 보낸다');
  is(/함께 넘어갑니다/.test(crm), '넘기기 전에 약속이 따라간다고 알려 준다');
  is(/migration_42_appt\.sql 을 한 번 실행하세요/.test(crm),
    '약속 칸이 없는 서버에서도 넘기기 자체는 된다');

  /* ═══ 4~7. 앱 ═══ */
  console.log('\n[4] 앱이 CRM 과 같은 규칙으로 단계를 읽는가');
  is(!!APP_S, '앱과 CRM 이 <b>같은 표 하나</b>를 읽는다 — '+
    (APP_S?APP_S.join('·'):'못 찾음')+' (갈릴 자리가 없다)');
  is(/function arStageOf\(/.test(app) && /function arWon\(/.test(app), '단계를 읽는 길이 있다');
  is(/stage,next_appt,contracted_at,policy_sent_at/.test(app), '서버에서 단계와 약속을 받아 온다');
  /* 이제 dbs 는 <b>쪽을 나눠</b> 읽는다(read → arPageAll). 그래도 되돌아가기는
     그대로 살아 있어야 한다 — 단계 칸이 없는 서버면 한 칸 내려가고, 종류
     칸도 없으면 한 칸 더 내려간다. 글자 모양이 아니라 <b>세 단이 다 있는지</b>
     를 본다. 모양만 보면 고칠 때마다 헛알람이 난다 (8번). */
  is(/AR\.noStage=true/.test(app) && /read\(cols\+',source'\)/.test(app),
    '단계 칸이 없는 서버면 <b>한 칸 내려가</b> 다시 부른다 — 화면 전체가 안 죽는다');
  is(/AR\.noSrc=true/.test(app) && /return read\(cols\)/.test(app),
    '종류 칸도 없으면 <b>한 칸 더</b> 내려간다 — 종류만 못 볼 뿐 나머지는 돈다');
  is(/read\(cols\+',source,stage,next_appt,contracted_at,policy_sent_at'\)/.test(app),
    '<b>제일 먼저</b>는 단계·약속까지 다 달라고 한다 — 있으면 다 쓴다');
  is(/var read=function\(c\)\{[\s\S]{0,200}?arPageAll\(/.test(app),
    '세 단이 <b>모두 쪽을 나눠</b> 읽는다 — 되돌아간 판에서만 1,000줄에 잘리면 더 나쁘다');

  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1200 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0
    ? r.continue() : r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await page.addInitScript(STUB);
  await page.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await page.waitForTimeout(2600);

  const R = await page.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
    window.__toasts = []; window.toast = m => window.__toasts.push(m);
    if (!window.OS.profile) window.OS.profile = { id: 'u1', name: '윤시현', role: 'admin', plan: 'pro' };
    if (typeof GB !== 'undefined') {
      GB.loaded = true; GB.team = 't1'; GB.teamOf = { u1: 't1', u2: 't1' };
      const mkRow = (id, name) => ({
        id: id, name: name, role: 'member', team: 't1',
        raw: { att: 20, run: 12, call: 40, cli: 8, rep: 3, stu: 2 },
        sc: { att: 80, run: 70, call: 75, cli: 60, rep: 50, stu: 40 },
        total: 62, last: '', lastAtt: '', days: 20, any: true
      });
      GB.rows = [mkRow('u1', '윤시현'), mkRow('u2', '홍보험')];
      GB.teams = [{ id: 't1', name: '온탑2지점' }];
    }

    /* ── 손으로 만든 DB 판 ──
       실제 고객 이름은 쓰지 않는다. 견본은 견본 이름으로. */
    const T = arToday();
    const add = (d) => { const p = T.split('-'); const x = new Date(+p[0], +p[1] - 1, +p[2] + d);
      const q = n => (n < 10 ? '0' : '') + n;
      return x.getFullYear() + '-' + q(x.getMonth() + 1) + '-' + q(x.getDate()); };

    /* arLoad 를 <b>세워 둔다.</b> CI 에는 네트워크가 있어 진짜 요청이 나가고,
       늦게 돌아와 AR.db 를 빈 것으로 덮습니다 — <b>CI 에서만</b> 빨간불이 납니다 (8번). */
    window.arLoad = function () {};
    AR.loaded = true;
    AR.db = [
      /* 계약은 했는데 증권을 20일째 못 보냄 — 가장 급한 사람 */
      { id: 'd1', who: 'u1', name: '홍길동', region: '순천', src: '일반', stage: '계약완료',
        cAt: add(-20), pAt: '', got: T.slice(0, 7) + '-01', n: 4, last: add(-20), res: '상담',
        appt: '', memo: '', days: 20 },
      /* 증권을 이틀 전에 전달 — 소개받을 때 */
      { id: 'd2', who: 'u1', name: '임꺽정', region: '순천', src: '일반', stage: '증권전달',
        cAt: add(-30), pAt: add(-2), got: T.slice(0, 7) + '-01', n: 6, last: add(-2), res: '상담',
        appt: '', memo: '', days: 2 },
      /* 내일 약속이 잡힌 사람 */
      { id: 'd3', who: 'u1', name: '성춘향', region: '순천', src: '일반', stage: 'AP',
        cAt: '', pAt: '', got: T.slice(0, 7) + '-02', n: 2, last: add(-1), res: '상담',
        appt: add(1) + 'T14:00:00Z', memo: '', days: 1 },
      /* 상담해 놓고 결론이 안 난 사람 */
      { id: 'd4', who: 'u1', name: '이몽룡', region: '순천', src: '일반', stage: 'PC',
        cAt: '', pAt: '', got: T.slice(0, 7) + '-03', n: 3, last: add(-9), res: '상담',
        appt: '', memo: '', days: 9 },
      /* 부재가 오래된 사람 */
      { id: 'd5', who: 'u1', name: '변학도', region: '순천', src: '일반', stage: 'TA',
        cAt: '', pAt: '', got: T.slice(0, 7) + '-04', n: 5, last: add(-21), res: '부재',
        appt: '', memo: '', days: 21 },
      /* 남의 팀원 것 — 내 화면에 섞이면 안 된다 */
      { id: 'd6', who: 'u2', name: '남의고객', region: '여수', src: '일반', stage: '계약완료',
        cAt: add(-3), pAt: '', got: T.slice(0, 7) + '-05', n: 2, last: add(-3), res: '상담',
        appt: '', memo: '', days: 3 }
    ];
    AR.cliRows = [];

    const touch = arTouch('u1');
    const byK = k => touch.filter(x => x.k === k);
    const cnt = arTkCount('u1');

    /* 단계마다 다른 말을 하는가 */
    const todo = {};
    touch.forEach(x => { todo[x.id] = arTodoOf(x); });

    /* 아침 약속 */
    const appts = arAppts('u1', 1);

    /* 다음 달 */
    const nxt = pfNextList('u1');
    const nc = pfNextCount('u1');
    const nHtml = pfNextHtml();
    const cardNext = pfCardNextHtml('u1');

    return {
      polN: byK('계약완료').length, wonN: byK('증권전달').length,
      runN: byK('AP').length + byK('PC').length + byK('CS').length,
      polId: (byK('계약완료')[0] || {}).id, wonId: (byK('증권전달')[0] || {}).id,
      cntPol: cnt['계약완료'], cntWon: cnt['증권전달'],
      todo: todo,
      apptN: appts.length, apptHm: (appts[0] || {}).hm, apptNm: (appts[0] || {}).nm,
      nxtKinds: nxt.map(x => x.k), nxtNames: nxt.map(x => x.nm), nc: nc,
      nHtml: nHtml, cardNext: cardNext,
      ymNow: pfYm(), ymAdd: pfYmAdd(pfYm(), 1), ymAdd12: pfYmAdd('2026-12', 1),
      /* 오늘 터치할 사람의 <b>상태 칸</b> — 손으로 적은 목록이 아니라
         표에서 뽑히는지 본다. 예전에는 여기 옛 이름이 박혀 있어서
         칸이 전부 0 으로 떴다 */
      tkChips: (typeof arTkChips === 'function') ? arTkChips().map(x => x.k) : []
    };
  });

  is(R.polN === 1 && R.polId === 'd1', '계약했는데 증권 못 보낸 사람이 따로 선다');
  is(R.wonN === 1 && R.wonId === 'd2', '증권을 막 전달한 사람이 따로 선다');
  is(R.runN === 2, '계약된 사람은 <b>AP·PC·CS 에 안 섞인다</b> (' + R.runN + '명)');
  is(R.cntPol === 1 && R.cntWon === 1, '칸마다 숫자가 맞는다');
  is(!R.nxtNames.includes('남의고객'), '남의 담당 고객은 내 화면에 안 나온다');
  /* 계약 뒤에도 할 일이 남는다. 여기서 끊기면 증권이 안 나가고 소개도 안 나온다.
     ★ 칸 목록을 <b>손으로 적어 두면</b> 상태 이름이 바뀔 때 조용히 늙는다 —
       실제로 옛 이름(pol·won)으로 남아 칸이 전부 0 으로 떴다 (5번). */
  is(R.tkChips.indexOf('계약완료')>=0 && R.tkChips.indexOf('증권전달')>=0
     && R.tkChips.indexOf('소개완료')>=0,
    '오늘 터치할 사람에 <b>계약 뒤 칸</b>이 있다 — '+R.tkChips.join(' · '));
  is(R.tkChips[0]==='all' && R.tkChips.length>=11,
    '칸이 <b>표에서 뽑힌다</b> — '+R.tkChips.length+'가지 (손으로 적어 두면 상태가 늘 때 빠뜨린다)');

  console.log('\n[4-2] AI 도 단계를 보고 말하는가');
  is(/function arStageText\(/.test(app), 'AI 에게 넘기는 사실에 단계 분포가 들어간다');
  is(/s\+=arStageText\(who\);/.test(app), '전화 습관 옆에 붙여 함께 넘긴다');
  is(/어느 단계에서 막혔는지/.test(app), '어느 단계에서 막혔는지 짚으라고 시킨다');
  is(/TA 는 많은데 AP 가 적으면/.test(app) && /AP 는 있는데 PC·CS 가 없으면/.test(app),
    '단계별로 무엇이 문제인지 알려 준다 — 뭉뚱그려 「더 열심히」 라고 못 하게');
  is(/민원으로 이어진다고 짚습니다/.test(app), '증권이 밀리면 민원이 된다고 짚게 한다');
  const ST = await page.evaluate(() => arStageText('u1'));
  is(/맡은 DB 5건/.test(ST), '내 DB 만 세어 넘긴다 — 남의 것이 안 섞인다 (' + (ST.split('\n')[0] || '') + ')');
  is(/계약완료 1건/.test(ST) && /증권전달 1건/.test(ST), '단계별 건수를 그대로 넘긴다');
  is(/계약률 40%/.test(ST), '계약률을 손으로 푼 답과 맞춘다 (2/5 = 40%)');
  is(/증권을 아직 못 보낸 사람 1명/.test(ST), '증권 미전달을 따로 알린다');
  is(/상담 약속 1건/.test(ST), '앞으로 잡힌 약속 수도 넘긴다');
  is(!/홍길동|임꺽정|성춘향/.test(ST), 'AI 에게 고객 실명은 넘기지 않는다');

  console.log('\n[5] 단계마다 다른 말을 하는가');
  is(/증권을 못 보냈습니다/.test(R.todo.d1 || ''), '증권 미전달 — 며칠째인지 짚어 준다 (' + (R.todo.d1 || '').slice(0, 40) + ')');
  is(/소개/.test(R.todo.d2 || ''), '증권 전달 직후 — 소개를 여쭙게 한다');
  is(/자료 챙기고|자료를 준비/.test(R.todo.d3 || ''),
     '약속이 잡혀 있으면 <b>준비하라</b>고 한다 — 「' + (R.todo.d3 || '').slice(0, 30) + '…」');
  is(/청약/.test(R.todo.d4 || '') && !/제안서/.test(R.todo.d4 || ''), 'PC 단계는 청약을 챙기라고 한다 (판 X853 — PC = 청약 · 제안은 AP)');
  is(R.todo.d1 !== R.todo.d2 && R.todo.d2 !== R.todo.d4, '단계가 다르면 말도 다르다');

  console.log('\n[6] 아침에 약속을 시각까지 알려 주는가');
  is(R.apptN === 1, '오늘·내일 약속만 골라낸다 (' + R.apptN + '건)');
  is(R.apptHm === '14:00', '시각을 그대로 알려 준다 (' + R.apptHm + ')');
  is(R.apptNm === '성춘향', '누구와의 약속인지 말한다');
  is(/function arAppts\(/.test(app) && /k:'appt'/.test(app), '아침 보고 맨 위에 약속이 선다');
  is(/아침 보고는 내 약속만 세운다/.test(app), '리더라도 남의 약속까지 오지 않는다');

  console.log('\n[7] 다음 달에 손댈 사람이 뽑히는가');
  is(R.nxtKinds.length === 5, '이달 기록에서 다섯 명을 뽑았다 (' + R.nxtKinds.length + '명)');
  is(R.nxtKinds[0] === 'appt', '약속 잡힌 사람이 맨 위다');
  is(R.nxtKinds[1] === 'pol', '그다음이 증권 미전달이다');
  is(R.nxtKinds.indexOf('intro') > R.nxtKinds.indexOf('pol'), '소개는 증권보다 뒤다');
  is(R.nxtKinds.indexOf('cold') === -1 || R.nxtKinds.indexOf('cold') === R.nxtKinds.length - 1,
    '식은 고객은 맨 뒤다');
  is(R.nc.appt === 1 && R.nc.pol === 1 && R.nc.intro === 1 && R.nc.warm === 1 && R.nc.no === 1,
    '칸마다 숫자가 맞는다');
  is(/에 손댈 사람/.test(R.nHtml), '다음 달 이름표가 붙는다');
  is(/pfNextCopy\(\)/.test(R.nHtml), '글로 복사해 갈 수 있다');
  is(R.ymAdd12 === '2027-01', '12월 다음은 이듬해 1월이다 (' + R.ymAdd12 + ')');
  is(R.ymNow === (await page.evaluate(() => pfYm())),
    '이름표를 만든다고 보고 있는 달이 바뀌지 않는다');

  console.log('\n[8] 밖으로 나가는 그림에 실명이 안 들어가는가');
  is(R.cardNext.length > 0, '영업보고서에 다음 달 칸이 붙는다');
  is(!/홍길동|임꺽정|성춘향|이몽룡|변학도/.test(R.cardNext),
    '그림에 고객 실명이 <b>하나도</b> 없다');
  is(/성\*향|홍\*동/.test(R.cardNext), '이름은 가려서 넣는다');
  is(/영업보고서 이미지에는 <b>김○○<\/b> 로만 들어갑니다/.test(R.nHtml),
    '화면에서도 그 사실을 밝힌다 — 실명이 어디까지 나가는지 쓰는 사람이 안다');
  is(!/만원|원<|연락처/.test(R.cardNext), '금액과 연락처는 아예 안 넣는다');

  is(errs.length === 0, '중간에 터진 곳이 없다' + (errs.length ? ' — ' + errs[0] : ''));

  await browser.close(); srv.close();
  /* ══ <b>아홉 단계의 판단</b> (X14) ═══════════════════════════════════
     2026-10-04 · 사장님 말씀 「네가 판단해서 여섯 가지 다 해줘」. 여태 목각에
     AP 뿐이라 AP 에만 판단이 있었고, 대장에 「나머지 아홉을 제가 지어 넣으면
     거짓말입니다」 라고 적어 두었습니다. 사장님이 맡기셨으니 <b>짓고, 제가
     지었다고 밝혔습니다.</b> 그 글이 흐트러지지 않게 여기서 봅니다.
     ★ <b>금액·세금·한도 숫자가 한 자도 없다</b> (2번) — 외운 숫자를 말하는
       것이 이 자리에서 가장 위험합니다.
     ★ <b>물음꼴</b>이다 — 「~한다」 로 끝나면 지시가 되고, 판단은 설계사가
       하는 것입니다.
     ★ <b>가리키는 화면이 정말 있다</b> (1번) — 「갖고 있습니다」 라고 적어
       놓고 눌러서 안 열리면 고객 앞에서 드러납니다.
     ★ <b>거절에는 판단이 없다</b> — 설득하지 않기로 정해 두었으므로 그
       자리에서 가릴 것이 없습니다 (사장님 말씀).
     ⚠ 이 글을 넣다가 <b>마지막 줄(소개완료)의 판단이 TOOL 안으로 들어간</b>
       적이 있습니다 — 끼우는 자리를 「다음 },」 로 찾은 탓입니다. 문법은
       멀쩡해 아무도 못 봅니다. 그래서 <b>TOOL 에 판단이 없다</b>도 봅니다. */
  console.log('\n[X14] <b>아홉 단계의 판단</b> — 물음꼴 · 숫자 없음 · 있는 화면만');
  {
    const ST = require('../apex-stage.js').APEX_STAGE;
    const M = ST.map, ORD = ST.order;
    const 판단있어야 = ORD.filter(k => k !== '거절');
    const 없는것 = 판단있어야.filter(k => !((M[k] || {}).q || []).length);
    is(없는것.length === 0,
      '  <b>' + 판단있어야.length + '단계</b>가 다 판단을 들고 있다 (거절은 뜻대로 비웠습니다)'
      + (없는것.length ? (' ← 없는 것: ' + 없는것.join(' · ')) : ''));
    is(!((M['거절'] || {}).q || []).length,
      '  ★ <b>거절에는 판단이 없다</b> — 설득하지 않기로 정한 자리입니다');
    /* 숫자 — 금액·세금·한도를 적으면 그 자리에서 빨간불 */
    const 글 = 판단있어야.map(k => ((M[k].q || []).join(' ') + ' ' + (M[k].note || ''))).join(' ');
    const 숫자 = 글.match(/\d[\d,]*\s*(원|만원|억|%|세|개월|년|일)/g) || [];
    is(숫자.length === 0,
      '  ★★ 판단 글에 <b>금액·세금·한도 숫자가 한 자도 없다</b> (2번)'
      + (숫자.length ? (' ← ' + 숫자.join(' · ')) : ''));
    /* 물음꼴 — 「~한다」 로 끝나면 지시입니다 */
    const 지시 = [];
    판단있어야.forEach(k => (M[k].q || []).forEach(q => { if (/한다$|하라$|하십시오$/.test(q.trim())) 지시.push(k + ':「' + q + '」'); }));
    is(지시.length === 0,
      '  ★ 다 <b>물음꼴</b>이다 — 「~한다」 로 바꾸면 지시가 됩니다'
      + (지시.length ? ('\n      ✗ ' + 지시.join('\n      ✗ ')) : ''));
    /* 가리키는 화면이 정말 있나 — 위에서 읽어 둔 본체 메뉴로 봅니다 */
    /* 본체 메뉴를 <b>이 토막에서 직접</b> 읽습니다 — 위 토막의 byId 는
       그 안에만 있습니다. 메뉴를 손으로 적으면 그것이 또 두 벌입니다 (5번). */
    const APPSRC = require('fs').readFileSync(require('path').join(ROOT, 'app/index.html'), 'utf8');
    const 메뉴있다 = (() => {
      const m = APPSRC.match(/var TABS=\[[\s\S]*?\n\];/); if (!m) return null;
      let T = null; try { T = new Function(m[0] + '\nreturn TABS;')(); } catch (e) { return null; }
      const set = {}; (T || []).forEach(g => (g.items || []).forEach(it => { set[it.id] = 1; }));
      return set;
    })();
    is(!!메뉴있다 && Object.keys(메뉴있다).length > 40,
      '  ★ 본체 메뉴를 읽었다 — ' + (메뉴있다 ? Object.keys(메뉴있다).length : 0) + '개 (못 읽으면 아래가 거저 통과합니다 · 8번)');
    const 없는화면 = [];
    if (메뉴있다) 판단있어야.forEach(k => ((M[k].know || [])).forEach(x => { if (!메뉴있다[x.tab]) 없는화면.push(k + ' → ' + x.tab); }));
    is(없는화면.length === 0,
      '  ★★ know 가 가리키는 화면이 <b>다 있다</b> — '
      + 판단있어야.reduce((n, k) => n + ((M[k].know || []).length), 0) + '곳'
      + (없는화면.length ? ('\n      ✗ 없는 화면: ' + 없는화면.join(' · ')) : ''));
    /* 보험료·보장을 입에 올리면 「심사 결과에 따릅니다」 를 빼지 않습니다 (2번) */
    const 심사빠짐 = 판단있어야.filter(k => /보험료|보장/.test((M[k].q || []).join(' '))
      && !/심사/.test(M[k].note || ''));
    is(심사빠짐.length === 0,
      '  ★★ 보험료·보장을 묻는 자리는 <b>「심사 결과에 따릅니다」</b> 를 달고 있다 (2번)'
      + (심사빠짐.length ? (' ← ' + 심사빠짐.join(' · ')) : ''));
    /* ⚠ 끼우기가 엉뚱한 객체로 가지 않았나 */
    const TOOL = ST.tool || {};
    const 샌것 = Object.keys(TOOL).filter(k => TOOL[k] && (TOOL[k].q || TOOL[k].know));
    is(샌것.length === 0,
      '  ⚠ ★ <b>도구 표(TOOL)에 판단이 섞여 들지 않았다</b> — 한 번 그랬고 문법은 멀쩡했습니다'
      + (샌것.length ? (' ← ' + 샌것.join(' · ')) : ''));
    /* 제가 지었다고 밝혀 두었나 */
    const SRC = require('fs').readFileSync(require('path').join(ROOT, 'apex-stage.js'), 'utf8');
    is(/아홉 단계의 판단을 제가 지었습니다/.test(SRC),
      '  ★ <b>제가 지었다고 밝혀</b> 두었다 — 사장님 말씀이 아니라 제 표준 문구입니다 (1번)');
  }

  console.log('\n──────────────────────────────');
  console.log(fail === 0
    ? '단계 · 약속 · 다음 달 점검 통과 — ' + pass + '가지 다 맞습니다.'
    : '단계 · 약속 · 다음 달 점검 실패 — ' + fail + '가지 어긋납니다 (통과 ' + pass + ').');
  process.exit(fail === 0 ? 0 : 1);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });
