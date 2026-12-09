/* 🎓 재무 마스터 아카데미 — 발표 덱 엔진 (판 X798 · 같이 쓰는 몸)
   부자 고민 계산 덱 · 연금 → 변액 클로징 덱이 이 한 벌을 씁니다 — 넘기기 · 왼쪽 띠 · 발표자 보기(다음 장) · 대본 · 목차 · 🧠 논리 · 옷 · 인쇄 (CLAUDE.md 5번).
   덱마다 다른 것은 window.DECK 하나 — {parts:[띠 이름], brand:'덱 이름', chan:'창 사이 통로', win:'발표자 창 이름', calcIds:[계산 칸 id], run:계산 함수}
   한 걸음씩 계산기([data-sc] · finacad-core.js 의 STEP)는 엔진이 스스로 찾아 같이 돌리고 두 창이 같이 봅니다. 서버 0 · 저장 0. */
var DECK_CHROME="<div id=\"noteBox\"><\/div>\n<div id=\"toc\"><div class=\"grid\" id=\"tocGrid\"><\/div><\/div>\n<div id=\"pv\">\n  <div id=\"pvCurW\"><div class=\"lab\">지금 장<\/div><div class=\"box\" id=\"pvCur\"><\/div><\/div>\n  <div><div class=\"lab\">다음 장<\/div><div class=\"box\" id=\"pvNext\"><\/div><\/div>\n  <div style=\"display:flex;flex-direction:column;min-height:0\"><div id=\"pvClock\">0:00<small id=\"pvPlan\"><\/small><\/div><div id=\"pvNotes\"><\/div><\/div>\n<\/div>\n<div id=\"prog\"><\/div>\n<div id=\"lgBox\"><div class=\"lgin\"><div class=\"lghd\"><b id=\"lgTtl\">왜 이렇게 되나<\/b><span class=\"lgtabs\"><button data-lg=\"here\" class=\"on\">이 장<\/button><button data-lg=\"map\">논리 지도<\/button><button data-lg=\"all\">전부<\/button><\/span><button class=\"lgx\" id=\"lgClose\" aria-label=\"닫기\">✕<\/button><\/div><div id=\"lgBody\"><\/div><\/div><\/div>\n<div id=\"bar\">\n  <button id=\"bPrev\" aria-label=\"이전\">◀<\/button>\n  <span class=\"pg\" id=\"pg\">1 / 1<\/span>\n  <button id=\"bNext\" class=\"pri\" aria-label=\"다음\">다음 ▶<\/button>\n  <span class=\"ttl\" id=\"ttl\"><\/span>\n  <button id=\"bToc\">목차<\/button>\n  <button id=\"bNote\">대본<\/button>\n  <button id=\"bPv\">발표자 보기<\/button>\n  <button id=\"bLogic\">🧠 논리<\/button>\n  <button id=\"bPrint\">인쇄<\/button>\n  <span id=\"skBox\"><\/span>\n<\/div>";
(function(){
  var CFG=window.DECK||{};
  /* ── 띠 · 대본 · 목차 · 발표자 보기 · 논리 칸 — 덱 html 에는 장만 두고 틀은 여기서 한 번 세웁니다 ── */
  if(!document.getElementById('bar')){var w=document.createElement('div');w.innerHTML=DECK_CHROME;while(w.firstChild)document.body.appendChild(w.firstChild);}
  var S=[].slice.call(document.querySelectorAll('#deck > .s'));
  var deck=document.getElementById('deck'), cur=0;

  /* ── 장마다 왼쪽 띠 (아카데미 사이드 목차) — 「지금 어느 부분인가」는 data-part 한 곳만 압니다 ── */
  var PARTS=CFG.parts||[];
  /* 판 X800 — CFG.rail===false 면 PPT 처럼 왼쪽 띠 없이 장 전체를 씁니다. 지금 어느 갈래인가는 아래 가는 띠에 */
  var NORAIL=CFG.rail===false;if(NORAIL)document.documentElement.classList.add('norail');
  S.forEach(function(s,i){var p=s.getAttribute('data-part'),r=document.createElement('div');
    if(NORAIL){r.className='ppf';r.innerHTML='<b>'+(p||'')+'</b><span>'+(CFG.brand||'')+'</span>'+(s.getAttribute('data-logic')?'<a class="lgo" data-lgo="1">🧠 왜 그런가 · L</a>':'')+
      '<em>'+(i+1)+' / '+S.length+'</em><i style="width:'+((i+1)/S.length*100).toFixed(1)+'%"></i>';s.appendChild(r);return;}
    r.className='rail';
    r.innerHTML='<div class="br"><b>재무 마스터 아카데미</b><span>'+(CFG.brand||'')+'</span></div>'+
      PARTS.map(function(x,j){return '<a class="'+(x===p?'on':'')+'"><i>'+(j?'L'+j:'·')+'</i>'+x+'</a>';}).join('')+
      (s.getAttribute('data-logic')?'<a class="lgo" data-lgo="1">🧠 왜 그런가 · L</a>':'')+
      '<div class="pgx">'+(i+1)+' / '+S.length+'<div class="bar"><i style="width:'+((i+1)/S.length*100).toFixed(1)+'%"></i></div></div>';
    s.insertBefore(r,s.firstChild);});

  /* ── 그림 · 아이콘 ── */
  /* 판 X798 — 한 걸음씩 계산기 · NP 표의 글 · 약관 문구도 finacad-core.js 한 곳에서 (덱에 숫자를 옮겨 적지 않음) */
  [].forEach.call(document.querySelectorAll('[data-step]'),function(el){var k=el.getAttribute('data-step');if(typeof STEP!=='undefined'&&STEP[k])el.innerHTML=scHTML(k,'d'+k);});
  [].forEach.call(document.querySelectorAll('[data-px]'),function(el){var v=typeof pxTok==='function'?pxTok(el.getAttribute('data-px')):null;if(v!=null)el.innerHTML=v;});
  [].forEach.call(document.querySelectorAll('[data-npt]'),function(el){var v=typeof npTok==='function'?npTok(el.getAttribute('data-npt')):null;if(v!=null)el.innerHTML=v;});
  [].forEach.call(document.querySelectorAll('[data-clause]'),function(el){if(typeof npClause==='function')el.innerHTML=npClause();});
  [].forEach.call(document.querySelectorAll('[data-fig]'),function(el){el.innerHTML=FIGS[el.getAttribute('data-fig')]||'';});
  [].forEach.call(document.querySelectorAll('img[data-ic]'),function(im){var k=im.getAttribute('data-ic');if(I[k])im.src=I[k];else im.style.display='none';});

  /* ── 계산 — 덱의 계산 함수(CFG.run) + 한 걸음씩 계산기([data-sc]) · 숫자는 이 화면 안에서만 ── */
  var SC=[].slice.call(deck.querySelectorAll('[data-sc]')).map(function(w){return [w.getAttribute('data-sc'),w.getAttribute('data-px')];});
  var CALC_IDS=(CFG.calcIds||[]).slice();SC.forEach(function(p){STEP[p[0]].ins.forEach(function(n){CALC_IDS.push(p[1]+'_'+n.id);});});
  function runAll(){if(CFG.run)CFG.run();SC.forEach(function(p){scRun(p[0],p[1]);});}

  /* ── 넘기기 · 발표자 보기 (정석 덱과 같은 엔진) · 계산 칸 값도 두 창이 같이 봅니다 ── */
  var rv=0;
  function steps(i){var m=0;[].forEach.call(S[i].querySelectorAll('[data-r]'),function(e){m=Math.max(m,+e.getAttribute('data-r')||0);});return m;}
  function paintR(i,n){[].forEach.call(S[i].querySelectorAll('[data-r]'),function(e){e.classList.toggle('shown',(+e.getAttribute('data-r'))<=n);});}
  var tocG=document.getElementById('tocGrid');
  S.forEach(function(s,i){var a=document.createElement('a');a.href='#'+(i+1);
    var h=s.querySelector('h1,h2');a.innerHTML='<span>'+(i+1)+' · '+(s.getAttribute('data-part')||'')+'</span>'+(h?h.textContent:'');
    a.onclick=function(e){e.preventDefault();show(i);toc(false);};tocG.appendChild(a);});
  var bc=('BroadcastChannel' in window)?new BroadcastChannel(CFG.chan||'apex-deck'):null, isPv=/[?&]presenter/.test(location.search);
  function vals(){var o={};CALC_IDS.forEach(function(id){var e=document.getElementById(id);if(e)o[id]=e.value;});return o;}
  function show(i,silent,r){
    cur=Math.max(0,Math.min(S.length-1,i));rv=r==null?0:r;
    S.forEach(function(s,j){s.classList.toggle('on',j===cur);});paintR(cur,rv);
    document.getElementById('pg').textContent=(cur+1)+' / '+S.length;
    var h=S[cur].querySelector('h1,h2');document.getElementById('ttl').textContent=(S[cur].getAttribute('data-part')||'')+' · '+(h?h.textContent:'');
    document.getElementById('prog').style.width=((cur+1)/S.length*100)+'%';
    var n=S[cur].querySelector('.note');document.getElementById('noteBox').innerHTML=n?n.innerHTML:'';
    if(history.replaceState)history.replaceState(null,'','#'+(cur+1));
    if(isPv)pv();
    if(bc&&!silent)bc.postMessage({i:cur,r:rv});
  }
  function next(){if(rv<steps(cur)){rv++;paintR(cur,rv);if(isPv)pv();if(bc)bc.postMessage({i:cur,r:rv});}else show(cur+1);}
  /* ── 논리 · 근거 — 판 X797 · 「🧠 논리」 · L 키 · 띠의 「왜 그런가」. 카드는 finacad-core.js 의 LOGIC 한 표 (5번) ── */
  var lgTab='here';
  function lgPaint(){var ids=(S[cur].getAttribute('data-logic')||'').split(' ').filter(Boolean),b=document.getElementById('lgBody'),h='';
    if(lgTab==='here'&&!ids.length)lgTab='map';
    [].forEach.call(document.querySelectorAll('[data-lg]'),function(x){x.classList.toggle('on',x.getAttribute('data-lg')===lgTab);});
    if(lgTab==='here')h=ids.map(function(id){var L=lgById(id);return L?logicCard(L):'';}).join('');
    else if(lgTab==='map')h='<div class="lgc"><div class="lgk">🧠 논리 지도</div><h4 class="lgq">돈 한 줄기가 고지서가 되기까지</h4><div class="lgmap">'+(FIGS.logicMap||'')+'</div><div class="lgone">먼저 <b>「소득인가?」</b> 를 묻습니다. 비과세는 첫 물음에서 「아니오」 라 뒤의 문이 모두 닫힙니다(요건 충족 시).</div></div>';
    else h=LOGIC.map(logicCard).join('');
    b.innerHTML=h+logicFoot();document.getElementById('lgTtl').textContent=(cur+1)+'장 · 왜 이렇게 되나';b.parentNode.scrollTop=0;}
  function lgOpen(on){var x=document.getElementById('lgBox');if(on==null)on=!x.classList.contains('on');if(on){lgTab='here';lgPaint();}x.classList.toggle('on',on);}
  document.getElementById('bLogic').onclick=function(){lgOpen();};
  document.getElementById('lgClose').onclick=function(){lgOpen(false);};
  [].forEach.call(document.querySelectorAll('[data-lg]'),function(x){x.onclick=function(){lgTab=x.getAttribute('data-lg');lgPaint();};});
  deck.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-lgo]'))lgOpen(true);});
  /* ── 옷 — 점 셋 · T 키 · 발표자 창과 같이 바뀝니다 (판 X796) ── */
  var skRx=false;document.getElementById('skBox').innerHTML=skinPicker();skinSet(skinNow(),true);
  window.onSkin=function(k){if(bc&&!skRx)bc.postMessage({skin:k});if(isPv)pv();};
  if(bc)bc.onmessage=function(e){var d=e.data;if(!d)return;
    if(d.skin){skRx=true;skinSet(d.skin);skRx=false;return;}
    if(d.v){Object.keys(d.v).forEach(function(id){var el=document.getElementById(id);if(el&&el.value!==d.v[id])el.value=d.v[id];});runAll();if(isPv)pv();return;}
    if(typeof d.i==='number'&&(d.i!==cur||d.r!==rv))show(d.i,true,d.r||0);};
  function fit(){var st=document.getElementById('stage'),k=Math.min(st.clientWidth/1300,st.clientHeight/740);deck.style.transform='scale('+k+')';}
  function clone(box,i,all){box.innerHTML='';if(i>=S.length){box.innerHTML='<div style="color:#B0B8C1;padding:20px;font-weight:800">끝</div>';return;}
    var c=S[i].cloneNode(true);c.classList.add('on');
    [].forEach.call(S[i].querySelectorAll('input,select'),function(e,j){var t=c.querySelectorAll('input,select')[j];if(t)t.value=e.value;});
    [].forEach.call(c.querySelectorAll('[id]'),function(e){e.removeAttribute('id');});
    [].forEach.call(c.querySelectorAll('input,select'),function(e){e.disabled=true;});
    [].forEach.call(c.querySelectorAll('[data-r]'),function(e){e.classList.toggle('shown',all||(+e.getAttribute('data-r'))<=rv);});
    box.appendChild(c);var k=box.clientWidth/1280;c.style.transform='scale('+k+')';box.style.height=(720*k)+'px';}
  var t0=Date.now();
  function pv(){clone(document.getElementById('pvCur'),cur,false);clone(document.getElementById('pvNext'),cur+1,true);
    var n=S[cur].querySelector('.note');document.getElementById('pvNotes').innerHTML=n?n.innerHTML:'(대본 없음)';
    var left=steps(cur)-rv,m=n&&n.textContent.match(/\[(\d+:\d+)/);document.getElementById('pvPlan').textContent=(m?'계획 '+m[1]:'')+(left>0?' · 드러낼 칸 '+left:'');}
  if(isPv){document.body.classList.add('pv');setInterval(function(){var s=Math.floor((Date.now()-t0)/1000);document.getElementById('pvClock').firstChild.nodeValue=Math.floor(s/60)+':'+('0'+s%60).slice(-2);},1000);}
  function toc(on){document.getElementById('toc').classList.toggle('on',on);}
  CALC_IDS.forEach(function(id){var e=document.getElementById(id);if(!e)return;
    function on(){runAll();if(bc)bc.postMessage({v:vals()});}
    e.addEventListener('input',on);e.addEventListener('change',on);
    e.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key==='Escape'){ev.preventDefault();e.blur();}});});
  document.getElementById('bPrev').onclick=function(){show(cur-1);};
  document.getElementById('bNext').onclick=next;
  document.getElementById('bToc').onclick=function(){toc(!document.getElementById('toc').classList.contains('on'));};
  document.getElementById('bNote').onclick=function(){document.getElementById('noteBox').classList.toggle('on');};
  document.getElementById('bPv').onclick=function(){window.open(location.pathname+'?presenter#'+(cur+1),CFG.win||'apexDeckPv','width=1400,height=860');};
  document.getElementById('bPrint').onclick=function(){window.print();};
  document.addEventListener('keydown',function(e){var k=e.key,tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='SELECT')return;
    if(k==='ArrowRight'||k===' '||k==='PageDown'){e.preventDefault();next();}
    else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();show(cur-1);}
    else if(k==='Home')show(0);else if(k==='End')show(S.length-1);
    else if(k==='n'||k==='N')document.getElementById('noteBox').classList.toggle('on');
    else if(k==='g'||k==='G')document.getElementById('bToc').click();
    else if(k==='p'||k==='P')document.getElementById('bPv').click();
    else if(k==='t'||k==='T')skinNext();
    else if(k==='l'||k==='L')lgOpen();
    else if(k==='Escape'){toc(false);lgOpen(false);}});
  var tx=null;document.getElementById('stage').addEventListener('touchstart',function(e){if(e.target.closest&&e.target.closest('.calc,.scw'))return;tx=e.touches[0].clientX;},{passive:true});
  document.getElementById('stage').addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50){if(d<0)next();else show(cur-1);}tx=null;});
  window.addEventListener('resize',function(){fit();if(isPv)pv();});
  window.addEventListener('beforeprint',function(){S.forEach(function(s,i){paintR(i,99);});});
  window.addEventListener('afterprint',function(){S.forEach(function(s,i){paintR(i,i===cur?rv:0);});});
  window.addEventListener('hashchange',function(){var n=(parseInt(location.hash.slice(1),10)||1)-1;if(n!==cur)show(n);});
  runAll();fit();show((parseInt(location.hash.slice(1),10)||1)-1,true);
})();
