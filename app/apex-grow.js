/* ══════════════════════════════════════════════════════════════════
   🌱 <b>성장</b> — 신입 4주 → 변액 과정, 한 길 (판 X888 · 옛 성장 로드맵 X409 → X475 를 걷음)

   사장님 말씀 (2026-12-14) — 「성장로드맵 다 지워버리고, 이거로 하나 만들고 싶은데, 그리고 이걸
   이어서 더욱 더 전문가로 성장하도록 변액교육 보험마스터아카데미에 변액교육으로 이어지기로 해줘」.

   ── 그래서 길은 둘 ─────────────────────────────────────────────────
     ① 🎓 신입 4주 교과서 (app/sinip.html) — 육성관리표 44과제 · 지식에서 화법까지 · 관리자 채점
     ② 📈 변액 과정 (보험 마스터 아카데미 #VAR · 보험아카데미/varcourse.js) — 여덟 걸음 · 강의할 수 있는 사람까지
   옛 로드맵의 레벨 다섯 · 🧰 매번 · 🤝 고객 앞 장은 걷었습니다.

   ★ <b>진도를 여기서 세지 않는다</b> (5번) — 교과서는 판정(snJudge)을, 변액 과정은 걸음 수를 저마다
     짧은 요약으로 남기고(apex_sinip_sum_v1 · bohum_var_sum_v1) 여기는 <b>읽기만</b> 합니다.
     한 번도 안 열어 본 기기에는 수를 지어 적지 않고 「아직 시작 전」 이라고 합니다 (1번).
   ★ 📚 전체 과목(GR_SUBJ)은 <b>남깁니다</b> — 화면 위 같은 과목 띠(csgHostOf)와 메뉴 「성장」 한 칸이
     이 표로 열넷을 엽니다. 지우면 그 화면들이 길을 잃습니다 (6번). 맨 아래에 접어 둡니다.
   ★ 홈 「📚 공부」 시트의 오늘의 공부도 grNow() <b>하나</b>를 부릅니다 — 같은 물음에 두 답을 두지 않습니다.
   ★ 체크(전체 과목)는 이 브라우저에만 — 서버를 부르지 않습니다 (7번).
   ══════════════════════════════════════════════════════════════════ */

var GR_KEY='apex_grow_v1';
var GR={subj:{}};
var GR_SUM_SINIP='apex_sinip_sum_v1', GR_SUM_VAR='bohum_var_sum_v1';

/* 교재(보험 마스터 아카데미) 장 이름 — 📚 전체 과목의 「보험 지식」 이 부릅니다. check-edu 가 교재 원본과 맞대 봅니다. */
var GR_ACAD={
  L0:'보험을 파는 사람 vs 위험을 관리하는 사람',
  L1:'아플 때 돈은 어디서 새는가',
  L2:'실손의료보험 완전정복',
  L3:'진단비 — 암 · 뇌 · 심장',
  L4:'치료비 — 항암 · 방사선 · 주요치료비',
  L5:'수술비 — 종수술비 · N대수술비 · 복층설계',
  L6:'입원 · 간병 · 후유장해',
  L7:'생활 담보 — 운전자 · 배상책임 · 치아 · 태아 · 유병자',
  L8:'보상 실무 — 고지 · 면책 · 청구 · 분쟁',
  L9:'저축 · 연금 · 세금 기초',
  L10:'종합 설계 — 5단계 프로세스와 표준 포트폴리오',
  BMHOME:'내 진도 — 어디까지 올라왔나',
  BM7:'7권 실제 재무설계 — 보험으로 해 보기',
  BM8:'특급 심화 — 리스크 매니저',
  BM9:'심화 2 케이스 스터디 — 돈 먼저, 보험은 맨 뒤',
  SURG:'1~5종 수술분류표',
  DB:'실제 치료비 DB',
  TERMS:'용어 사전',
  HEALTH:'헬스케어 서비스',
  GUIDE:'운영 · 활용 가이드'
};

