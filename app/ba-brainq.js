/* ══ 🧠 윤시현의 두뇌 — 쉬운판 (판 X630) ═══════════════════════════════════
   사장님 말씀 (2026-11-19) 「윤시현의 두뇌도 그렇고, 단어들 전체적으로 쉽게 재구성하고 쉽게 사용할수 있도록」 →
   목업 ④ 두뇌 쉬운판 → (11-20) 「응 차례대로 진행해」.

   지금 두뇌는 다섯 구역(바로 걸리는 말 · 여는 말 · 상담 흐름 · 병원비 공부방 · 그 밖의 비유)이라 상담 중에 찾기 어렵다.
   쉬운판은 <b>고객이 한 말을 누르면 세 칸만</b>: 🖼 한 줄 그림 · 💬 이렇게 말하세요 · 🔁 또 물으면(주고받기).
   ★ 글은 BRAIN_DOC 그대로 — 한 글자도 새로 안 쓴다(fig · back · rp · ex · so). 묶음 이름 셋만 새로.
   ★ 「이 고객에게 바로 걸리는 말」(brainPick().hot)은 목록에 🎯 로 표시하고, 그 고객 숫자 줄(you · why)을 맨 위에.
   ★ 「📚 전체 두뇌」 로 예전 다섯 구역이 그대로 열린다(여는 말 · 상담 흐름 · 병원비 공부방은 거기에).
   ba.html 은 brainHtml 맨 앞 한 줄 · 전체판 머리 단추 하나 · script 한 줄. 이름은 bz* · CSS 는 .bz 안.            */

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
function bzBody(){
  var H=bzHot(),cur=bzCur(H),d=BRAIN_DOC[cur]||BRAIN_DOC[0],G=bzOrder();
  var l='<div class="bz-l"><b class="bz-lh">고객이 이렇게 말하면</b><p class="bz-ls">누르세요 — 옆에 답이 나옵니다'+(Object.keys(H).length?' · 🎯 = 이 고객에게 바로 걸리는 말':'')+'</p>'+
    G.map(function(g){return '<div class="bz-g">'+g[0]+'</div>'+g[1].map(function(i){var x=BRAIN_DOC[i];
      return '<button class="bz-q'+(i===cur?' on':'')+(H[i]?' hot':'')+'" onclick="bzPick('+i+')">'+(H[i]?'🎯 ':'')+x.ic+' '+esc(bzStrip(x.q))+'</button>';}).join('');}).join('')+'</div>';
  var hot=H[cur],rp=(d.rp||[]).map(function(t){return '<div class="bz-b c"><small>고객</small>'+t.c+'</div><div class="bz-b m"><small>나</small>'+t.m+'</div>';}).join('');
  var a='<div class="bz-a" id="bzAns"><p class="bz-qq">'+d.ic+' '+d.q+'</p><p class="bz-tg">'+d.t+(d.tag?' · '+d.tag:'')+'</p>'+
    (hot&&(hot.you||hot.why)?'<div class="bz-box bz-you"><div class="l">🎯 이 고객에게</div><div class="t">'+(hot.you||'')+(hot.why?'<div class="why">'+hot.why+'</div>':'')+'</div></div>':'')+
    '<div class="bz-box bz-fig"><div class="l">🖼 한 줄 그림</div><div class="t">'+d.fig+'</div></div>'+
    '<div class="bz-box bz-say"><div class="l">💬 이렇게 말하세요</div><div class="t">'+d.back+'</div></div>'+
    (rp?'<div class="bz-box bz-rp"><div class="l">🔁 또 물으면 — 이렇게 주고받아요</div><div class="bz-chat">'+rp+'</div></div>':'')+
    '<details class="bz-more"><summary>＋ 왜 그런지 (설계사용 설명)</summary><div class="t">'+(d.ex||'')+(d.so?'<br><br>'+d.so:'')+'</div></details></div>';
  return l+a;
}
/* ══ 🗺 이분 RP 순서 (판 X632) ═══════════════════════════════════════════════
   사장님 말씀 (2026-11-29) 「이분의 보험 rp를 어떤 순서대로 하는지 고객의 상황에 맞게 말해주는 내용 시스템」 ·
   「연령대별」 · 「윤시현의 두뇌부터 전체적인 디테일한 재수정」.
   이 고객 상황으로 만든 순서는 이미 있었다 — 전체 두뇌 ③ 「상담 흐름」(flowCalc). 그런데 다섯 구역 셋째 칸이라 안 보였다.
   쉬운판 맨 앞으로 꺼내고, 두 가지를 보탠다:
     ① 연령대별 — 「○○대에 먼저 챙길 것」 은 ③ 제안 순위와 같은 셈(rankSuggest · 나이대 담보안). 새 숫자 없음.
     ② 이분 보험 하나씩 — 다 낸 것 → 그대로 → 일부 바꾸기 → 정리 → 새로 순서로, 계약마다 그 계약 담보로 한 줄.
        정리하는 계약에는 해지 불이익 ①② 를 심의 문구 그대로.
   말(say)은 flowCalc 가 이미 짓는 문장 그대로 — 여기서 새로 짓는 말은 계약 한 줄의 틀뿐. */
