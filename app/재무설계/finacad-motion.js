/* 🟣 재무 마스터 아카데미 — 장에 들어올 때 움직임 (같이 쓰는 한 벌 · finacad-deck.js 다음에 부릅니다)
   지키는 자: scripts/check-rate50.js [9] */
/* 판 X1068 — 그림 번호 · 장에 들어올 때 움직임. 넘기기는 finacad-deck.js 한 곳 그대로 — 여기서는 「장이 켜졌다」 만 보고 덧칠합니다.
   ⚠ 장(#deck 바로 아래 .s)만 지켜봅니다 — classList.remove 는 없는 이름에도 속성을 다시 써서, 아래 칸까지 보면 제 꼬리를 무는 고리가 됩니다.
   움직임은 Web Animations(fill:backwards)라 끝나면 원래 모습 그대로 — 발표자 창의 미리보기 · 인쇄 · 점검이 보는 글은 안 바뀝니다. */
(function(){
  var H=document.documentElement,S=[].slice.call(document.querySelectorAll('#deck > .s')),n=0;
  S.forEach(function(s){[].forEach.call(s.querySelectorAll('.vis'),function(v){n++;var w=v.nextElementSibling;v.setAttribute('data-fn',n);if(w&&w.classList.contains('how'))w.setAttribute('data-fn',n);});
    [].forEach.call(s.querySelectorAll('.m'),function(m){[].forEach.call(m.children,function(c,i){c.style.setProperty('--i',Math.min(i,8));});});
    [].forEach.call(s.querySelectorAll('.card'),function(c,j){c.style.setProperty('--j',j%6);});});
  if(/[?&]presenter/.test(location.search)||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)||!Element.prototype.animate){H.classList.add('still');return;}
  var keep=[];
  function count(el,d){if(el.children.length)return;var t=el.textContent,m=t.match(/([+−-]?)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/);if(!m)return;
    var whole=m[2].replace(/,/g,''),dec=m[3]||'';if(!dec&&/^(19|20)\d\d$/.test(whole))return;
    var v=parseFloat(whole+dec),pre=t.slice(0,m.index)+m[1],post=t.slice(m.index+m[0].length),dp=dec?dec.length-1:0,com=/,/.test(m[2]),t0=null;
    function fmt(x){var r=x.toFixed(dp);if(com){var q=r.split('.');q[0]=q[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');r=q.join('.');}return r;}
    keep.push([el,t]);
    function f(ts){if(t0===null)t0=ts+d;var k=Math.min(1,Math.max(0,(ts-t0)/1100));k=1-Math.pow(1-k,3);el.textContent=k<1?pre+fmt(v*k)+post:t;if(k<1)requestAnimationFrame(f);}
    requestAnimationFrame(f);}
  function play(s){
    s.classList.add('go');
    [].forEach.call(s.querySelectorAll('.vis svg'),function(svg){var vb=(svg.getAttribute('viewBox')||'0 0 1000 1000').split(/[ ,]+/).map(Number),W=vb[2],Hh=vb[3],k=0,j=0;
      [].forEach.call(svg.querySelectorAll('path,polyline,line'),function(e){var f=(e.getAttribute('fill')||'').toLowerCase(),st=e.getAttribute('stroke'),L;
        if(!st||st==='none'||(f&&f!=='none'&&e.tagName!=='line'))return;try{L=e.getTotalLength();}catch(x){return;}if(!L||L<40)return;
        e.animate([{strokeDasharray:L+' '+L,strokeDashoffset:L},{strokeDasharray:L+' '+L,strokeDashoffset:0}],{duration:1300,delay:300+(k++%8)*120,easing:'cubic-bezier(.3,.6,.2,1)',fill:'backwards'});});
      [].forEach.call(svg.querySelectorAll('rect'),function(e){var w=+e.getAttribute('width')||0,h=+e.getAttribute('height')||0;if(!w||!h||w>W*.7||h>Hh*.7)return;
        var hor=w>h*1.6;e.style.transformBox='fill-box';e.style.transformOrigin=hor?'left center':'center bottom';
        e.animate([{transform:hor?'scaleX(0)':'scaleY(0)'},{transform:'none'}],{duration:900,delay:250+(j++%14)*60,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});});
      [].forEach.call(svg.querySelectorAll('text,circle'),function(e,i){e.animate([{opacity:0},{opacity:1}],{duration:500,delay:700+(i%20)*25,fill:'backwards'});});});
    [].forEach.call(s.querySelectorAll('.card p'),function(el){if(parseFloat(getComputedStyle(el).fontSize)>=28)count(el,350);});}
  var mo=new MutationObserver(function(ms){ms.forEach(function(x){var s=x.target,on=s.classList.contains('on'),go=s.classList.contains('go');
    if(on&&!go)play(s);else if(!on&&go)s.classList.remove('go');});});
  S.forEach(function(s){mo.observe(s,{attributes:true,attributeFilter:['class']});if(s.classList.contains('on'))play(s);});
  window.addEventListener('beforeprint',function(){keep.forEach(function(p){p[0].textContent=p[1];});});
})();