var GR_SUBJ=[
 {e:'📱',t:'앱 다루기',s:'어디에 무엇이 있나 — 처음 일주일',it:[
   ['manual','앱 전체 지도 — 외우지 말고 어디 있는지만'],
   ['apexmaster','하루 한 장씩 실제로 만들어 보는 14일'],
   ['phone_app','폰 홈 화면에 앱처럼 깔기'],
   ['apexmap','자비스에게 묻기 · 앱 전체 지도']]},
 {e:'💬',t:'화법 · 세일즈',s:'첫 연락부터 소개까지 — 할 말',it:[
   ['talkbook','첫 연락부터 소개까지 — 단계마다 대본 · 니즈환기 · 질문 · 거절 · 카톡 · 연습'],
   ['db_guide','TA 약속 직후부터 소개까지 — 언제 무엇을 할지 · 복사하는 문구 · A4 가이드북'],
   ['ta_say','화제별 전화 대본 — 여는 말부터 못 정하실 때까지'],
   ['ta_script','통화 5단계 · 롤플레잉 카드 · 평가표'],
   ['ta_train','신입 TA — 무사고 할인 · 보장분석 DB 6단계'],
   ['silson5','30초 TA · 5세대 실비 · 무사고 할인'],
   ['rej_gym','거절에 익숙해지는 10일'],
   ['mikki_talk','작은 담보로 대화를 여는 책 — 니즈환기 4단계'],
   ['fp_talk','재무설계 실전화법서 서른 장 — SPIN · 비유 · 거절 20 · 60분 대본'],
   ['saybook','상황별로 보낼 문자 · 카톡'],
   ['jiin_grow','지인 명단으로 걷는 8주'],
   ['sinip','신입 4주 — 육성관리표 44과제 채점 · 주마다 공부할 자료']]},
 {e:'📕',t:'보험 지식',s:'담보 · 약관 · 질병 — 교재 한 권과 찾아보기',acad:['L0','L1','L2','L3','L4','L5','L6','L7','L8','L9','L10','BM7','BM8','BM9'],it:[
   ['bohum','교재 첫 화면 — 성장 경로 · 현장 과제 · 통독'],
   ['dz_guide','질병마다 원인 · 치료 · 그때 열리는 담보 · 화법'],
   ['ref_kcd','질병코드로 특약 범위 찾기'],
   ['ref_surgery','수술명으로 분류 찾기']]},
 {e:'🧭',t:'이번 달 상품',s:'매달 바뀌는 것 — 소식지 · 약관 · 상품마다 5분 화법',it:[
   ['insight','이번 달 결론 · 추천 순위 · 약관 비교 · 🎙 상품마다 5분 화법'],
   ['biz_news','정책 · 상품 뉴스']]},
 {e:'💰',t:'재무 · 연금 · 세금',s:'보장 다음의 대화',it:[
   ['fp_deck','재무 · 보장 상담 덱'],
   ['finance','연금 · 노후 · 목돈 · 현금흐름 · 상속 발표 덱'],
   ['calc','실무 계산기'],
   ['biz_tax','세금 컨설팅'],
   ['biz_retire','퇴직금 · 연금 · IRP'],
   ['inv_fund','펀드 관리']]},
 {e:'📈',t:'과정 · 진도',s:'스스로 재는 곳',it:[
   ['academy','90일 아카데미 — 주간 실행 · 졸업 기준'],
   ['ckboard','오늘 할 일 체크 — 스스로 재는 하루'],
   ['growboard','팀이 어디서 새는지 · 잘하는 사람과 무엇이 다른지'],
   ['mycoach','받은 코칭에 답하고 정리하기'],
   ['academy_notion','노션 교육 자료']]},
 {e:'🎤',t:'리더 · 강사',s:'내가 걸어온 길을 팀에',it:[
   ['bcd_lec','B · C · D 영업 강의 — 강사 대본'],
   ['educal','교육 캘린더 — 주간 · 팀별 교육'],
   ['branch_coach','팀 코칭'],
   ['teamhub','오늘 체크 · 이번 주 · 업무 루트'],
   ['emcenter','팀 업적 · 시책 · 주간 마감']]}
];
function grAllRows(S){
  var out=[],i,it,a;
  for(i=0;i<(S.it||[]).length;i++){
    it=(typeof navItemOf==='function')?navItemOf(S.it[i][0]):null;
    if(it)out.push({k:'go:'+S.it[i][0],ic:it.icon||'•',n:it.title||S.it[i][0],d:S.it[i][1],open:"grOpen('go','"+S.it[i][0]+"')"});
  }
  if(S.acad&&typeof navItemOf==='function'&&navItemOf('bohum'))
    for(i=0;i<S.acad.length;i++){ a=S.acad[i]; if(GR_ACAD[a])out.push({k:'acad:'+a,ic:'📕',n:'교재 '+(/^L\d/.test(a)?a+' · ':'')+GR_ACAD[a],d:'',open:"grOpen('acad','"+a+"')"}); }
  return out;
}
function grAllHtml(){
  var v=grState(),h='',tot=0,dn=0,i,j,S,L,n;
  var blocks=[];
  for(i=0;i<GR_SUBJ.length;i++){
    S=GR_SUBJ[i]; L=grAllRows(S); if(!L.length)continue;
    n=0; for(j=0;j<L.length;j++)if(v.done[L[j].k])n++;
    tot+=L.length; dn+=n;
    var open=!!(GR.subj&&GR.subj[i]);
    blocks.push('<div class="t-card gr-subj'+(open?' on':'')+'"><button type="button" class="gr-subj-h" onclick="grSubj('+i+')">'+
      '<span class="e">'+S.e+'</span><span class="tt"><b>'+osEsc(S.t)+'</b><i>'+osEsc(S.s)+'</i></span>'+
      '<span class="gr-pill">'+n+' / '+L.length+'</span><span class="ar">'+(open?'▲':'▼')+'</span></button>'+
      (open?'<div class="gr-subj-b">'+L.map(function(x){ var on=!!v.done[x.k];
        return '<div class="gr-step'+(on?' on':'')+'"><button type="button" class="gr-ck" aria-label="'+(on?'끝냄 취소':'끝냈어요')+'" onclick="grTick(\''+x.k+'\')">'+(on?'✓':'')+'</button>'+
          '<button type="button" class="gr-sb" onclick="'+x.open+'"><span class="n">'+osEsc(x.ic)+' '+osEsc(x.n)+'</span>'+(x.d?'<span class="d">'+osEsc(x.d)+'</span>':'')+'</button></div>';
      }).join('')+'</div>':'')+'</div>');
  }
  h+='<div class="t-card"><div class="gr-hd">📚 공부할 수 있는 것 전부<span class="gr-pill">'+dn+' / '+tot+'</span></div>'+
     '<div class="gr-goal">과목을 누르면 펼쳐져요. 순서대로 걷는 길은 위 <b>① 신입 4주 → ② 변액 과정</b>이고, 여기는 <b>그때그때 찾아 쓰는 것</b>입니다.</div>'+
     '<div class="gr-allbar"><i style="width:'+(tot?Math.round(dn/tot*100):0)+'%"></i></div></div>';
  return h+blocks.join('')+
    '<div class="gr-foot">체크는 이 기기에만 남습니다. 못 여는 화면(등급)은 서지 않습니다. 이번 달 상품은 매달 바뀌니 「끝」 이 아니라 달마다 다시 봅니다.</div>';
}
function grSubj(i){ GR.subj=GR.subj||{}; GR.subj[i]=!GR.subj[i]; grPaint(); }