function bzTab(){return S.bzTab||((S.before.length||S.after.length)?'rp':'q');}
function bzTabSet(t){S.bzTab=t;save();render();window.scrollTo(0,0);}
function bzNm(k){return (typeof beNm==='function')?beNm(k):(SNAME[k]||NAME[k]||k);}
function bzTop(cov,n){var ks=[];STD.forEach(function(g){g.rows.forEach(function(r){var v=num((cov||{})[r.k]);if(v!==null&&v>0&&UNIT[r.k]!=='A')ks.push([r.k,v]);});});
  return ks.slice(0,n).map(function(x){return bzNm(x[0])+' '+amt(x[0],x[1]);});}
function bzPols(){
  var L=[];
  S.before.forEach(function(p){var a=p.act||'keep',c=payCalc(p,'before'),g=(c.done&&a!=='cancel')?0:({keep:1,endo:2,cancel:3})[a];L.push({p:p,a:a,g:g});});
  S.after.forEach(function(p){L.push({p:p,a:'new',g:4});});
  L.sort(function(x,y){return x.g-y.g;});
  return L.map(function(x){var p=x.p,nm='「'+esc((p.co?p.co+' ':'')+(p.nm||''))+'」',t,say,top;
    if(x.g===0){top=bzTop(p.cov,2);t='다 낸 보험 — 건드리지 않기';
      say=nm+'은 이미 다 내셨습니다. 앞으로 한 푼도 안 나가니 그대로 두시는 게 맞습니다'+(top.length?' — '+top.join(' · ')+'이 그대로 남습니다.':'.');}
    else if(x.a==='keep'){top=bzTop(p.cov,2);t='그대로 두는 보험';say=nm+'은 그대로 둡니다'+(top.length?' — '+top.join(' · ')+'이 들어 있는 계약입니다.':'.');}
    else if(x.a==='endo'){var ch=[],b=p.cov||{},a2=p.cov2||{},k;
      for(k in a2)if(num(a2[k])!==num(b[k]))ch.push(bzNm(k)+' '+(num(b[k])?amt(k,num(b[k])):'없음')+' → '+amt(k,num(a2[k])));
      for(k in b)if(num(a2[k])===null&&num(b[k]))ch.push(bzNm(k)+' 빠짐');
      t='일부 바꾸는 보험(배서)';say=nm+'은 계약은 그대로 두고 보장만 바꿉니다'+(ch.length?' — '+ch.slice(0,3).join(' · ')+'.':'.');}
    else if(x.a==='cancel'){top=bzTop(p.cov,2);t='정리하는 보험(해지)';
      say=nm+'은 정리합니다'+(top.length?' — 빠지는 것은 '+top.join(' · ')+'입니다. 같은 보장이 새 보험에 들어 있는지 같이 보시죠.':'.');}
    else{top=bzTop(p.cov,3);t='새로 드는 보험';say=nm+(top.length?' — '+top.join(' · ')+'을 채웁니다.':'.')+' 가입하고 처음 얼마 동안은 보장이 줄거나 안 될 수 있어 약관으로 같이 확인합니다.';}
    return {t:t,say:say,cx:x.a==='cancel'};});
}
function bzRp(){
  var f=flowCalc(),age=num(S.who.age),b=ageBand(),h='';
  var nB=S.before.length,nA=S.after.length,fam=(S.fam||[]).length;
  h+='<div class="bz-rph"><b>'+(age!==null?age+'세':'나이 안 적음')+(fam?' · 가족 '+fam+'명':'')+' · 지금 보험 '+nB+'건'+(nA?' · 새 제안 '+nA+'건':'')+'</b>'+
    '<span class="kind">'+esc(f.kind)+'</span><span class="tm">'+f.time+'</span><p>'+f.why+'</p></div>';
  var R=rankSuggest();
  h+='<div class="bz-box bz-age"><div class="l">👥 '+(b?esc(b.t)+' 기준 — 먼저 챙길 것':'연령대별 — 나이를 적으시면 그 나이대 기준으로 다시 매깁니다')+'</div>'+
    ((R.pick||[]).length?'<ol>'+R.pick.map(function(x){var r=x.rows[0];
      return '<li><b>'+esc(x.g.mid)+'</b> <small>'+esc(x.pr&&typeof agePriOf==='function'?agePriOf(x.pr.p).t:'')+'</small>'+
        (r?' — '+esc(bzNm(r.k))+' '+(r.have>0?'지금 '+amt(r.k,r.have):'지금 없음')+(r.t!==null?' · 기준 '+amt(r.k,r.t):''):'')+'</li>';}).join('')+'</ol>'
      :'<div class="t">기준만큼 다 채워져 있습니다 — 빈 묶음이 없습니다.</div>')+
    '<div class="src">기준 = ③ 「제안 순위」 와 같은 '+(b?'나이대 담보안(표준 금액 × 나이 배수)':'표준 금액 · 설계 순서')+'</div></div>';
  f.steps.forEach(function(st){
    h+='<div class="bz-step"><div class="sh"><span>'+st.n+'차</span><b>'+esc(st.t)+'</b><em>'+esc(st.sub)+'</em></div><ol>'+
      st.rows.map(function(r){return '<li><b>'+esc(r.t)+'</b>'+(r.say?'<div class="say">'+r.say+'</div>':'')+
        (r.if1?'<div class="if"><span>'+esc(r.if1)+'</span> '+r.if2+'</div>':'')+
        (r.show&&r.show!=='—'?'<div class="show">보여줄 화면 · '+esc(r.show)+'</div>':'')+'</li>';}).join('')+'</ol></div>';});
  var P=bzPols(),cx=P.some(function(x){return x.cx;});
  h+='<div class="bz-step bz-pols"><div class="sh"><span>🗂</span><b>이분 보험 — 이 순서로 하나씩</b><em>다 낸 것 → 그대로 → 일부 바꾸기 → 정리 → 새로</em></div><ol>'+
    P.map(function(x){return '<li><b>'+x.t+'</b><div class="say">'+x.say+'</div></li>';}).join('')+'</ol>'+
    (cx?'<div class="note w">정리하는 계약이 있으면 꼭 읽어 드리세요 — 보험계약자가 기존 보험계약을 해지하고 새로운 보험계약을 체결하는 과정에서<br>① 질병이력, 연령증가 등으로 가입이 거절되거나 보험료가 인상될 수 있습니다.<br>② 가입 상품에 따라 새로운 면책기간 적용 및 보장 제한 등 기타 불이익이 발생할 수 있습니다.</div>':'')+'</div>';
  if(f.care.length)h+='<div class="bz-box bz-care"><div class="l">⚠ 이 흐름에서 조심할 것</div><ul>'+f.care.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul></div>';
  return h;
}
function bzHtml(){
  var tb=bzTab();
  return '<div class="card bz"><h2>🧠 윤시현의 두뇌 — 쉬운판'+
    '<span class="r"><button class="mini" onclick="bzSet(\'full\')">📚 전체 두뇌 보기</button><button class="mini" onclick="closePanel()">닫기</button></span></h2>'+
    '<div class="bz-tabs"><button class="'+(tb==='rp'?'on':'')+'" onclick="bzTabSet(\'rp\')">🗺 이분 RP 순서</button>'+
      '<button class="'+(tb==='q'?'on':'')+'" onclick="bzTabSet(\'q\')">💬 고객이 이렇게 말하면</button></div>'+
    (tb==='rp'?'<p class="bz-lead">이 고객 나이 · 가족 · 지금 보험 · 바꿀 것으로 짠 <b>오늘 순서</b>입니다. 위에서부터 그대로 하시면 됩니다.</p><div id="bzRp">'+bzRp()+'</div>'
      :'<p class="bz-lead">고객이 한 말을 누르면 <b>세 칸만</b> 나옵니다 — 🖼 한 줄 그림 · 💬 이렇게 말하세요 · 🔁 또 물으면. '+
       '여는 말 · 상담 흐름 · 병원비 공부방은 「📚 전체 두뇌 보기」 에 그대로 있습니다.</p><div class="bz-w" id="bzWrap">'+bzBody()+'</div>')+'</div>';
}

