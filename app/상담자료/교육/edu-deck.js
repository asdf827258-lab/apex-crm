/* 교육 덱 공통 넘기기 — edu-deck.js (판 X1074 · X1075 · X1076)
   ← → · 스페이스 · 클릭 · 밀기 · #3 으로 바로 가기 · P 인쇄.
   ★ 클릭 애니메이션(한 장 안에서 조각조각 나오기)은 넣지 않는다 —
     발표자 보기에서 다음 장 미리보기가 막힌다. 한 번 누르면 한 장이다. */
(function(){
  'use strict';
  var deck=document.querySelector('.deck'); if(!deck) return;
  var ss=[].slice.call(deck.querySelectorAll('.s')), i=0, n=ss.length;
  ss.forEach(function(s,k){
    var p=document.createElement('div'); p.className='pg'; p.textContent=(k+1)+' / '+n; s.appendChild(p);
    if(!s.classList.contains('cover')){var b=document.createElement('div');b.className='brand';var bn=document.createElement('b');bn.textContent=deck.getAttribute('data-name')||'';b.appendChild(bn);b.appendChild(document.createTextNode(' · APEX YUN PRO 교육'));s.appendChild(b);}
  });
  /* 세 갈래 띠 — 덱에 data-parts="병원비,돌봄,실수" 가 있으면, data-part 가 달린 장마다 지금 갈래를 밝힌다 */
  var parts=(deck.getAttribute('data-parts')||'').split(',').filter(Boolean);
  if(parts.length) ss.forEach(function(s){
    var k=+s.getAttribute('data-part'); if(!k) return;
    var d=document.createElement('div'); d.className='parts';
    parts.forEach(function(t,j){var e=document.createElement('span');e.textContent=(j+1)+' '+t;if(j+1===k)e.className='on';d.appendChild(e);});
    s.appendChild(d);
  });
  var bar=document.createElement('div'); bar.className='bar'; document.body.appendChild(bar);
  var nav=document.createElement('div'); nav.className='nav';
  nav.innerHTML='<button data-k="-1">◀ 이전</button><button data-k="1">다음 ▶</button><button data-k="p">🖨 인쇄</button>';
  document.body.appendChild(nav);
  function show(k){
    i=Math.max(0,Math.min(n-1,k));
    ss.forEach(function(s,j){s.classList.toggle('on',j===i);});
    bar.style.width=((i+1)/n*100)+'%';
    if(history.replaceState) history.replaceState(null,'','#'+(i+1));
  }
  function fit(){
    var sc=Math.min(window.innerWidth/1280,window.innerHeight/720);
    deck.style.transform='scale('+sc+')';
  }
  nav.addEventListener('click',function(e){
    var k=e.target.getAttribute('data-k'); if(!k) return; e.stopPropagation();
    if(k==='p') window.print(); else show(i+(+k));
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();show(i+1);}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();show(i-1);}
    else if(e.key==='Home') show(0); else if(e.key==='End') show(n-1);
    else if(e.key==='p'||e.key==='P') window.print();
  });
  /* 퀴즈 — 「정답 보기」 를 누르면 그 줄만 열린다. 넘기기로 번지지 않게 막는다 */
  deck.addEventListener('click',function(e){
    var q=e.target.closest('.qz button'); if(!q) return;
    e.stopPropagation(); q.parentNode.classList.add('open');
  });
  document.querySelector('.stage').addEventListener('click',function(e){
    if(e.target.closest('a,.qz')) return;
    show(i+(e.clientX<window.innerWidth*0.3?-1:1));
  });
  var x0=null;
  document.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
  document.addEventListener('touchend',function(e){
    if(x0===null) return; var dx=e.changedTouches[0].clientX-x0; x0=null;
    if(Math.abs(dx)>50) show(i+(dx<0?1:-1));
  });
  window.addEventListener('resize',fit); fit();
  show((parseInt((location.hash||'').slice(1),10)||1)-1);
})();