/* ── 저장 (이 브라우저 · 전체 과목 체크) ── */
function grState(){
  try{ var v=JSON.parse(localStorage.getItem(GR_KEY)||'{}');
       if(v&&typeof v==='object'){ if(!v.done||typeof v.done!=='object')v.done={}; return v; } }catch(e){}
  return {done:{}};
}
function grSave(v){ try{ localStorage.setItem(GR_KEY,JSON.stringify(v)); }catch(e){} }
function grTick(k){
  var v=grState();
  if(v.done[k])delete v.done[k]; else v.done[k]=1;
  grSave(v); grPaint();
}

/* ── 여는 문 ── */
function grOpen(k,v){
  if(k==='acad'){ if(typeof bohumAt==='function')bohumAt(v); else go('bohum'); return; }
  if(typeof osTabAllowed==='function'&&!osTabAllowed(v)){
    toast('이 화면은 아직 열려 있지 않습니다 — 대표님께 문의해 주세요');return;
  }
  go(v);
}

/* ── 🛤 길 — 이 표 한 곳 (5번). 진도는 그 화면이 남긴 요약에서 ── */
var GR_PATH=[
 {k:'sinip',e:'🎓',t:'신입 4주 교과서',s:'육성관리표 44과제 — 지식에서 화법까지 · 관리자와 매주 채점',sum:GR_SUM_SINIP,open:"grOpen('go','sinip')"},
 {k:'var',  e:'📈',t:'변액 과정',     s:'보험 마스터 아카데미 — 금리 · 변액 · 비과세 · 큰 계약 · 강의까지',sum:GR_SUM_VAR,open:"grOpen('acad','VAR')"}
];
function grSum(key){ try{ var o=JSON.parse(localStorage.getItem(key)||'null'); return (o&&typeof o==='object')?o:null; }catch(e){ return null; } }
/* 한 칸의 지금 — {n:한 것, of:전부, ok:다 했나, next:다음 이름, txt:한 줄}. 모르면 n=null */
function grStage(P){
  var o=grSum(P.sum);
  if(!o)return {n:null,of:null,ok:false,next:'',txt:'아직 시작 전 — 이 기기에서 연 적이 없습니다'};
  if(P.k==='sinip')
    return {n:+o.done||0,of:+o.of||0,ok:!!o.pass,next:o.next?(o.next.n+'번 · '+o.next.t):'',
            txt:(o.name?o.name+' · ':'')+'과제 '+(+o.done||0)+' / '+(+o.of||0)+' · '+(o.text||'')};
  return {n:+o.done||0,of:+o.of||0,ok:!o.next&&(+o.of>0),next:o.next?o.next.t:'',txt:'합격 '+(+o.done||0)+' / '+(+o.of||0)};
}
/* 지금 할 것 하나 — 홈 「📚 공부」 시트도 이것을 부릅니다 */
function grNow(){
  var i,P,st;
  for(i=0;i<GR_PATH.length;i++){
    P=GR_PATH[i]; st=grStage(P);
    if(st.ok)continue;
    return {i:i,P:P,st:st,e:P.e,t:P.t,
            n:st.next?st.next:(st.n===null?P.t+' 열고 시작하기':P.t+' 이어서 하기'),
            d:st.txt,open:P.open};
  }
  return {i:GR_PATH.length,done:true,e:'🎤',t:'두 길을 다 걸었습니다',n:'이제 팀 앞에서 가르치는 사람입니다',d:'',open:"grOpen('acad','VAR')"};
}

