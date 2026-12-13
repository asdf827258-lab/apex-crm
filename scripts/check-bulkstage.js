/* <b>DB 통합 CRM — 여러 명 골라 단계를 한 번에 바꾸기.</b>

   사장님 말씀 (2026-12-12) — 「PC 가 청약 / CS 는 고객관리」 · 「증권전달 소개 고객관리가 CS」 →
   팀 DB 를 세어 보니 「CS」 28분 · 「PC」 72분이 <b>모두 계약일이 비어</b> 있었습니다(앱 옛 뜻 CS = 청약으로 써 왔음).
   옮기기 전에 여쭈었더니 「그건 <b>내가 수정할 수 있도록</b> 하고」.
   그래서 명단의 「선택」 줄(원래 담당자만 바꾸던 자리)에 <b>단계 일괄 변경</b>을 붙였습니다.

   여기서 재는 것 (8번 — 결과를 잰다):
     [1] 보이는 줄을 <b>한 번에 고르는</b> 칸이 있고, 누르면 줄이 다 골라진다
     [2] 고를 단계가 <b>STAGES 한 곳</b>에서 서고, 날짜가 필요한 단계(계약완료 · 증권전달 · 소개완료)는 <b>없다</b>
     [3] 골라 바꾸면 <b>고른 줄만 · 고른 단계로</b> 서버에 한 번 간다 — 묻는 창에 「무엇에서 몇 건」 이 적힌다
     [4] 날짜가 필요한 단계를 억지로 넣어도 <b>서버에 안 간다</b> (계약일을 지어 적지 않는다 · 1번)
     [5] 묻는 창에서 [취소] 하면 <b>아무것도 안 바뀐다</b>                                         */
const { chromium } = require('playwright');
const http=require('http'),fs=require('fs'),path=require('path'),url=require('url');
const ROOT=process.cwd(),PORT=8933;
const srv=http.createServer((rq,rs)=>{
  let p=decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f=path.join(ROOT,p);
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(!fs.existsSync(f)){rs.writeHead(404);rs.end('no');return;}
  rs.writeHead(200,{'Content-Type':/\.js$/.test(f)?'application/javascript':'text/html; charset=utf-8'});
  fs.createReadStream(f).pipe(rs);
});
let bad=0; const is=(ok,m)=>{console.log((ok?'  ✓ ':'  ✗ ')+m); if(!ok)bad++;};

/* 견본 고객은 <b>홍길동</b> 집안입니다 (3번) */
const SEED=`
  profile={id:'me',name:'홍길동',role:'admin',active:true};
  profiles=[{id:'me',name:'홍길동',role:'admin',active:true}];
  dbSources=['일반'];
  dbs=[{id:'d1',assigned_to:'me',customer_name:'홍길순',stage:'CS',source:'일반',assigned_date:'2026-11-01',region:'순천시'},
       {id:'d2',assigned_to:'me',customer_name:'홍말순',stage:'CS',source:'일반',assigned_date:'2026-11-02',region:'순천시'},
       {id:'d3',assigned_to:'me',customer_name:'홍갑돌',stage:'PC',source:'일반',assigned_date:'2026-11-03',region:'여수시'}];
  calls=[];crmTeams=[];crmTeamOf={};cliKeys={};attendance=[];attErr=null;
  window.__up=[];
  sb={from:function(t){return {update:function(v){return {in:function(k,ids){window.__up.push({t:t,v:v,k:k,ids:ids.slice()});
        return {select:function(){return Promise.resolve({data:ids.map(function(i){return {id:i}}),error:null})}}}}}}}};
  loadAll=async function(){};
  window.__toast=[];toast=function(m){window.__toast.push(String(m))};
  fillProfiles();fillSources();fillStages();renderDb();`;