(function(){var st=document.createElement('style');st.textContent=[
'.bz .bz-lead{font-size:var(--t4,15px);color:var(--gyd);margin:4px 0 12px}',
'.bz .bz-w{display:grid;grid-template-columns:320px minmax(0,1fr);gap:16px;align-items:start}',
'@media (max-width:820px){.bz .bz-w{grid-template-columns:1fr}}',
'.bz .bz-l{background:var(--bg);border-radius:14px;padding:12px}',
'.bz .bz-lh{font-size:var(--t4,15px)}.bz .bz-ls{font-size:13px;color:var(--gyd);margin:2px 0 6px}',
'.bz .bz-g{font-size:13px;font-weight:800;color:var(--gyd);margin:10px 2px 6px}',
'.bz .bz-q{display:block;width:100%;text-align:left;min-height:48px;border-radius:12px;border:1px solid var(--ln);background:#fff;font:inherit;font-size:var(--t4,15px);font-weight:700;color:var(--nv);padding:8px 12px;margin-bottom:6px;cursor:pointer;line-height:1.45}',
'.bz .bz-q.hot{border-color:var(--or)}.bz .bz-q.on{border-color:var(--blt);background:var(--bl2);color:var(--blt)}',
'.bz .bz-a{min-width:0}.bz .bz-qq{font-size:22px;font-weight:800;margin:4px 0 2px;line-height:1.4}.bz .bz-tg{font-size:13px;color:var(--gyd);margin:0 0 12px}',
'.bz .bz-box{border-radius:14px;padding:14px 16px;margin-bottom:10px;border:1px solid var(--ln)}',
'.bz .bz-box .l{font-size:13px;font-weight:800;color:var(--gyd);margin-bottom:6px}.bz .bz-box .t{font-size:17px;line-height:1.7}',
'.bz .bz-box.bz-fig{background:var(--bg)}.bz .bz-box.bz-fig .t{font-size:19px}',
'.bz .bz-box.bz-say{background:var(--bl2);border-color:var(--bl2)}.bz .bz-box.bz-say .l{color:var(--blt)}.bz .bz-box.bz-say .t{font-size:19px;font-weight:600}',
'.bz .bz-say b{color:var(--blt);font-weight:800}',
'.bz .bz-box.bz-you{background:var(--or2);border-color:var(--or2)}.bz .bz-box.bz-you .l{color:var(--or)}.bz .bz-box.bz-you .why{font-size:14px;color:var(--gyd);margin-top:4px}',
'.bz .bz-chat{display:flex;flex-direction:column;gap:8px}',
'.bz .bz-b{max-width:88%;border-radius:14px;padding:10px 12px;font-size:16px;line-height:1.6}.bz .bz-b small{display:block;font-size:13px;font-weight:800;color:var(--gyd)}',
'.bz .bz-b.c{background:var(--bg);align-self:flex-start}.bz .bz-b.m{background:var(--gr2);align-self:flex-end}',
'.bz .bz-more summary{cursor:pointer;font-weight:800;color:var(--blt);min-height:44px;display:flex;align-items:center}',
'.bz .bz-more .t{font-size:15px;line-height:1.7;color:var(--gyd);background:var(--bg);border-radius:12px;padding:12px}',
'.bz .bz-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 8px}.bz .bz-tabs button{min-height:44px;border-radius:12px;border:1px solid var(--ln);background:#fff;font:inherit;font-weight:800;font-size:var(--t4,15px);padding:0 16px;cursor:pointer;color:var(--gyd)}',
'.bz .bz-tabs button.on{background:var(--nv);color:#fff;border-color:var(--nv)}',
'.bz .bz-rph{background:var(--bl2);border-radius:14px;padding:12px 14px;margin-bottom:10px}.bz .bz-rph b{font-size:var(--t4,15px)}',
'.bz .bz-rph .kind{display:inline-block;margin-left:8px;background:var(--blt);color:#fff;border-radius:8px;padding:2px 9px;font-size:13px;font-weight:800}.bz .bz-rph .tm{margin-left:8px;font-size:13px;color:var(--gyd)}.bz .bz-rph p{margin:6px 0 0;font-size:var(--t5,14px);color:var(--gyd)}',
'.bz .bz-age ol{margin:4px 0 0;padding-left:20px;font-size:15px;line-height:1.7}.bz .bz-age small{color:var(--gyd);font-weight:700}.bz .bz-age .src{font-size:13px;color:var(--gyd);margin-top:4px}',
'.bz .bz-step{border:1px solid var(--ln);border-radius:14px;padding:12px 14px;margin-bottom:10px}.bz .bz-step .sh{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;margin-bottom:6px}',
'.bz .bz-step .sh span{background:var(--nv);color:#fff;border-radius:8px;padding:1px 8px;font-size:13px;font-weight:800}.bz .bz-step .sh b{font-size:var(--t3,16px)}.bz .bz-step .sh em{font-style:normal;font-size:13px;color:var(--gyd)}',
'.bz .bz-step ol{margin:0;padding-left:20px}.bz .bz-step li{margin:8px 0;font-size:15px}.bz .bz-step .say{background:var(--bl2);border-radius:10px;padding:8px 10px;margin-top:4px;font-size:16px;line-height:1.65}',
'.bz .bz-step .if{font-size:14px;color:var(--gyd);margin-top:4px}.bz .bz-step .if span{font-weight:800;color:var(--or)}.bz .bz-step .show{font-size:13px;color:var(--gyd);margin-top:3px}',
'.bz .bz-care ul{margin:4px 0 0;padding-left:20px;font-size:15px;line-height:1.7}'
].join('\n');document.head.appendChild(st);})();
