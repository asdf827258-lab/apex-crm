/* 📂 우리 CRM 글을 불러 그리는 곳 — 한 곳 (판 X923 · X946)
   가이드북(db-guide.html)과 따라하기(db-guide-go.html)가 같이 씁니다 — 두 벌 두지 않습니다(5번).
   ★ 글은 앱 파일(apex-stage.js · ta-msg.js)에 있는 그대로 읽습니다. 이 파일에는 그리는 법만 있습니다.
   ★ 열쇠가 가리키는 글이 없으면 「앱에서 못 찾았어요 — 지어내지 않습니다」 라고 적습니다(1번).
   ★ 이름 · 날짜는 지어 넣지 않고 ○ 빈 칸으로 둡니다(1 · 3번).
   부르는 법 — DGCRM.render(['touch','AP','ap-after'])  → HTML 한 덩어리
               DGCRM.ok  → 앱 자료 파일을 읽었나                                                       */
(function(){
var S=window.APEX_STAGE||null, M=window.TA_MSG||null;
function E(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function B(x){return E(x).replace(/&lt;(\/?)b&gt;/g,'<$1b>').replace(/&lt;span&gt;|&lt;\/span&gt;/g,'')}
/* 자리표 — 이름 · 날짜는 지어 넣지 않고 빈 칸(○)으로 */
var PH={'나':'(제 소속 · 이름)','이름':'(제 이름)','서명':'(내 서명)','소개줄':'(내 소개 한 줄)','일시':'○월 ○일(○) ○시','장소':'○○','자리':'보장 점검','kw':'보장 점검'};
function fill(t){var x=String(t||'');try{if(S&&S.objFill)x=S.objFill(x,'','')}catch(e){}
  return x.replace(/\{([^}]+)\}/g,function(m,k){return PH[k]||'○○'}).replace(/\[고객\]/g,'○○○').replace(/\[나\]/g,'(제 이름)')}
function tx(lb,t){return '<div class="tx"><b class="lb">'+E(lb)+'</b>'+B(fill(t))+'<button class="cp" type="button">📋 복사</button></div>'}
function det(ch,t,inner){return '<details><summary><span class="kd">'+E(ch)+'</span>'+B(t)+'</summary><div class="bd">'+inner+'</div></details>'}
var miss=function(w){return '<div class="miss">「'+E(w)+'」 을 앱에서 못 찾았어요 — 지어내지 않습니다.</div>'};
var R={
 stage:function(st){var m=S&&S.of?S.of(st):null;if(!m||!m.aim)return miss('단계 '+st);
   return '<div class="aim"><span class="st">CRM '+E(st)+'</span>'+B(m.aim)+(m.way?'<span class="w">'+B(m.way)+'</span>':'')+(m.q&&m.q.length?'<span class="q">스스로 물어볼 것 — '+m.q.map(E).join(' · ')+'</span>':'')+'</div>'},
 appt:function(k){var a=null;(S&&S.appt||[]).forEach(function(x){if(x.k===k)a=x});if(!a)return miss('약속 문자 '+k);
   return det('약속 문자',a.t,tx(a.t,a.text))},
 msg:function(k){var m=null;(M&&M.MSG||[]).forEach(function(x){if(x.k===k)m=x});if(!m)return miss('TA 문자 '+k);
   var t='';try{t=M.textFor(k,{},'kakao')}catch(e){}if(!t)return miss('TA 문자 '+k);
   return det('TA 문자',m.t,(m.note?'<p>'+B(m.note)+'</p>':'')+tx(m.t,t))},
 touch:function(g,k){var L=(S&&S.touch&&S.touch[g])||[],o=null;L.forEach(function(x){if(x.k===k)o=x});if(!o)return miss('터치 '+g+' · '+k);
   var h=(o.when?'<p><b>언제</b> — '+B(o.when)+'</p>':'')+(o.how?'<p><b>어떻게</b> — '+B(o.how)+'</p>':'');
   (o.msg||[]).forEach(function(m){h+=tx(m.ch+' · '+m.t,m.text)});
   if(o.call&&o.call.length)h+='<div class="cl">'+o.call.map(function(c){return '<i>📞 '+E(c.t)+'</i><span>'+B(fill(c.say))+'</span>'+(c.tip?'<small>'+B(c.tip)+'</small>':'')}).join('')+'</div>';
   return det('터치 · '+(o.ch||g),o.t,h)},
 say:function(k){var o=S&&S.say&&S.say[k];if(!o)return miss('대본 '+k);
   return det('그대로 말할 것',o.t,tx('이렇게 말해요',o.say)+(o.next?'<p><b>그다음</b> — '+B(fill(o.next))+'</p>':'')+(o.avoid?'<p class="no">🚫 '+B(o.avoid)+'</p>':'')+(o.stop?'<p><b>멈출 때</b> — '+B(o.stop)+'</p>':''))},
 pdel:function(){var L=S&&S.pdel||[];if(!L.length)return miss('증권 전달 차례');
   return det('증권 전달','증권 전달 자리 — 말하는 차례 '+L.length+'걸음',L.map(function(p){return '<p><b>'+E(p.n)+'. '+B(p.t)+'</b></p>'+(p.why?'<p>'+B(p.why)+'</p>':'')+(p.say?tx('이렇게 말해요',p.say):'')+(p.no?'<p class="no">🚫 '+B(p.no)+'</p>':'')}).join(''))}
};
window.DGCRM={ok:!!(S&&M),miss:miss,
 render:function(it){try{return R[it[0]].apply(null,it.slice(1))}catch(e){return miss(it.join(' '))}},
 text:function(box){var c=box.cloneNode(true);var r=c.querySelectorAll('.lb,.cp');for(var i=0;i<r.length;i++)r[i].parentNode.removeChild(r[i]);return c.textContent.replace(/^\s+|\s+$/g,'')}};
})();
