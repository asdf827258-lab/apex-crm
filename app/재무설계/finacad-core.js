/* 🧮 재무 마스터 아카데미 — 같이 쓰는 몸 (판 X745)
   교재(연금세금_아카데미.html)와 발표 덱(부자고민_계산덱.html)이 <b>이 한 파일</b>을 함께 부릅니다 —
   세율 · 보험료율(BASE) · 계산(crunch) · 그림(FIGS)이 두 벌이 되지 않게 (CLAUDE.md 5번).
   ★ 기준 금액 · 공제 금액 · 나이 · 개월 수는 적지 않습니다 (2번) · 그림은 모두 직접 그립니다 (9번).
   먼저 ../apex_report_icons.js 를 부른 뒤에 부릅니다. ES5 · 전역. 지키는 자: check-finacad · check-richdeck */
  var I=window.APEX_REPORT_ICONS||{};
  function hbars(el,title,rows,max,unit){
    var h=40+rows.length*54, w=640, x0=Math.max(150,Math.max.apply(null,rows.map(function(r){return r.k.length;}))*15+24), W=w-x0-150;
    var s='<svg viewBox="0 0 '+w+' '+h+'" width="100%"><text x="0" y="22" font-size="17" font-weight="800" fill="#333D4B">'+title+'</text>';
    rows.forEach(function(r,i){var y=40+i*54, bw=Math.max(6,Math.min(1,r.v/max)*W);
      s+='<text x="'+(x0-14)+'" y="'+(y+27)+'" text-anchor="end" font-size="17" font-weight="700" fill="#333D4B">'+r.k+'</text>'+
         '<rect x="'+x0+'" y="'+(y+6)+'" width="'+bw.toFixed(1)+'" height="32" rx="9" fill="'+(r.c||'#3182F6')+'"/>'+
         '<text x="'+(x0+bw+10).toFixed(1)+'" y="'+(y+29)+'" font-size="19" font-weight="800" fill="'+(r.t||'#191F28')+'">'+r.lab+'</text>';});
    el.innerHTML=s+'</svg>'+(unit?'<p class="hint" style="margin-top:4px">'+unit+'</p>':'');
  }
  function lineChart(el,o){
    var w=720,h=330,L=56,R=20,T=24,B=40,X=function(v){return L+(v-o.x0)/(o.x1-o.x0)*(w-L-R);},Y=function(v){return h-B-(v-o.y0)/(o.y1-o.y0)*(h-T-B);};
    var s='<svg viewBox="0 0 '+w+' '+h+'" width="100%">';
    o.yt.forEach(function(v){s+='<line x1="'+L+'" x2="'+(w-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#F2F4F6" stroke-width="2"/><text x="'+(L-8)+'" y="'+(Y(v)+5)+'" text-anchor="end" font-size="14" fill="#5F6B7A">'+v+(o.yu||'')+'</text>';});
    o.xt.forEach(function(v){s+='<text x="'+X(v)+'" y="'+(h-B+24)+'" text-anchor="middle" font-size="14" fill="#5F6B7A">'+v+(o.xu||'')+'</text>';});
    (o.areas||[]).forEach(function(a){s+='<path d="'+a.d(X,Y)+'" fill="'+a.c+'" opacity="'+(a.o||.35)+'"/>';});
    o.lines.forEach(function(l){var p=[];for(var x=o.x0;x<=o.x1+1e-9;x+=(l.step||1))p.push(X(x).toFixed(1)+','+Y(l.f(x)).toFixed(1));
      s+='<polyline points="'+p.join(' ')+'" fill="none" stroke="'+l.c+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"'+(l.dash?' stroke-dasharray="10 8"':'')+'/>';
      if(l.lab){var lx=l.lx||o.x1;s+='<text x="'+(X(lx)+(l.dx||-6))+'" y="'+(Y(l.f(lx))+(l.dy||-12))+'" text-anchor="'+(l.anc||'end')+'" font-size="17" font-weight="800" fill="'+(l.t||l.c)+'">'+l.lab+'</text>';}});
    (o.dots||[]).forEach(function(d){s+='<circle cx="'+X(d.x)+'" cy="'+Y(d.y)+'" r="6" fill="#fff" stroke="'+d.c+'" stroke-width="3"/>'+(d.lab?'<text x="'+(X(d.x)+(d.dx||0))+'" y="'+(Y(d.y)+(d.dy||-12))+'" text-anchor="middle" font-size="15" font-weight="800" fill="'+(d.t||d.c)+'">'+d.lab+'</text>':'');});
    el.innerHTML=s+'</svg>'+(o.foot?'<p class="hint" style="text-align:center">'+o.foot+'</p>':'');
  }
  /* ══ 그림 — 남의 사진 · 삽화를 쓰지 않고 전부 여기서 직접 그립니다 (CLAUDE.md 9번)
     숫자도 여기서 계산합니다 — 손으로 옮겨 적다 틀리지 않게. ══ */
  var C={blue:'#3182F6',blueT:'#1B64DA',blueL:'#E8F3FF',blue2:'#64A8FF',pos:'#03B26C',posT:'#037A50',posL:'#F0FAF6',pos2:'#6FD1A6',
    warn:'#FE9800',warnT:'#A35400',warnL:'#FFF3E0',neg:'#F04452',negT:'#D22030',negL:'#FFEEEE',gray:'#B0B8C1',gray2:'#D1D6DB',ink:'#191F28',ink2:'#333D4B',sub:'#4E5968',mute:'#5F6B7A',line:'#E5E8EB',bg:'#F2F4F6'};
  var FIGS={};function put(id,s){FIGS[id]=s;}
  function sv(w,h,inner){return '<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid meet">'+inner+'</svg>';}
  function svgW(w,h,inner){return sv(w,h,inner);}
  function T(x,y,t,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||18)+'" font-weight="'+(o.w||700)+'" fill="'+(o.c||C.ink)+'"'+(o.a?' text-anchor="'+o.a+'"':'')+'>'+t+'</text>';}
  function R(x,y,w,h,c,o){o=o||{};return '<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+Math.max(0,w).toFixed(1)+'" height="'+Math.max(0,h).toFixed(1)+'" rx="'+(o.rx==null?10:o.rx)+'" fill="'+c+'"'+(o.op?' opacity="'+o.op+'"':'')+(o.st?' stroke="'+o.st+'" stroke-width="'+(o.sw||3)+'"'+(o.da?' stroke-dasharray="'+o.da+'"':''):'')+'/>';}
  function ICO(k,x,y,s){return I[k]?'<image href="'+I[k]+'" x="'+(x-s/2)+'" y="'+(y-s/2)+'" width="'+s+'" height="'+s+'"/>':'';}
  function man(x,y,s,o){o=o||{};var c=o.c||C.blue,sk='#FFD3B0',hr=o.old?'#D1D6DB':(o.hr||'#333D4B'),pt=o.pt||'#333D4B';
    var g='<g transform="translate('+x+' '+y+') scale('+s+')">'+
      '<ellipse cx="0" cy="2" rx="30" ry="6" fill="#191F28" opacity=".07"/>'+
      '<rect x="-15" y="-46" width="12" height="46" rx="6" fill="'+pt+'"/><rect x="3" y="-46" width="12" height="46" rx="6" fill="'+pt+'"/>'+
      '<path d="M-24,-40 C-24,-78 -14,-84 0,-84 C14,-84 24,-78 24,-40 Z" fill="'+c+'"/>'+
      (o.tie?'<path d="M0,-82 L-4,-70 L0,-52 L4,-70 Z" fill="#fff" opacity=".85"/>':'')+
      (o.old?'<path d="M31,-56 L35,0" stroke="#8B6B4A" stroke-width="5" stroke-linecap="round"/><path d="M22,-57 Q30,-64 33,-55" stroke="#8B6B4A" stroke-width="5" fill="none" stroke-linecap="round"/>':'')+
      '<circle cx="0" cy="-102" r="17" fill="'+sk+'"/>'+
      (o.f?'<path d="M-19,-100 C-22,-127 22,-127 19,-100 L20,-82 L13,-84 L13,-104 C6,-113 -6,-113 -13,-104 L-13,-84 L-20,-82Z" fill="'+hr+'"/>'
          :'<path d="M-18,-104 C-18,-125 18,-125 18,-104 C12,-115 -6,-117 -18,-104Z" fill="'+hr+'"/>')+
      (o.bag?'<rect x="-34" y="-50" width="20" height="16" rx="3" fill="#8B6B4A"/>':'')+
      '</g>';return g;}
  function f1(v){return (Math.round(v*10)/10).toFixed(1);}
  function man0(v){return Math.round(v).toLocaleString();}
  function eok(m){m=Math.round(m);if(m<10000)return m.toLocaleString()+'만원';var e=Math.floor(m/10000),r=m%10000;return e+'억'+(r?' '+r.toLocaleString()+'만원':'원');}
  var HATCH='<defs><pattern id="hz" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#FFEEEE"/><line x1="0" y1="0" x2="0" y2="12" stroke="#F04452" stroke-width="4" opacity=".55"/></pattern></defs>';

  /* 표지 — 오르막길 위 네 사람(30 · 45 · 60 · 85세)과 쌓이는 연금 */
  (function(){var s='<circle cx="470" cy="96" r="62" fill="#FFE7A8"/><circle cx="470" cy="96" r="42" fill="#FFD66B"/>'+
      '<path d="M0,430 C170,420 290,300 560,190 L560,440 L0,440Z" fill="#E8F3FF"/><path d="M0,430 C170,420 290,300 560,190" fill="none" stroke="#3182F6" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>';
    var P=[[70,425,'30세',{c:C.blue,f:1}],[205,388,'45세',{c:C.pos,tie:1}],[335,318,'60세',{c:C.warn,hr:'#8B95A1'}],[470,248,'85세',{c:'#8B95A1',old:1}]];
    P.forEach(function(p,i){var h=26+i*30;s+=R(p[0]+30,p[1]-h,26,h,i===3?C.blue:C.blue2,{rx:6})+man(p[0],p[1],.85,p[3])+T(p[0]+10,p[1]+(i?28:-130),p[2],{s:17,w:800,c:C.sub,a:'middle'});});
    s+=T(530,300,'쌓이는 연금',{s:15,w:800,c:C.blueT,a:'end'});
    put('scCover',sv(560,440,s));})();

  /* 기대수명 자 — 0~100세 */
  function lifeRuler(id,rows,brackets){
    var w=1136,h=70+rows.length*96+50,x0=210,x1=1060,X=function(a){return x0+(x1-x0)*a/100;},s='';
    for(var a=0;a<=100;a+=10){s+='<line x1="'+X(a)+'" x2="'+X(a)+'" y1="40" y2="'+(h-46)+'" stroke="#E5E8EB" stroke-width="2"/>'+T(X(a),h-18,a+'세',{s:16,w:600,c:C.mute,a:'middle'});}
    s+='<line x1="'+X(65)+'" x2="'+X(65)+'" y1="28" y2="'+(h-46)+'" stroke="'+C.warn+'" stroke-width="3" stroke-dasharray="8 6"/>'+T(X(65),22,'65세 · 국민연금 받기 시작',{s:16,w:800,c:C.warnT,a:'middle'});
    rows.forEach(function(r,i){var y=60+i*96;var g=T(x0-18,y+38,r.k,{s:21,w:800,c:C.ink2,a:'end'})+(r.sub?T(x0-18,y+62,r.sub,{s:15,w:600,c:C.mute,a:'end'}):'')+
        R(x0,y+10,X(r.v)-x0,44,r.c,{rx:12})+man(X(r.v)+30,y+58,.42,{c:r.c,old:r.v>80})+T(X(r.v)+62,y+42,r.lab||f1(r.v)+'세',{s:26,w:800,c:r.t||r.c});
      s+=r.r?'<g data-r="'+r.r+'">'+g+'</g>':g;});
    (brackets||[]).forEach(function(b){var y=b.y,g='<path d="M'+X(b.a)+','+(y+8)+' L'+X(b.a)+','+y+' L'+X(b.b)+','+y+' L'+X(b.b)+','+(y+8)+'" fill="none" stroke="'+b.c+'" stroke-width="3"/>'+
        R((X(b.a)+X(b.b))/2-62,y-34,124,30,'#fff',{rx:15,st:b.c,sw:2})+T((X(b.a)+X(b.b))/2,y-13,b.lab,{s:17,w:800,c:b.c,a:'middle'});
      s+=b.r?'<g data-r="'+b.r+'">'+g+'</g>':g;});
    put(id,sv(w,h,s));}
  lifeRuler('scLife',[{k:'1970년생',v:62.3,c:C.gray,t:C.sub,r:1},{k:'2024년생',v:83.7,c:C.blue,t:C.blueT,r:2}],[{a:62.3,b:83.7,y:166,c:C.blueT,lab:'+'+f1(83.7-62.3)+'년',r:2}]);
  lifeRuler('scLife2',[{k:'통계 (2024년생)',v:83.7,c:C.gray,t:C.sub},{k:'보험사 · 남',sub:'경험생명표',v:86.3,c:C.blue,t:C.blueT},{k:'보험사 · 여',sub:'경험생명표',v:90.7,c:C.pos,t:C.posT}],
    [{a:65,b:86.3,y:166,c:C.blueT,lab:'약 '+Math.round(86.3-65)+'년',r:1},{a:65,b:90.7,y:262,c:C.posT,lab:'약 '+Math.round(90.7-65)+'년',r:1}]);

  /* 노인 열 명 — 빨간 사람 = 빈곤 (39.7% → 3.97명) */
  (function(){var rows=[{k:'한국',sub:'66세 이상',v:39.7,c:C.neg,t:C.negT},{k:'OECD 평균',sub:'66세 이상',v:14.8,c:C.blue,t:C.blueT},{k:'한국 75세 이상',sub:'초고령',v:54.0,c:C.neg,t:C.negT,r:1}];
    var s='',n=0;rows.forEach(function(r,i){var y=40+i*118,g=T(250,y+58,r.k,{s:22,w:800,c:C.ink2,a:'end'})+T(250,y+84,r.sub,{s:15,w:600,c:C.mute,a:'end'});
      for(var j=0;j<10;j++){var cx=300+j*64,fy=y+100,fr=Math.max(0,Math.min(1,r.v/10-j));
        g+=man(cx,fy,.62,{c:C.gray2,pt:C.gray,old:1,hr:'#D1D6DB'});
        if(fr>0){n++;g+='<clipPath id="cp'+n+'"><rect x="'+(cx-22)+'" y="'+(fy-90)+'" width="'+(44*fr).toFixed(1)+'" height="100"/></clipPath><g clip-path="url(#cp'+n+')">'+man(cx,fy,.62,{c:r.c,old:1})+'</g>';}}
      g+=T(960,y+76,r.v.toFixed(1)+'%',{s:40,w:800,c:r.t});s+=r.r?'<g data-r="'+r.r+'">'+g+'</g>':g;});
    put('scPoor',sv(1136,390,s));})();

  /* 굵은 가로 막대 */
  function bigBars(id,rows,max,o){o=o||{};var w=1136,rh=o.rh||84,h=20+rows.length*rh,x0=o.x0||300,W=w-x0-(o.right||260),s=o.defs||'';
    rows.forEach(function(r,i){var y=14+i*rh,g=T(x0-20,y+(r.sub?34:44),r.k,{s:22,w:800,c:C.ink2,a:'end'})+(r.sub?T(x0-20,y+60,r.sub,{s:15,w:600,c:C.mute,a:'end'}):'');
      var x=x0;(r.segs||[{v:r.v,c:r.c}]).forEach(function(sg){var bw=W*sg.v/max;g+=R(x,y+12,bw,48,sg.c,{rx:12,st:sg.st,sw:3,da:sg.da});if(sg.in)g+=T(x+bw/2,y+43,sg.in,{s:17,w:800,c:sg.ic||'#fff',a:'middle'});x+=bw;});
      g+=T(x+14,y+(r.lab2?36:46),r.lab,{s:24,w:800,c:r.t||r.c||C.ink})+(r.lab2?T(x+14,y+60,r.lab2,{s:15,w:700,c:C.mute}):'');
      s+=r.r?'<g data-r="'+r.r+'">'+g+'</g>':g;});
    put(id,sv(w,h,s));}
  bigBars('scNeed',[{k:'부부 · 적정',v:298.1,c:C.blue,t:C.blueT,lab:'월 298.1만원'},{k:'부부 · 최소',v:216.6,c:C.blue2,t:C.blueT,lab:'월 216.6만원'},
    {k:'한 사람 · 적정',v:197.6,c:C.pos,t:C.posT,lab:'월 197.6만원'},{k:'한 사람 · 최소',v:139.2,c:C.pos2,t:C.posT,lab:'월 139.2만원'}],310,{rh:86});
  (function(){var need=197.6,avg=67.9924,full=112.0539;
    bigBars('scGap',[{k:'필요 (한 사람 · 적정)',v:need,c:C.blue,t:C.blueT,lab:'월 '+need+'만원'},
      {k:'국민연금 평균',sub:'노령연금 전체',segs:[{v:avg,c:C.pos,in:'약 '+Math.round(avg)+'만원'},{v:need-avg,c:'url(#hz)',st:C.neg,sw:2,da:'6 5',in:'빈칸',ic:C.negT}],lab:'빈칸 약 '+Math.round(need-avg)+'만원',t:C.negT,r:1},
      {k:'20년 이상 부은 분',sub:'완전 노령연금',segs:[{v:full,c:C.pos,in:'약 '+Math.round(full)+'만원'},{v:need-full,c:'url(#hz)',st:C.neg,sw:2,da:'6 5',in:'빈칸',ic:C.negT}],lab:'빈칸 약 '+Math.round(need-full)+'만원',t:C.negT,r:2}],
      215,{defs:HATCH,rh:110,x0:320,right:250});})();

  /* 병원비 — 기둥 둘 */
  (function(){var a=226,b=551,base=300,k=250/b,s='';
    s+=R(170,base-a*k,150,a*k,C.gray,{rx:14})+T(245,base-a*k-16,'연 '+a+'만원',{s:26,w:800,c:C.sub,a:'middle'})+T(245,base+34,'전체 평균',{s:20,w:800,c:C.ink2,a:'middle'});
    s+=R(420,base-b*k,150,b*k,C.neg,{rx:14})+T(495,base-b*k-16,'연 '+b+'만원',{s:26,w:800,c:C.negT,a:'middle'})+T(495,base+34,'65세 이상',{s:20,w:800,c:C.ink2,a:'middle'});
    s+='<path d="M330,'+(base-a*k-30)+' Q370,'+(base-b*k-10)+' 410,'+(base-b*k+20)+'" fill="none" stroke="'+C.negT+'" stroke-width="3" marker-end="url(#ar)"/>'+T(352,base-a*k-62,'×'+f1(b/a),{s:28,w:800,c:C.negT,a:'middle'});
    s='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="'+C.negT+'"/></marker></defs>'+s;
    /* 알약 */
    s+='<g transform="translate(760 70) rotate(-30)"><rect x="0" y="0" width="120" height="48" rx="24" fill="#fff" stroke="'+C.neg+'" stroke-width="4"/><path d="M60,0 L96,0 A24,24 0 0 1 96,48 L60,48Z" fill="'+C.neg+'"/></g>'+
       '<g transform="translate(880 120) rotate(20)"><rect x="0" y="0" width="96" height="40" rx="20" fill="#fff" stroke="'+C.blue+'" stroke-width="4"/><path d="M48,0 L76,0 A20,20 0 0 1 76,40 L48,40Z" fill="'+C.blue+'"/></g>';
    s+=R(700,180,360,130,'#fff',{rx:22})+T(880,226,'한 달로 나누면',{s:20,w:700,c:C.sub,a:'middle'})+T(880,282,'약 '+Math.round(b/12)+'만원',{s:46,w:800,c:C.negT,a:'middle'});
    put('scMed',sv(1136,350,s));})();

  /* 국민연금 보험료율 계단 */
  (function(){var s='',base=330,k=230/13,bw=66;
    for(var i=0;i<=8;i++){var yr=2025+i,v=9+i*.5,x=40+i*82,h=v*k;s+=R(x,base-h,bw,h,i===0?C.gray:(i===8?C.blueT:C.blue),{rx:10,op:i===0?1:(.55+i*.055).toFixed(2)})+
      T(x+bw/2,base-h-12,(v%1?v.toFixed(1):v)+'%',{s:i===8||i===0?24:18,w:800,c:i===0?C.sub:C.blueT,a:'middle'})+T(x+bw/2,base+28,yr,{s:16,w:700,c:C.mute,a:'middle'});}
    s+=T(40,30,'내는 쪽 · 보험료율',{s:20,w:800,c:C.ink2});
    s+='<g data-r="1"><circle cx="940" cy="190" r="138" fill="#E8F3FF"/><circle cx="940" cy="190" r="138" fill="none" stroke="'+C.blue+'" stroke-width="10" stroke-dasharray="'+(2*Math.PI*138*.43).toFixed(1)+' 999" transform="rotate(-90 940 190)" stroke-linecap="round"/>'+
      T(940,170,'받는 쪽',{s:20,w:800,c:C.sub,a:'middle'})+T(940,232,'43%',{s:64,w:800,c:C.blueT,a:'middle'})+T(940,268,'40년 가입 기준',{s:16,w:700,c:C.mute,a:'middle'})+'</g>';
    put('scReform',sv(1136,370,s));})();

  /* 3층 집 */
  (function(){var x=330,w=470,s='<line x1="120" x2="1016" y1="390" y2="390" stroke="#D1D6DB" stroke-width="4" stroke-linecap="round"/>';
    s+='<path d="M'+(x-30)+',112 L'+(x+w/2)+',28 L'+(x+w+30)+',112Z" fill="#333D4B"/>';
    var F=[{y:300,c:C.blue,t:'1층 · 국민연금',d:'나라가 — 모두에게',ic:'bank'},{y:208,c:C.pos,t:'2층 · 퇴직연금',d:'회사가 — 다닌 만큼',ic:'office'}];
    F.forEach(function(f){s+=R(x,f.y,w,88,f.c,{rx:8})+ICO(f.ic,x+50,f.y+44,54)+T(x+92,f.y+40,f.t,{s:26,w:800,c:'#fff'})+T(x+92,f.y+70,f.d,{s:17,w:600,c:'#fff'});});
    s+=R(x,116,w,88,'#fff',{rx:8,st:C.warn,sw:4,da:'12 8'})+T(x+w/2,168,'3층 · 비어 있음',{s:24,w:800,c:C.warnT,a:'middle'});
    s+='<g data-r="1">'+R(x,116,w,88,C.warn,{rx:8})+ICO('seedling',x+50,160,54)+T(x+92,156,'3층 · 개인연금',{s:26,w:800,c:'#fff'})+T(x+92,186,'내가 — 내 손으로',{s:17,w:600,c:'#fff'})+'</g>';
    s+=man(900,388,1.05,{c:C.warn})+T(900,248,'나',{s:20,w:800,c:C.warnT,a:'middle'});
    s+=man(220,388,.9,{c:'#8B95A1',old:1});
    put('scHouse',sv(1136,400,s));})();

  /* 같은 돈 — 18년으로 나누나 35년으로 나누나 (사장님 자료 17장 · 이자 없이) */
  (function(){var mA=684006,mB=351773,yA=83-65,yB=100-65,pot=mA*yA*12,s='',bw=19,gap=4,x0=300,k=130/mA;
    s+='<g transform="translate(40 60)"><path d="M20,30 Q20,0 50,0 L150,0 Q180,0 180,30 L180,240 Q180,270 150,270 L50,270 Q20,270 20,240Z" fill="#E8F3FF" stroke="'+C.blue+'" stroke-width="4"/>'+
      '<path d="M24,110 Q100,96 176,110 L176,240 Q176,266 150,266 L50,266 Q24,266 24,240Z" fill="'+C.blue+'" opacity=".85"/>'+
      T(100,60,'같은 돈',{s:20,w:800,c:C.blueT,a:'middle'})+T(100,180,eok(pot/10000),{s:21,w:800,c:'#fff',a:'middle'})+'</g>';
    [{y:180,n:yA,m:mA,c:C.blue,t:C.blueT,k:'83세까지',d:yA+'년으로 나누면'},{y:350,n:yB,m:mB,c:C.warn,t:C.warnT,k:'100세까지',d:yB+'년으로 나누면'}].forEach(function(r){
      for(var i=0;i<r.n;i++){var h=r.m*k;s+=R(x0+i*(bw+gap),r.y-h,bw,h,r.c,{rx:4});}
      var xe=x0+r.n*(bw+gap)+14;s+=T(xe,r.y-50,r.k,{s:18,w:800,c:C.sub})+T(xe,r.y-14,'월 '+man0(r.m/10000)+'만원',{s:32,w:800,c:r.t})+T(x0,r.y+26,r.d+' · 막대 하나 = 1년',{s:15,w:600,c:C.mute});});
    put('scSplit',sv(1136,390,s));})();

  /* 공무원이 부러운 이유 */
  (function(){var s=man(120,330,1.5,{c:'#1B3A6B',tie:1})+R(70,190,52,34,'#fff',{rx:6,st:'#1B3A6B',sw:3})+T(96,212,'ID',{s:14,w:800,c:'#1B3A6B',a:'middle'});
    var B=[{x:440,k:'평생',d:'죽을 때까지',ic:'hourglass'},{x:660,k:'매달',d:'월급처럼',ic:'calendar'},{x:880,k:'물가',d:'따라 오른다',ic:'chart'}];
    B.forEach(function(b){s+='<circle cx="'+b.x+'" cy="92" r="62" fill="#fff" stroke="'+C.blue+'" stroke-width="4"/>'+ICO(b.ic,b.x,84,62)+T(b.x,136,b.d,{s:15,w:700,c:C.mute,a:'middle'})+T(b.x,186,b.k,{s:26,w:800,c:C.ink,a:'middle'});});
    function mk(x,y,ok,lab){return ok===1?'<circle cx="'+x+'" cy="'+y+'" r="22" fill="'+C.posL+'"/><path d="M'+(x-10)+','+y+' L'+(x-3)+','+(y+8)+' L'+(x+11)+','+(y-8)+'" fill="none" stroke="'+C.posT+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
        :R(x-62,y-20,124,40,C.warnL,{rx:20})+T(x,y+7,lab,{s:18,w:800,c:C.warnT,a:'middle'});}
    s+=T(330,256,'공무원연금',{s:21,w:800,c:C.ink2,a:'end'})+mk(440,250,1)+mk(660,250,1)+mk(880,250,1);
    s+='<g data-r="1">'+T(330,328,'개인연금 (종신형)',{s:21,w:800,c:C.ink2,a:'end'})+mk(440,322,1)+mk(660,322,1)+mk(880,322,0,'변액으로 →')+'</g>';
    put('scGov',sv(1136,370,s));})();

  /* 커피 한 잔 — 하루 5,000원 = 월 15만원 · 65세까지 · 연 4% 가정 */
  (function(){var rm=Math.pow(1.04,1/12)-1,rows=[],fv={};
    [25,35,45].forEach(function(a){var n=(65-a)*12,v=0;for(var m=0;m<n;m++)v=(v+15)*(1+rm);fv[a]=v;
      rows.push({k:a+'세에 시작',sub:(65-a)+'년 · 넣은 돈 '+eok(15*n),segs:[{v:15*n,c:C.gray,in:'넣은 돈'},{v:v-15*n,c:a===25?C.blue:(a===35?C.blue2:'#9CC6FF'),in:v-15*n>2500?'불어난 몫':''}],lab:'약 '+eok(Math.round(v/100)*100),t:C.blueT});});
    bigBars('scEarly',rows,fv[25]*1.02,{rh:100,x0:260,right:250});
    FIGS.earlyTxt=('25세와 45세 — 넣은 돈은 <b>2배</b> 차이, 모인 돈은 약 <b>'+f1(fv[25]/fv[45])+'배</b> 차이 · 시간이 일을 합니다 (설명용)');})();

  /* 물가 — 줄어드는 1만원 */
  (function(){var s='',P=[{n:0,k:'지금'},{n:18,k:'18년 뒤'},{n:36,k:'36년 뒤'}],x=60;
    P.forEach(function(p,i){var v=1/Math.pow(1.02,p.n),sc=Math.sqrt(v),w=300*sc,h=150*sc,cy=170,y=cy-h/2;
      s+='<g transform="translate('+x+' '+y+')">'+R(0,0,w,h,'#7CC7A0',{rx:12*sc})+R(8*sc,8*sc,w-16*sc,h-16*sc,'none',{rx:8*sc,st:'#fff',sw:2})+
        '<circle cx="'+(w*.72)+'" cy="'+(h/2)+'" r="'+(40*sc)+'" fill="#fff" opacity=".5"/>'+T(18*sc,h*.38,'10,000',{s:Math.round(30*sc),w:800,c:'#fff'})+T(18*sc,h*.38+24*sc,'원',{s:Math.round(18*sc),w:700,c:'#fff'})+'</g>';
      s+=T(x+w/2,320,p.k,{s:20,w:800,c:C.ink2,a:'middle'})+T(x+w/2,350,i?'약 '+(Math.round(v*100)*100).toLocaleString()+'원어치':'1만원어치',{s:22,w:800,c:i?C.negT:C.blueT,a:'middle'});
      if(i<2)s+=T(x+w+(i?60:44),178,'→',{s:40,w:800,c:C.gray,a:'middle'});
      x+=w+(i?120:90);});
    put('scBill',sv(1136,370,s));})();

  /* 변액 — 보험 우산 아래 펀드 바구니 */
  (function(){var cx=568,s='';
    for(var i=0;i<14;i++){var dx=(i<7?30:930)+((i*37)%150),dy=40+((i*53)%230);s+='<path d="M'+dx+','+dy+' q-5,13 0,18 q5,-5 0,-18Z" fill="#9CC6FF"/>';}
    s+='<path d="M'+(cx-330)+',170 A330,150 0 0 1 '+(cx+330)+',170 Z" fill="'+C.blue+'"/>';
    for(var j=0;j<6;j++){var a=cx-330+j*110;s+='<path d="M'+a+',169 Q'+(a+55)+',196 '+(a+110)+',169" fill="'+C.blue+'"/>';}
    s+=T(cx,100,'보험 — 우산',{s:26,w:800,c:'#fff',a:'middle'})+T(cx,134,'사망 · 연금 지급 · 보증 같은 약속',{s:18,w:700,c:'#fff',a:'middle'});
    s+='<path d="M'+cx+',186 L'+cx+',226 Q'+cx+',244 '+(cx-16)+',244" fill="none" stroke="#333D4B" stroke-width="7" stroke-linecap="round"/>';
    [{x:330,k:'주식형',c:C.neg},{x:568,k:'안정형',c:C.pos},{x:806,k:'채권형',c:C.blue}].forEach(function(b){var bx=b.x,w=170,y=286;
      s+='<path d="M'+(bx-w/2)+','+y+' L'+(bx+w/2)+','+y+' L'+(bx+w/2-18)+','+(y+96)+' L'+(bx-w/2+18)+','+(y+96)+'Z" fill="'+b.c+'"/>'+
        '<circle cx="'+(bx-30)+'" cy="'+(y-12)+'" r="16" fill="#FFD66B" stroke="#E5A800" stroke-width="3"/><circle cx="'+(bx+8)+'" cy="'+(y-18)+'" r="16" fill="#FFD66B" stroke="#E5A800" stroke-width="3"/><circle cx="'+(bx+40)+'" cy="'+(y-8)+'" r="14" fill="#FFD66B" stroke="#E5A800" stroke-width="3"/>'+
        '<ellipse cx="'+bx+'" cy="'+y+'" rx="'+(w/2)+'" ry="12" fill="'+b.c+'"/>'+T(bx,y+60,b.k,{s:24,w:800,c:'#fff',a:'middle'});});
    s+='<path d="M420,336 Q449,312 478,336" fill="none" stroke="'+C.warn+'" stroke-width="4" marker-end="url(#ar2)"/><path d="M716,336 Q687,312 658,336" fill="none" stroke="'+C.warn+'" stroke-width="4" marker-end="url(#ar2)"/>';
    s='<defs><marker id="ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="'+C.warn+'"/></marker></defs>'+s;
    s+=T(cx,408,'바구니 속을 바꿔 담기 = 펀드 변경 · 리밸런싱',{s:18,w:800,c:C.warnT,a:'middle'})+T(1100,300,'빗방울 = 시장의 흔들림',{s:15,w:700,c:C.mute,a:'end'});
    put('scUmb',sv(1136,420,s));})();

  /* 적립식 — 석 달, 매달 10만원 */
  (function(){var M=[{p:10000,u:10,k:'1월'},{p:5000,u:20,k:'2월'},{p:10000,u:10,k:'3월'}],xs=[230,568,906],s='';
    var Y=function(p){return 50+(10000-p)/10000*150;};
    s+='<polyline points="'+xs.map(function(x,i){return x+','+Y(M[i].p);}).join(' ')+'" fill="none" stroke="'+C.neg+'" stroke-width="5" stroke-linejoin="round"/>';
    M.forEach(function(m,i){var x=xs[i];s+='<circle cx="'+x+'" cy="'+Y(m.p)+'" r="9" fill="#fff" stroke="'+C.neg+'" stroke-width="4"/>'+T(x+(i===1?0:0),Y(m.p)-20,'1좌 '+(m.p===10000?'1만원':'5천원'),{s:20,w:800,c:C.negT,a:'middle'});
      for(var c=0;c<m.u;c++){var col=c%2,row=Math.floor(c/2),cx2=x-26+col*52,cy=346-row*16;s+='<ellipse cx="'+cx2+'" cy="'+(cy+4)+'" rx="24" ry="8" fill="#E5A800"/><ellipse cx="'+cx2+'" cy="'+cy+'" rx="24" ry="8" fill="#FFD66B"/>';}
      s+=T(x,384,m.k+' 10만원 → '+m.u+'좌',{s:20,w:800,c:i===1?C.blueT:C.ink2,a:'middle'});});
    s+=R(318,404,500,44,C.blueL,{rx:22})+'<text x="568" y="434" font-size="21" font-weight="700" fill="'+C.ink2+'" text-anchor="middle">넣은 돈 30만원 · 모은 40좌 × 1만원 = <tspan font-weight="800" fill="'+C.blueT+'">40만원</tspan></text>';
    put('scDca',sv(1136,452,s));})();

  /* 비과세 요건 — 숫자 없는 점검표 */
  (function(){var s=R(40,30,400,380,'#3182F6',{rx:22})+R(64,62,352,330,'#fff',{rx:12})+R(180,16,120,40,'#333D4B',{rx:12})+'<circle cx="240" cy="28" r="8" fill="#fff"/>';
    s+=T(240,104,'비과세 — 요건 점검표',{s:21,w:800,c:C.ink,a:'middle'});
    [['유지 기간',''],['납입 방식 · 금액 한도',''],['받는 방식','종신형 연금 등'],['계약 관계','계약자 · 피보험자 · 수익자']].forEach(function(r,i){var y=144+i*58;
      s+=R(88,y-20,30,30,'#fff',{rx:8,st:C.posT,sw:3})+'<path d="M94,'+(y-6)+' L101,'+(y+3)+' L114,'+(y-12)+'" fill="none" stroke="'+C.posT+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+
        T(132,y+(r[1]?-4:2),r[0],{s:20,w:800,c:C.ink2})+(r[1]?T(132,y+18,r[1],{s:14,w:600,c:C.mute}):'');});
    s+=T(240,378,'숫자는 그때의 시행령 · 세무 전문가와',{s:15,w:800,c:C.warnT,a:'middle'});
    put('scClip',sv(480,420,s));})();

  /* 정석 여섯 걸음 */
  (function(){var S=[['묻기','질문 셋'],['보이기','숫자 다섯'],['빈칸','같이 그리기'],['그릇 셋','연금 · 변액 · 비과세'],['금액','나눠 담기'],['확인 · 맺기','넷 말하고 고르게']],s='',base=380;
    S.forEach(function(t,i){var x=40+i*178,h=70+i*42,c=i<4?C.blue:C.warn,op=i<4?(.55+i*.15):1;
      s+=R(x,base-h,170,h,c,{rx:12,op:op.toFixed(2)})+'<circle cx="'+(x+30)+'" cy="'+(base-h+30)+'" r="18" fill="#fff"/>'+T(x+30,base-h+37,i+1,{s:20,w:800,c:i<4?C.blueT:C.warnT,a:'middle'})+
        T(x+56,base-h+38,t[0],{s:22,w:800,c:'#fff'})+T(x+16,base-h+68,t[1],{s:15,w:700,c:'#fff'});});
    s+='<path d="M40,96 L40,84 L746,84 L746,96" fill="none" stroke="'+C.blueT+'" stroke-width="3"/>'+T(393,72,'①~④ 고객이 말하는 시간',{s:19,w:800,c:C.blueT,a:'middle'});
    s+='<path d="M752,'+(base-280)+' L752,'+(base-292)+' L1100,'+(base-292)+' L1100,'+(base-280)+'" fill="none" stroke="'+C.warnT+'" stroke-width="3"/>'+T(926,base-304,'⑤~⑥ 우리가 말하는 시간',{s:19,w:800,c:C.warnT,a:'middle'});
    s+=man(1060,base-280+4,.62,{c:C.warn});
    put('scStairs',sv(1136,400,s));})();

  /* 금액 사다리 */
  (function(){var L=[{k:'월 10~30만원',t:'첫 연금 · 습관',d:'그릇 하나 — 오래 갈 금액',h:110,segs:[[1,C.gray,'']]},
      {k:'월 50만원 안팎',t:'국민연금 옆 한 줄',d:'보증형 하나 또는 키우는 그릇 하나',h:170,segs:[[1,C.blue2,'']]},
      {k:'월 100만원 안팎',t:'둘로 나눠 담기',d:'지키는 쪽 + 키우는 쪽',h:240,segs:[[.5,C.blue,'보증형'],[.5,C.pos,'미보증형']]},
      {k:'월 150만원~ · 일시납',t:'세무 확인 먼저',d:'요건 확인 → 그릇 · 회사 나누기',h:300,segs:[[.34,C.blue,''],[.33,C.pos,''],[.33,C.warn,'']]}],s='',base=310;
    L.forEach(function(l,i){var x=40+i*272,w=240,y=base-l.h,yy=y;
      l.segs.forEach(function(g){var hh=l.h*g[0];s+=R(x,yy,w,hh-3,g[1],{rx:10})+(g[2]?T(x+w/2,yy+hh/2+7,g[2],{s:19,w:800,c:'#fff',a:'middle'}):'');yy+=hh;});
      s+=T(x+w/2,y-14,l.k,{s:19,w:800,c:C.sub,a:'middle'})+T(x+w/2,base+34,l.t,{s:23,w:800,c:C.ink,a:'middle'})+T(x+w/2,base+62,l.d,{s:15,w:700,c:C.mute,a:'middle'});});
    put('scLadder',sv(1136,390,s));})();

  /* ══ 옷(skin) — 판 X747 · 사장님 말씀 2026-12-05 「테마 왜 안바꿔」 ══
     원본 「보험 마스터 아카데미」 가 토스 파랑이라, 틀을 그대로 따 온 교재 · 덱이 예전 덱과 똑같아 보였습니다.
     그래서 옷을 셋 둡니다 — 네이비 · 골드(기본) · 차콜 · 샴페인 · 아카데미 블루(원본). 틀(사이드 목차 · LEVEL · 탭)은 그대로입니다.
     ★ 옷의 화면 색 · 그림 색 · 이름은 <b>이 한 곳</b>에만 둡니다 (5번) — 교재와 덱이 같이 부릅니다.
     ★ 색 이름은 뜻으로 부릅니다: --ac 강조 · --hi 두 번째 강조(금빛) · --rail 왼쪽 띠. 「--blue 에 금색」 처럼 이름이 거짓말하지 않게 (4번 정신).
     ★ 그림(SVG)은 원본 색으로 그리고, 옷이 정한 짝(f)으로 칠만 바꿉니다 — 그림을 옷마다 두 벌 두지 않습니다.
     ★ 기억은 주소(?skin=)에만 — 이 기기 저장 0 · 서버 0. 화면은 언제나 밝은 바탕(흰색 고정 · check-lightmode)입니다. */
  var SKIN_ORDER=['gold','char','blue'];
  var SKINS={
    gold:{nm:'네이비 · 골드',dot:'#B8892B',
      v:{ac:'#1F3A5F','ac-d':'#172E4D','ac-dd':'#0F2240','ac-l':'#EAEFF6','ac-ll':'#F5F7FB','ac-m':'#C3CEDD',hi:'#B8892B','hi-d':'#8A6519','hi-l':'#F6EEDC',
         kick:'#8A6519',paper:'#F6F3EC',card:'#FFFFFF',ink:'#14213D',ink2:'#4A5568',ink3:'#8A8F98',ink4:'#B5B0A5',line:'#E6E0D4',line2:'#EFEAE0',
         ok:'#1E7F66','ok-l':'#E6F2EE',warn:'#B7791F','warn-l':'#FBF1DF',red:'#A33A3A','red-l':'#F8EAEA',bg:'#D9D4C8',
         rail:'#14213D','rail-ink':'#FFFFFF','rail-ink2':'#C9D1DE','rail-ink3':'#7F8BA0','rail-line':'rgba(255,255,255,.10)','rail-on':'rgba(184,137,43,.20)','rail-onink':'#E9C46A',
         'note-b':'#E9C46A',fh:"'Noto Serif KR','Nanum Myeongjo',serif",fhw:'900'},
      f:{'#3182F6':'#1F3A5F','#1B64DA':'#142A47','#1957B8':'#0F2240','#E8F3FF':'#EAEFF6','#F4F9FF':'#F5F7FB','#64A8FF':'#B8892B','#8BBDFA':'#D8BE7A',
         '#A9CCFF':'#B9C6D8','#9CC6FF':'#B9C6D8','#B8D6FF':'#C3CEDD',
         '#03B26C':'#1E7F66','#037A50':'#13624E','#6FD1A6':'#7FBFA9','#3DC48C':'#3FA585','#B4E8CF':'#CFE6DD','#F0FAF6':'#EEF6F2','#02A678':'#1E7F66',
         '#F04452':'#A33A3A','#D22030':'#8A2230','#F8A3AB':'#D9A0A6','#FFEEEE':'#F7ECEC',
         '#FE9800':'#C08A2E','#A35400':'#8A5A12','#FFF3E0':'#F8F0E0',
         '#F2F4F6':'#F4F1EA','#E5E8EB':'#E4DED2','#B0B8C1':'#B7B2A6','#D1D6DB':'#D8D2C5','#191F28':'#14213D','#333D4B':'#2E3A4F','#4E5968':'#535C6B','#5F6B7A':'#646C78','#8B95A1':'#8E95A0'}},
    char:{nm:'차콜 · 샴페인',dot:'#B08D57',
      v:{ac:'#2C2C2E','ac-d':'#1C1C1E','ac-dd':'#111113','ac-l':'#EDEBE6','ac-ll':'#F6F5F2','ac-m':'#D6D2C9',hi:'#B08D57','hi-d':'#7E6136','hi-l':'#F3ECE0',
         kick:'#7E6136',paper:'#F4F3EF',card:'#FFFFFF',ink:'#1C1C1E',ink2:'#55534E',ink3:'#8E8B84',ink4:'#B9B5AD',line:'#E3E0D9',line2:'#EEECE7',
         ok:'#2F7D5B','ok-l':'#E7F1EC',warn:'#B7791F','warn-l':'#FBF1DF',red:'#B23B3B','red-l':'#F8EBEB',bg:'#D6D4CF',
         rail:'#1C1C1E','rail-ink':'#FFFFFF','rail-ink2':'#CFCBC2','rail-ink3':'#85817A','rail-line':'rgba(255,255,255,.10)','rail-on':'rgba(176,141,87,.22)','rail-onink':'#D9B77E',
         'note-b':'#D9B77E',fh:"'Pretendard Variable',Pretendard,sans-serif",fhw:'900'},
      f:{'#3182F6':'#3A3A3C','#1B64DA':'#1C1C1E','#1957B8':'#111113','#E8F3FF':'#EDEBE6','#F4F9FF':'#F6F5F2','#64A8FF':'#B08D57','#8BBDFA':'#D4BC92',
         '#A9CCFF':'#CFCBC2','#9CC6FF':'#CFCBC2','#B8D6FF':'#D6D2C9',
         '#03B26C':'#2F7D5B','#037A50':'#1F5A40','#6FD1A6':'#8DBFA6','#3DC48C':'#4C9A76','#B4E8CF':'#D3E6DB','#F0FAF6':'#EFF5F1','#02A678':'#2F7D5B',
         '#F04452':'#B23B3B','#D22030':'#8E2A2A','#F8A3AB':'#DDA5A5','#FFEEEE':'#F7ECEC',
         '#FE9800':'#B7862F','#A35400':'#7E5A1A','#FFF3E0':'#F6EFE2',
         '#F2F4F6':'#F4F3EF','#E5E8EB':'#E3E0D9','#B0B8C1':'#B9B5AD','#D1D6DB':'#D9D6CF','#191F28':'#1C1C1E','#333D4B':'#3A3A3C','#4E5968':'#55534E','#5F6B7A':'#66635D','#8B95A1':'#8E8B84'}},
    blue:{nm:'아카데미 블루 (원본)',dot:'#3182F6',
      v:{ac:'#3182F6','ac-d':'#1B64DA','ac-dd':'#1957B8','ac-l':'#E8F3FF','ac-ll':'#F4F9FF','ac-m':'#B8D6FF',hi:'#FFC043','hi-d':'#A35A00','hi-l':'#FFF8E6',
         kick:'#1B64DA',paper:'#F2F4F6',card:'#FFFFFF',ink:'#191F28',ink2:'#4E5968',ink3:'#8B95A1',ink4:'#B0B8C1',line:'#E5E8EB',line2:'#F2F4F6',
         ok:'#02A678','ok-l':'#E7F9F2',warn:'#FF8A00','warn-l':'#FFF4E6',red:'#F04452','red-l':'#FFEFF0',bg:'#DFE3E8',
         rail:'#FFFFFF','rail-ink':'#191F28','rail-ink2':'#4E5968','rail-ink3':'#B0B8C1','rail-line':'#E5E8EB','rail-on':'#E8F3FF','rail-onink':'#1B64DA',
         'note-b':'#9CC6FF',fh:"'Pretendard Variable',Pretendard,sans-serif",fhw:'800'},
      f:{}}
  };
  function skinCss(){return SKIN_ORDER.map(function(k){var v=SKINS[k].v;
    return 'html[data-skin="'+k+'"]{'+Object.keys(v).map(function(n){return '--'+n+':'+v[n];}).join(';')+'}';}).join('\n');}
  function skinNow(){var k=document.documentElement.getAttribute('data-skin');return SKINS[k]?k:SKIN_ORDER[0];}
  function skinHex(s,f){return String(s).replace(/#[0-9a-fA-F]{6}\b/g,function(h){return f[h.toUpperCase()]||h;});}
  /* 그림 칠 — 원본 색은 그 칸에 한 번 적어 두고(_sk0), 옷이 바뀌면 원본에서 다시 칠합니다. 계산 장이 다시 그린 칸은 새 칸이라 새로 칠합니다. */
  var SKIN_ATTR=['fill','stroke','stop-color','style'];
  function skinPaint(root){if(!root||root.nodeType!==1)return;var f=SKINS[skinNow()].f,list=[root].concat([].slice.call(root.querySelectorAll('[fill],[stroke],[stop-color],[style]')));
    list.forEach(function(el){var o=el._sk0;if(!o){o=el._sk0={};SKIN_ATTR.forEach(function(a){var v=el.getAttribute(a);if(v&&v.indexOf('#')>=0)o[a]=v;});}
      Object.keys(o).forEach(function(a){var nv=skinHex(o[a],f);if(el.getAttribute(a)!==nv)el.setAttribute(a,nv);});});}
  function skinSet(k,quiet){if(!SKINS[k])k=SKIN_ORDER[0];document.documentElement.setAttribute('data-skin',k);if(document.body)skinPaint(document.body);
    var q=location.search.replace(/[?&]skin=[^&]*/g,'').replace(/^&/,'?');q=(q&&q!=='?'?q+'&':'?')+'skin='+k;
    if(!quiet&&history.replaceState)history.replaceState(null,'',location.pathname+q+location.hash);
    [].forEach.call(document.querySelectorAll('[data-skin-k]'),function(b){b.classList.toggle('on',b.getAttribute('data-skin-k')===k);});
    if(typeof window.onSkin==='function')window.onSkin(k);}
  function skinNext(){var i=SKIN_ORDER.indexOf(skinNow());skinSet(SKIN_ORDER[(i+1)%SKIN_ORDER.length]);}
  /* 옷 고르기 단추 — 점 셋 (교재 사이드 · 덱 아래 띠가 같이 씁니다) */
  function skinPicker(){return '<span class="skp" title="옷 바꾸기">'+SKIN_ORDER.map(function(k){var s=SKINS[k];
    return '<button type="button" data-skin-k="'+k+'" aria-label="옷 — '+s.nm+'" title="'+s.nm+'"><i style="background:'+s.dot+'"></i></button>';}).join('')+'</span>';}
  (function skinBoot(){if(typeof document==='undefined'||!document.documentElement)return;
    var st=document.createElement('style');st.id='skinCss';st.textContent=skinCss();(document.head||document.documentElement).appendChild(st);
    var m=location.search.match(/[?&]skin=(\w+)/);document.documentElement.setAttribute('data-skin',m&&SKINS[m[1]]?m[1]:(SKINS[document.documentElement.getAttribute('data-skin')]?document.documentElement.getAttribute('data-skin'):SKIN_ORDER[0]));
    if('MutationObserver' in window)new MutationObserver(function(ms){ms.forEach(function(x){[].forEach.call(x.addedNodes,skinPaint);});})
      .observe(document.documentElement,{childList:true,subtree:true});
    document.addEventListener('click',function(e){var b=e.target&&e.target.closest&&e.target.closest('[data-skin-k]');if(b){e.preventDefault();skinSet(b.getAttribute('data-skin-k'));}});
    document.addEventListener('DOMContentLoaded',function(){skinSet(skinNow(),true);});})();
  /* ══ 세금 · 건강보험료 · 비과세 그림 — 숫자는 전부 아래 BASE(기준값 한 곳)에서 셉니다 ══ */
  function cap(fn){var o={innerHTML:''};fn(o);return o.innerHTML;}
  function pc(v){return (Math.round(v*100)/100).toString();}
  function won(v){return Math.round(v).toLocaleString()+'만원';}
  function won1(v){return (Math.round(v*10)/10).toLocaleString()+'만원';}

  /* 72법칙 · 새는 그릇 · 해약환급률 · 사망률 — 덱과 같은 그림 */
  function r72(r){return 72/r;}
  function f1b(v){return (Math.round(v*10)/10).toString();}
  FIGS.bars72=cap(function(el){hbars(el,'연 수익률 → 두 배까지 (72법칙)',[1,2,3,4,6,8].map(function(r){return {k:'연 '+r+'%',v:r72(r),lab:f1b(r72(r))+'년',c:r>=6?'#03B26C':(r<=2?'#B0B8C1':'#3182F6')};}),72,'설명용 · 세금 · 비용 넣지 않음');});
  var aT=4*(1-0.154);
  FIGS.barsTax=cap(function(el){hbars(el,'연 4%가 두 배 되기까지 (72법칙)',[{k:'세금 없이 4%',v:r72(4),lab:f1b(r72(4))+'년',c:'#3182F6'},{k:'이자세 떼고',v:r72(aT),lab:f1b(r72(aT))+'년 (세후 '+(Math.round(aT*100)/100)+'%)',c:'#FE9800',t:'#A35400'},{k:'비용 1%p 빠지면',v:r72(3),lab:f1b(r72(3))+'년 (3%)',c:'#F04452',t:'#D22030'}],30,'설명용 · 이자세 15.4% · 비용 1%p 는 가정');});
  FIGS.barsSurr=cap(function(el){hbars(el,'중간에 깨면 받는 돈 — 해약환급률 (투자수익률 2.5% 가정)',[{k:'보증형 10년',v:62.6,lab:'62.6% · 마스터PRO',c:'#64A8FF',t:'#1B64DA'},{k:'보증형 25년',v:51.5,lab:'51.5%',c:'#64A8FF',t:'#1B64DA'},{k:'미보증형 10년',v:103.0,lab:'103.0% · 마이솔루션AI',c:'#03B26C',t:'#037A50'},{k:'미보증형 10년 ',v:103.3,lab:'103.3% · 평생든든',c:'#03B26C',t:'#037A50'}],175,'100% = 낸 돈 그대로 · 세전 · 소식지 값(월간 상품 인사이트 2026-11 · 12)');});
  var gm=function(a){return Math.pow(2,(a-40)/8);},sv4=function(a){return Math.pow(1.04,a-40);};
  FIGS.gomp=cap(function(el){lineChart(el,{x0:40,x1:80,y0:0,y1:34,xt:[40,48,56,64,72,80],xu:'세',yt:[0,8,16,24,32],yu:'배',
    lines:[{f:gm,c:'#F04452',t:'#D22030',lab:'보장 원가 (8년마다 ×2)',lx:72,dx:-26,dy:-6},{f:sv4,c:'#3182F6',t:'#1B64DA',lab:'연 4%로 굴린 돈',lx:80,dy:-14}],
    dots:[48,56,64,72,80].map(function(a){return {x:a,y:gm(a),c:'#F04452',lab:gm(a)+'',dx:a===80?-16:0};}),foot:'설명용 곡선(40세 = 1) · Gompertz 사망률 법칙'});});

  /* 소득 여덟 갈래 — 여섯은 한 바구니(종합), 둘은 따로(분류) */
  (function(){var K=[['이자','금융'],['배당','금융'],['사업','임대 포함'],['근로','월급'],['연금','공적 · 사적'],['기타','강연료 등']],s='';
    K.forEach(function(k,i){var x=40+i*120;s+=R(x,40,108,92,i===2?C.warn:(i===4?C.pos:C.blue),{rx:14})+T(x+54,82,k[0],{s:24,w:800,c:'#fff',a:'middle'})+T(x+54,110,k[1],{s:14,w:700,c:'#fff',a:'middle'});
      s+='<path d="M'+(x+54)+',136 L'+(x+54)+',170 L384,206" fill="none" stroke="#B0B8C1" stroke-width="3"/>';});
    s+=R(144,206,480,92,C.ink,{rx:18})+T(384,246,'종합소득 — 한 바구니에 합쳐 누진세',{s:22,w:800,c:'#fff',a:'middle'})+T(384,276,'6% → 45% (+ 지방소득세 10%)',{s:17,w:700,c:'#9CC6FF',a:'middle'});
    [['퇴직','따로 · 분류과세'],['양도','따로 · 분류과세']].forEach(function(k,i){var x=820+i*150;s+=R(x,40,132,92,C.gray2,{rx:14})+T(x+66,82,k[0],{s:24,w:800,c:C.ink2,a:'middle'})+T(x+66,110,k[1],{s:13,w:700,c:C.sub,a:'middle'});});
    s+=T(960,180,'바구니에 안 들어감',{s:17,w:800,c:C.mute,a:'middle'});
    s+=R(700,206,400,92,C.posL,{rx:18,st:C.pos,sw:3})+T(900,246,'비과세 소득',{s:22,w:800,c:C.posT,a:'middle'})+T(900,276,'요건 충족 시 — 어느 바구니에도 안 잡힘',{s:16,w:700,c:C.posT,a:'middle'});
    put('incomeKinds',svgW(1136,320,s));})();

  /* 누진 — 나중에 얹는 돈일수록 높은 칸 (구간 금액은 국세청 표 · 여기 안 적음) */
  (function(){var r=[6,15,24,35,38,40,42,45],s='',base=330;
    r.forEach(function(v,i){var x=60+i*96,h=40+i*30;s+=R(x,base-h,84,h,i<2?C.blue2:(i<4?C.blue:C.blueT),{rx:10})+T(x+42,base-h-12,v+'%',{s:22,w:800,c:C.blueT,a:'middle'})+T(x+42,base+26,(i+1)+'칸',{s:15,w:700,c:C.mute,a:'middle'});});
    s+=T(60,30,'종합소득세 기본세율 — 한 칸씩 올라갈수록 그 칸에 든 돈에만 높은 세율',{s:18,w:800,c:C.ink2});
    s+='<g transform="translate(860 70)">'+R(0,0,250,230,'#fff',{rx:18})+T(125,40,'실제로 내는 율',{s:17,w:800,c:C.sub,a:'middle'})+T(125,96,'6.6~49.5%',{s:34,w:800,c:C.negT,a:'middle'})+T(125,130,'지방소득세 10% 더하면',{s:14,w:700,c:C.mute,a:'middle'})+
      T(125,178,'칸을 나누는 금액은',{s:15,w:700,c:C.ink2,a:'middle'})+T(125,202,'그해 국세청 세율표로',{s:15,w:800,c:C.blueT,a:'middle'})+'</g>';
    put('taxStairs',svgW(1136,370,s));})();

  /* 은퇴 뒤 소득 탑 — 나중에 얹는 연금이 맨 윗칸 세율을 맞는다 */
  (function(){var L=[{k:'국민연금',d:'공적연금 → 종합소득',c:C.blue,h:90},{k:'임대소득',d:'사업소득 → 종합소득',c:C.warn,h:120},{k:'연금저축 · IRP',d:'기준 넘으면 → 합산 또는 16.5%',c:C.neg,h:80,dash:1}],s='',y=360,x=150;
    L.forEach(function(l){y-=l.h;s+=R(x,y,300,l.h-4,l.c,{rx:12,op:l.dash?.85:1})+T(x+150,y+l.h/2-4,l.k,{s:22,w:800,c:'#fff',a:'middle'})+T(x+150,y+l.h/2+20,l.d,{s:14,w:700,c:'#fff',a:'middle'});});
    s+='<path d="M470,'+(y+40)+' L560,'+(y+40)+'" stroke="'+C.negT+'" stroke-width="3" marker-end="url(#ar3)"/>'+T(574,y+34,'맨 위에 얹힌 돈 = 가장 높은 칸 세율',{s:20,w:800,c:C.negT})+T(574,y+60,'같은 연금이라도 다른 소득이 많을수록 세금이 커집니다',{s:16,w:700,c:C.sub});
    s+='<g transform="translate(574 260)">'+R(0,0,500,90,C.posL,{rx:16,st:C.pos,sw:3})+T(24,38,'비과세 연금(요건 충족 시)은 탑에 안 올라갑니다',{s:19,w:800,c:C.posT})+T(24,66,'세금 0 · 다른 소득과 안 합쳐짐 · 건보료 소득에도 안 잡힘',{s:15,w:700,c:C.posT})+'</g>';
    s='<defs><marker id="ar3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="'+C.negT+'"/></marker></defs>'+s+'<line x1="120" x2="480" y1="362" y2="362" stroke="#D1D6DB" stroke-width="4"/>';
    put('incomeTower',svgW(1136,380,s));})();

  /* 같은 1,800만원, 그릇에 따라 세금 — 세율만 씀(구간 금액 · 한도는 안 씀) */
  function fourTax(amt){var rows=[{k:'비과세 연금',sub:'요건 충족 시',v:0,c:C.pos,t:C.posT,lab:'0원'},
      {k:'연금소득세 저율',sub:'5.5% (나이에 따라 낮아짐)',v:amt*.055,c:C.blue2,t:C.blueT},
      {k:'예금 이자',sub:'15.4% 원천징수',v:amt*.154,c:C.gray,t:C.sub},
      {k:'분리과세 선택',sub:'16.5% (기준 넘을 때)',v:amt*.165,c:C.warn,t:C.warnT},
      {k:'종합과세 · 24% 칸',sub:'× 1.1 (지방세)',v:amt*.264,c:C.neg,t:C.negT},
      {k:'종합과세 · 35% 칸',sub:'× 1.1 (지방세)',v:amt*.385,c:C.negT,t:C.negT}];
    rows.forEach(function(r){if(r.v>0)r.lab=won1(r.v);else r.v=0.0001;});
    var o={};bigBars('__tmp',rows,amt*.42,{rh:72,x0:300,right:220});return FIGS.__tmp;}
  FIGS.fourTax=fourTax(1800);

  /* 건강보험료 — 올랐나? (건보료율 + 장기요양) */
  (function(){var Y=[{y:2025,h:7.09,l:0.9182},{y:2026,h:7.19,l:0.9448},{y:2027,h:7.19,l:0.9994}],s='',base=310,k=150/8.4;
    Y.forEach(function(d,i){var x=120+i*230,hh=d.h*k,lh=d.l*k*4;
      s+=R(x,base-hh,130,hh,C.blue,{rx:12})+T(x+65,base-hh/2+8,d.h.toFixed(2)+'%',{s:24,w:800,c:'#fff',a:'middle'});
      s+=R(x,base-hh-lh-6,130,lh,C.warn,{rx:10})+T(x+65,base-hh-lh/2-1,d.l.toFixed(4)+'%',{s:17,w:800,c:'#fff',a:'middle'});
      s+=T(x+65,base-hh-lh-20,'합 '+(d.h+d.l).toFixed(2)+'%',{s:19,w:800,c:C.ink2,a:'middle'})+T(x+65,base+30,d.y+'년',{s:18,w:800,c:C.sub,a:'middle'});});
    s+=T(120,26,'■ 건강보험료율   ',{s:16,w:800,c:C.blueT})+T(290,26,'■ 장기요양보험료율 (소득 대비 · 막대는 4배로 키워 그림)',{s:16,w:800,c:C.warnT});
    s+='<g transform="translate(830 70)">'+R(0,0,280,220,'#fff',{rx:18})+T(140,44,'2027년',{s:18,w:800,c:C.sub,a:'middle'})+T(140,88,'건보료율 동결',{s:24,w:800,c:C.blueT,a:'middle'})+T(140,140,'장기요양 +5.78%',{s:24,w:800,c:C.warnT,a:'middle'})+T(140,176,'건보료의 13.90%',{s:16,w:700,c:C.mute,a:'middle'})+T(140,200,'(2026년 13.14%)',{s:14,w:700,c:C.mute,a:'middle'})+'</g>';
    put('hiTrend',svgW(1136,350,s));})();

  /* 은퇴하면 — 직장 → 지역 또는 피부양자 */
  (function(){var s=R(40,130,220,110,C.blue,{rx:18})+T(150,180,'직장가입자',{s:24,w:800,c:'#fff',a:'middle'})+T(150,210,'월급에만 · 회사가 반',{s:15,w:700,c:'#fff',a:'middle'});
    s+=T(330,120,'은퇴',{s:20,w:800,c:C.ink2,a:'middle'})+'<path d="M270,185 L400,110 M270,185 L400,270" fill="none" stroke="#B0B8C1" stroke-width="5" marker-end="url(#ar4)"/>';
    s+=R(410,40,330,130,C.posL,{rx:18,st:C.pos,sw:3})+T(575,84,'피부양자',{s:24,w:800,c:C.posT,a:'middle'})+T(575,114,'자녀 · 배우자 밑으로 — 보험료 0',{s:15,w:700,c:C.posT,a:'middle'})+T(575,140,'소득 · 재산이 기준 아래일 때만',{s:15,w:800,c:C.posT,a:'middle'});
    s+=R(410,210,330,130,C.negL,{rx:18,st:C.neg,sw:3})+T(575,254,'지역가입자',{s:24,w:800,c:C.negT,a:'middle'})+T(575,284,'소득 + 재산에 매김 · 전부 본인이',{s:15,w:700,c:C.negT,a:'middle'})+T(575,310,'기준을 넘으면 여기로',{s:15,w:800,c:C.negT,a:'middle'});
    s+='<g transform="translate(790 60)">'+R(0,0,320,260,'#fff',{rx:18})+T(24,42,'피부양자 판정에',{s:17,w:800,c:C.ink2})+
      T(24,82,'✓ 공적연금 · 임대 · 금융',{s:17,w:800,c:C.negT})+T(24,108,'   들어갑니다',{s:15,w:700,c:C.sub})+
      T(24,152,'✗ 연금저축 · IRP',{s:17,w:800,c:C.blueT})+T(24,178,'   지금 실무상 안 들어감(검토 중)',{s:15,w:700,c:C.sub})+
      T(24,222,'✗ 비과세 연금보험',{s:17,w:800,c:C.posT})+T(24,246,'   소득이 아니라 안 들어감',{s:15,w:700,c:C.sub})+'</g>';
    s='<defs><marker id="ar4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#B0B8C1"/></marker></defs>'+s;
    put('hiFlow',svgW(1136,360,s));})();

  /* 부동산으로 노후 vs 연금으로 노후 — 건보료 · 세금 문 셋 */
  (function(){var s='',G=['재산 점수','소득 (건보료)','종합과세'],cols=[{x:330,k:'상가 · 주택 임대',ic:'house',m:[1,1,1],c:C.neg},{x:600,k:'연금저축 · IRP',ic:'bank',m:[0,2,3],c:C.blue},{x:870,k:'비과세 연금보험',ic:'shield',m:[0,0,0],c:C.pos}];
    G.forEach(function(g,i){s+=T(200,170+i*70,g,{s:20,w:800,c:C.ink2,a:'end'})+'<line x1="220" x2="1080" y1="'+(184+i*70)+'" y2="'+(184+i*70)+'" stroke="#E5E8EB" stroke-width="2"/>';});
    cols.forEach(function(c){s+=ICO(c.ic,c.x,56,64)+T(c.x,118,c.k,{s:20,w:800,c:c.c==C.neg?C.negT:(c.c==C.pos?C.posT:C.blueT),a:'middle'});
      c.m.forEach(function(v,i){var y=164+i*70;if(v===1)s+='<circle cx="'+c.x+'" cy="'+y+'" r="20" fill="'+C.negL+'"/>'+T(c.x,y+8,'잡힘',{s:15,w:800,c:C.negT,a:'middle'});
        else if(v===0)s+='<circle cx="'+c.x+'" cy="'+y+'" r="20" fill="'+C.posL+'"/>'+T(c.x,y+8,'안 잡힘',{s:13,w:800,c:C.posT,a:'middle'});
        else s+=R(c.x-70,y-18,140,36,C.warnL,{rx:18})+T(c.x,y+6,v===2?'지금은 안 잡힘':'기준 넘으면',{s:14,w:800,c:C.warnT,a:'middle'});});});
    s+=T(568,384,'재산 점수 = 주택 · 토지 · 건물 · 전월세 보증금 — 예금 · 연금 적립금은 재산 점수에 안 들어갑니다',{s:15,w:700,c:C.mute,a:'middle'});
    put('assetGates',svgW(1136,400,s));})();

  /* 연금저축 · IRP 세 단계 */
  (function(){var S=[{k:'넣을 때',t:'세액공제',d:'소득에 따라 13.2% 또는 16.5%',c:C.pos},{k:'굴릴 때',t:'과세이연',d:'세금을 지금 안 떼고 미룸',c:C.blue},{k:'받을 때',t:'연금소득세',d:'3.3~5.5% · 기준 넘으면 합산 또는 16.5%',c:C.warn},{k:'중간에 깨면',t:'기타소득세 16.5%',d:'공제받은 원금 + 수익에',c:C.neg}],s='';
    S.forEach(function(x,i){var X=30+i*274;s+=R(X,60,250,200,'#fff',{rx:18})+R(X,60,250,8,x.c,{rx:4})+T(X+125,108,x.k,{s:18,w:800,c:C.sub,a:'middle'})+T(X+125,152,x.t,{s:26,w:800,c:x.c===C.neg?C.negT:(x.c===C.warn?C.warnT:(x.c===C.pos?C.posT:C.blueT)),a:'middle'});
      var d=x.d.split(' · ');d.forEach(function(t,j){s+=T(X+125,192+j*24,t,{s:15,w:700,c:C.mute,a:'middle'});});
      if(i<2)s+=T(X+262,166,'→',{s:28,w:800,c:C.gray,a:'middle'});});
    s+=T(568,310,'과세이연은 비과세가 아닙니다 — 공제받은 원금과 굴린 수익 전부에 받을 때 세금이 붙습니다',{s:18,w:800,c:C.negT,a:'middle'});
    put('pensionSteps',svgW(1136,330,s));})();

  /* 같은 연금이 지나는 문 넷 */
  (function(){var D=['① 받을 때 세금','② 종합과세 합산','③ 건보료 소득','④ 피부양자 판정'],P=[{k:'예금 이자',v:['15.4%','기준 넘으면','기준 넘으면 100%','들어감'],c:C.sub},{k:'연금저축 · IRP',v:['3.3~5.5%','기준 넘으면','지금은 0 (검토 중)','지금은 안 들어감'],c:C.blueT},{k:'공적연금',v:['연금소득','합산','50%','들어감'],c:C.warnT},{k:'비과세 연금보험',v:['0','안 합쳐짐','0','안 들어감'],c:C.posT}],s='';
    D.forEach(function(d,j){s+=R(250+j*218,20,206,52,C.ink,{rx:12})+T(353+j*218,53,d,{s:17,w:800,c:'#fff',a:'middle'});});
    P.forEach(function(p,i){var y=90+i*72,last=i===3;s+=R(20,y,1096,62,last?C.posL:'#fff',{rx:14,st:last?C.pos:null,sw:2})+T(40,y+38,p.k,{s:19,w:800,c:p.c});
      p.v.forEach(function(v,j){s+=T(353+j*218,y+38,v,{s:17,w:800,c:last?C.posT:C.ink2,a:'middle'});});});
    put('fourGates',svgW(1136,390,s));})();

  /* 비과세 매력 여섯 — 카드는 HTML 로 */
  /* ══ 부자들의 고민 — 통계 그림 (KB금융 「2025 한국 부자 보고서」 · 국세청 국세통계포털)
     값은 아래 줄에서 바로 그립니다 — 출처 줄(.src)과 같은 값입니다. 「계산」 이라 적은 칸은 보고서 값끼리 뺀 나머지입니다. ══ */
  /* 부자 수 — 2011 · 2024 · 2025 (금융자산 10억원 이상, 만명) */
  (function(){var D=[{y:'2011',v:13,lab:'13만명'},{y:'2024',v:46.1,lab:'46.1만명'},{y:'2025',v:47.6,lab:'47.6만명'}],s='',base=300,k=230/50;
    D.forEach(function(d,i){var x=120+i*250,h=d.v*k,last=i===2;
      s+=R(x,base-h,150,h,last?C.blue:C.blue2,{rx:14})+T(x+75,base-h-16,d.lab,{s:28,w:800,c:last?C.blueT:C.ink2,a:'middle'})+T(x+75,base+34,d.y+'년',{s:20,w:800,c:C.sub,a:'middle'});});
    s+='<g transform="translate(850 40)">'+R(0,0,270,250,'#fff',{rx:20})+T(135,52,'총 금융자산',{s:18,w:800,c:C.sub,a:'middle'})+T(135,100,'3,066조원',{s:36,w:800,c:C.blueT,a:'middle'})+
      T(135,150,'수도권',{s:18,w:800,c:C.sub,a:'middle'})+T(135,196,'69.2%',{s:36,w:800,c:C.ink,a:'middle'})+T(135,228,'서울 43.7% · 경기 22.5%',{s:15,w:700,c:C.mute,a:'middle'})+'</g>';
    put('richGrowth',svgW(1136,350,s));})();

  /* 부자의 총자산 — 100% 막대 (부동산 54.8 · 금융 37.1 · 그 밖 8.1) */
  (function(){var segs=[
      {k:'거주용 주택',v:31.0,c:'#1B64DA'},{k:'거주용 외 주택',v:10.4,c:'#3182F6'},{k:'빌딩 · 상가',v:8.7,c:'#64A8FF'},{k:'그 밖 부동산(계산)',v:4.7,c:'#A9CCFF'},
      {k:'유동성금융(금 포함)',v:12.0,c:'#03B26C'},{k:'예적금',v:9.7,c:'#3DC48C'},{k:'주식',v:7.9,c:'#6FD1A6'},{k:'그 밖 금융(계산)',v:7.5,c:'#B4E8CF'},{k:'그 밖 자산(계산)',v:8.1,c:'#D1D6DB'}];
    var W=1076,x=30,y=120,s=T(30,60,'부동산 54.8%',{s:30,w:800,c:C.blueT})+T(30+W*0.548+10,60,'금융 37.1%',{s:30,w:800,c:C.posT})+T(1106,60,'그 밖 8.1%',{s:20,w:800,c:C.mute,a:'end'});
    segs.forEach(function(g,i){var w=W*g.v/100;s+=R(x,y,w-3,86,g.c,{rx:8});
      if(g.v>=7)s+=T(x+w/2,y+52,g.v.toFixed(1),{s:22,w:800,c:'#fff',a:'middle'});
      var lx=30+(i%3)*360,ly=y+138+Math.floor(i/3)*36;s+=R(lx,ly-15,16,16,g.c,{rx:4})+T(lx+24,ly,g.k+' '+g.v.toFixed(1)+'%',{s:17,w:700,c:C.ink2});x+=w;});
    put('assetMix',svgW(1136,330,s));})();

  /* 부자가 묻는 것 — 자산관리 관심사 (복수 응답, %) */
  (function(){var rows=[{k:'국내 부동산 투자',v:37.3},{k:'국내 금융 투자',v:37.0},{k:'금 · 보석 등 실물',v:33.3},{k:'경제 동향 정보',v:27.8},{k:'세무 상담',v:20.0,hl:1},{k:'은퇴 · 노후 상담',v:16.3,hl:1}];
    bigBars('richAsk',rows.map(function(r){return {k:r.k,v:r.v,c:r.hl?C.blue:C.gray2,t:r.hl?C.blueT:C.ink2,lab:r.v.toFixed(1)+'%'};}),42,{rh:58,x0:300,right:160});})();

  /* 상속세를 낸 사람 — 사망자 대비 과세 비율 (%) */
  (function(){var D=[{y:2020,v:3.34},{y:2021,v:4.01},{y:2022,v:4.23},{y:2023,v:5.66},{y:2024,v:5.91}],s='',base=300,k=220/16;
    D.forEach(function(d,i){var x=70+i*150,h=d.v*k;s+=R(x,base-h,96,h,i===4?C.neg:'#F8A3AB',{rx:12})+T(x+48,base-h-14,d.v.toFixed(2)+'%',{s:22,w:800,c:i===4?C.negT:C.ink2,a:'middle'})+T(x+48,base+32,d.y+'',{s:18,w:800,c:C.sub,a:'middle'});});
    var x=70+5*150+60,h=14.67*k;s+=R(x,base-h,110,h,C.negT,{rx:12})+T(x+55,base-h-14,'14.67%',{s:24,w:800,c:C.negT,a:'middle'})+T(x+55,base+32,'2024 서울',{s:18,w:800,c:C.negT,a:'middle'});
    s+=T(70,40,'2024년 과세 대상 2만1,193명',{s:22,w:800,c:C.ink})+T(70,68,'피상속인 35만8,979명 중 · 사망자 대비 비율(%)',{s:15,w:700,c:C.mute});
    put('inhRate',svgW(1136,350,s));})();
  /* ══ 기준값 — 세율 · 보험료율은 출처 · 시점과 함께 여기 한 곳에만 (CLAUDE.md 5번) ══
     ★ 「기준 금액」(사적연금 분리과세 기준 · 금융소득 종합과세 기준 · 피부양자 기준 · 재산 공제 · 과세표준 구간 금액)은
       적지 않습니다 (2번) — 해마다 바뀔 수 있어 계산기 빈칸에 그해 국세청 · 공단 값을 넣어 씁니다. */
  var BASE={
    hi:{v:7.19,k:'건강보험료율',u:'%',src:'보건복지부 건강보험정책심의위원회 — 2026년 7.19%(2025.8.28 의결) · 2027년 동결(2026.9.8)'},
    ltc:{v:13.90,k:'장기요양 ÷ 건보료',u:'%',src:'장기요양위원회 2027년 0.9994% = 건보료 대비 13.90%(2026.10.30 의결)'},
    pt:{v:211.5,k:'재산 점수당 금액',u:'원',src:'보건복지부 2026.9.8 — 2027년 유지'},
    evPub:{v:50,k:'지역 평가율 · 연금 · 근로',u:'%',src:'국민건강보험공단 지역가입자 부과체계'},
    evBiz:{v:100,k:'지역 평가율 · 사업(임대) · 이자 · 배당 · 기타',u:'%',src:'국민건강보험공단 지역가입자 부과체계'},
    intTax:{v:15.4,k:'이자 · 배당 원천징수',u:'%',src:'소득세 14% + 지방소득세 — 국세청'},
    sep:{v:16.5,k:'사적연금 기준 초과 시 분리과세 선택',u:'%',src:'국세청 연금계좌 안내'},
    early:{v:16.5,k:'연금 외 수령(중도 해지) 기타소득세',u:'%',src:'국세청 연금계좌 안내'},
    penTax:{v:'5.5 · 4.4 · 3.3',k:'연금소득세(나이에 따라)',u:'%',src:'국세청 연금계좌 안내 — 나이 구간은 그해 국세청 값으로'},
    credit:{v:'13.2 · 16.5',k:'연금계좌 세액공제율(소득에 따라)',u:'%',src:'국세청 연금계좌 안내 — 소득 구간 · 한도는 그해 값으로'},
    brk:{v:'6 ~ 45',k:'종합소득세 세율(누진)',u:'%',src:'소득세법 — 구간 금액은 그해 국세청 값으로 · 지방소득세 10% 별도'}};
  function hiF(){return BASE.hi.v/100*(1+BASE.ltc.v/100);}   /* 소득 1원당 건보료 + 장기요양 */

  function baseHTML(){
    return '<div class="tw"><table><thead><tr><th>항목</th><th>값</th><th>출처 · 시점</th></tr></thead><tbody>'+
      Object.keys(BASE).map(function(k){var b=BASE[k];return '<tr><td>'+b.k+'</td><td><b>'+b.v+b.u+'</b></td><td class="srcc">'+b.src+'</td></tr>';}).join('')+
      '<tr class="blank"><td>사적연금 분리과세 기준 · 금융소득 종합과세 기준 · 피부양자 기준 · 재산 기본공제</td><td><b>비워 둠</b></td><td class="srcc">그해 국세청 · 공단 고시 값을 계산기 빈칸에 — 외운 숫자를 쓰지 않습니다</td></tr>'+
      '</tbody></table></div>';
  }

  /* ══ 계산 — 한 해 · 만원 단위 (화면 · 풀이 · 계산기가 모두 이 함수 하나를 부릅니다) ══ */
  function crunch(o){
    /* o: P 공적연금 · Rt 임대 소득금액 · A 받을 연금(한 해) · m 한계세율(%) · pr 연금소득세율(%) · Yr 받는 해
          penLim 사적연금 기준(null=모름) · finLim 금융소득 기준(null=모름) */
    var h=hiF(),cur=(o.P*BASE.evPub.v/100+o.Rt*BASE.evBiz.v/100)*h;
    var mt=o.m*1.1/100, penLow=o.A*o.pr/100, penHigh=Math.min(o.A*mt,o.A*BASE.sep.v/100), penPick=o.A*mt<=o.A*BASE.sep.v/100?'종합과세':'16.5% 분리과세';
    var pen={k:'연금저축 · IRP',tax:o.penLim==null?null:(o.A<=o.penLim?penLow:penHigh),lo:penLow,hi:penHigh,pick:penPick,hp:0,hpIf:o.A*BASE.evPub.v/100*h};
    var depBase=o.A*BASE.intTax.v/100, depExtra=Math.max(0,mt-BASE.intTax.v/100);
    var dep={k:'예금 이자',lo:depBase,hi:null,hpLo:0,hpHi:o.A*BASE.evBiz.v/100*h};
    function depOver(lim){return depBase+Math.max(0,o.A-lim)*depExtra;}
    dep.over=depOver;
    if(o.finLim==null){dep.tax=null;dep.hp=null;}
    else if(o.A<=o.finLim){dep.tax=depBase;dep.hp=0;}
    else{dep.tax=depOver(o.finLim);dep.hp=dep.hpHi;}
    var nt={k:'비과세 연금보험',tax:0,hp:0};
    return {cur:cur,h:h,mt:mt,pen:pen,dep:dep,nt:nt};
  }
  function w1(v){return v==null?'—':(Math.round(v*10)/10).toLocaleString()+'만원';}

  /* ══ 논리 · 근거 — 판 X748 · 사장님 말씀 2026-12-05 「실제 논리와, 관련된 자료 이해를 높일수 있도록 도와줘」 ══
     계산 장의 숫자가 <b>왜</b> 그렇게 나오는지 — 한 줄 답 → 논리 사슬 → 홍길동 숫자 → 근거 법령 → 흔한 오해 → 고객에게 묻는 말.
     ★ 교재(논리 · 근거 탭 · 논리 지도)와 덱(🧠 논리 · L 키)이 <b>이 한 표</b>를 같이 씁니다 (5번).
     ★ 숫자는 손으로 적지 않고 BASE · crunch 로 셉니다 — 계산 장과 같은 값이 나옵니다.
     ★ 법령은 조문 이름까지만 — 기준 금액 · 나이 · 기간은 적지 않습니다 (2번). 조문 번호는 국가법령정보센터에서 대조한 것만.
     ★ 비과세는 언제나 「요건 충족 시」 · 개별 세액은 세무 전문가에게. */
  function lgHong(){return crunch({P:1200,Rt:2400,A:1800,m:24,pr:5.5,Yr:20,penLim:null,finLim:null});}  /* 홍길동 견본 — 계산 장 · 교재 계산기와 같은 숫자 */
  function lgN(v){return (Math.round(v*10)/10).toLocaleString();}
  var LOGIC=[
    {id:'L1',kind:'logic',lv:[3,7],q:'연금을 「합쳐서」 받으면 왜 세금이 커지나',
     one:'세금은 소득 하나하나가 아니라 <b>한 바구니에 합친 금액</b>에 매기고, 새로 더한 돈은 <b>맨 위 칸 세율</b>을 맞기 때문입니다.',
     chain:[['소득을 나눈다','종합 · 퇴직 · 양도 — 셋으로 나눕니다'],['종합은 합친다','이자 · 배당 · 사업 · 근로 · 연금 · 기타를 한 바구니에'],['누진 세율','합친 금액이 클수록 위 칸은 높은 세율'],['맨 위 칸','새로 더한 돈은 이미 쌓인 소득 <b>위에</b> 얹힙니다'],['지방소득세','국세의 10%를 더 냅니다']],
     ex:function(){var r=lgHong();return '임대 소득이 이미 바구니에 있는 홍길동 님이 연금 1,800만원을 <b>합쳐서</b> 받으면 — 맨 위 칸이 24%라고 할 때 1,800 × 24% × 1.1 = <b>'+lgN(1800*r.mt)+'만원</b>. 같은 돈을 이자로 받으면 원천징수 '+BASE.intTax.v+'%(= '+lgN(1800*BASE.intTax.v/100)+'만원)로 끝날 수도 있습니다(금융소득 기준 안쪽일 때).';},
     law:[['소득세법 제4조 (소득의 구분)','소득을 종합 · 퇴직 · 양도로 나눔'],['소득세법 제14조 (과세표준의 계산)','종합소득은 합산 · 분리과세하는 것은 빼고'],['소득세법 제55조 (세율)','종합소득 과세표준에 누진 세율']],
     trap:'「연금은 세율이 낮다」 — 낮은 세율은 <b>따로 낼 때</b> 이야기입니다. 합쳐지면 맨 위 칸 세율을 맞습니다.',
     ask:'지금 다른 소득(임대 · 사업)이 있으시면, 연금이 그 위에 얹힐지 따로 갈지 먼저 같이 볼까요?'},
    {id:'L2',kind:'logic',lv:[3,4],q:'임대 소득은 왜 「종합과세」 인가',
     one:'부동산 임대는 세법에서 <b>사업소득</b>입니다. 사업소득은 바구니에 합쳐지고, 건보료에서도 <b>전액</b> 잡힙니다.',
     chain:[['임대 = 사업','부동산업 · 임대업 소득은 사업소득'],['바구니로','다른 종합소득과 합산 → 누진 세율'],['경비를 뺀 금액','월세 합계가 아니라 필요경비를 뺀 소득금액'],['건보료 100%','지역가입자 평가에서 사업소득은 전액 반영']],
     ex:function(){return '홍길동 님 임대 소득금액 2,400만원 → 건보료(장기요양 포함) 2,400 × '+BASE.evBiz.v+'% × '+BASE.hi.v+'% × (1 + '+BASE.ltc.v+'%) = <b>'+lgN(2400*BASE.evBiz.v/100*hiF())+'만원</b>. 세금은 이 2,400만원이 바구니 바닥을 먼저 채워, 뒤에 오는 연금이 더 높은 칸에 얹힙니다.';},
     law:[['소득세법 제19조 (사업소득)','부동산업 · 임대업에서 생기는 소득을 사업소득으로'],['국민건강보험법 시행규칙 제44조','소득 종류별 평가 — 사업소득은 전액']],
     trap:'「임대는 따로 신고하면 된다」 — 주택 임대에 따로 고를 수 있는 특례가 있지만 <b>요건이 있습니다</b>. 해당 여부는 세무 전문가에게.',
     ask:'임대 소득은 경비를 빼고 한 해 얼마쯤으로 신고하고 계세요?'},
    {id:'L3',kind:'logic',lv:[4,7],q:'은퇴 후 건강보험료는 어떻게 매겨지나',
     one:'지역가입자 건보료는 <b>소득분 + 재산분</b>입니다. 소득은 종류마다 평가율을 곱해 모으고, <b>비과세소득은 처음부터 빠집니다</b>.',
     chain:[['소득을 모은다','이자 · 배당 · 사업 · 근로 · 연금 · 기타'],['비과세는 뺀다','소득세법의 비과세소득은 소득월액에서 제외'],['평가율','사업 · 이자 · 배당 '+BASE.evBiz.v+'% · 연금 · 근로 '+BASE.evPub.v+'%'],['× 보험료율','건보 '+BASE.hi.v+'% + 장기요양(건보료의 '+BASE.ltc.v+'%)'],['+ 재산분','재산 점수 × 점수당 '+BASE.pt.v+'원 — 고지서 값으로']],
     ex:function(){var r=lgHong(),a=1200*BASE.evPub.v/100,b=2400*BASE.evBiz.v/100;return '홍길동 님: 공적연금 1,200 × '+BASE.evPub.v+'% = '+lgN(a)+' · 임대 2,400 × '+BASE.evBiz.v+'% = '+lgN(b)+' → 합 '+lgN(a+b)+'만원 × '+BASE.hi.v+'% × (1 + '+BASE.ltc.v+'%) = <b>한 해 '+lgN(r.cur)+'만원</b>(소득분만 · 재산분 별도).';},
     law:[['국민건강보험법 시행령 제41조 (소득월액)','어떤 소득을 넣는지 · 비과세소득은 제외'],['국민건강보험법 시행규칙 제44조','근로 · 연금은 절반, 나머지는 전액으로 평가']],
     trap:'「연금이 있으면 건보료가 다 붙는다」 — 연금도 <b>종류에 따라</b> 다릅니다. 공적연금은 절반 반영, 비과세 연금은 소득이 아닙니다.',
     ask:'고지서 한번 같이 보실까요? 소득분과 재산분 중 어느 쪽이 더 큰지부터 보면 길이 보입니다.'},
    {id:'L4',kind:'logic',lv:[4,5],q:'연금저축 · IRP 연금은 왜 지금 건보료가 없나',
     one:'시행령에는 연금소득이 들어 있지만, 공단은 지금 <b>공적연금에만</b> 부과합니다. <b>지금 제도</b>일 뿐이라 바뀔 수 있습니다.',
     chain:[['시행령','소득월액에 연금소득이 들어감'],['지금 실무','공단은 사적연금에는 부과하지 않음(보도)'],['그래서 지금','연금저축 · IRP 연금 건보료 0'],['바뀐다면','공적연금처럼 '+BASE.evPub.v+'% 평가가 붙을 수 있음']],
     ex:function(){var r=lgHong();return '홍길동 님 연금저축 1,800만원 — 지금 건보료 <b>0원</b>. 공적연금과 같이 매긴다면 1,800 × '+BASE.evPub.v+'% × '+BASE.hi.v+'% × (1 + '+BASE.ltc.v+'%) = <b>'+lgN(r.pen.hpIf)+'만원</b>. 비과세 연금은 처음부터 소득이 아니라 이 갈림에 서지 않습니다.';},
     law:[['국민건강보험법 시행령 제41조 (소득월액)','연금소득을 소득월액에 넣음'],['뉴시스 2025.8.14 「건보공단, 사적연금에 건보료 미부과」','지금 실무는 공적연금만']],
     trap:'「연금저축은 건보료가 영원히 없다」 — <b>지금 제도</b>입니다. 단정하지 않습니다.',
     ask:'노후 연금이 어느 그릇에서 나오는지 섞어 두면, 제도가 바뀌어도 한쪽은 지킬 수 있지 않을까요?'},
    {id:'L5',kind:'logic',lv:[5],q:'연금저축 · IRP 세금은 「없어지나」, 「미뤄지나」',
     one:'<b>미뤄집니다.</b> 넣을 때 세금을 돌려받고(세액공제), 굴릴 때 안 내고, <b>받을 때 냅니다</b>.',
     chain:[['넣을 때','세액공제 — 그해 세금에서 뺌'],['굴릴 때','수익에 세금을 안 냄(과세이연)'],['받을 때','연금소득세 '+BASE.penTax.v+'%(나이에 따라)'],['기준을 넘으면','종합과세 또는 '+BASE.sep.v+'% 분리과세 중 고름'],['연금 외로 빼면','기타소득세 '+BASE.early.v+'%']],
     ex:function(){var r=lgHong();return '홍길동 님 연금저축 1,800만원 — 기준 안쪽이면 '+r.pen.lo.toFixed(1)+'만원('+BASE.penTax.v.split(' · ')[0]+'% 예), 기준을 넘으면 합산 '+lgN(1800*r.mt)+'과 분리과세 '+lgN(1800*BASE.sep.v/100)+' 중 작은 <b>'+lgN(r.pen.hi)+'만원</b>. 기준 금액은 그해 국세청 값으로 넣습니다.';},
     law:[['소득세법 제59조의3 (연금계좌세액공제)','넣을 때 산출세액에서 공제'],['소득세법 제14조 · 제64조의4','사적연금 분리과세 선택 · 연금소득 세액 계산 특례']],
     trap:'「연금저축은 세금이 없다」 — 돌려받은 세금은 <b>받을 때 다시 냅니다</b>. 공제받은 만큼이 나중 과세 대상입니다.',
     ask:'지금 돌려받는 세금과 나중에 낼 세금 — 어느 해 세율이 더 높을 것 같으세요?'},
    {id:'L6',kind:'logic',lv:[6],q:'비과세는 왜 「네 문」 어디에도 안 걸리나',
     one:'요건을 갖춘 저축성보험의 차익은 이자소득에서 <b>빠집니다</b>. 소득이 아니니 세금 · 종합과세 · 건보료 · 피부양자 판정에 <b>들어갈 자리가 없습니다</b>(요건 충족 시).',
     chain:[['뿌리는 하나','요건을 갖추면 보험차익이 이자소득에서 제외'],['① 세금','과세할 소득이 아님 → 0'],['② 종합과세','금융소득에 안 더해짐 → 바구니 밖'],['③ 건보료','소득월액에서 비과세소득 제외 → 0'],['④ 피부양자','소득 판정에 안 들어감']],
     ex:function(){var r=lgHong();return '같은 1,800만원 — 예금 이자면 세금 '+lgN(r.dep.lo)+'만원부터, 금융소득 기준을 넘으면 건보료 '+lgN(r.dep.hpHi)+'만원까지 · 비과세 연금보험이면 세금 <b>0</b> · 건보료 <b>0</b>(요건 충족 시).';},
     law:[['소득세법 제16조 제1항 제9호 (이자소득)','요건을 갖춘 저축성보험 · 종신형 연금보험 차익은 이자소득에서 제외'],['소득세법 시행령 제25조','저축성보험 차익의 계산 · 요건 — 계약자를 바꾸면 바꾼 날이 최초 납입일'],['국민건강보험법 시행령 제41조','소득월액에서 비과세소득 제외']],
     trap:'「비과세 상품입니다」 — 결론이 아니라 <b>요건</b>입니다. 계약자를 바꾸거나 요건 하나가 어긋나면 그 차익은 다시 이자소득이 됩니다.',
     ask:'이 돈, 중간에 계약자를 바꾸거나 깰 일은 없으실까요? 그게 비과세의 첫 요건이라서요.'},
    {id:'L7',kind:'logic',lv:[3,6],q:'금융소득 「종합과세」 는 정확히 어떻게 계산되나',
     one:'이자 · 배당이 기준을 넘으면 <b>두 방식으로 계산해 큰 쪽</b>을 냅니다. 넘는 몫이 다른 소득과 합쳐져 맨 위 칸 세율을 맞습니다.',
     chain:[['기준 안쪽','원천징수 '+BASE.intTax.v+'%로 끝'],['기준을 넘으면','넘는 몫을 종합소득에 합산'],['비교과세','합산해 누진 세율로 계산 vs 전부 원천징수 세율로 계산'],['큰 쪽','둘 중 큰 세액을 냄'],['건보료','이자 · 배당은 '+BASE.evBiz.v+'% 평가로 따라옴']],
     ex:function(){var r=lgHong(),x=Math.max(0,r.mt-BASE.intTax.v/100)*100;return '맨 위 칸이 24%인 홍길동 님 — 기준을 넘는 이자 <b>100만원마다 '+lgN(x)+'만원</b>이 더 나갑니다((24% × 1.1) − '+BASE.intTax.v+'%). 기준 금액은 빈칸 — 그해 국세청 값으로 넣습니다.';},
     law:[['소득세법 제62조','이자소득 등 종합과세 시 세액 계산 특례 — 두 계산 중 큰 금액']],
     trap:'「기준을 넘으면 이자 전체에 높은 세율」 — <b>넘는 몫</b>이 합쳐집니다. 그래도 비교과세라 원천징수보다 적게 내지는 않습니다.',
     ask:'예금 이자 · 배당이 한 해 얼마쯤 나오세요? 해마다 들쭉날쭉하신가요?'},
    {id:'L8',kind:'logic',lv:[9],q:'사망보험금에 상속세가 붙는 자리 — 계약 관계',
     one:'<b>보험료를 낸 사람</b>이 돌아가신 분이면 그 보험금은 상속재산으로 봅니다. 증권의 이름이 아니라 <b>실제로 누가 냈는가</b>가 기준입니다.',
     chain:[['계약자 = 돌아가신 분','보험금을 상속재산으로 봄'],['이름은 자녀, 돈은 부모','실제 낸 사람을 계약자로 보고 같게'],['일부만 냈으면','낸 보험료 비율만큼만 상속재산'],['합산 뒤 계산','다른 재산과 합치고 공제 뒤 세율 — 세액은 세무 전문가']],
     ex:function(){return '<div class="lgtw"><table class="lgt"><tr><th>계약자 (실제 납입)</th><th>피보험자</th><th>수익자</th><th>상속재산으로 보나</th></tr><tr><td>아버지</td><td>아버지</td><td>자녀</td><td><b>본다</b></td></tr><tr><td>자녀 이름 · 아버지 돈</td><td>아버지</td><td>자녀</td><td><b>본다</b>(실제 납입 기준)</td></tr><tr><td>자녀 (자기 소득으로)</td><td>아버지</td><td>자녀</td><td>보지 않는다 · 다른 세금 여부는 세무 전문가</td></tr></table></div>';},
     law:[['상속세 및 증여세법 제8조 (상속재산으로 보는 보험금)','계약자가 피상속인이거나 실제로 보험료를 냈으면 상속재산'],['상속세 및 증여세법 시행령 제4조','낸 보험료 비율만큼 계산']],
     trap:'「보험금은 상속세가 없다」 — 계약 관계에 따라 <b>상속재산</b>입니다. 상속세 납부용 보험은 계약 관계를 먼저 봅니다.',
     ask:'보험료는 지금 누구 통장에서 나가고 있을까요?'},
    {id:'D1',kind:'data',lv:[1,9],q:'자료 읽기 — KB 「2025 한국 부자 보고서」',
     one:'「부자」 는 <b>금융자산 10억원 이상</b>을 가진 개인으로 정한 보고서의 말입니다. 부자 수는 추정치, 자산 구성 · 관심사는 부자 설문의 응답입니다.',
     chain:[['정의','금융자산 10억원 이상 개인 — 부동산은 정의에 안 들어감'],['얼마나','47만 6천 명 · 인구의 0.92%'],['자산 구성','부동산 54.8% · 금융 37.1% — 합 100에서 나머지가 그 밖'],['관심사','부동산 37.3 · 금융 37.0 … — 여러 개 골라 합이 100을 넘음']],
     ex:function(){return '읽는 법 — 「세무상담 20.0%」 는 부자 다섯 명 중 한 명이 <b>그것을 골랐다</b>는 뜻입니다(여러 개 고름). 「부동산 54.8%」 는 자산을 100으로 놓은 <b>나눔</b>이라 합이 100입니다. 두 숫자는 재는 방식이 다릅니다.';},
     law:[['KB금융지주 경영연구소 「2025 한국 부자 보고서」 (2025.12.14)','부자 수 · 자산 · 관심사']],
     trap:'「부자 37%가 부동산을 산다」 — 관심 있다고 <b>고른</b> 비율이지 산 비율이 아닙니다.',
     ask:'요즘 가장 많이 신경 쓰시는 게 이 중 어느 쪽이세요?'},
    {id:'D2',kind:'data',lv:[9],q:'자료 읽기 — 상속세 과세 비율 (국세청)',
     one:'2024년 돌아가신 분 <b>35만 8,979명 중 2만 1,193명(5.91%)</b>이 상속세 과세 대상이었습니다. 서울은 14.67%.',
     chain:[['분모','그해 피상속인(돌아가신 분) 전체'],['분자','상속세 과세 대상 인원'],['흐름','2020년 3.34% → 2024년 5.91% — 다섯 해 사이 약 1.8배'],['지역','서울 14.67% — 집값이 분자를 키움']],
     ex:function(){return '읽는 법 — 전국은 돌아가신 분 <b>약 17명 중 1명</b>, 서울은 <b>약 7명 중 1명</b>꼴입니다('+lgN(358979/21193)+' · '+lgN(100/14.67)+'). 같은 숫자를 「5.91%」 로만 말하면 멀게 들리고, 「몇 명 중 한 명」 으로 말하면 가깝게 들립니다.';},
     law:[['국세청 국세통계포털 (머니투데이 2025.7.7 · 뉴데일리 2025.7.8 보도)','연도별 과세 비율 · 서울 비율']],
     trap:'「5.91% 니까 나와는 상관없다」 — 서울 아파트 한 채가 있으면 분자에 들어갈 수 있습니다. 해당 여부는 세무 전문가와 재산 목록으로.',
     ask:'지금 재산 목록을 한 장에 적어 보신 적 있으세요?'},
    {id:'D3',kind:'data',lv:[4],q:'자료 읽기 — 「건보료가 또 올랐다」 는 정확히 무엇인가',
     one:'2027년 <b>건강보험료율은 '+BASE.hi.v+'%로 동결</b>, 오른 것은 <b>장기요양보험료</b>(소득의 '+(BASE.hi.v*BASE.ltc.v/100).toFixed(4)+'% · 건보료 대비 '+BASE.ltc.v+'%)입니다. 고지서는 둘을 합쳐 오니 오른 것처럼 보입니다.',
     chain:[['건보료율','2026년 '+BASE.hi.v+'% → 2027년 동결'],['장기요양','2027년 '+(BASE.hi.v*BASE.ltc.v/100).toFixed(4)+'% — 5.78% 인상'],['고지서','건보료 + 장기요양을 합쳐 청구'],['재산','점수당 '+BASE.pt.v+'원 — 2027년 유지']],
     ex:function(){return '소득 1만원당(지역 · 전액 반영 소득) — 건보 '+lgN(BASE.hi.v*100)+'원 + 장기요양 '+lgN(BASE.hi.v*BASE.ltc.v)+'원 = <b>'+lgN(hiF()*10000)+'원</b>.';},
     law:[['보건복지부 건강보험정책심의위원회 (2026.9.8)','2027년 건보료율 동결'],['장기요양위원회 (2026.10.30)','2027년 장기요양보험료율']],
     trap:'「건보료율이 또 올랐다」 — 2027년은 <b>동결</b>입니다. 오른 것은 장기요양입니다. 고객 앞에서 바로잡으면 신뢰가 생깁니다.',
     ask:'고지서에 장기요양이 따로 찍혀 있는 것 보셨어요?'}
  ];
  function lgById(id){for(var i=0;i<LOGIC.length;i++)if(LOGIC[i].id===id)return LOGIC[i];return null;}
  /* 카드 하나 — 교재 · 덱이 같은 모양으로 씁니다 */
  function logicCard(L){
    return '<div class="lgc" id="lg-'+L.id+'"><div class="lgk">'+(L.kind==='data'?'📊 자료 읽기':'🧠 논리')+' · '+L.id+'</div><h4 class="lgq">'+L.q+'</h4>'+
      '<div class="lgone">'+L.one+'</div>'+
      '<div class="lgch">'+L.chain.map(function(s,i){return (i?'<i class="lgar">→</i>':'')+'<div class="lgst"><b>'+(i+1)+'</b><span>'+s[0]+'</span><small>'+s[1]+'</small></div>';}).join('')+'</div>'+
      '<div class="lgex"><span>'+(L.kind==='data'?'숫자 읽기':'홍길동 님 숫자로')+'</span>'+L.ex()+'</div>'+
      '<div class="lgrow"><div class="lglaw"><span>근거</span>'+L.law.map(function(x){return '<p><b>'+x[0]+'</b> — '+x[1]+'</p>';}).join('')+'</div>'+
      '<div class="lgside"><div class="lgtrap"><span>흔한 오해</span>'+L.trap+'</div><div class="lgask"><span>💬 이렇게 물어보세요</span>「'+L.ask+'」</div></div></div></div>';}
  function logicFoot(){return '<p class="lgfoot">조문은 국가법령정보센터의 조문 이름까지만 적었습니다 — 기준 금액 · 나이 · 기간은 그해 값으로 확인합니다. 세금 · 건보료는 <b>지금 제도 기준</b>, 비과세는 <b>요건 충족 시</b>, 개별 세액은 세무 전문가에게.</p>';}
  /* 논리 지도 — 돈 한 줄기가 세금 · 건보료로 가는 길 (직접 그림 · 9번) */
  put('logicMap',(function(){var W=1100,H=430,s='',bx=function(x,y,w,h,t,sub,c,tc){return R(x,y,w,h,c,{rx:14})+T(x+w/2,y+(sub?h/2-4:h/2+7),t,{s:19,w:800,c:tc||'#fff',a:'middle'})+(sub?T(x+w/2,y+h/2+20,sub,{s:13,w:600,c:tc||'#fff',a:'middle'}):'');},
    ar=function(x1,y1,x2,y2,l){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+C.gray+'" stroke-width="3" marker-end="url(#lgA)"/>'+(l?T((x1+x2)/2+(x1===x2?10:0),(y1+y2)/2-8,l,{s:14,w:800,c:C.sub,a:x1===x2?'start':'middle'}):'');};
    s+='<defs><marker id="lgA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+C.gray+'"/></marker></defs>';
    s+=bx(20,170,170,80,'돈이 들어온다','연금 · 이자 · 임대',C.ink2);
    s+=bx(250,170,170,80,'소득인가?','소득세법이 정함',C.blue);
    s+=ar(190,210,250,210);
    s+=bx(250,330,170,74,'비과세 — 아니오','요건 충족 시',C.pos);s+=ar(335,250,335,330,'아니오');
    s+=bx(480,40,190,74,'따로 낸다','분리과세 · 원천징수',C.blue2);
    s+=bx(480,170,190,80,'바구니에 합친다','종합소득',C.blue);
    s+=ar(420,195,480,90,'고를 수 있는 것');s+=ar(420,210,480,210,'예');
    s+=bx(730,170,170,80,'누진 세율','맨 위 칸 세율',C.neg);s+=ar(670,210,730,210);
    s+=bx(730,40,170,74,'건보료','평가율 × 보험료율',C.warn);s+=ar(575,170,780,114);
    s+=bx(930,105,150,90,'고지서','세금 + 건보료',C.ink);s+=ar(900,77,930,140);s+=ar(900,210,930,165);
    s+=bx(480,330,420,74,'세금 0 · 종합과세 밖 · 건보료 0 · 피부양자 판정 밖','소득이 아니라 네 문에 들어갈 자리가 없음',C.posL,C.posT);s+=ar(420,367,480,367);
    return sv(W,H,s);})());
  /* 논리 카드 모양 — 교재 · 덱 둘 다 이 한 벌 (색은 옷 변수) */
  (function lgCss(){if(typeof document==='undefined'||!document.head&&!document.documentElement)return;var st=document.createElement('style');st.id='logicCss';st.textContent=
    '.lgc{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px 20px;margin:0 0 16px;box-shadow:var(--sh)}'+
    '.lgk{font-size:12px;font-weight:800;color:var(--kick);letter-spacing:.02em}.lgq{font-size:21px;font-weight:var(--fhw);font-family:var(--fh);margin:4px 0 8px;line-height:1.35;color:var(--ink)}'+
    '.lgone{background:var(--ac-l);color:var(--ac-dd);border-radius:12px;padding:10px 14px;font-size:15.5px;line-height:1.6;font-weight:600}'+
    '.lgch{display:flex;align-items:stretch;gap:6px;margin:12px 0;flex-wrap:wrap}.lgst{flex:1 1 120px;background:var(--ac-ll);border:1px solid var(--line);border-radius:12px;padding:9px 10px;display:flex;flex-direction:column;gap:2px;min-width:0}'+
    '.lgst b{width:22px;height:22px;border-radius:7px;background:var(--ac);color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}.lgst span{font-weight:800;font-size:14.5px;color:var(--ink)}.lgst small{font-size:12.5px;color:var(--ink2);line-height:1.45}'+
    '.lgar{font-style:normal;align-self:center;color:var(--ink4);font-weight:800}'+
    '.lgex{border-left:4px solid var(--hi);background:var(--hi-l);border-radius:4px 12px 12px 4px;padding:10px 14px;font-size:15px;line-height:1.65;color:var(--ink)}.lgex span,.lglaw span,.lgtrap span,.lgask span{display:block;font-size:11.5px;font-weight:800;color:var(--hi-d);margin-bottom:3px}'+
    '.lgrow{display:grid;grid-template-columns:1.2fr 1fr;gap:12px;margin-top:12px}.lglaw p{font-size:13.5px;line-height:1.55;color:var(--ink2);margin:0 0 5px}.lglaw p b{color:var(--ink)}'+
    '.lgtrap{background:var(--red-l);border-radius:12px;padding:9px 12px;font-size:13.5px;line-height:1.55;color:var(--ink);margin-bottom:8px}.lgtrap span{color:var(--red)}'+
    '.lgask{background:var(--ac-ll);border:1px dashed var(--ac-m);border-radius:12px;padding:9px 12px;font-size:14px;line-height:1.55;font-weight:600;color:var(--ink)}.lgask span{color:var(--ac-d)}'+
    '.lgtw{overflow-x:auto;max-width:100%}.lgc,.lgex,.lgrow>div{min-width:0}table.lgt{width:100%;border-collapse:collapse;font-size:14px;margin-top:4px}table.lgt th,table.lgt td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left}table.lgt th{font-size:12.5px;color:var(--ink2)}'+
    '.lgfoot{font-size:12.5px;color:var(--ink3);line-height:1.6;margin:6px 0 0}'+
    '@media(max-width:760px){.lgrow{grid-template-columns:1fr}.lgar{display:none}.lgst{flex-basis:100%}table.lgt{font-size:12.5px}.lgq{font-size:19px}}';
    (document.head||document.documentElement).appendChild(st);})();
