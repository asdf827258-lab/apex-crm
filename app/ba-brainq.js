/* ══ 🧠 윤시현의 두뇌 — 쉬운판 (판 X630) ═══════════════════════════════════
   사장님 말씀 (2026-11-19) 「윤시현의 두뇌도 그렇고, 단어들 전체적으로 쉽게 재구성하고 쉽게 사용할수 있도록」 →
   목업 ④ 두뇌 쉬운판 → (11-20) 「응 차례대로 진행해」.

   지금 두뇌는 다섯 구역(바로 걸리는 말 · 여는 말 · 상담 흐름 · 병원비 공부방 · 그 밖의 비유)이라 상담 중에 찾기 어렵다.
   쉬운판은 <b>고객이 한 말을 누르면 답 칸만</b>: 🖼 한 줄 그림 · 💬 이렇게 말하세요 · 🔁 또 물으면(주고받기).
   ★ 글은 BRAIN_DOC 그대로 — 한 글자도 새로 안 쓴다(fig · back · rp · next · show · no · ex · so). 묶음 이름 셋만 새로.
   ★ 「이 고객에게 바로 걸리는 말」(brainPick().hot)은 목록에 🎯 로 표시하고, 그 고객 숫자 줄(you · why)을 맨 위에.
   ★ 「📚 전체 두뇌」 로 예전 다섯 구역이 그대로 열린다(여는 말 · 상담 흐름 · 병원비 공부방은 거기에).
   ba.html 은 brainHtml 맨 앞 한 줄 · 전체판 머리 단추 하나 · script 한 줄. 이름은 bz* · CSS 는 .bz 안.

   판 X655 — 사장님 말씀 (2026-11-30) 「윤시현의 두뇌랑 보험설명 알려주는 부분 자세히 알려주고 토스테마로 각각 분류해서
   가독성과, 이해가 쉽도록 정리해주고 머지해」.
     ① 탭 셋 — 🗺 오늘 순서 · 📋 보험 하나씩 · 💬 고객이 이렇게 말하면. 회색 바탕 위 흰 카드(토스풍), 칸마다 제목을 단다.
     ② 💬 — 두뇌 카드에 이미 있던 네 칸(next · show · no · ex+so)이 쉬운판에 안 보였다. 「고객 앞에서」 · 「설계사만 보기」 두 묶음으로 꺼낸다.
     ③ 📋 보험 하나씩 — 계약마다: 결정 딱지 · 매달 · 낸 기간(막대) · 앞으로 낼 돈 · 담보를 묶음(암 · 뇌 · 심장 …)별로.
        정리하는 계약은 담보마다 「남는 보험 · 새 보험에 있음 ✓ / 빠지면 비어요」, 새 보험은 「지금 없던 보장 / 지금 것에 더함」,
        일부 바꾸기는 「전 → 후」. 숫자는 전부 화면 셈 그대로(payCalc · autoCalc · amt) — 새 숫자 없음.            */

var BZ_GROUP=[['💸 보험료 · 금액',[3,8,4,11]],['🙅 이미 있어요',[0,1,6,2]],['⏳ 나중에 · 해지',[7,9,10,5]]];
function bzView(){return S.brainView||window.BA_BRAIN_DEFAULT||'easy';}
function bzSet(v){S.brainView=v;save();render();window.scrollTo(0,0);}
function bzStrip(t){return String(t||'').replace(/<[^>]+>/g,'').replace(/^["“]|["”]$/g,'').trim();}
function bzHot(){var m={};try{brainPick().hot.forEach(function(x){var i=BRAIN_DOC.indexOf(x.d);if(i>=0&&!m[i])m[i]=x;});}catch(e){}return m;}
function bzOrder(){var seen={},G=BZ_GROUP.map(function(g){return [g[0],g[1].filter(function(i){if(!BRAIN_DOC[i]||seen[i])return false;seen[i]=1;return true;})];});
  var rest=[];BRAIN_DOC.forEach(function(d,i){if(!seen[i])rest.push(i);});if(rest.length)G.push(['📚 그 밖에',rest]);return G;}
function bzCur(H){var c=S.bzCur;if(c!==undefined&&BRAIN_DOC[c])return +c;var k=Object.keys(H);return k.length?+k[0]:(BZ_GROUP[0][1][0]||0);}
function bzPick(i){S.bzCur=i;save();var w=document.getElementById('bzWrap');if(w){w.innerHTML=bzBody();var a=document.getElementById('bzAns');
  if(a&&window.innerWidth<820)a.scrollIntoView({behavior:'smooth',block:'start'});}else render();}
/* 💬 카톡처럼 — 판 X657 · 사장님 말씀 (2026-12-01) 「글만 잔뜩 있는건 잘 보이도록 테마를 짜줘, 또는 카카오톡 대화처럼」.
   대본(내가 할 말 · 고객 반응 · 내 답)은 대화방 말풍선으로: 내 말 = 오른쪽 노랑, 고객 = 왼쪽 흰색, 보여줄 화면 = 가운데 알림 줄.
   글은 그대로 — 앞뒤 따옴표만 뗀다(말풍선이 이미 「말」 이라서). 설명 글(넘어가는 때 · 하지 말 것 · 이유)은 「설계사 메모」 한 장. */
function bzUnq(t){return String(t||'').replace(/^\s*["“]/,'').replace(/["”]\s*$/,'');}
function bzMe(t,lab,cls){return t?'<div class="bz-km '+(cls||'')+'"><div class="w">'+(lab?'<small>'+lab+'</small>':'')+'<div class="bz-bb t">'+bzUnq(t)+'</div></div></div>':'';}
function bzCu(t,lab,cls){return t?'<div class="bz-kc '+(cls||'')+'"><i class="av" aria-hidden="true">🙂</i><div class="w"><small>'+(lab||'고객')+'</small><div class="bz-bb">'+t+'</div></div></div>':'';}
function bzSys(t){return '<div class="bz-ks"><span>'+t+'</span></div>';}
function bzMemo(rows){rows=rows.filter(function(r){return r[2];});return rows.length?'<div class="bz-memo"><div class="mh">📝 설계사 메모 <small>고객에게 읽지 않는 칸</small></div>'+
  rows.map(function(r){return '<div class="bz-box '+r[0]+'"><div class="l">'+r[1]+'</div><div class="t">'+r[2]+'</div></div>';}).join('')+'</div>':'';}
function bzBox(cls,lab,body){return body?'<div class="bz-box '+cls+'"><div class="l">'+lab+'</div><div class="t">'+body+'</div></div>':'';}
function bzBody(){
  var H=bzHot(),cur=bzCur(H),d=BRAIN_DOC[cur]||BRAIN_DOC[0],G=bzOrder();
  var l='<div class="bz-l"><b class="bz-lh">고객이 이렇게 말하면</b><p class="bz-ls">누르세요 — 옆에 답이 나옵니다'+(Object.keys(H).length?' · 🎯 = 이 고객에게 바로 걸리는 말':'')+'</p>'+
    G.map(function(g){return '<div class="bz-g">'+g[0]+'</div>'+g[1].map(function(i){var x=BRAIN_DOC[i];
      return '<button class="bz-q'+(i===cur?' on':'')+(H[i]?' hot':'')+'" onclick="bzPick('+i+')">'+(H[i]?'🎯 ':'')+x.ic+' '+esc(bzStrip(x.q))+'</button>';}).join('');}).join('')+'</div>';
  var hot=H[cur],rp=(d.rp||[]).map(function(t){return bzCu(t.c,'고객','bz-b')+bzMe(t.m,'','bz-b');}).join('');
  var a='<div class="bz-a" id="bzAns"><div class="bz-ah"><p class="bz-qq">'+d.ic+' '+d.q+'</p><p class="bz-tg">'+d.t+(d.tag?' · '+d.tag:'')+'</p></div>'+
    (hot&&(hot.you||hot.why)?'<div class="bz-box bz-you"><div class="l">🎯 이 고객에게</div><div class="t">'+(hot.you||'')+(hot.why?'<div class="why">'+hot.why+'</div>':'')+'</div></div>':'')+
    '<div class="bz-sec"><b>고객 앞에서</b><span>노란 말풍선을 그대로 읽으세요</span></div>'+
    '<div class="bz-kt">'+bzCu(esc(bzStrip(d.q)))+bzMe(d.fig,'나 · 한 줄 그림','bz-fig')+bzMe(d.back,'나 · 이렇게 말하세요','bz-say')+
      (rp?bzSys('🔁 또 물으면 — 이렇게 주고받아요')+rp:'')+bzMe(d.next,'나 · 그다음 이렇게 물어보세요','bz-next')+'</div>'+
    bzMemo([['bz-show','📍 어디서 보여 주나',d.show],['bz-no','🚫 이렇게는 말하지 마세요',d.no],
      ['bz-why','💡 왜 그런지',(d.ex||'')+(d.ex&&d.so?'<div class="so">':'')+(d.so||'')+(d.ex&&d.so?'</div>':'')]])+'</div>';
  return l+a;
}
/* ══ 🗺 이분 RP 순서 (판 X654) ═══════════════════════════════════════════════
   사장님 말씀 (2026-11-29) 「이분의 보험 rp를 어떤 순서대로 하는지 고객의 상황에 맞게 말해주는 내용 시스템」 ·
   「연령대별」 · 「윤시현의 두뇌부터 전체적인 디테일한 재수정」.
   이 고객 상황으로 만든 순서는 이미 있었다 — 전체 두뇌 ③ 「상담 흐름」(flowCalc). 그런데 다섯 구역 셋째 칸이라 안 보였다.
   쉬운판 맨 앞으로 꺼내고, 두 가지를 보탠다:
     ① 연령대별 — 「○○대에 먼저 챙길 것」 은 ③ 제안 순위와 같은 셈(rankSuggest · 나이대 담보안). 새 숫자 없음.
     ② 이분 보험 하나씩 — 다 낸 것 → 그대로 → 일부 바꾸기 → 정리 → 새로 순서로, 계약마다 그 계약 담보로 한 줄.
        정리하는 계약에는 해지 불이익 ①② 를 심의 문구 그대로.
   말(say)은 flowCalc 가 이미 짓는 문장 그대로 — 여기서 새로 짓는 말은 계약 한 줄의 틀뿐. */
var BZ_CX='보험계약자가 기존 보험계약을 해지하고 새로운 보험계약을 체결하는 과정에서<br>① 질병이력, 연령증가 등으로 가입이 거절되거나 보험료가 인상될 수 있습니다.<br>② 가입 상품에 따라 새로운 면책기간 적용 및 보장 제한 등 기타 불이익이 발생할 수 있습니다.';
function bzTab(){var t=S.bzTab,has=(S.before.length||S.after.length);if(t==='rp')t='go';if(t==='go'||t==='q'||t==='prac')return t;if(t==='pol')return t;return has?'go':'q';}
function bzTabSet(t){S.bzTab=t;save();render();window.scrollTo(0,0);}
function bzGo(i){S.bzTab='pol';save();render();setTimeout(function(){var e=document.getElementById('bzP'+i);if(e)e.scrollIntoView({block:'start'});},30);}
function bzNm(k){return (typeof beNm==='function')?beNm(k):(SNAME[k]||NAME[k]||k);}
function bzTop(cov,n){var ks=[];STD.forEach(function(g){g.rows.forEach(function(r){var v=num((cov||{})[r.k]);if(v!==null&&v>0&&UNIT[r.k]!=='A')ks.push([r.k,v]);});});
  return ks.slice(0,n).map(function(x){return bzNm(x[0])+' '+amt(x[0],x[1]);});}
