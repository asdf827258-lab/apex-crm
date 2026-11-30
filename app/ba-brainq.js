/* ══ 🧠 윤시현의 두뇌 — 쉬운판 (판 X630) ═══════════════════════════════════
   사장님 말씀 (2026-11-19) 「윤시현의 두뇌도 그렇고, 단어들 전체적으로 쉽게 재구성하고 쉽게 사용할수 있도록」 →
   목업 ④ 두뇌 쉬운판 → (11-20) 「응 차례대로 진행해」.

   지금 두뇌는 다섯 구역(바로 걸리는 말 · 여는 말 · 상담 흐름 · 병원비 공부방 · 그 밖의 비유)이라 상담 중에 찾기 어렵다.
   쉬운판은 <b>고객이 한 말을 누르면 답 칸만</b>: 🖼 한 줄 그림 · 💬 이렇게 말하세요 · 🔁 또 물으면(주고받기).
   ★ 글은 BRAIN_DOC 그대로 — 한 글자도 새로 안 쓴다(fig · back · rp · next · show · no · ex · so). 묶음 이름 셋만 새로.
   ★ 「이 고객에게 바로 걸리는 말」(brainPick().hot)은 목록에 🎯 로 표시하고, 그 고객 숫자 줄(you · why)을 맨 위에.
   ★ 「📚 전체 두뇌」 로 예전 다섯 구역이 그대로 열린다(여는 말 · 상담 흐름 · 병원비 공부방은 거기에).
   ba.html 은 brainHtml 맨 앞 한 줄 · 전체판 머리 단추 하나 · script 한 줄. 이름은 bz* · CSS 는 .bz 안.

   판 X641 — 사장님 말씀 (2026-11-30) 「윤시현의 두뇌랑 보험설명 알려주는 부분 자세히 알려주고 토스테마로 각각 분류해서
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
function bzBox(cls,lab,body){return body?'<div class="bz-box '+cls+'"><div class="l">'+lab+'</div><div class="t">'+body+'</div></div>':'';}
function bzBody(){
  var H=bzHot(),cur=bzCur(H),d=BRAIN_DOC[cur]||BRAIN_DOC[0],G=bzOrder();
  var l='<div class="bz-l"><b class="bz-lh">고객이 이렇게 말하면</b><p class="bz-ls">누르세요 — 옆에 답이 나옵니다'+(Object.keys(H).length?' · 🎯 = 이 고객에게 바로 걸리는 말':'')+'</p>'+
    G.map(function(g){return '<div class="bz-g">'+g[0]+'</div>'+g[1].map(function(i){var x=BRAIN_DOC[i];
      return '<button class="bz-q'+(i===cur?' on':'')+(H[i]?' hot':'')+'" onclick="bzPick('+i+')">'+(H[i]?'🎯 ':'')+x.ic+' '+esc(bzStrip(x.q))+'</button>';}).join('');}).join('')+'</div>';
  var hot=H[cur],rp=(d.rp||[]).map(function(t){return '<div class="bz-b c"><small>고객</small>'+t.c+'</div><div class="bz-b m"><small>나</small>'+t.m+'</div>';}).join('');
  var a='<div class="bz-a" id="bzAns"><div class="bz-ah"><p class="bz-qq">'+d.ic+' '+d.q+'</p><p class="bz-tg">'+d.t+(d.tag?' · '+d.tag:'')+'</p></div>'+
    (hot&&(hot.you||hot.why)?'<div class="bz-box bz-you"><div class="l">🎯 이 고객에게</div><div class="t">'+(hot.you||'')+(hot.why?'<div class="why">'+hot.why+'</div>':'')+'</div></div>':'')+
    '<div class="bz-sec"><b>고객 앞에서</b><span>그대로 읽으셔도 됩니다</span></div>'+
    bzBox('bz-fig','🖼 한 줄 그림',d.fig)+
    bzBox('bz-say','💬 이렇게 말하세요',d.back)+
    (rp?'<div class="bz-box bz-rp"><div class="l">🔁 또 물으면 — 이렇게 주고받아요</div><div class="bz-chat">'+rp+'</div></div>':'')+
    bzBox('bz-next','➡ 그다음 이렇게 물어보세요',d.next)+
    ((d.show||d.no||d.ex||d.so)?'<div class="bz-sec"><b>설계사만 보기</b><span>고객에게 읽지 않는 칸</span></div>':'')+
    bzBox('bz-show','📍 어디서 보여 주나',d.show)+
    bzBox('bz-no','🚫 이렇게는 말하지 마세요',d.no)+
    bzBox('bz-why','💡 왜 그런지',(d.ex||'')+(d.ex&&d.so?'<div class="so">':'')+(d.so||'')+(d.ex&&d.so?'</div>':''))+'</div>';
  return l+a;
}
/* ══ 🗺 이분 RP 순서 (판 X640) ═══════════════════════════════════════════════
   사장님 말씀 (2026-11-29) 「이분의 보험 rp를 어떤 순서대로 하는지 고객의 상황에 맞게 말해주는 내용 시스템」 ·
   「연령대별」 · 「윤시현의 두뇌부터 전체적인 디테일한 재수정」.
   이 고객 상황으로 만든 순서는 이미 있었다 — 전체 두뇌 ③ 「상담 흐름」(flowCalc). 그런데 다섯 구역 셋째 칸이라 안 보였다.
   쉬운판 맨 앞으로 꺼내고, 두 가지를 보탠다:
     ① 연령대별 — 「○○대에 먼저 챙길 것」 은 ③ 제안 순위와 같은 셈(rankSuggest · 나이대 담보안). 새 숫자 없음.
     ② 이분 보험 하나씩 — 다 낸 것 → 그대로 → 일부 바꾸기 → 정리 → 새로 순서로, 계약마다 그 계약 담보로 한 줄.
        정리하는 계약에는 해지 불이익 ①② 를 심의 문구 그대로.
   말(say)은 flowCalc 가 이미 짓는 문장 그대로 — 여기서 새로 짓는 말은 계약 한 줄의 틀뿐. */