(async()=>{
  await new Promise(r=>srv.listen(PORT,r));
  const b=await chromium.launch();
  const page=await b.newPage({viewport:{width:1200,height:900}});
  const errs=[]; page.on('pageerror',e=>errs.push(String(e).slice(0,140)));
  await page.route('**://**',r=>{const u=r.request().url();return u.indexOf('127.0.0.1:'+PORT)>=0?r.continue():r.fulfill({status:200,contentType:'application/javascript',body:''});});
  await page.goto('http://127.0.0.1:'+PORT+'/db-crm.html',{waitUntil:'domcontentloaded'});
  await page.waitForTimeout(1400);

  console.log('\n[1] 보이는 줄을 <b>한 번에</b> 고른다');
  const A=await page.evaluate((seed)=>{
    (0,eval)(seed);
    const all=document.getElementById('bulkAllCk');
    const th=document.getElementById('bulkTh');
    const rows=document.querySelectorAll('.dbck').length;
    if(all){all.checked=true;all.dispatchEvent(new Event('change'));}
    return {has:!!all, thOn:!!th&&!th.classList.contains('hidden'), rows,
            picked:document.querySelectorAll('.dbck:checked').length,
            barOn:document.getElementById('bulkBar').classList.contains('on'),
            cnt:document.getElementById('bulkCnt').textContent};
  },SEED);
  is(A.has&&A.thOn, '머리 줄에 <b>모두 고르기</b> 칸이 선다');
  is(A.rows===3&&A.picked===3, '누르면 보이는 줄이 <b>다</b> 골라진다 — '+A.picked+' / '+A.rows);
  is(A.barOn&&/3건/.test(A.cnt), '「선택」 줄이 뜨고 <b>3건 선택</b> 이라 적힌다 — '+A.cnt);

  console.log('\n[2] 고를 단계 — <b>STAGES 한 곳</b>에서 · 날짜가 필요한 단계는 없다');
  const B=await page.evaluate(()=>{
    const opts=[].slice.call(document.getElementById('bulkStage').options).map(o=>o.value).filter(Boolean);
    const want=STAGES.filter(t=>{const k=stageNeeds(t);return !k.won&&!k.pol});
    return {opts, want, dated:STAGES.filter(t=>{const k=stageNeeds(t);return k.won||k.pol})};
  });
  is(B.opts.length>0&&B.opts.join(',')===B.want.join(','), '단계 목록이 <b>표 그대로</b>(날짜 단계 뺌) — '+B.opts.join(' · '));
  is(B.dated.length>0&&B.dated.every(t=>B.opts.indexOf(t)<0), '<b>'+B.dated.join(' · ')+'</b> 는 목록에 없다 — 날짜를 지어 적지 않는다');

  console.log('\n[3] 고른 줄만 · 고른 단계로 · 서버에 <b>한 번</b>');
  const C=await page.evaluate(async()=>{
    window.__up.length=0; let asked='';
    window.confirm=function(m){asked=String(m);return true};
    document.getElementById('bulkStage').value='PC';
    await bulkStageSet();
    return {up:window.__up.slice(), asked, left:document.querySelectorAll('.dbck:checked').length};
  });
  is(C.up.length===1, '서버에 <b>한 번</b> 갔다 — '+C.up.length+'번');
  const u=C.up[0]||{};
  is(u.t==='dbs'&&u.k==='id'&&(u.ids||[]).sort().join(',')==='d1,d2,d3', '고른 <b>세 줄</b>만 — '+(u.ids||[]).join(','));
  is(u.v&&Object.keys(u.v).join(',')==='stage'&&u.v.stage==='PC', '바꾸는 것은 <b>단계 하나</b>, 「PC」 로 — '+JSON.stringify(u.v));
  is(/CS 2건/.test(C.asked)&&/PC 1건/.test(C.asked)&&/「PC」/.test(C.asked), '묻는 창에 <b>무엇에서 몇 건</b>이 적힌다 — '+C.asked.split('\n')[0]);
  is(C.left===0, '바꾼 뒤 고른 것이 <b>풀린다</b> — 다음에 엉뚱한 줄이 같이 바뀌지 않게');

  console.log('\n[4] 날짜가 필요한 단계를 억지로 넣어도 <b>서버에 안 간다</b>');
  const D=await page.evaluate(async()=>{
    window.__up.length=0; window.confirm=function(){return true};
    document.querySelectorAll('.dbck').forEach(x=>x.checked=true); bulkBarUpd();
    const sel=document.getElementById('bulkStage'); const o=document.createElement('option'); o.value='계약완료'; sel.appendChild(o); sel.value='계약완료';
    await bulkStageSet(); o.remove();
    return {up:window.__up.length, t:window.__toast.slice(-1)[0]||''};
  });
  is(D.up===0, '서버에 <b>0번</b> — '+D.up);
  is(/날짜/.test(D.t), '까닭을 말한다 — '+D.t);

  console.log('\n[5] [취소] 하면 아무것도 안 바뀐다');
  const E=await page.evaluate(async()=>{
    window.__up.length=0; window.confirm=function(){return false};
    document.querySelectorAll('.dbck').forEach(x=>x.checked=true); bulkBarUpd();
    document.getElementById('bulkStage').value='AP';
    await bulkStageSet();
    return window.__up.length;
  });
  is(E===0, '서버에 <b>0번</b> — '+E);

  is(errs.length===0, '화면 오류 없음'+(errs.length?' — '+errs[0]:''));
  await b.close(); srv.close();
  console.log(bad?'\n✗ '+bad+'가지가 어긋났습니다':'\n✓ 단계 일괄 변경 — 다 맞습니다');
  process.exit(bad?1:0);
})();