var BZ_DEC=[['다 낸 보험 — 건드리지 않기','done'],['그대로 두는 보험','keep'],['일부 바꾸는 보험(배서)','endo'],['정리하는 보험(해지)','cancel'],['새로 드는 보험','new']];
function bzPols(){
  var L=[];
  S.before.forEach(function(p){var a=p.act||'keep',c=payCalc(p,'before'),g=(c.done&&a!=='cancel')?0:({keep:1,endo:2,cancel:3})[a];L.push({p:p,a:a,g:g});});
  S.after.forEach(function(p){L.push({p:p,a:'new',g:4});});
  L.sort(function(x,y){return x.g-y.g;});
  return L.map(function(x){var p=x.p,nm='「'+esc((p.co?p.co+' ':'')+(p.nm||''))+'」',say,top;
    if(x.g===0){top=bzTop(p.cov,2);
      say=nm+'은 이미 다 내셨습니다. 앞으로 한 푼도 안 나가니 그대로 두시는 게 맞습니다'+(top.length?' — '+top.join(' · ')+'이 그대로 남습니다.':'.');}
    else if(x.a==='keep'){top=bzTop(p.cov,2);say=nm+'은 그대로 둡니다'+(top.length?' — '+top.join(' · ')+'이 들어 있는 계약입니다.':'.');}
    else if(x.a==='endo'){var ch=[],b=p.cov||{},a2=p.cov2||{},k;
      for(k in a2)if(num(a2[k])!==num(b[k]))ch.push(bzNm(k)+' '+(num(b[k])?amt(k,num(b[k])):'없음')+' → '+amt(k,num(a2[k])));
      for(k in b)if(num(a2[k])===null&&num(b[k]))ch.push(bzNm(k)+' 빠짐');
      say=nm+'은 계약은 그대로 두고 보장만 바꿉니다'+(ch.length?' — '+ch.slice(0,3).join(' · ')+'.':'.');}
    else if(x.a==='cancel'){top=bzTop(p.cov,2);
      say=nm+'은 정리합니다'+(top.length?' — 빠지는 것은 '+top.join(' · ')+'입니다. 같은 보장이 새 보험에 들어 있는지 같이 보시죠.':'.');}
    else{top=bzTop(p.cov,3);say=nm+(top.length?' — '+top.join(' · ')+'을 채웁니다.':'.')+' 가입하고 처음 얼마 동안은 보장이 줄거나 안 될 수 있어 약관으로 같이 확인합니다.';}
    return {p:p,a:x.a,g:x.g,t:BZ_DEC[x.g][0],ch:BZ_DEC[x.g][1],nm:esc((p.co?p.co+' ':'')+(p.nm||'이름 없는 계약')),say:say,cx:x.a==='cancel'};});
}
function bzRp(noSteps){
  var f=flowCalc(),age=num(S.who.age),b=ageBand(),h='';
  var nB=S.before.length,nA=S.after.length,fam=(S.fam||[]).length;
  h+='<div class="bz-c bz-rph"><div class="cap">이 고객 한눈에</div><b>'+(age!==null?age+'세':'나이 안 적음')+(fam?' · 가족 '+fam+'명':'')+' · 지금 보험 '+nB+'건'+(nA?' · 새 제안 '+nA+'건':'')+'</b>'+
    (noSteps?'</div>':'<div class="chips"><span class="kind">'+esc(f.kind)+'</span><span class="tm">⏱ '+f.time+'</span></div><p>'+f.why+'</p></div>');
  var R=rankSuggest();
  h+='<div class="bz-st">👥 '+(b?esc(b.t)+' 기준 — 먼저 챙길 것':'연령대별 — 나이를 적으시면 그 나이대 기준으로 다시 매깁니다')+'</div>'+
    '<div class="bz-c bz-age">'+
    ((R.pick||[]).length?'<ol>'+R.pick.map(function(x,j){var r=x.rows[0];
      return '<li><span class="no">'+(j+1)+'</span><div><b>'+esc(x.g.mid)+'</b> <small>'+esc(x.pr&&typeof agePriOf==='function'?agePriOf(x.pr.p).t:'')+'</small>'+
        (r?'<div class="sub">'+esc(bzNm(r.k))+' · '+(r.have>0?'지금 '+amt(r.k,r.have):'지금 없음')+(r.t!==null?' · 기준 '+amt(r.k,r.t):'')+'</div>':'')+'</div></li>';}).join('')+'</ol>'
      :'<div class="t">기준만큼 다 채워져 있습니다 — 빈 묶음이 없습니다.</div>')+
    '<div class="src">기준 = ③ 「제안 순위」 와 같은 '+(b?'나이대 담보안(표준 금액 × 나이 배수)':'표준 금액 · 설계 순서')+'</div></div>';
  if(!noSteps)h+='<div class="bz-st">🗣 상담 순서 <small>위에서부터 그대로 하시면 됩니다</small></div>';
  if(!noSteps)f.steps.forEach(function(st){
    h+='<div class="bz-c bz-step"><div class="sh"><span>'+st.n+'차</span><b>'+esc(st.t)+'</b><em>'+esc(st.sub)+'</em></div><ol>'+
      st.rows.map(function(r){return '<li><b>'+esc(r.t)+'</b>'+(r.say?'<div class="say">'+r.say+'</div>':'')+
        (r.if1?'<div class="if"><span>'+esc(r.if1)+'</span> '+r.if2+'</div>':'')+
        (r.show&&r.show!=='—'?'<div class="bz-scr">보여줄 화면 · '+esc(r.show)+'</div>':'')+'</li>';}).join('')+'</ol></div>';});
  var P=bzPols(),cx=P.some(function(x){return x.cx;});
  h+='<div class="bz-st">🗂 보험 정리 순서 <small>다 낸 것 → 그대로 → 일부 바꾸기 → 정리 → 새로</small></div>'+
    '<div class="bz-c bz-step bz-pols"><ol>'+
    P.map(function(x,i){return '<li><b>'+x.t+'</b><span class="bz-chip '+x.ch+'">'+x.nm+'</span><div class="say">'+x.say+'</div>'+
      '<button class="bz-more2" onclick="bzGo('+i+')">📋 이 보험 자세히</button></li>';}).join('')+'</ol>'+
    (cx?'<div class="note w">정리하는 계약이 있으면 꼭 읽어 드리세요 — '+BZ_CX+'</div>':'')+'</div>';
  if(f.care.length)h+='<div class="bz-st">⚠ 이 흐름에서 조심할 것</div><div class="bz-c bz-care"><ul>'+f.care.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div>';
  return h;
}
/* ══ 📋 보험 하나씩 (판 X655) ═══════════════════════════════════════════════ */
function bzYm(m){if(m===null||m===undefined)return '—';var y=Math.floor(m/12),r=m%12;return y?(y+'년'+(r?' '+r+'개월':'')):(r+'개월');}
function bzRows(cov){var G=[];STD.forEach(function(g){var rs=g.rows.filter(function(r){var v=num((cov||{})[r.k]);return v!==null&&v>0;});if(rs.length)G.push({g:g,rows:rs});});return G;}
function bzPolCard(x,i,T){
  var p=x.p,a=x.a,c=payCalc(p,'before'),c2=(a==='endo')?payCalc(p,'after'):null,h='',note='';
  var tiles=[];
  tiles.push(['매달',a==='endo'&&c2.prem!==c.prem?fee(c.prem)+' → <b>'+fee(c2.prem)+'</b>':(c.prem!==null?'<b>'+fee(c.prem)+'</b>':'빈칸')]);
  if(a==='new')tiles.push(['납입 기간',c.mTot!==null?'<b>'+bzYm(c.mTot)+'</b>':'빈칸']);
  else tiles.push(['낸 기간',c.mTot!==null&&c.paidM!==null?(c.done?'<b>다 냄</b> · '+bzYm(c.mTot):'<b>'+bzYm(c.paidM)+'</b> / 총 '+bzYm(c.mTot))+
    '<span class="bz-bar"><span style="width:'+Math.round(100*c.paidM/Math.max(1,c.mTot))+'%"></span></span>':'가입 시기 · 납입 기간 빈칸']);
  if(a==='new')tiles.push(['총 낼 돈',c.total!==null?'<b>'+won(c.total)+'</b>':'모름']);
  else if(a==='cancel')tiles.push(['정리하면 안 낼 돈',c.left!==null?'<b>'+won(c.left)+'</b>':'모름']);
  else if(a==='endo')tiles.push(['바꾼 뒤 앞으로 낼 돈',c2.left!==null?'<b>'+won(c2.left)+'</b>':'모름']);
  else tiles.push(['앞으로 낼 돈',c.done?'<b>0원</b> · 다 냄':(c.left!==null?'<b>'+won(c.left)+'</b>':'모름')]);
  var G,body='',nOk=0,nGap=0,nNew=0,nAdd=0;
  if(a==='endo'){var b0=p.cov||{},a0=p.cov2||{},u={},k;for(k in b0)u[k]=1;for(k in a0)u[k]=1;
    G=[];STD.forEach(function(g){var rs=g.rows.filter(function(r){return u[r.k]&&(num(b0[r.k])||num(a0[r.k]));});if(rs.length)G.push({g:g,rows:rs});});
    body=G.map(function(gr){return '<div class="bz-cg"><div class="gh">'+gr.g.ic+' '+esc(gr.g.mid)+'</div>'+gr.rows.map(function(r){
      var v0=num(b0[r.k]),v1=num(a0[r.k]),chg=v0!==v1;
      return '<div class="bz-cr'+(chg?' chg':'')+'"><span class="n">'+esc(bzNm(r.k))+'</span><span class="v">'+(chg?'<s>'+(v0?amt(r.k,v0):'없음')+'</s> → <b>'+(v1?amt(r.k,v1):'빠짐')+'</b>':amt(r.k,v0))+'</span></div>';}).join('')+'</div>';}).join('');
  }else{
    G=bzRows(p.cov);
    body=G.map(function(gr){return '<div class="bz-cg"><div class="gh">'+gr.g.ic+' '+esc(gr.g.mid)+'</div>'+gr.rows.map(function(r){
      var v=num(p.cov[r.k]),tag='';
      if(a==='cancel'){var o=T.a[r.k]||0;if(o>0){nOk++;tag='<em class="ok">✓ 남는 보험 · 새 보험에 '+(UNIT[r.k]==='A'?'있음':amt(r.k,o))+'</em>';}else{nGap++;tag='<em class="gap">⚠ 빠지면 비어요</em>';}}
      else if(a==='new'){var w=T.b[r.k]||0;if(w>0){nAdd++;tag='<em class="add">지금 '+(UNIT[r.k]==='A'?'있음':amt(r.k,w))+'에 더함</em>';}else{nNew++;tag='<em class="nw">✨ 지금 없던 보장</em>';}}
      return '<div class="bz-cr"><span class="n">'+esc(bzNm(r.k))+'</span><span class="v"><b>'+amt(r.k,v)+'</b>'+tag+'</span></div>';}).join('')+'</div>';}).join('');
  }
  var nR=G.reduce(function(s,gr){return s+gr.rows.length;},0);
  if(a==='cancel')note='빠지는 담보 '+nR+'개 — <b class="ok">'+nOk+'개는 남는 보험 · 새 보험에 있고</b>, <b class="gap">'+nGap+'개는 비게 됩니다</b>.';
  else if(a==='new')note='담보 '+nR+'개 — <b class="nw">'+nNew+'개는 지금 없던 보장</b>, '+nAdd+'개는 지금 것에 더해집니다.';
  else if(a==='endo')note='바뀌는 담보에 색을 칠했습니다 — 줄 친 것이 전, 굵은 것이 후입니다.';
  h+='<div class="bz-c bz-pc" id="bzP'+i+'"><div class="ph"><span class="bz-chip '+x.ch+'">'+x.t+'</span><b>'+x.nm+'</b><small>담보 '+nR+'개</small></div>'+
    '<div class="bz-tiles">'+tiles.map(function(t){return '<div><div class="k">'+t[0]+'</div><div class="v">'+t[1]+'</div></div>';}).join('')+'</div>'+
    (note?'<p class="bz-pn">'+note+'</p>':'')+
    (body||'<p class="bz-pn">적어 둔 담보가 없습니다 — 「✏️ 담보 고치기」 에서 넣으면 여기서 묶음별로 보입니다.</p>')+
    '<div class="bz-kt one">'+bzMe(x.say,'나 · 이렇게 설명하세요','bz-say')+'</div>'+
    (x.cx?'<div class="note w">'+BZ_CX+'</div>':'')+'</div>';
  return h;
}
function bzPolHtml(){
  var P=bzPols(),T=autoCalc();
  if(!P.length)return '<div class="bz-c"><p class="bz-pn">아직 넣은 보험이 없습니다 — 「지금 보험」 · 「새 제안」 에 넣으면 여기서 하나씩 설명합니다.</p></div>';
  var cnt={};P.forEach(function(x){cnt[x.ch]=(cnt[x.ch]||0)+1;});
  return '<div class="bz-c bz-sum">'+BZ_DEC.filter(function(d){return cnt[d[1]];}).map(function(d){return '<span class="bz-chip '+d[1]+'">'+d[0].replace(/ —.*|\(.*\)/,'')+' '+cnt[d[1]]+'건</span>';}).join('')+'</div>'+
    P.map(function(x,i){return bzPolCard(x,i,T);}).join('');
}
/* ══ 🎓 따라하기 — 신입이 보고 따라만 해도 계약까지 (판 X657) ══════════════════════════
   사장님 말씀 (2026-12-01) 「신입이 보고 따라만 해도 고객을 이해시키고 인정받고 전문가로, 따라만 해도 계약까지 가능하도록
   점검하고, 교육 시스템을 만들어야 … 전문가의 시선으로, 하지만 신입 입장에서 따라만 가도 가능하도록」.
   점검에서 찾은 빈 곳 넷:
     ① 오늘 순서(flowCalc)에 이미 있는 🎯 목표 · 📌 할 일 · ⏱ 시간이 두뇌 탭에선 안 보였다 → 단계마다 다 꺼낸다.
     ② 「다음으로 넘어가도 되는 때」 가 없어 신입이 언제 넘어갈지 모른다 → ✅ 넘어가는 신호 · ⛔ 하지 말 것 · 🏅 전문가로 보이는 이유.
     ③ 흐름이 2차 「기간으로 닫기」 에서 끝났다 — 청약(알릴 의무 · 해지 불이익 · 심사 안내) · 관리 약속 · 소개가 없었다 → 3차 「계약까지」.
     ④ 연습할 곳이 없었다 → 🎭 혼자 연습(고객 말 → 소리 내어 답 → 모범 답 · 스스로 세 가지 점검) · 🖨 교육 교재(단장 점검표 포함).
   ★ 1 · 2차 글은 flowCalc 그대로, 연습 답은 BRAIN_DOC 그대로. 새로 쓴 것은 신호 · 하지 말 것 · 이유 · 3차 대본뿐이고 숫자는 화면 셈(premCalc · bzPols) 그대로.
   ★ 3차의 해지 불이익은 BZ_CX(심의 문구) 그대로 · 알릴 의무 기간은 상품마다 달라 「청약서 그대로」 로만. */