var BZ_CX='보험계약자가 기존 보험계약을 해지하고 새로운 보험계약을 체결하는 과정에서<br>① 질병이력, 연령증가 등으로 가입이 거절되거나 보험료가 인상될 수 있습니다.<br>② 가입 상품에 따라 새로운 면책기간 적용 및 보장 제한 등 기타 불이익이 발생할 수 있습니다.';
function bzTab(){var t=S.bzTab,has=(S.before.length||S.after.length);if(t==='rp'||t==='pol'||t==='q')return (t!=='q'&&!has)?'q':t;return has?'rp':'q';}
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
function bzRp(){
  var f=flowCalc(),age=num(S.who.age),b=ageBand(),h='';
  var nB=S.before.length,nA=S.after.length,fam=(S.fam||[]).length;
  h+='<div class="bz-c bz-rph"><div class="cap">이 고객 한눈에</div><b>'+(age!==null?age+'세':'나이 안 적음')+(fam?' · 가족 '+fam+'명':'')+' · 지금 보험 '+nB+'건'+(nA?' · 새 제안 '+nA+'건':'')+'</b>'+
    '<div class="chips"><span class="kind">'+esc(f.kind)+'</span><span class="tm">⏱ '+f.time+'</span></div><p>'+f.why+'</p></div>';
  var R=rankSuggest();
  h+='<div class="bz-st">👥 '+(b?esc(b.t)+' 기준 — 먼저 챙길 것':'연령대별 — 나이를 적으시면 그 나이대 기준으로 다시 매깁니다')+'</div>'+
    '<div class="bz-c bz-age">'+
    ((R.pick||[]).length?'<ol>'+R.pick.map(function(x,j){var r=x.rows[0];
      return '<li><span class="no">'+(j+1)+'</span><div><b>'+esc(x.g.mid)+'</b> <small>'+esc(x.pr&&typeof agePriOf==='function'?agePriOf(x.pr.p).t:'')+'</small>'+
        (r?'<div class="sub">'+esc(bzNm(r.k))+' · '+(r.have>0?'지금 '+amt(r.k,r.have):'지금 없음')+(r.t!==null?' · 기준 '+amt(r.k,r.t):'')+'</div>':'')+'</div></li>';}).join('')+'</ol>'
      :'<div class="t">기준만큼 다 채워져 있습니다 — 빈 묶음이 없습니다.</div>')+
    '<div class="src">기준 = ③ 「제안 순위」 와 같은 '+(b?'나이대 담보안(표준 금액 × 나이 배수)':'표준 금액 · 설계 순서')+'</div></div>';
  h+='<div class="bz-st">🗣 상담 순서 <small>위에서부터 그대로 하시면 됩니다</small></div>';
  f.steps.forEach(function(st){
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
/* ══ 📋 보험 하나씩 (판 X641) ═══════════════════════════════════════════════ */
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
    '<div class="bz-box bz-say"><div class="l">💬 이렇게 설명하세요</div><div class="t">'+x.say+'</div></div>'+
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
function bzHtml(){
  var tb=bzTab();
  var lead={rp:'이 고객 나이 · 가족 · 지금 보험 · 바꿀 것으로 짠 <b>오늘 순서</b>입니다. 위에서부터 그대로 하시면 됩니다.',
    pol:'계약마다 <b>무엇이 들어 있고 · 얼마를 냈고 · 어떻게 되는지</b>를 묶음별로 정리했습니다. 고객과 같이 한 장씩 넘기세요.',
    q:'고객이 한 말을 누르면 답이 나옵니다 — <b>고객 앞에서</b> 읽을 칸과 <b>설계사만 보는</b> 칸으로 나눴습니다. '+
      '여는 말 · 상담 흐름 · 병원비 공부방은 「📚 전체 두뇌 보기」 에 그대로 있습니다.'}[tb];
  return '<div class="card bz"><h2>🧠 윤시현의 두뇌'+
    '<span class="r"><button class="mini" onclick="bzSet(\'full\')">📚 전체 두뇌 보기</button><button class="mini" onclick="closePanel()">닫기</button></span></h2>'+
    '<div class="bz-tabs">'+[['rp','🗺 오늘 순서'],['pol','📋 보험 하나씩'],['q','💬 고객이 이렇게 말하면']].map(function(t){
      return '<button class="'+(tb===t[0]?'on':'')+'" onclick="bzTabSet(\''+t[0]+'\')">'+t[1]+'</button>';}).join('')+'</div>'+
    '<p class="bz-lead">'+lead+'</p><div class="bz-pane">'+
    (tb==='rp'?'<div id="bzRp">'+bzRp()+'</div>':tb==='pol'?'<div id="bzPol">'+bzPolHtml()+'</div>':'<div class="bz-w" id="bzWrap">'+bzBody()+'</div>')+'</div></div>';
}

(function(){var st=document.createElement('style');st.textContent=[
/* 토스풍 — 회색 바탕(#F2F4F6) 위 흰 카드 · 파랑 #3182F6 · 글씨 #191F28 / #4E5968 / #8B95A1 */
'.bz{--tb:#3182F6;--tb2:#E8F3FF;--tbd:#1B64DA;--tt:#191F28;--ts:#4E5968;--tc:#8B95A1;--tl:#E5E8EB;--tg:#F2F4F6;--tgr:#03A060;--tgr2:#E5F8EF;--trd:#E5323F;--trd2:#FEECEE;--tor:#E57A00;--tor2:#FFF3E0;--tpu:#6A4BE0;--tpu2:#F0EDFF}',
'.bz .bz-lead{font-size:15px;color:var(--ts);margin:4px 2px 12px;line-height:1.6}',
'.bz .bz-pane{background:var(--tg);border-radius:20px;padding:14px}',
'.bz .bz-c{background:#fff;border-radius:18px;padding:18px 20px;margin-bottom:12px;color:var(--tt)}',
'.bz .bz-st{font-size:19px;font-weight:800;color:var(--tt);margin:22px 6px 10px;letter-spacing:-.3px}.bz .bz-st small{font-size:13px;font-weight:600;color:var(--tc);margin-left:6px;letter-spacing:0}',
'.bz .bz-w{display:grid;grid-template-columns:320px minmax(0,1fr);gap:14px;align-items:start}',
'@media (max-width:820px){.bz .bz-w{grid-template-columns:1fr}.bz .bz-pane{padding:10px}.bz .bz-c{padding:16px}}',
'.bz .bz-l{background:#fff;border-radius:18px;padding:14px}',
'.bz .bz-lh{font-size:17px;color:var(--tt)}.bz .bz-ls{font-size:13px;color:var(--tc);margin:2px 0 6px}',
'.bz .bz-g{font-size:13px;font-weight:800;color:var(--tc);margin:14px 4px 6px}',
'.bz .bz-q{display:block;width:100%;text-align:left;min-height:48px;border-radius:14px;border:0;background:var(--tg);font:inherit;font-size:15px;font-weight:700;color:var(--tt);padding:10px 14px;margin-bottom:6px;cursor:pointer;line-height:1.45}',
'.bz .bz-q:hover{background:#E9ECEF}.bz .bz-q.hot{box-shadow:inset 0 0 0 2px var(--tor)}.bz .bz-q.on{background:var(--tb);color:#fff;box-shadow:none}',
'.bz .bz-a{min-width:0}.bz .bz-ah{background:#fff;border-radius:18px;padding:16px 20px;margin-bottom:10px}',
'.bz .bz-qq{font-size:22px;font-weight:800;margin:0 0 2px;line-height:1.4;color:var(--tt);letter-spacing:-.4px}.bz .bz-tg{font-size:13px;color:var(--tc);margin:0}',
'.bz .bz-sec{display:flex;align-items:baseline;gap:8px;margin:18px 6px 8px}.bz .bz-sec b{font-size:17px;color:var(--tt)}.bz .bz-sec span{font-size:13px;color:var(--tc)}',
'.bz .bz-box{border-radius:18px;padding:16px 20px;margin-bottom:10px;background:#fff}',
'.bz .bz-box .l{font-size:13px;font-weight:800;color:var(--tc);margin-bottom:6px}.bz .bz-box .t{font-size:17px;line-height:1.7;color:var(--tt)}',
'.bz .bz-box.bz-fig .t{font-size:19px}',
'.bz .bz-box.bz-say{background:var(--tb2)}.bz .bz-box.bz-say .l{color:var(--tbd)}.bz .bz-box.bz-say .t{font-size:18px;font-weight:600}.bz .bz-say b{color:var(--tbd);font-weight:800}',
'.bz .bz-box.bz-next .l{color:var(--tbd)}',
'.bz .bz-box.bz-show .t,.bz .bz-box.bz-why .t{font-size:16px;color:var(--ts)}.bz .bz-why .so{margin-top:10px;padding-top:10px;border-top:1px solid var(--tl)}',
'.bz .bz-box.bz-no{background:var(--trd2)}.bz .bz-box.bz-no .l{color:var(--trd)}.bz .bz-box.bz-no .t{font-size:16px}',
'.bz .bz-box.bz-you{background:var(--tor2)}.bz .bz-box.bz-you .l{color:var(--tor)}.bz .bz-box.bz-you .why{font-size:14px;color:var(--ts);margin-top:4px}',
'.bz .bz-chat{display:flex;flex-direction:column;gap:8px}',
'.bz .bz-b{max-width:88%;border-radius:16px;padding:10px 14px;font-size:16px;line-height:1.6}.bz .bz-b small{display:block;font-size:12px;font-weight:800;color:var(--tc)}',
'.bz .bz-b.c{background:var(--tg);align-self:flex-start}.bz .bz-b.m{background:var(--tb2);align-self:flex-end}',
'.bz .bz-tabs{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0 8px;background:var(--tg);border-radius:14px;padding:4px;width:max-content;max-width:100%}',
'.bz .bz-tabs button{min-height:44px;border-radius:11px;border:0;background:transparent;font:inherit;font-weight:800;font-size:15px;padding:0 16px;cursor:pointer;color:var(--ts)}',
'.bz .bz-tabs button.on{background:#fff;color:var(--tt);box-shadow:0 1px 4px rgba(0,0,0,.08)}',
'.bz .bz-rph .cap{font-size:13px;font-weight:800;color:var(--tc);margin-bottom:4px}.bz .bz-rph b{font-size:20px;letter-spacing:-.3px}',
'.bz .bz-rph .chips{margin-top:8px;display:flex;gap:6px;flex-wrap:wrap}.bz .bz-rph .kind{background:var(--tb);color:#fff;border-radius:8px;padding:3px 10px;font-size:13px;font-weight:800}',
'.bz .bz-rph .tm{background:var(--tg);color:var(--ts);border-radius:8px;padding:3px 10px;font-size:13px;font-weight:700}.bz .bz-rph p{margin:10px 0 0;font-size:15px;color:var(--ts);line-height:1.65}',
'.bz .bz-age ol{list-style:none;margin:0;padding:0}.bz .bz-age li{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--tl);font-size:16px}.bz .bz-age li:last-child{border-bottom:0}',
'.bz .bz-age .no{flex:none;width:28px;height:28px;border-radius:50%;background:var(--tb2);color:var(--tbd);font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}',
'.bz .bz-age small{color:var(--tc);font-weight:700}.bz .bz-age .sub{font-size:14px;color:var(--ts);margin-top:2px}.bz .bz-age .src{font-size:12px;color:var(--tc);margin-top:8px}',
'.bz .bz-step .sh{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;margin-bottom:8px}',
'.bz .bz-step .sh span{background:var(--tb);color:#fff;border-radius:8px;padding:2px 9px;font-size:13px;font-weight:800}.bz .bz-step .sh b{font-size:18px}.bz .bz-step .sh em{font-style:normal;font-size:13px;color:var(--tc)}',
'.bz .bz-step ol{margin:0;padding-left:20px}.bz .bz-step li{margin:12px 0;font-size:16px}.bz .bz-step li::marker{color:var(--tb);font-weight:800}',
'.bz .bz-step .say{background:var(--tb2);border-radius:14px;padding:10px 14px;margin-top:6px;font-size:16px;line-height:1.65}',
'.bz .bz-step .if{font-size:14px;color:var(--ts);margin-top:6px}.bz .bz-step .if span{font-weight:800;color:var(--tor)}.bz .bz-step .bz-scr{font-size:13px;color:var(--tc);margin-top:4px}',
'.bz .bz-pols li>b{display:inline-block;margin-right:6px}.bz .bz-more2{min-height:44px;margin-top:6px;border:0;border-radius:12px;background:var(--tg);color:var(--ts);font:inherit;font-size:14px;font-weight:800;padding:0 14px;cursor:pointer}',
'.bz .note.w{background:var(--tor2);color:#7A4A00;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.65;margin-top:10px}',
'.bz .bz-care ul{margin:0;padding-left:20px;font-size:15px;line-height:1.75}',
'.bz .bz-chip{display:inline-block;border-radius:8px;padding:3px 10px;font-size:13px;font-weight:800;margin-right:6px;vertical-align:middle}',
'.bz .bz-chip.done{background:var(--tg);color:var(--ts)}.bz .bz-chip.keep{background:var(--tgr2);color:var(--tgr)}.bz .bz-chip.endo{background:var(--tb2);color:var(--tbd)}',
'.bz .bz-chip.cancel{background:var(--trd2);color:var(--trd)}.bz .bz-chip.new{background:var(--tpu2);color:var(--tpu)}',
'.bz .bz-sum{display:flex;gap:6px;flex-wrap:wrap;padding:14px 16px}',
'.bz .bz-pc .ph{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px}.bz .bz-pc .ph b{font-size:19px;letter-spacing:-.3px}.bz .bz-pc .ph small{color:var(--tc);font-size:13px}',
'.bz .bz-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:10px}',
'@media (max-width:620px){.bz .bz-tiles{grid-template-columns:1fr}}',
'.bz .bz-tiles>div{background:var(--tg);border-radius:14px;padding:12px 14px}.bz .bz-tiles .k{font-size:12px;font-weight:800;color:var(--tc)}.bz .bz-tiles .v{font-size:15px;color:var(--ts);margin-top:2px}.bz .bz-tiles .v b{font-size:18px;color:var(--tt)}',
'.bz .bz-bar{display:block;height:6px;border-radius:3px;background:#DDE1E6;margin-top:8px;overflow:hidden;width:100%}.bz .bz-bar>span{display:block;height:6px;background:var(--tb);border-radius:3px}',
'.bz .bz-pn{font-size:15px;color:var(--ts);margin:6px 2px 10px;line-height:1.6}.bz .ok{color:var(--tgr)}.bz .gap{color:var(--trd)}.bz .nw{color:var(--tpu)}',
'.bz .bz-cg{border-top:1px solid var(--tl);padding:10px 0 6px}.bz .bz-cg .gh{font-size:14px;font-weight:800;color:var(--ts);margin-bottom:4px}',
'.bz .bz-cr{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:6px 0;font-size:16px}.bz .bz-cr .n{color:var(--tt);min-width:0}',
'.bz .bz-cr .v{text-align:right;flex:none;max-width:60%}.bz .bz-cr .v b{color:var(--tt)}.bz .bz-cr .v s{color:var(--tc)}',
'.bz .bz-cr em{display:block;font-style:normal;font-size:12px;font-weight:800;margin-top:1px}.bz .bz-cr em.ok{color:var(--tgr)}.bz .bz-cr em.gap{color:var(--trd)}.bz .bz-cr em.nw{color:var(--tpu)}.bz .bz-cr em.add{color:var(--tc)}',
'.bz .bz-cr.chg{background:var(--tb2);border-radius:10px;padding:6px 10px;margin:2px -10px}',
'.bz .bz-pc .bz-say{margin-top:10px}',
'.bz .say::before,.bz .say::after{content:none}'
].join('\n');document.head.appendChild(st);})();