/* ── 그리기 ── */
function grCss(){
  if(document.getElementById('grCss'))return;
  var st=document.createElement('style'); st.id='grCss';
  st.textContent=
    '.gr-hd{font-size:var(--t4);font-weight:800;color:var(--t-ink);margin:0 0 2px}'+
    '.gr-hd i{display:block;font-style:normal;font-size:var(--t6);font-weight:600;color:var(--t-sub);margin-top:2px}'+
    '.gr-pill{display:inline-block;font-size:var(--t6);font-weight:800;color:var(--t-point);margin-left:6px}'+
    '.gr-goal{font-size:var(--t5);color:var(--t-ink);line-height:1.6;margin:2px 0 6px}'+
    '.gr-now{background:var(--t-point-l);border-radius:var(--t-r);padding:16px}'+
    '.gr-now .k{font-size:var(--t6);font-weight:800;color:var(--t-point)}'+
    '.gr-now .n{font-size:var(--t3);font-weight:800;color:var(--t-ink);margin:4px 0;line-height:1.4;word-break:keep-all}'+
    '.gr-now .d{font-size:var(--t5);color:var(--t-sub);line-height:1.55}'+
    '.gr-b{min-height:48px;margin-top:12px;padding:0 18px;border-radius:12px;border:0;font-family:inherit;font-size:var(--t4);'+
      'font-weight:800;cursor:pointer;background:var(--t-point);color:#fff}'+
    '.gr-path{display:flex;flex-direction:column;gap:0;margin-top:6px}'+
    '.gr-pst{position:relative;display:flex;gap:12px;align-items:flex-start;width:100%;padding:14px 0;border:0;border-top:1px solid var(--t-line);'+
      'background:none;font-family:inherit;text-align:left;cursor:pointer}'+
    '.gr-pst:first-child{border-top:0}'+
    '.gr-pst .no{flex:none;width:40px;height:40px;border-radius:50%;background:var(--t-bg);color:var(--t-sub);font-size:var(--t4);font-weight:800;'+
      'display:flex;align-items:center;justify-content:center}'+
    '.gr-pst.here .no{background:var(--t-point);color:#fff}.gr-pst.ok .no{background:var(--t-pos-d);color:#fff}'+
    '.gr-pst .tx{flex:1;min-width:0}'+
    '.gr-pst .tx b{display:block;font-size:var(--t4);font-weight:800;color:var(--t-ink);line-height:1.4}'+
    '.gr-pst .tx span{display:block;font-size:var(--t6);color:var(--t-sub);line-height:1.5;margin-top:2px;word-break:keep-all}'+
    '.gr-pst .tx em{display:block;font-style:normal;font-size:var(--t6);font-weight:800;color:var(--t-point);margin-top:6px}'+
    '.gr-pst.ok .tx em{color:var(--t-pos-d)}'+
    '.gr-pst .bar{height:6px;border-radius:6px;background:var(--t-bg-2,#E5E8EB);overflow:hidden;margin-top:6px}'+
    '.gr-pst .bar i{display:block;height:100%;background:var(--t-point);border-radius:6px}'+
    '.gr-pst .ar{flex:none;align-self:center;color:var(--t-sub);font-size:var(--t4)}'+
    '.gr-all>summary{list-style:none;display:flex;align-items:center;gap:8px;min-height:56px;cursor:pointer;font-size:var(--t4);font-weight:800;color:var(--t-ink)}'+
    '.gr-all>summary::-webkit-details-marker{display:none}'+
    '.gr-all>summary i{flex:1;font-style:normal;font-size:var(--t6);font-weight:600;color:var(--t-sub)}'+
    '.gr-all>summary b{flex:none;color:var(--t-sub);font-size:13px}.gr-all[open]>summary b{transform:rotate(180deg)}'+
    '.gr-subj{padding:0;overflow:hidden}.gr-subj-h{display:flex;align-items:center;gap:10px;width:100%;min-height:60px;padding:12px 14px;border:0;background:none;font-family:inherit;text-align:left;cursor:pointer}'+
    '.gr-subj-h .e{font-size:22px;flex:none}.gr-subj-h .tt{flex:1;min-width:0}.gr-subj-h .tt b{display:block;font-size:16px;color:var(--t-ink)}.gr-subj-h .tt i{display:block;font-style:normal;font-size:var(--t6);color:var(--t-sub)}'+
    '.gr-subj-h .ar{flex:none;color:var(--t-sub);font-size:13px}.gr-subj-b{padding:0 14px 12px}'+
    '.gr-subj-b .gr-step{display:flex;align-items:flex-start;gap:10px;padding:8px 0;border-top:1px solid var(--t-line-2,var(--t-line))}'+
    '.gr-ck{flex:none;width:44px;height:44px;border-radius:12px;border:1.5px solid var(--t-line);background:var(--t-card);font-size:18px;font-weight:800;color:var(--t-pos-d);cursor:pointer}'+
    '.gr-step.on .gr-ck{background:var(--t-pos-l);border-color:transparent}.gr-sb{flex:1;min-width:0;min-height:44px;border:0;background:none;font-family:inherit;text-align:left;cursor:pointer;padding:0}'+
    '.gr-sb .n{display:block;font-size:15px;font-weight:700;color:var(--t-ink)}.gr-step.on .gr-sb .n{color:var(--t-sub)}.gr-sb .d{display:block;font-size:13px;color:var(--t-sub);margin-top:2px;line-height:1.5}'+
    '.gr-allbar{height:8px;border-radius:8px;background:var(--t-bg-2,#E5E8EB);overflow:hidden;margin-top:10px}.gr-allbar i{display:block;height:100%;background:var(--t-point);border-radius:8px}'+
    '.gr-foot{font-size:var(--t6);color:var(--t-sub);line-height:1.6;margin:12px 0 0;padding:0 16px;word-break:keep-all}';
  document.head.appendChild(st);
}
function renderGrow(){
  grCss();
  return '<div class="tab-pane on"><div class="page-hd">'+
    '<div class="page-tag">성장</div>'+
    '<div class="page-title">🌱 성장 과정</div>'+
    '<div class="page-desc">신입 4주 교과서 → 변액 과정 — 한 길로 걸어 전문가까지.</div></div>'+
    '<div id="grHost">'+grInnerHtml()+'</div></div>';
}
function grAfter(){}
function grPaint(){ var el=document.getElementById('grHost'); if(el)el.innerHTML=grInnerHtml(); }
function grInnerHtml(){
  var N=grNow(),h='',i,P,st,pc;
  h+='<div class="t-card gr-now"><div class="k">지금 할 것 하나'+(N.done?'':' — '+N.e+' '+osEsc(N.t))+'</div>'+
     '<div class="n">'+osEsc(N.n)+'</div>'+(N.d?'<div class="d">'+osEsc(N.d)+'</div>':'')+
     '<button type="button" class="gr-b" onclick="'+N.open+'">'+(N.done?'변액 과정 다시 보기':'열기 ›')+'</button></div>';
  h+='<div class="t-card"><div class="gr-hd">내 성장 길<i>순서대로 — 앞 칸을 마치면 다음 칸. 경력자는 ② 부터 걸어도 됩니다.</i></div><div class="gr-path">';
  for(i=0;i<GR_PATH.length;i++){
    P=GR_PATH[i]; st=grStage(P); pc=(st.of?Math.round(st.n/st.of*100):0);
    h+='<button type="button" class="gr-pst'+(st.ok?' ok':'')+(i===N.i?' here':'')+'" data-gr="'+P.k+'" onclick="'+P.open+'">'+
       '<span class="no">'+(st.ok?'✓':(i+1))+'</span><span class="tx"><b>'+P.e+' '+osEsc(P.t)+'</b><span>'+osEsc(P.s)+'</span>'+
       (st.n===null?'':'<span class="bar"><i style="width:'+pc+'%"></i></span>')+
       '<em>'+osEsc(st.txt)+'</em></span><span class="ar">›</span></button>';
  }
  h+='</div></div>';
  h+='<details class="t-card gr-all"'+(GR.allOpen?' open':'')+' ontoggle="GR.allOpen=this.open"><summary>📚 전체 과목<i>그때그때 찾아 쓰는 것 — 앱 · 화법 · 지식 · 재무 · 리더</i><b>▼</b></summary>'+grAllHtml()+'</details>';
  h+='<div class="gr-foot">진도는 그 화면이 셉니다 — 교과서의 판정, 변액 과정의 합격을 여기서는 읽기만 합니다. 이 기기에서 연 적이 없으면 「아직 시작 전」 입니다.</div>';
  return h;
}