var BZ_RULE=[
 ['🙅','팔기 전에 정리부터','다 낸 보험 · 잘 든 보험은 「그대로 두세요」 를 <b>먼저</b> 말합니다.'],
 ['📊','숫자는 화면이 말하게','금액은 내 입으로 지어내지 않습니다 — 화면에 뜬 숫자만 읽습니다.'],
 ['☝️','한 번에 하나만','비는 곳은 <b>가장 큰 것 하나</b>만 보여 줍니다.'],
 ['❓','말 끝은 질문으로','설명을 마칠 때마다 「어떠세요?」 로 고객에게 공을 넘깁니다.'],
 ['⚖️','불리한 것도 내가 먼저','오른 보험료 · 해지 불이익을 고객보다 <b>먼저</b> 말합니다.']];
var BZ_GO={
 '열기':{ok:'고객이 가족 · 건강 · 일 이야기를 <b>먼저 한 가지 이상</b> 꺼내면',no:'보험 · 상품 이야기를 먼저 꺼내기. 서류부터 펴기.',pro:'첫 3분을 고객 이야기로 쓰면 「팔러 온 사람」 이 아니라 「들으러 온 사람」 이 됩니다.'},
 '지금 뭘 들고 계신지 보여주기':{ok:'「이게 이런 거였어요?」 처럼 <b>몰랐던 걸</b> 말하면',no:'「이거 잘못 드셨네요」 — 좋다 · 나쁘다 평가하기. 전에 권한 사람 탓하기.',pro:'본인도 모르던 계약을 한 줄씩 풀어 주는 이 장면에서 처음 「전문가」 로 보입니다.',lk:'범위가 좁으면 금액이 커도 소용없다'},
 '납입 끝난 계약 짚기':{ok:'「그럼 이건 두면 되겠네요」 를 <b>고객이 먼저</b> 말하면',no:'납입 끝난 계약을 정리 목록에 넣기.',pro:'안 파는 말을 먼저 하면, 그다음 하는 말을 믿습니다.',lk:'납입이 끝난 계약은 해지해도 안 싸진다'},
 '비는 곳 하나만 보여주기':{ok:'「그럼 그건 어떻게 해요?」 하고 <b>방법을 물으면</b>',no:'비는 곳을 한꺼번에 다 꺼내기. 금액 · 상품 이름부터 말하기.',pro:'하나만 보여 주면 「내 문제」 로 받아들이고, 다섯 개를 보여 주면 「영업」 으로 받아들입니다.',lk:'실손과 진단비는 아예 다른 물건이다'},
 '숙제 드리고 닫기':{ok:'다음 만날 날을 <b>고객 입으로</b> 정하면',no:'첫 만남에서 청약서 꺼내기.',pro:'숙제를 드리면 다음 만남이 「영업 약속」 이 아니라 「고객 일」 이 됩니다.'},
 '지난번 숙제 확인':{ok:'실손 세대 · 검진 결과를 <b>들었으면</b>',no:'검진에 걸린 게 있다는데 「괜찮아요, 그냥 하죠」 하기 — 사실대로 알려야 합니다.',pro:'심사부터 가늠하는 사람은 「다 해 놓고 막히는」 일을 안 만듭니다.'},
 '몸으로 보여주기':{ok:'고객이 <b>직접 화면을 눌러</b> 보면',no:'숫자를 전부 읽어 주기 — 비어 있는 자리만 짚습니다.',pro:'말 대신 그림을 쓰면 고객이 집에 가서 가족에게 그대로 설명할 수 있습니다.',lk:'한 사건에 지갑이 여럿이다'},
 '범위 이야기':{ok:'「넓은 쪽이 낫겠네요」 하면',no:'「그건 쓸모없는 보험이에요」 — 전에 든 보험 깎아내리기.',pro:'금액이 아니라 「언제 열리느냐」 를 설명할 수 있으면 비교가 안 되는 전문가가 됩니다.',lk:'범위가 좁으면 금액이 커도 소용없다'},
 '전 · 후 보여주기':{ok:'계약마다 그대로 · 바꾸기 · 정리를 <b>고객이 고르면</b>',no:'혼자 다 정해 와서 「이걸로 하세요」 하기.',pro:'같이 눌러 만든 안은 고객이 「내가 정한 것」 으로 기억합니다.',lk:'해지는 되돌릴 수 없다'},
 '돈 이야기':{ok:'「앞으로 낼 돈」 을 <b>다시 묻거나</b> 고개를 끄덕이면',no:'오른 보험료를 숨기거나 작게 말하기 — 먼저 「올랐습니다」.',pro:'불리한 숫자를 먼저 말하는 사람을 고객은 끝까지 믿습니다.',lk:'보험료는 소득이 아니라 여유에서 낸다'},
 '기간으로 닫기':{ok:'「이걸로 해 주세요」 · 「어떻게 하면 돼요?」',no:'「오늘 안 하시면 손해」 · 「이번 달까지만」 — 재촉하기.',pro:'결정은 고객이 합니다. 설계사는 미루면 <b>무엇이 밀리는지</b> 사실만 말합니다.',lk:'가입한 날부터 시계가 돈다'}};
function bzSign(){
  var P=premCalc(),L=bzPols(),n={keep:0,endo:0,cancel:0,new:0,done:0};L.forEach(function(x){n[x.ch]=(n[x.ch]||0)+1;});
  var parts=[['그대로',n.keep+n.done],['일부 바꾸기',n.endo],['정리',n.cancel],['새로',n.new]].filter(function(x){return x[1];}).map(function(x){return x[0]+' '+x[1]+'건';});
  var R=[];
  R.push({t:'오늘 정한 것 다시 읽기',m:'3분',
    d:'정한 것을 <b>한 번 더 소리 내어</b> 읽습니다'+(parts.length?' — '+parts.join(' · '):'')+
      ((S.before.length||S.after.length)?' · 매달 <b>'+fee(P.monB)+' → '+fee(P.monA)+'</b>.':'.'),
    show:'📋 보험 하나씩 (이 두뇌의 둘째 탭)',goal:'「<b>내가 정한 것</b>」 을 고객이 한 번 더 듣게 합니다',
    say:'"오늘 정하신 걸 한 번만 다시 읽어 드릴게요. … 이 중에 <b>마음에 걸리는 게</b> 하나라도 있으세요?"',
    if1:'「하나는 좀 빼고 싶어요」 하시면',if2:'"그럼요, <b>빼는 게 맞으면 빼야죠.</b> 어느 거요? 바로 눌러서 숫자 다시 보여 드릴게요."',
    ok:'「없어요, 이대로 할게요」',no:'고객이 망설인 계약을 그냥 넘어가기 — 걸리는 건 지금 묻습니다.',pro:'계약 전에 한 번 더 확인하는 사람이 계약 뒤에도 믿음을 지킵니다.'});
  R.push({t:'알릴 것은 사실대로 (알릴 의무)',m:'5분',
    d:'청약서의 병원 질문을 <b>고객이 직접, 사실대로</b> 답하게 합니다. 묻는 기간 · 질문은 상품마다 달라 <b>청약서 글 그대로</b> 읽습니다.',
    show:'청약서 · CRM 🩺 알릴의무 확인',goal:'나중에 보험금이 <b>막히지 않게</b> 지금 막습니다',
    say:'"청약서에 병원 다녀오신 걸 묻는 칸이 있어요. <b>기억나시는 대로, 사실대로만</b> 답하시면 돼요. 헷갈리시는 건 같이 확인해 볼까요?"',
    if1:'「그거 안 적으면 안 돼요?」 하시면',if2:'"적으셔야 해요. 안 적으면 <b>나중에 보험금이 안 나올 수</b> 있어서요. 적고도 들 수 있는 길이 있는지 제가 같이 찾아볼게요."',
    ok:'질문마다 고객이 <b>직접</b> 예 · 아니요를 답하면',no:'「그건 안 적어도 돼요」 — 알리지 말라고 권하는 말은 <b>보험업법이 금지</b>합니다.',pro:'알릴 의무를 꼼꼼히 챙긴 설계사가 청구 때 고객을 지켜 줍니다 — 그게 소개로 돌아옵니다.'});
  if(n.cancel)R.push({t:'해지 불이익 읽어 드리기',m:'2분',
    d:'정리하는 계약이 <b>'+n.cancel+'건</b> 있습니다. 아래 문장을 <b>한 글자도 바꾸지 말고</b> 읽어 드립니다.',
    show:'📋 보험 하나씩 — 정리하는 보험 카드 아래',goal:'고객이 <b>알고 정했다</b>는 것을 남깁니다',
    say:BZ_CX,
    if1:'「그럼 해지하지 말까요?」 하시면',if2:'"그래서 <b>새 보험 심사가 끝나고 보장이 시작된 걸 확인한 다음</b>에 정리하시는 거예요. 그 전까지는 지금 보험 그대로 두세요."',
    ok:'고객이 「들었어요」 하고 고개를 끄덕이면',no:'새 보험 심사 결과가 나오기 전에 지금 보험부터 해지하기.',pro:'불이익을 내 입으로 먼저 읽어 주는 것 — 오래가는 설계사의 습관입니다.',lk:'해지는 되돌릴 수 없다'});
  R.push({t:'심사 · 보장 시작 안내',m:'2분',
    d:'보험료 · 보장은 <b>심사 결과</b>에 따릅니다. 처음 얼마 동안 줄거나 안 되는 담보(면책 · 감액)는 <b>증권 · 약관</b>의 날짜로 같이 확인합니다.',
    show:'—',goal:'「무조건 된다」 가 아니라 <b>사실대로</b> 기대를 맞춥니다',
    say:'"보험료랑 보장은 <b>심사 결과에 따라</b> 정해져요. 결과 나오면 제가 먼저 연락드릴게요. 처음 얼마 동안은 줄거나 안 되는 담보도 있어서, 증권 나오면 그 날짜를 <b>같이 확인</b>해요. 괜찮으시죠?"',
    if1:'「그럼 언제부터 되는 거예요?」 하시면',if2:'"담보마다 달라서 <b>증권에 적힌 날짜</b>로 정확히 짚어 드릴게요. 제가 어림으로 말씀드리면 안 되는 부분이라서요."',
    ok:'「결과 나오면 연락 주세요」',no:'「무조건 가입돼요」 · 「바로 다 나와요」 — 장담하기.',pro:'모르는 건 「확인해서 알려 드리겠다」 고 말하는 것이 전문가입니다.'});
  R.push({t:'맡겨 주시면 — 약속 읽기',m:'3분',
    d:'계약 뒤에 해 드릴 일을 <b>표 그대로</b> 읽습니다 — '+BA_TRUST.map(function(x){return '「'+x.t+'」';}).join(' · ')+'.',
    show:'🤝 맡겨 주시면 (고객에게 보여주기 장)',goal:'계약이 「끝」 이 아니라 「시작」 이 되게 합니다',
    say:'"계약하고 끝이 아니에요. 앞으로 이렇게 챙겨 드릴게요. … 이 중에 <b>제일 마음 놓이는 게</b> 뭐예요?"',
    ok:'고객이 하나를 <b>골라 말하면</b>',no:'표에 없는 약속을 덧붙이기 — 지킬 수 있는 것만.',pro:'관리 약속을 구체적으로 말하는 사람에게 고객은 가족을 맡깁니다.'});
  return {n:3,t:'3차 — 계약까지',sub:'「이걸로 할게요」 가 나오면 이어서',rows:R};
}
function bzAfter(){
  var R=[];
  R.push({t:'증권 같이 보기 · 보장 시작일 짚기',m:'10분',
    d:'증권이 나오면 <b>만나거나 영상으로</b> 같이 펴 봅니다. 담보마다 보장이 시작되는 날(면책 · 감액)을 <b>증권 글 그대로</b> 짚습니다.',
    show:'CRM 📦 증권전달',goal:'「들고만 있는 증권」 이 아니라 「<b>아는 보험</b>」 으로',
    say:'"증권 나왔어요. 5분만 같이 보실래요? 오늘 가장 중요한 건 <b>언제부터 보장되는지</b>예요."',
    if1:'「그냥 보내 주세요」 하시면',if2:'"그럼요. 대신 <b>보장 시작일</b> 하나만 제가 표시해서 보내 드릴게요. 그 날짜 전에 병원 가실 일 생기면 꼭 저한테 먼저 물어봐 주세요."',
    ok:'고객이 보장 시작일을 <b>따라 말하면</b>',no:'증권을 카톡으로만 보내고 끝내기.',pro:'증권 전달을 제대로 하는 설계사는 드뭅니다 — 여기서 「이 사람은 다르다」 가 됩니다.'});
  R.push({t:'일이 생기면 — 청구까지 같이',m:'수시',
    d:BA_TRUST[1].d,show:'—',goal:'보험금이 나오는 날이 <b>믿음이 증명되는 날</b>입니다',
    say:'"병원 다녀오시면 진단서 들고 <b>제일 먼저 저한테</b> 연락 주세요. 어느 보험에서 뭐가 나오는지 같이 찾아 드릴게요."',
    if1:'「이 정도로 연락드려도 돼요?」 하시면',if2:'"그럼요, <b>작은 것도</b> 괜찮아요. 받을 수 있는 걸 놓치시는 게 제일 아까워요."',
    ok:'고객이 병원 일을 <b>먼저</b> 연락해 오면',no:'「알아서 청구하세요」 하고 넘기기.',pro:'청구를 같이 해 본 고객은 다른 설계사 말을 듣지 않습니다.'});
  R.push({t:'보험금 나온 날 — 소개 부탁',m:'2분',
    d:'진짜 소개는 <b>보험금이 나온 날</b> 받습니다 — 고객이 가장 고마워하는 날입니다(고객 세일즈 7칸의 마지막 칸).',
    show:'—',goal:'다음 고객으로 가는 <b>문</b>을 엽니다',
    say:'"잘 받으셨죠? 다행이에요. 하나만 부탁드려도 될까요? 주변에 <b>보험 한 번 정리해 보고 싶어 하는 분</b>이 계시면, 제 얘기 한 번만 해 주시겠어요?"',
    if1:'「누구 있긴 한데…」 하시면',if2:'"그분께 제 연락처만 전해 주세요. <b>그분이 편하실 때 직접</b> 연락 주시면 돼요."',
    ok:'「그럴게요」 · 떠오르는 분을 말하면',no:'그 자리에서 다른 사람 연락처를 받아 적기 — 그분이 직접 연락하시게 합니다.',pro:'잘 챙겨 드린 뒤에 받은 소개가 가장 쉽게 계약이 됩니다.'});
  R.push({t:'해마다 한 번 — 다시 맞추기',m:'30분',
    d:BA_TRUST[0].d,show:'🧠 이 두뇌 · 보장 전·후 다시 열기',goal:'한 번 팔고 끝이 아니라 <b>평생 담당</b>이 됩니다',
    say:'"생일 달에 제가 먼저 연락드릴게요. 그해 <b>달라진 것만</b> 같이 보시면 돼요. 괜찮으시죠?"',
    ok:'다음 점검 달을 고객이 <b>좋다고</b> 하면',no:'점검을 핑계로 매번 새 상품부터 꺼내기.',pro:'먼저 연락하는 사람이 「내 담당」 이 됩니다.'});
  return {n:4,t:'계약 후 — 관리와 소개',sub:'믿음을 증명하고 소개로',rows:R};
}
/* 단계마다 머리 — 이 단계가 끝나면 고객이 어떤 상태여야 하는지(🚦 통과 기준) */
var BZ_STG={
 0:{ic:'🧭',goal:'오늘 이 고객에게 <b>무엇을 · 어떤 순서로</b> 할지 머리에 넣고 갑니다',gate:'오늘 마지막에 할 말 한 줄을 <b>안 보고</b> 말할 수 있으면'},
 1:{ic:'👂',goal:'고객이 「내 보험을 <b>처음 알았다</b>」 · 「이 사람은 <b>안 판다</b>」',gate:'다음 만날 날을 <b>고객이</b> 정하면'},
 2:{ic:'🤝',goal:'같이 눌러 만든 전 · 후를 보고 고객이 <b>스스로</b> 정합니다',gate:'「이걸로 할게요」'},
 3:{ic:'✍️',goal:'<b>알고 정한</b> 계약 — 나중에 뒤집히지 않게',gate:'청약 끝 · 지금 보험 정리는 <b>심사 뒤로</b> 약속'},
 4:{ic:'🌱',goal:'증권 · 청구 · 점검으로 믿음을 증명하고 <b>소개</b>로 이어 갑니다',gate:'소개 한 분'}};
function bzPrepRow(f){return {t:'오늘 마지막에 할 말 외우기',m:'5분',
  d:'위 칸(이 고객 한눈에 · 먼저 챙길 것 · 보험 정리 순서 · 조심할 것)을 읽고, 아래 한 줄을 <b>소리 내어</b> 한 번 읽습니다.',
  show:'—',goal:'오늘 상담이 <b>어디서 끝나야 하는지</b> 알고 들어갑니다',say:f.close,
  ok:'안 보고 말할 수 있으면',no:'준비 없이 화면부터 켜고 들어가기.',pro:'끝을 알고 들어가는 사람은 상담 중에 길을 잃지 않습니다.'};}
function bzKit(){var aft=S.after||[],K=[
  ['고객 나이 · 가족 적기',num(S.who.age)!==null],
  ['지금 보험 넣기(보장분석 · 증권)',S.before.length>0],
  ['계약마다 그대로 · 일부 바꾸기 · 정리 고르기',S.before.length>0&&S.before.some(function(p){return p.act&&p.act!=='keep';})],
  ['새 제안 넣기 · 보험료 칸까지',aft.length>0&&aft.every(function(p){return num(p.premMan)!==null;})]];
  return '<div class="bz-c bz-kit"><div class="cap">📦 들어가기 전에 화면에 넣어 둘 것</div>'+K.map(function(k){return '<div class="'+(k[1]?'y':'n')+'"><i>'+(k[1]?'✓':'')+'</i>'+k[0]+(k[1]?'':' <em>아직</em>')+'</div>';}).join('')+
    '<div class="src">「아직」 이 있으면 만들기 화면에서 채우고 오세요 — 비어 있으면 아래 숫자 · 순서도 비어 나옵니다.</div></div>';}
function bzSteps(){var f=flowCalc(),S2=f.steps.map(function(st){return {n:st.n,t:st.t,sub:st.sub,rows:st.rows.map(function(r){var g=BZ_GO[r.t]||{};
    return Object.assign({},r,{ok:g.ok,no:g.no,pro:g.pro,lk:g.lk});})};});
  S2.unshift({n:0,t:'상담 전 준비',sub:'혼자 5분 · 고객 만나기 전',rows:[bzPrepRow(f)]});S2.push(bzSign());S2.push(bzAfter());return {f:f,st:S2};}
function bzKey(st,r){return st.n+':'+r.t;}
function bzDocIdx(t){for(var i=0;i<BRAIN_DOC.length;i++)if(BRAIN_DOC[i].t===t)return i;return -1;}
function bzOpenQ(i){S.bzTab='q';S.bzCur=i;save();render();window.scrollTo(0,0);}
function bzGoRe(){var e=document.getElementById('bzGo');if(e)e.innerHTML=bzGoHtml();}
function bzJump(n){var e=document.getElementById('bzS'+n);if(e)e.scrollIntoView({block:'start',behavior:'smooth'});}
function bzDoneT(k,next){S.bzDone=S.bzDone||{};S.bzOpenK='';if(S.bzDone[k])delete S.bzDone[k];else S.bzDone[k]=1;save();bzGoRe();
  if(next){var c=document.querySelector('#bzGo .bz-gr.cur');if(c)c.scrollIntoView({block:'start',behavior:'smooth'});}}
function bzPeek(k){S.bzOpenK=k;save();bzGoRe();}
function bzGoReset(){S.bzDone={};save();bzGoRe();}
function bzRowHtml(st,r,cur){
  var k=bzKey(st,r),done=!!(S.bzDone||{})[k],ka=k.replace(/'/g,"\\'"),li=r.lk?bzDocIdx(r.lk):-1;
  var h='<div class="bz-c bz-gr'+(done?' done':'')+(cur?' cur':'')+'"><div class="gh">'+
    '<button class="ck" aria-label="했어요" onclick="bzDoneT(\''+ka+'\')">'+(done?'✓':'')+'</button><b>'+esc(r.t)+'</b>'+
    '<span class="m">⏱ '+esc(r.m||'')+'</span>'+(cur?'<span class="now">지금 여기</span>':'')+'</div>';
  /* 판 X773 — 사장님 말씀 2026-12-07 「접는 칸 없이 전부다 메끄럽게」: 지난 단계 · 다음 단계도 <b>한 줄로 접지 않고</b> 다 섭니다.
     「지금 여기」 는 테두리 · 딱지로, 한 단계는 ✓ 로 가립니다 — 내용을 숨기지 않습니다. */
  var cuM=/「([^」]+)」/.exec(r.if1||''),show=(r.show&&r.show!=='—');
  h+='<div class="g-top"><div><span>🎯 이 단계 목표</span>'+r.goal+'</div><div><span>📌 할 일</span>'+r.d+'</div></div>'+
    '<div class="bz-kt">'+bzMe(r.say,'나 · 그대로 읽으세요','bz-say')+
      (show?bzSys('이때 보여 줄 화면 · '+esc(r.show))+(/보험 하나씩/.test(r.show)||/계약별/.test(r.show)?'<div class="bz-ks"><button class="bz-more2" onclick="bzTabSet(\'pol\')">📋 지금 열기</button></div>':''):'')+
      (r.if1?(cuM?bzCu(esc(cuM[1]),'고객이 이렇게 말하면'):bzSys('🔀 '+esc(r.if1)))+bzMe(r.if2,'나',''):'')+'</div>'+
    bzMemo([['g-ok','✅ 다음으로 넘어가도 되는 때',r.ok],['g-no','⛔ 이건 하지 마세요',r.no],['g-pro','🏅 이게 전문가로 보이는 이유',r.pro]])+
    '<div class="g-act">'+(li>=0?'<button class="bz-more2" onclick="bzOpenQ('+li+')">💬 두뇌 카드 · '+esc(r.lk)+'</button>':'')+
    (done?'<button class="g-next g-undo" onclick="bzDoneT(\''+ka+'\')">↩ 아직 안 했어요</button>':'<button class="g-next" onclick="bzDoneT(\''+ka+'\',1)">✓ 했어요 — 다음 단계로</button>')+'</div>';
  return h+'</div>';
}
function bzRunHtml(){
  var X=bzSteps(),all=[],D=S.bzDone||{};X.st.forEach(function(st){st.rows.forEach(function(r){all.push(bzKey(st,r));});});
  var nd=all.filter(function(k){return D[k];}).length,cur=all.filter(function(k){return !D[k];})[0];
  var h='<div class="bz-c bz-goh"><div class="cap">신입 따라하기 · 이 고객은 이 흐름으로 갑니다</div><b>'+esc(X.f.kind)+'</b> <span class="tm">⏱ '+X.f.time+'</span>'+
    '<p>'+X.f.why+'</p><div class="gp"><span class="bz-bar"><span style="width:'+Math.round(nd*100/Math.max(1,all.length))+'%"></span></span>'+
    '<em>'+nd+' / '+all.length+' 단계 했어요</em>'+(nd?'<button class="bz-more2" onclick="bzGoReset()">↺ 처음부터</button>':'')+'</div>'+
    '<div class="bz-map">'+X.st.map(function(st){var ks=st.rows.map(function(r){return bzKey(st,r);}),dn=ks.filter(function(k){return D[k];}).length,on=ks.indexOf(cur)>=0;
      return '<button class="'+(dn===ks.length?'ok':on?'on':'')+'" onclick="bzJump('+st.n+')"><i>'+BZ_STG[st.n].ic+'</i><b>'+esc(st.t.split(' — ')[0])+'</b><small>'+dn+'/'+ks.length+'</small></button>';}).join('<span class="ar">›</span>')+'</div></div>';
  h+='<div class="bz-st">⭐ 언제나 지키는 다섯 가지</div><div class="bz-c bz-rule">'+BZ_RULE.map(function(x){return '<div><i>'+x[0]+'</i><b>'+x[1]+'</b><span>'+x[2]+'</span></div>';}).join('')+'</div>';
  X.st.forEach(function(st){var G=BZ_STG[st.n];
    h+='<div class="bz-stg" id="bzS'+st.n+'"><div class="hd"><i>'+G.ic+'</i><div><b>'+(st.n?st.n+'단계 · ':'')+esc(st.t)+'</b><small>'+esc(st.sub)+'</small></div></div>'+
      '<div class="bz-gl"><div><span>🎯 이 단계가 끝나면</span>'+G.goal+'</div><div><span>🚦 다음 단계로 가는 기준</span>'+G.gate+'</div></div></div>';
    if(st.n===0)h+=bzKit()+'<div id="bzRp">'+bzRp(1)+'</div>';
    st.rows.forEach(function(r){h+=bzRowHtml(st,r,bzKey(st,r)===cur);});});
  if(!cur)h+='<div class="bz-c bz-fin"><b>🎉 끝까지 따라오셨습니다.</b><p>막혔던 고객 말은 「💬 고객이 이렇게 말하면」 에서 찾아 두고, 「🎭 연습 · 교재」 에서 다음 상담 전에 소리 내어 연습하세요.</p></div>';
  return h;
}
/* 🎭 혼자 연습 — 고객 말은 BRAIN_DOC q · 1~3차 「하시면」 줄, 모범 답은 그 글 그대로 */
function bzPool(){var L=[];BRAIN_DOC.forEach(function(d,i){if(d.q&&d.back)L.push({c:bzStrip(d.q),a:d.back,fig:d.fig,nx:d.next,i:i,src:d.t});});
  try{bzSteps().st.forEach(function(st){st.rows.forEach(function(r){var m=/「([^」]+)」/.exec(r.if1||'');if(m&&r.if2)L.push({c:m[1],a:r.if2,src:st.t+' · '+r.t});});});}catch(e){}
  return L;}
var BZ_SELF=['맞장구부터 했나요? (「그렇죠」 · 「맞아요」)','그림 한 줄(비유)을 썼나요?','질문으로 끝냈나요?'];
function bzPracHtml(){
  var L=bzPool(),n=L.length,i=((S.bzPq||0)%n+n)%n,q=L[i],sh=!!S.bzPshow,ck=S.bzPck||{},sc=S.bzPsc||{n:0,all:0};
  var h='<div class="bz-c bz-goh"><div class="cap">🎭 혼자 연습 · '+n+'문제</div><b>고객 말을 듣고 소리 내어 답해 보세요</b>'+
    '<p>맞장구 → 그림 한 줄 → 질문으로 끝내기. 답한 뒤 「모범 답 보기」 를 누르고 스스로 점검합니다.</p>'+
    '<div class="gp"><em>지금까지 '+sc.n+'문제 · 세 가지 다 지킨 답 '+sc.all+'번</em></div></div>';
  h+='<div class="bz-c bz-pq"><div class="cap">'+(i+1)+'번 · '+esc(q.src||'')+'</div><div class="bz-kt">'+bzCu(esc(q.c))+
    (sh?bzMe(q.fig,'나 · 한 줄 그림','bz-fig')+bzMe(q.a,'나 · 모범 답','bz-say')+bzMe(q.nx,'나 · 이어서 물을 말','bz-next'):bzSys('🎤 소리 내어 답해 본 뒤 아래를 누르세요'))+'</div>';
  if(!sh)h+='<button class="g-next" onclick="S.bzPshow=1;save();bzGoRe()">답했어요 — 모범 답 보기</button></div>';
  else{h+='</div>'+
    '<div class="bz-c bz-self"><div class="cap">스스로 점검</div>'+BZ_SELF.map(function(t,j){return '<label><input type="checkbox" '+(ck[j]?'checked ':'')+'onchange="S.bzPck=S.bzPck||{};S.bzPck['+j+']=this.checked;save()"> '+t+'</label>';}).join('')+
    '<div class="g-act">'+(q.i!==undefined?'<button class="bz-more2" onclick="bzOpenQ('+q.i+')">💬 이 카드 전체 보기</button>':'')+
    '<button class="g-next" onclick="bzPracNext()">다음 문제 ▶</button></div></div>';}
  return h;
}
function bzPracNext(){var ck=S.bzPck||{},sc=S.bzPsc||{n:0,all:0};sc.n++;if(ck[0]&&ck[1]&&ck[2])sc.all++;S.bzPsc=sc;
  var n=bzPool().length,j=S.bzPq||0,k=j;if(n>1)while(k===j)k=Math.floor(Math.random()*n);S.bzPq=k;S.bzPshow=0;S.bzPck={};save();bzGoRe();
  var e=document.getElementById('bzGo');if(e)e.scrollIntoView({block:'start'});}
/* 🖨 교육 교재 — 견본 고객으로 뽑으면 교재, 실제 고객으로 뽑으면 그분 상담 대본. 새 창에서 인쇄(폰 · CRM 안에서도) */
function bzPrint(){
  var X=bzSteps(),L=bzPool(),c=function(s){return String(s||'');},nm=(S.who&&S.who.name)?esc(S.who.name)+' 님':'견본 고객';
  var h='<h1>신입 따라하기 — 보장 전·후 상담 교재</h1><p class="s">'+nm+' · '+esc(X.f.kind)+' · '+X.f.time+' · APEX 사업단 내부 교육용(고객 배포 금지)</p>'+
    '<h2>언제나 지키는 다섯 가지</h2><ol>'+BZ_RULE.map(function(x){return '<li><b>'+x[1]+'</b> — '+x[2]+'</li>';}).join('')+'</ol>';
  X.st.forEach(function(st){var G=BZ_STG[st.n];h+='<h2>'+G.ic+' '+(st.n?st.n+'단계 · ':'')+esc(st.t)+' <small>'+esc(st.sub)+'</small></h2>'+
    '<p class="gl"><b>🎯 이 단계가 끝나면</b> '+G.goal+'<br><b>🚦 다음 단계로 가는 기준</b> '+G.gate+'</p>'+
    (st.n===0?'<div class="r prep">'+bzRp(1).replace(/<button[^>]*>[^<]*<\/button>/g,'')+'</div>':'');
    st.rows.forEach(function(r,j){h+='<div class="r"><h3>'+(j+1)+'. '+esc(r.t)+' <small>⏱ '+esc(r.m||'')+'</small></h3>'+
      '<p><b>🎯 목표</b> '+c(r.goal)+'</p><p><b>📌 할 일</b> '+c(r.d)+'</p><p class="say"><b>💬 그대로 읽기</b> '+c(r.say)+'</p>'+
      (r.show&&r.show!=='—'?'<p><b>👀 보여줄 화면</b> '+esc(r.show)+'</p>':'')+(r.ok?'<p><b>✅ 넘어가는 때</b> '+c(r.ok)+'</p>':'')+
      (r.no?'<p><b>⛔ 하지 말 것</b> '+c(r.no)+'</p>':'')+(r.if1?'<p><b>🔀 '+esc(r.if1)+'</b> '+c(r.if2)+'</p>':'')+(r.pro?'<p><b>🏅 전문가로 보이는 이유</b> '+c(r.pro)+'</p>':'')+'</div>';});});
  h+='<h2 class="pb">단장 점검표 — 동행 · 역할극 때 채점</h2><table><tr><th>단계</th><th>목표</th><th>○</th><th>△</th><th>✗</th><th>한마디</th></tr>'+
    X.st.map(function(st){return st.rows.map(function(r){return '<tr><td>'+esc(st.t.split(' — ')[0])+' · '+esc(r.t)+'</td><td>'+c(r.goal)+'</td><td></td><td></td><td></td><td></td></tr>';}).join('');}).join('')+'</table>';
  h+='<h2 class="pb">역할극 문제 '+L.length+'개 — 고객 말 → 모범 답</h2><ol class="pq">'+L.map(function(q){return '<li><b>고객 「'+esc(q.c)+'」</b><br>'+(q.fig?c(q.fig)+'<br>':'')+c(q.a)+'</li>';}).join('')+'</ol>';
  var css='body{font-family:Pretendard,"Malgun Gothic",sans-serif;color:#292929;margin:0;padding:16px 20px;font-size:13px;line-height:1.6}h1{font-size:22px;margin:0}.s{color:#505050;margin:2px 0 14px}'+
    'h2{font-size:17px;margin:18px 0 8px;padding:6px 10px;background:#FFF4EC;border-radius:var(--r3,7px)}h2 small,h3 small{color:#949494;font-weight:600;font-size:12px}h3{font-size:15px;margin:0 0 4px}'+
    '.r{border:1px solid #E6E6E6;border-radius:var(--r3,7px);padding:10px 12px;margin:0 0 8px;break-inside:avoid}.r p{margin:3px 0}.say{background:#FFF4EC;border-radius:var(--r3,7px);padding:4px 8px}'+
    'table{border-collapse:collapse;width:100%}td,th{border:1px solid #DBDBDB;padding:5px 6px;vertical-align:top;font-size:12px}th{background:#FFF4EC}td:nth-child(n+3):nth-child(-n+5){width:26px}td:last-child{width:22%}'+
    '.gl{background:#FFF4EC;border-left:3px solid #FF7B0F;padding:6px 10px;margin:0 0 8px}.prep .bz-st{font-weight:800;margin:6px 0 2px}.prep .bz-c{margin:0 0 6px}.prep .say{background:none;padding:0}.prep .bz-chip{font-weight:800;margin:0 8px;color:#505050}.prep .no{display:none}.prep .bz-age ol,.prep .bz-pols ol{padding-left:22px}.prep .bz-age .sub,.prep .src{color:#505050}.prep ol{margin:2px 0;padding-left:20px}'+
    '.pq li{margin:0 0 8px;break-inside:avoid}.pb{break-before:page}.bar{position:sticky;top:0;background:#fff;padding:6px 0;text-align:right}.bar button{font:inherit;font-weight:800;padding:8px 14px;border-radius:var(--r3,7px);border:0;background:#949494;color:#fff;margin-left:6px}'+
    '@media print{.bar{display:none}@page{size:A4;margin:12mm}}';
  var w=window.open('','_blank');if(!w){alert('새 창이 막혔습니다 — 팝업을 허용해 주세요.');return;}
  w.document.open();w.document.write('<!doctype html><html lang="ko" data-theme="light"><head><meta charset="utf-8"><meta name="color-scheme" content="light"><meta name="viewport" content="width=device-width,initial-scale=1"><title>신입 따라하기 교재</title><style>:root{color-scheme:light}body{background:#fff}'+css+'</style></head><body>'+
    '<div class="bar"><button onclick="window.print()">🖨 인쇄 · PDF</button><button onclick="window.close()">✕ 닫기</button></div>'+h+'</body></html>');w.document.close();
}
function bzGoHtml(){return bzTab()==='prac'?'<div class="bz-sub"><span>상담 밖에서 — 혼자 연습하고, 교육 때 교재로 뽑아 쓰세요.</span><button class="pr" onclick="bzPrint()">🖨 교육 교재로 뽑기</button></div>'+bzPracHtml():bzRunHtml();}
function bzHtml(){
  var tb=bzTab();
  var lead={go:'신입도 <b>위에서부터 그대로</b> 하면 계약까지 갑니다 — 준비 → 1차 → 2차 → 계약 → 계약 후. 단계마다 목표 · 그대로 읽을 말 · 넘어가는 때 · 하지 말 것.',
    prac:'상담 <b>밖에서</b> 쓰는 칸입니다 — 고객 말을 듣고 소리 내어 답하는 연습, 교육 · 동행 때 쓸 교재(단장 점검표 포함).',
    pol:'계약마다 <b>무엇이 들어 있고 · 얼마를 냈고 · 어떻게 되는지</b>를 묶음별로 정리했습니다. 고객과 같이 한 장씩 넘기세요.',
    q:'고객이 한 말을 누르면 답이 나옵니다 — <b>고객 앞에서</b> 읽을 칸과 <b>설계사만 보는</b> 칸으로 나눴습니다. '+
      '여는 말 · 상담 흐름 · 병원비 공부방은 「📚 전체 두뇌 보기」 에 그대로 있습니다.'}[tb];
  return '<div class="card bz bk-brain">'+
    (typeof bkTop==='function'
      ? bkTop('brain')
      : '<h2>🧠 윤시현의 두뇌<span class="r"><button class="mini" onclick="closePanel()">닫기</button></span></h2>')+
    /* 보기 바꾸기는 붙박이 줄 밖 — 판 X717 (ba.html 의 그 까닭과 같습니다) */
    '<div class="bk-sw noprint"><button class="mini" onclick="bzSet(\'full\')">📚 전체 두뇌 보기</button></div>'+
    '<div class="bz-tabs">'+[['go','🎓 따라하기'],['pol','📋 보험 하나씩'],['q','💬 고객이 이렇게 말하면'],['prac','🎭 연습 · 교재']].map(function(t){
      return '<button class="'+(tb===t[0]?'on':'')+'" onclick="bzTabSet(\''+t[0]+'\')">'+t[1]+'</button>';}).join('')+'</div>'+
    '<p class="bz-lead">'+lead+'</p><div class="bz-pane">'+
    (tb==='go'||tb==='prac'?'<div id="bzGo">'+bzGoHtml()+'</div>':tb==='pol'?'<div id="bzPol">'+bzPolHtml()+'</div>':'<div class="bz-w" id="bzWrap">'+bzBody()+'</div>')+'</div></div>';
}

(function(){var st=document.createElement('style');st.textContent=[
/* ══ 빛깔 — <b>제 색을 안 가집니다</b> (판 X717) ══════════════════════════
   ⚠ 여기 있던 열여섯 색은 <b>이 파일만의 사설 테마</b>였습니다. 그래서 사장님의
     두뇌 화면은 앱의 나머지와 <b>파랑·초록·빨강·주황·보라가 전부 다른 색</b>이었습니다 —
       파랑 #3182F6 / 글자파랑 #1B64DA 는 같았지만,
       초록 #027A48(앱은 #0F766E) · 빨강 #C71F2D(#DC2626) ·
       주황 #A15200(#B45309) · 보라 #6A4BE0(#7C3AED) · 회색 #5F6B7A(#636C78) 가 달랐습니다.
   ★ 이제 <b>ba.html 이 이미 쓰는 그 색</b>을 가리킵니다 — 값을 여기 적지 않습니다.
     ba.html 의 :root 에 그 색을 왜 그 값으로 정했는지(흰 바탕 대비 4.5) 적혀 있고,
     거기를 고치면 두뇌도 같이 바뀝니다. <b>색을 두 곳에 두지 않습니다</b> (5번).
   ★ 이름(--tb …)은 그대로 둡니다 — 이 파일 안 300줄이 그 이름을 부릅니다.
     이름을 바꾸면 그 전부를 손봐야 하고, 얻는 것이 없습니다 (6번).
   ⚠ 글자로 쓰는 색은 ba.html 이 <b>글자용으로 고른 쪽</b>을 가리킵니다 —
     --tbd 는 --blt(#1B64DA)로, --tc 는 --gy(#636C78)로. 옅은 쪽을 쓰면 안 읽힙니다. */
/* ⚠ 처음에 네 강조색을 <b>밝은 쪽</b>(--gr · --rd · --or · --pu)으로 돌렸다가
   check-babrainq 가 울었습니다 — 해지 칩이 <b>대비 5.3 → 4.41</b> 로 떨어졌습니다
   (#DC2626 글자를 #FEF2F2 옅은 빨강 위에 올린 탓). 전보다 안 읽히게 만든 것입니다.
   ★ 이 파일에서 네 색은 거의 다 <b>옅은 칸 위의 글자</b>입니다. 그래서 판 X717 이
     :root 로 올려 둔 <b>진한 쪽</b>을 가리킵니다 — 재어 보니 7.5~8.6 입니다.
     값은 여전히 <b>한 곳</b>(ba.html :root)에서 옵니다 (5번 · 8번). */
'.bz{--tb:var(--bl);--tb2:var(--bl2);--tbd:var(--blt);--tt:var(--nv);--ts:var(--gyd);--tc:var(--gy);--tl:var(--ln);--tg:var(--bg);--tgr:var(--t-pos-d);--tgr2:var(--gr2);--trd:var(--t-neg-d);--trd2:var(--rd2);--tor:var(--t-warn-d);--tor2:var(--or2);--tpu:var(--t-pur-d);--tpu2:var(--pu2)}',
'.bz .bz-lead{font-size:15px;color:var(--ts);margin:4px 2px 12px;line-height:1.6}',
'.bz .bz-pane{background:var(--tg);border-radius:var(--r3,7px);padding:14px}',
'.bz .bz-c{background:#fff;border-radius:var(--r3,7px);padding:18px 20px;margin-bottom:12px;color:var(--tt)}',
'.bz .bz-st{font-size:19px;font-weight:800;color:var(--tt);margin:22px 6px 10px;letter-spacing:var(--ls2)}.bz .bz-st small{font-size:13px;font-weight:600;color:var(--tc);margin-left:6px;letter-spacing:var(--ls6)}',
'.bz .bz-w{display:grid;grid-template-columns:320px minmax(0,1fr);gap:14px;align-items:start}',
'@media (max-width:820px){.bz .bz-w{grid-template-columns:1fr}.bz .bz-pane{padding:10px}.bz .bz-c{padding:16px}}',
'.bz .bz-l{background:#fff;border-radius:var(--r3,7px);padding:14px}',
'.bz .bz-lh{font-size:17px;color:var(--tt)}.bz .bz-ls{font-size:13px;color:var(--tc);margin:2px 0 6px}',
'.bz .bz-g{font-size:13px;font-weight:800;color:var(--tc);margin:14px 4px 6px}',
'.bz .bz-q{display:block;width:100%;text-align:left;min-height:48px;border-radius:var(--r3,7px);border:0;background:var(--tg);font:inherit;font-size:15px;font-weight:700;color:var(--tt);padding:10px 14px;margin-bottom:6px;cursor:pointer;line-height:1.45}',
/* ⛔ 판 X713 — 주황 채움 위 <b>흰 글씨는 대비 2.60</b> 입니다. 검정이 8.09 입니다.
   check-babrainq 가 잡았습니다 — 테마를 갈아입히면서 제가 낸 자리입니다. */
/* ⚠ 판 X718 — 강조색이 <b>밝은 주황에서 짙은 보라</b>로 바뀜면서, 채운 칸 위에
   얹던 잉크 글씨(--tt)가 <b>대비 2.8</b> 로 떨어졌습니다 — check-babrainq 가 잡았습니다.
   --tt 는 이 칸의 <b>일반 잉크</b>라 흰·회색 바탕에서도 쓰여 통째로 못 바꿉니다 —
   <b>채운 칸 위에 얹는 두 자리만</b> 흰 글씨로 뒤집습니다(흰 on #7C3AED = 5.70).
   ⚠ 이 CSS 는 <b>JS 문자열 안</b>입니다 — 주석을 그 안에 넣었다가 파일을 한 번 깨뜨렸습니다. */
'.bz .bz-q:hover{background:#E6E6E6}.bz .bz-q.hot{box-shadow:inset 0 0 0 2px var(--tor)}.bz .bz-q.on{background:var(--tb);color:#fff;box-shadow:none}',
'.bz .bz-a{min-width:0}.bz .bz-ah{background:#fff;border-radius:var(--r3,7px);padding:16px 20px;margin-bottom:10px}',
'.bz .bz-qq{font-size:22px;font-weight:800;margin:0 0 2px;line-height:1.4;color:var(--tt);letter-spacing:var(--ls1)}.bz .bz-tg{font-size:13px;color:var(--tc);margin:0}',
'.bz .bz-sec{display:flex;align-items:baseline;gap:8px;margin:18px 6px 8px}.bz .bz-sec b{font-size:17px;color:var(--tt)}.bz .bz-sec span{font-size:13px;color:var(--tc)}',
'.bz .bz-box{border-radius:var(--r3,7px);padding:16px 20px;margin-bottom:10px;background:#fff}',
'.bz .bz-box .l{font-size:13px;font-weight:800;color:var(--tc);margin-bottom:6px}.bz .bz-box .t{font-size:17px;line-height:1.7;color:var(--tt)}',
'.bz .bz-box.bz-fig .t{font-size:19px}',
'.bz .bz-box.bz-say{background:var(--tb2)}.bz .bz-box.bz-say .l{color:var(--tbd)}.bz .bz-box.bz-say .t{font-size:18px;font-weight:600}.bz .bz-say b{color:var(--tbd);font-weight:800}',
'.bz .bz-box.bz-next .l{color:var(--tbd)}',
'.bz .bz-box.bz-show .t,.bz .bz-box.bz-why .t{font-size:16px;color:var(--ts)}.bz .bz-why .so{margin-top:10px;padding-top:10px;border-top:1px solid var(--tl)}',
'.bz .bz-box.bz-no{background:var(--trd2)}.bz .bz-box.bz-no .l{color:var(--trd)}.bz .bz-box.bz-no .t{font-size:16px}',
'.bz .bz-box.bz-you{background:var(--tor2)}.bz .bz-box.bz-you .l{color:var(--tor)}.bz .bz-box.bz-you .why{font-size:14px;color:var(--ts);margin-top:4px}',
'.bz .bz-chat{display:flex;flex-direction:column;gap:8px}',
'.bz .bz-b{max-width:88%;border-radius:var(--r3,7px);padding:10px 14px;font-size:16px;line-height:1.6}.bz .bz-b small{display:block;font-size:13px;font-weight:800;color:var(--tc)}',
'.bz .bz-b.c{background:var(--tg);align-self:flex-start}.bz .bz-b.m{background:var(--tb2);align-self:flex-end}',
'.bz .bz-tabs{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0 8px;background:var(--tg);border-radius:var(--r3,7px);padding:4px;width:max-content;max-width:100%}',
'.bz .bz-tabs button{min-height:44px;border-radius:var(--r3,7px);border:0;background:transparent;font:inherit;font-weight:800;font-size:15px;padding:0 16px;cursor:pointer;color:var(--ts)}',
'.bz .bz-tabs button.on{background:#fff;color:var(--tt);box-shadow:0 1px 4px rgba(0,0,0,.08)}',
'.bz .bz-rph .cap{font-size:13px;font-weight:800;color:var(--tc);margin-bottom:4px}.bz .bz-rph b{font-size:20px;letter-spacing:var(--ls2)}',
'.bz .bz-rph .chips{margin-top:8px;display:flex;gap:6px;flex-wrap:wrap}.bz .bz-rph .kind{background:var(--tbd);color:#fff;border-radius:var(--r3,7px);padding:3px 10px;font-size:13px;font-weight:800}',
'.bz .bz-rph .tm{background:var(--tg);color:var(--ts);border-radius:var(--r3,7px);padding:3px 10px;font-size:13px;font-weight:700}.bz .bz-rph p{margin:10px 0 0;font-size:15px;color:var(--ts);line-height:1.65}',
'.bz .bz-age ol{list-style:none;margin:0;padding:0}.bz .bz-age li{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--tl);font-size:16px}.bz .bz-age li:last-child{border-bottom:0}',
'.bz .bz-age .no{flex:none;width:28px;height:28px;border-radius:50%;background:var(--tb2);color:var(--tbd);font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}',
'.bz .bz-age small{color:var(--tc);font-weight:700}.bz .bz-age .sub{font-size:14px;color:var(--ts);margin-top:2px}.bz .bz-age .src{font-size:13px;color:var(--tc);margin-top:8px}',
'.bz .bz-step .sh{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;margin-bottom:8px}',
'.bz .bz-step .sh span{background:var(--tbd);color:#fff;border-radius:var(--r3,7px);padding:2px 9px;font-size:13px;font-weight:800}.bz .bz-step .sh b{font-size:18px}.bz .bz-step .sh em{font-style:normal;font-size:13px;color:var(--tc)}',
'.bz .bz-step ol{margin:0;padding-left:20px}.bz .bz-step li{margin:12px 0;font-size:16px}.bz .bz-step li::marker{color:var(--tb);font-weight:800}',
'.bz .bz-step .say{background:var(--tb2);border-radius:var(--r3,7px);padding:10px 14px;margin-top:6px;font-size:16px;line-height:1.65}',
'.bz .bz-step .if{font-size:14px;color:var(--ts);margin-top:6px}.bz .bz-step .if span{font-weight:800;color:var(--tor)}.bz .bz-step .bz-scr{font-size:13px;color:var(--tc);margin-top:4px}',
'.bz .bz-pols li>b{display:inline-block;margin-right:6px}.bz .bz-more2{min-height:44px;margin-top:6px;border:0;border-radius:var(--r3,7px);background:var(--tg);color:var(--ts);font:inherit;font-size:14px;font-weight:800;padding:0 14px;cursor:pointer}',
'.bz .note.w{background:var(--tor2);color:var(--tor);border-radius:var(--r3,7px);padding:12px 14px;font-size:14px;line-height:1.65;margin-top:10px}',
'.bz .bz-care ul{margin:0;padding-left:20px;font-size:15px;line-height:1.75}',
'.bz .bz-chip{display:inline-block;border-radius:var(--r3,7px);padding:3px 10px;font-size:13px;font-weight:800;margin-right:6px;vertical-align:middle}',
'.bz .bz-chip.done{background:var(--tg);color:var(--ts)}.bz .bz-chip.keep{background:var(--tgr2);color:var(--tgr)}.bz .bz-chip.endo{background:var(--tb2);color:var(--tbd)}',
'.bz .bz-chip.cancel{background:var(--trd2);color:var(--trd)}.bz .bz-chip.new{background:var(--tpu2);color:var(--tpu)}',
'.bz .bz-sum{display:flex;gap:6px;flex-wrap:wrap;padding:14px 16px}',
'.bz .bz-pc .ph{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}.bz .bz-pc .ph b{font-size:19px;letter-spacing:var(--ls2)}.bz .bz-pc .ph small{color:var(--tc);font-size:13px}',
'.bz .bz-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}',
'@media (max-width:620px){.bz .bz-tiles{grid-template-columns:1fr}}',
'.bz .bz-tiles>div{background:var(--tg);border-radius:var(--r3,7px);padding:12px 14px}.bz .bz-tiles .k{font-size:13px;font-weight:800;color:var(--tc)}.bz .bz-tiles .v{font-size:15px;color:var(--ts);margin-top:2px}.bz .bz-tiles .v b{font-size:18px;color:var(--tt)}',
'.bz .bz-bar{display:block;height:6px;border-radius:var(--r3,7px);background:#DBDBDB;margin-top:8px;overflow:hidden;width:100%}.bz .bz-bar>span{display:block;height:6px;background:var(--tb);border-radius:var(--r3,7px)}',
'.bz .bz-pn{font-size:15px;color:var(--ts);margin:6px 2px 10px;line-height:1.6}.bz .ok{color:var(--tgr)}.bz .gap{color:var(--trd)}.bz .nw{color:var(--tpu)}',
'.bz .bz-cg{border-top:1px solid var(--tl);padding:10px 0 6px}.bz .bz-cg .gh{font-size:14px;font-weight:800;color:var(--ts);margin-bottom:4px}',
'.bz .bz-cr{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:6px 0;font-size:16px}.bz .bz-cr .n{color:var(--tt);min-width:0}',
'.bz .bz-cr .v{text-align:right;flex:none;max-width:60%}.bz .bz-cr .v b{color:var(--tt)}.bz .bz-cr .v s{color:var(--tc)}',
'.bz .bz-cr em{display:block;font-style:normal;font-size:13px;font-weight:800;margin-top:1px}.bz .bz-cr em.ok{color:var(--tgr)}.bz .bz-cr em.gap{color:var(--trd)}.bz .bz-cr em.nw{color:var(--tpu)}.bz .bz-cr em.add{color:var(--tc)}',
'.bz .bz-cr.chg{background:var(--tb2);border-radius:var(--r3,7px);padding:6px 10px;margin:2px -10px}',
'.bz .bz-pc .bz-say{margin-top:10px}',
'.bz .say::before,.bz .say::after{content:none}',
/* 🎓 따라하기 (판 X657) */
'.bz .bz-sub{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.bz .bz-sub button{min-height:44px;border-radius:var(--r3,7px);border:0;background:#fff;font:inherit;font-size:15px;font-weight:800;padding:0 16px;cursor:pointer;color:var(--ts)}',
'.bz .bz-sub button.on{background:var(--tt);color:#fff}.bz .bz-sub button.pr{margin-left:auto;background:var(--tb2);color:var(--tbd)}',
'.bz .bz-goh .cap,.bz .bz-pq .cap,.bz .bz-self .cap{font-size:13px;font-weight:800;color:var(--tc);margin-bottom:4px}.bz .bz-goh>b{font-size:20px;letter-spacing:var(--ls2)}',
'.bz .bz-goh .tm{font-size:13px;color:var(--ts);background:var(--tg);border-radius:var(--r3,7px);padding:3px 10px;margin-left:4px}.bz .bz-goh p{margin:10px 0 0;font-size:15px;color:var(--ts);line-height:1.65}',
'.bz .bz-goh .gp{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px}.bz .bz-goh .gp .bz-bar{flex:1;min-width:120px;margin:0}.bz .bz-goh .gp em{font-style:normal;font-size:14px;font-weight:800;color:var(--tbd)}.bz .bz-goh .gp .bz-more2{margin:0}',
'.bz .bz-rule{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;padding:14px}',
'.bz .bz-rule>div{background:var(--tg);border-radius:var(--r3,7px);padding:12px 14px;font-size:14px;color:var(--ts);line-height:1.55}.bz .bz-rule i{font-style:normal;font-size:20px;display:block}.bz .bz-rule>div>b{display:block;font-size:16px;color:var(--tt);margin:2px 0}',
'.bz .bz-gr .gh{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.bz .bz-gr .gh b{font-size:18px;letter-spacing:var(--ls3)}.bz .bz-gr .gh .m{font-size:13px;color:var(--tc);font-weight:700}',
'.bz .bz-gr .ck{flex:none;width:44px;height:44px;border-radius:50%;border:2px solid #DBDBDB;background:#fff;font:inherit;font-size:20px;font-weight:800;color:#fff;cursor:pointer}',
'.bz .bz-gr.done{background:#F6FBF8}.bz .bz-gr.done .ck{background:var(--tgr);border-color:var(--tgr)}.bz .bz-gr.done .gh b{text-decoration:line-through;color:var(--tc)}',
'.bz .bz-gr.cur{box-shadow:0 0 0 2px var(--tb)}.bz .bz-gr .now{background:var(--tbd);color:#fff;border-radius:var(--r3,7px);padding:3px 10px;font-size:13px;font-weight:800}',
'.bz .bz-gr .g-goal,.bz .bz-gr .g-do{font-size:16px;line-height:1.65;margin:10px 0 0}.bz .bz-gr .g-goal span,.bz .bz-gr .g-do span,.bz .bz-gr .g-ok span,.bz .bz-gr .g-no span,.bz .bz-gr .g-if span,.bz .bz-gr .g-pro span{display:block;font-size:13px;font-weight:800;color:var(--tc);margin-bottom:2px}',
'.bz .bz-gr .bz-box{margin:12px 0 0}.bz .bz-gr .g-show{font-size:14px;color:var(--ts);margin:8px 2px 0}.bz .bz-gr .g-show .bz-more2{margin:0 0 0 6px}',
'.bz .bz-gr .g-2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}@media (max-width:620px){.bz .bz-gr .g-2{grid-template-columns:1fr}}',
'.bz .bz-gr .g-ok,.bz .bz-gr .g-no,.bz .bz-gr .g-if,.bz .bz-gr .g-pro{border-radius:var(--r3,7px);padding:12px 14px;font-size:15px;line-height:1.6}',
'.bz .bz-gr .g-ok{background:var(--tgr2)}.bz .bz-gr .g-ok span{color:var(--tgr)}.bz .bz-gr .g-no{background:var(--trd2)}.bz .bz-gr .g-no span{color:var(--trd)}',
'.bz .bz-gr .g-if{background:var(--tg);margin-top:8px}.bz .bz-gr .g-if span{color:var(--tor)}.bz .bz-gr .g-pro{background:var(--tpu2);margin-top:8px}.bz .bz-gr .g-pro span{color:var(--tpu)}',
'.bz .g-act{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}.bz .g-act .bz-more2{margin:0}',
'.bz .g-next{min-height:48px;border:1.5px solid var(--tb);border-radius:var(--r3,7px);background:var(--tb);color:#fff;font:inherit;font-size:16px;font-weight:800;padding:0 18px;cursor:pointer;margin-left:auto}.bz .bz-pq .g-next{margin:12px 0 0}',
'.bz .g-next.g-undo{background:#fff;color:var(--tc);border-color:#D0D5DD;box-shadow:none}',
'.bz .bz-gr.shut{padding-top:12px;padding-bottom:12px}.bz .g-peek{display:flex;width:100%;align-items:center;gap:10px;min-height:44px;margin-top:6px;border:0;border-radius:var(--r3,7px);background:var(--tg);font:inherit;font-size:14px;color:var(--ts);text-align:left;padding:8px 12px;cursor:pointer}.bz .g-peek span{flex:1;min-width:0}.bz .g-peek em{font-style:normal;font-weight:800;color:var(--tbd);flex:none}',
'.bz .bz-map{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:14px}.bz .bz-map .ar{color:var(--tc);font-weight:800}',
'.bz .bz-map button{display:flex;align-items:center;gap:6px;min-height:44px;border:0;border-radius:var(--r3,7px);background:var(--tg);font:inherit;font-size:14px;color:var(--ts);padding:0 12px;cursor:pointer}',
'.bz .bz-map button i{font-style:normal}.bz .bz-map button small{font-size:13px;font-weight:800;color:var(--tc)}.bz .bz-map button.on{background:var(--tbd);color:#fff}.bz .bz-map button.on small{color:#fff}.bz .bz-map button.ok{background:var(--tgr2);color:var(--tgr)}',
'.bz .bz-stg{background:var(--tt);color:#fff;border-radius:var(--r3,7px);padding:16px 20px;margin:26px 0 12px}.bz .bz-stg .hd{display:flex;align-items:center;gap:12px}.bz .bz-stg .hd i{font-style:normal;font-size:28px}',
'.bz .bz-stg .hd b{display:block;font-size:20px;letter-spacing:var(--ls2)}.bz .bz-stg .hd small{font-size:13px;color:#C9C9C9;font-weight:700}',
'.bz .bz-stg .bz-gl{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}@media (max-width:620px){.bz .bz-stg .bz-gl{grid-template-columns:1fr}}',
'.bz .bz-stg .bz-gl>div{background:rgba(255,255,255,.08);border-radius:var(--r3,7px);padding:10px 12px;font-size:15px;line-height:1.55}.bz .bz-stg .bz-gl span{display:block;font-size:13px;font-weight:800;color:#C9C9C9;margin-bottom:2px}.bz .bz-stg .bz-gl b{color:#fff}',
'.bz .bz-kit .cap{font-size:13px;font-weight:800;color:var(--tc);margin-bottom:6px}.bz .bz-kit>div.y,.bz .bz-kit>div.n{display:flex;align-items:center;gap:10px;padding:6px 0;font-size:16px}',
'.bz .bz-kit i{flex:none;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;border:2px solid #DBDBDB;color:#fff}.bz .bz-kit .y i{background:var(--tgr);border-color:var(--tgr)}',
'.bz .bz-kit em{font-style:normal;font-size:13px;font-weight:800;color:var(--trd);background:var(--trd2);border-radius:var(--r3,7px);padding:1px 6px}.bz .bz-kit .src{font-size:13px;color:var(--tc);margin-top:6px}',
'.bz .bz-sub span{flex:1;min-width:0;font-size:14px;color:var(--ts);align-self:center}',
'.bz .bz-kt{background:#C9C9C9;border-radius:var(--r3,7px);padding:14px 12px;margin:12px 0 0;display:flex;flex-direction:column;gap:10px}.bz .bz-kt.one{margin-top:10px}',
'.bz .bz-km,.bz .bz-kc{display:flex;gap:8px;align-items:flex-start;width:100%}.bz .bz-km{justify-content:flex-end}',
'.bz .bz-km .w,.bz .bz-kc .w{max-width:min(620px,84%);min-width:0;display:flex;flex-direction:column}.bz .bz-km .w{align-items:flex-end}',
'.bz .bz-km small,.bz .bz-kc small{font-size:13px;font-weight:700;color:#292929;margin:0 4px 4px}',
'.bz .bz-kc .av{flex:none;width:38px;height:38px;border-radius:var(--r3,7px);background:#fff;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:20px}',
'.bz .bz-bb{background:#fff;color:#000000;border-radius:var(--r3,7px);padding:10px 14px;font-size:16px;line-height:1.65;box-shadow:0 1px 1px rgba(0,0,0,.06);word-break:keep-all;overflow-wrap:anywhere}',
'.bz .bz-km .bz-bb{background:#E6E6E6;border-radius:var(--r3,7px)}.bz .bz-km.bz-say .bz-bb{font-size:17px;font-weight:600}',
'.bz .bz-kt .bz-bb b{color:#000000;font-weight:800}.bz .bz-km .bz-bb b{box-shadow:inset 0 -.45em 0 rgba(255,255,255,.6)}',
'.bz .bz-ks{display:flex;justify-content:center}.bz .bz-ks span{background:#505050;color:#fff;border-radius:var(--r3,7px);padding:5px 14px;font-size:13px;font-weight:700;text-align:center;max-width:92%}.bz .bz-ks .bz-more2{margin:0;background:#fff;color:#000000}',
'.bz .g-top{display:grid;grid-template-columns:1fr 1.4fr;gap:8px;margin-top:10px}@media (max-width:620px){.bz .g-top{grid-template-columns:1fr}}',
'.bz .g-top>div{background:var(--tg);border-radius:var(--r3,7px);padding:10px 14px;font-size:15px;line-height:1.6;color:var(--tt)}.bz .g-top span{display:block;font-size:13px;font-weight:800;color:var(--tc);margin-bottom:2px}',
'.bz .bz-memo{border:1px solid var(--tl);border-radius:var(--r3,7px);margin-top:12px;overflow:hidden;background:#fff}.bz .bz-memo .mh{font-size:14px;font-weight:800;color:var(--tt);padding:10px 14px;background:#FFF4EC;border-bottom:1px solid var(--tl)}.bz .bz-memo .mh small{font-size:13px;font-weight:700;color:var(--tc);margin-left:6px}',
'.bz .bz-memo>.bz-box{display:grid;grid-template-columns:200px minmax(0,1fr);gap:12px;margin:0;border-radius:var(--r3,7px);background:#fff;padding:11px 14px;border-top:1px solid var(--tl)}.bz .bz-memo>.bz-box:nth-child(2){border-top:0}',
'@media (max-width:620px){.bz .bz-memo>.bz-box{grid-template-columns:1fr;gap:2px}}',
'.bz .bz-memo>.bz-box .l{margin:0;font-size:13px}.bz .bz-memo>.bz-box .t{font-size:15px;line-height:1.65;color:var(--tt)}',
'.bz .bz-memo .g-ok .l{color:var(--tgr)}.bz .bz-memo .g-no .l,.bz .bz-memo .bz-no .l{color:var(--trd)}.bz .bz-memo .g-pro .l{color:var(--tpu)}',
'.bz .bz-memo>.bz-no,.bz .bz-memo>.g-no{background:#FFF4EC}',
'.bz .bz-kt .bz-b{max-width:none;padding:0;border-radius:var(--r3,7px);font-size:inherit;background:none;align-self:auto}',
'.bz .bz-fin b{font-size:18px}.bz .bz-fin p{margin:6px 0 0;font-size:15px;color:var(--ts);line-height:1.65}',
'.bz .bz-pq .bz-b{font-size:19px;font-weight:700}.bz .bz-self label{display:flex;align-items:center;gap:10px;min-height:44px;font-size:16px;cursor:pointer}.bz .bz-self input{width:22px;height:22px}'
].join('\n');document.head.appendChild(st);})();
