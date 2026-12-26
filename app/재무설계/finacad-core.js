/* 🧮 재무 마스터 아카데미 — 같이 쓰는 몸 (판 X794)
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

  /* 한국과 미국 — 경제 · 인구 · 가계 · 노후 숫자는 이 표 한 곳 (판 X1083 · 덱 달러에서_ETF까지 짝 「한국과 미국」 · 지키는 자 scripts/check-krus.js)
     출처는 덱의 출처 줄에 그대로 · 「계산」 표시는 원자료 숫자를 나눈 값 */
  var KU={
    /* IMF World Economic Outlook 2026년 10월 (DataMapper, 2026.10.8 갱신) — 2025년 · 명목 GDP 십억 달러 · 1인당 달러 */
    gdp:{kr:1881.7,us:30861.3},pc:{kr:36408,us:90267},
    /* 실질 성장률 % — 2024 · 2025 실적(한국은행 2026.6.9 · 미 BEA 2026.9.30 개정) · 2026 은 IMF 전망 */
    gr:[['2024년',2.2,3.0,''],['2025년',1.1,2.3,''],['2026년',3.3,2.3,'전망']],grBok26:3.9,
    /* OECD 국민계정(지출) 2025 명목으로 계산 — GDP 중 수출 · 가계 소비 % */
    exp:{kr:46.0,us:10.8},con:{kr:48.1,us:67.6},
    /* 산업통상부 「2025년 연간 수출입 동향」(2026.1.1, 한국무역신문) · 「2026년 11월 수출입 동향」(2026.12.1, 계산) — 수출 중 반도체 % */
    chip25:24.4,chip2611:51.8,
    /* 합계출산율 — 한국 2025(RT.tfrAdd) · 미국 2024 CDC 「Births: Final Data for 2024」(2026.6.9) */
    tfrUs:1.60,
    /* 65세 이상 % — 한국 행정안전부 주민등록 2026년 11월(계산) · 미국 Census Vintage 2025(2025.7.1, 계산) · 한국 20% 넘은 날 2024.12.23(행정안전부) */
    old:{kr:22.3,us:18.9},super:'2024년 12월',
    /* 기대수명 2025 — 국가데이터처 「2025년 생명표」(파이낸셜뉴스 2026.12.9) · CDC NCHS Data Brief 581(2026.12.17) */
    life:{kr:84.0,us:79.3},
    /* 가계 자산 2024 — 한국경제인협회 「주요국 가계 자산 구성 비교」(2025.12.8) · 비금융 % · 금융자산 안: 현금예금 · 보험연금 · 투자상품 % */
    real:{kr:64.5,us:32.0},fin:{kr:[46.3,28.9,24.0],us:[14.7,26.6,56.1]},
    /* OECD 「Pensions at a Glance 2025」 — 평균임금 · 의무 공적연금 총소득대체율 % · 미국은 자발적 사적연금을 더하면 · 사적연금 자산/GDP % (2024 말) */
    rr:{kr:33.4,us:39.7,oecd:52.0,usAll:74.8},pa:{kr:31.8,us:153.3},
    /* 같은 보고서 표 7.2 — 66세 이상 상대빈곤율 % · 75세 넘으면 · 65~69세 고용률(한국 국가 노트, 2024) */
    pov:{kr:39.7,us:22.9,oecd:14.8,kr75:54.0,us75:26.7},emp65:{kr:57,oecd:26},
    /* 국민연금 노령연금 월평균 2026.3(국민연금공단 자료 · 뉴스1 2026.7.6) */
    npAvg:703152,
    /* 고용노동부 · 금감원 「2025년 퇴직연금 투자 백서」(2026.5.20) — 적립금 조원 · 10년 연환산 수익률 % · 2025년 수령을 시작한 계좌 중 연금으로 받은 비율 % */
    rp:{amt:501.4,r10:2.64,r10safe:2.11,r10inv:4.48,annAcc:16.5,annAmt:61.6}
  };
  if(typeof window!=='undefined')window.KU=KU;

  /* 노인 열 명 — 빨간 사람 = 빈곤 (KU.pov → 열 명 중 몇) */
  (function(){var rows=[{k:'한국',sub:'66세 이상',v:KU.pov.kr,c:C.neg,t:C.negT},{k:'OECD 평균',sub:'66세 이상',v:KU.pov.oecd,c:C.blue,t:C.blueT},{k:'한국 75세 이상',sub:'초고령',v:KU.pov.kr75,c:C.neg,t:C.negT,r:1}];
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
  (function(){var mA=684006,mB=351773,yA=83-65,yB=100-65,pot=mA*yA*12,s='',bw=15,gap=3,x0=300,k=130/mA;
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

  /* ══ 옷(skin) — 판 X796 · 사장님 말씀 2026-12-05 「테마 왜 안바꿔」 ══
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
    blue:{nm:'토스 블루 (원본)',dot:'#3182F6',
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

  /* ══ 논리 · 근거 — 판 X797 · 사장님 말씀 2026-12-05 「실제 논리와, 관련된 자료 이해를 높일수 있도록 도와줘」 ══
     계산 장의 숫자가 <b>왜</b> 그렇게 나오는지 — 한 줄 답 → 논리 사슬 → 홍길동 숫자 → 근거 법령 → 흔한 오해 → 고객에게 묻는 말.
     ★ 교재(논리 · 근거 탭 · 논리 지도)와 덱(🧠 논리 · L 키)이 <b>이 한 표</b>를 같이 씁니다 (5번).
     ★ 숫자는 손으로 적지 않고 BASE · crunch 로 셉니다 — 계산 장과 같은 값이 나옵니다.
     ★ 법령은 조문 이름까지만 — 기준 금액 · 나이 · 기간은 적지 않습니다 (2번). 조문 번호는 국가법령정보센터에서 대조한 것만.
     ★ 비과세는 언제나 「요건 충족 시」 · 개별 세액은 세무 전문가에게. */
  function lgHong(){return crunch({P:1200,Rt:2400,A:1800,m:24,pr:5.5,Yr:20,penLim:null,finLim:null});}  /* 홍길동 견본 — 계산 장 · 교재 계산기와 같은 숫자 */
  function lgN(v){return (Math.round(v*10)/10).toLocaleString();}
  var LOGIC=[
    {id:'L1',kind:'logic',lv:[3,7,10],q:'연금을 「합쳐서」 받으면 왜 세금이 커지나',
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
    {id:'L3',kind:'logic',lv:[4,7,10],q:'은퇴 후 건강보험료는 어떻게 매겨지나',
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
    {id:'L5',kind:'logic',lv:[5,10],q:'연금저축 · IRP 세금은 「없어지나」, 「미뤄지나」',
     one:'<b>미뤄집니다.</b> 넣을 때 세금을 돌려받고(세액공제), 굴릴 때 안 내고, <b>받을 때 냅니다</b>.',
     chain:[['넣을 때','세액공제 — 그해 세금에서 뺌'],['굴릴 때','수익에 세금을 안 냄(과세이연)'],['받을 때','연금소득세 '+BASE.penTax.v+'%(나이에 따라)'],['기준을 넘으면','종합과세 또는 '+BASE.sep.v+'% 분리과세 중 고름'],['연금 외로 빼면','기타소득세 '+BASE.early.v+'%']],
     ex:function(){var r=lgHong();return '홍길동 님 연금저축 1,800만원 — 기준 안쪽이면 '+r.pen.lo.toFixed(1)+'만원('+BASE.penTax.v.split(' · ')[0]+'% 예), 기준을 넘으면 합산 '+lgN(1800*r.mt)+'과 분리과세 '+lgN(1800*BASE.sep.v/100)+' 중 작은 <b>'+lgN(r.pen.hi)+'만원</b>. 기준 금액은 그해 국세청 값으로 넣습니다.';},
     law:[['소득세법 제59조의3 (연금계좌세액공제)','넣을 때 산출세액에서 공제'],['소득세법 제14조 · 제64조의4','사적연금 분리과세 선택 · 연금소득 세액 계산 특례']],
     trap:'「연금저축은 세금이 없다」 — 돌려받은 세금은 <b>받을 때 다시 냅니다</b>. 공제받은 만큼이 나중 과세 대상입니다.',
     ask:'지금 돌려받는 세금과 나중에 낼 세금 — 어느 해 세율이 더 높을 것 같으세요?'},
    {id:'L6',kind:'logic',lv:[6,11],q:'비과세는 왜 「네 문」 어디에도 안 걸리나',
     one:'요건을 갖춘 저축성보험의 차익은 이자소득에서 <b>빠집니다</b>. 소득이 아니니 세금 · 종합과세 · 건보료 · 피부양자 판정에 <b>들어갈 자리가 없습니다</b>(요건 충족 시).',
     chain:[['뿌리는 하나','요건을 갖추면 보험차익이 이자소득에서 제외'],['① 세금','과세할 소득이 아님 → 0'],['② 종합과세','금융소득에 안 더해짐 → 바구니 밖'],['③ 건보료','소득월액에서 비과세소득 제외 → 0'],['④ 피부양자','소득 판정에 안 들어감']],
     ex:function(){var r=lgHong();return '같은 1,800만원 — 예금 이자면 세금 '+lgN(r.dep.lo)+'만원부터, 금융소득 기준을 넘으면 건보료 '+lgN(r.dep.hpHi)+'만원까지 · 비과세 연금보험이면 세금 <b>0</b> · 건보료 <b>0</b>(요건 충족 시).';},
     law:[['소득세법 제16조 제1항 제9호 (이자소득)','요건을 갖춘 저축성보험 · 종신형 연금보험 차익은 이자소득에서 제외'],['소득세법 시행령 제25조','저축성보험 차익의 계산 · 요건 — 계약자를 바꾸면 바꾼 날이 최초 납입일'],['국민건강보험법 시행령 제41조','소득월액에서 비과세소득 제외']],
     trap:'「비과세 상품입니다」 — 결론이 아니라 <b>요건</b>입니다. 계약자를 바꾸거나 요건 하나가 어긋나면 그 차익은 다시 이자소득이 됩니다.',
     ask:'이 돈, 중간에 계약자를 바꾸거나 깰 일은 없으실까요? 그게 비과세의 첫 요건이라서요.'},
    {id:'L7',kind:'logic',lv:[3,6,10],q:'금융소득 「종합과세」 는 정확히 어떻게 계산되나',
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

  /* ══ 한 걸음씩 계산 — 판 X798 · 사장님 말씀 2026-12-05 「계산하는 것들이 너무 어렵고, 그 부분에 대해서 아주 자세히 만들어줘」 ══
     계산기마다 칸을 넣으면 <b>걸음마다</b> 「말로 · 식에 숫자를 넣은 모양 · 결과」 가 섭니다. 교재(LEVEL 10)와 클로징 덱이 이 한 벌을 같이 씁니다 (5번).
     ★ 요율은 BASE 에서만 · 모르는 값(기준 금액 · 사업비율 · 유지보너스 · 국민연금 예상액)은 빈칸 — 빈칸이면 그 걸음에서 멈추고 「아무 숫자도 만들지 않습니다」 (1번).
     ★ 수익률 · 물가는 <b>가정</b>이라고 칸 이름과 결과에 끝까지 적습니다 · 조사 평균을 그대로 쓰면 평균이라고 밝힙니다 (1번).
     ★ 큰 금액은 억으로 (4번) · 세금은 「요건 충족 시」 · 개별 세액은 세무 전문가 (2번). */
  function scM(v){if(v==null||!isFinite(v))return '—';var neg=v<0;v=Math.abs(v);var s;
    if(v>=10000){var e=Math.floor(v/10000),m=Math.round(v-e*10000);if(m===10000){e++;m=0;}s=e+'억'+(m?' '+m.toLocaleString()+'만원':'원');}
    else s=(Math.round(v*10)/10).toLocaleString()+'만원';return (neg?'−':'')+s;}
  function scN(v,d){return v==null||!isFinite(v)?'—':(Math.round(v*Math.pow(10,d==null?1:d))/Math.pow(10,d==null?1:d)).toLocaleString();}
  function scP(v){return scN(v,2)+'%';}
  /* 매달 같은 돈을 n개월 넣고 월 이율 i 로 굴린 끝 금액 · 끝에서 k개월 더 굴리기 */
  function scFV(pm,i,n){return i===0?pm*n:pm*((Math.pow(1+i,n)-1)/i)*(1+i);}
  function scGrow(v,i,k){return v*Math.pow(1+i,k);}
  var MT_OPTS=[6,15,24,35,38,40,42,45];   /* 종합소득세 칸별 세율 — 구간 금액은 적지 않음(그해 국세청 값) */
  var STEP={
    tax:{t:'① 합쳐서 받으면 세금이 얼마나 붙나',q:'새로 생기는 돈이 이미 있는 소득 위에 얹힐 때',
      ins:[{id:'X',k:'새로 생기는 돈 (한 해)',u:'만원',v:1800},{id:'m',k:'지금 맨 위 칸 세율 (작년 신고서)',sel:MT_OPTS,v:24,u:'%'},{id:'Y',k:'받는 해',u:'년',v:20}],
      run:function(x){var mt=x.m/100,g=x.X*mt,l=g*0.1,t=g+l,sp=x.X*BASE.sep.v/100,ip=x.X*BASE.intTax.v/100;return {steps:[
        {t:'바구니 맨 위에 얹는다',say:'임대 · 사업 · 근로처럼 이미 있는 소득이 바구니 아래 칸을 채우고, 새 돈은 그 <b>위</b>에 얹힙니다.',f:'새 돈 '+scN(x.X)+'만원 → 맨 위 칸 '+x.m+'%',r:x.m+'% 칸'},
        {t:'국세',say:'얹힌 돈 전부에 맨 위 칸 세율을 곱합니다.',f:scN(x.X)+' × '+x.m+'% = '+scN(g),r:scM(g)},
        {t:'지방소득세',say:'국세의 10%를 지방에 한 번 더 냅니다.',f:scN(g)+' × 10% = '+scN(l),r:scM(l)},
        {t:'한 해 세금',say:'둘을 더하면 한 해 세금입니다 — 「세율 × 1.1」 로 한 번에 세도 같습니다.',f:scN(g)+' + '+scN(l)+' = '+scN(t)+'  (= '+scN(x.X)+' × '+x.m+'% × 1.1)',r:scM(t)},
        {t:'받는 내내',say:'해마다 같은 칸이면 받는 해만큼 쌓입니다.',f:scN(t)+' × '+x.Y+'년 = '+scN(t*x.Y),r:scM(t*x.Y)},
        {t:'견줘 보기 — 따로 내는 그릇',say:'사적연금은 기준을 넘으면 분리과세를 고를 수 있고, 예금 이자는 기준 안쪽이면 원천징수로 끝납니다.',f:'분리과세 '+scN(x.X)+' × '+BASE.sep.v+'% = '+scN(sp)+' · 이자 '+scN(x.X)+' × '+BASE.intTax.v+'% = '+scN(ip),r:scM(sp)+' · '+scM(ip)},
        {t:'견줘 보기 — 비과세 그릇',say:'요건을 갖춘 비과세 연금보험의 차익은 소득이 아니라 바구니에 들어가지 않습니다(요건 충족 시).',f:'0',r:'0원'}],
        note:'새 돈이 칸 경계를 넘으면 아래 칸 몫은 낮은 세율이라 실제는 조금 적습니다 — 「많아야 이만큼」 으로 읽습니다. 개별 세액은 세무 전문가에게.',
        big:scM(t)+' / 해',sub:'따로 내면 '+scM(sp)+' · 비과세 0원(요건 충족 시)'};}},
    hi:{t:'② 은퇴 후 건강보험료 (지역 · 소득분)',q:'어느 돈이 고지서를 키우나',
      ins:[{id:'pub',k:'공적연금 (국민 · 공무원 등 · 한 해)',u:'만원',v:1200},{id:'wage',k:'근로소득 (한 해)',u:'만원',v:0},{id:'biz',k:'사업 · 임대 소득금액 (경비 뺀 것)',u:'만원',v:2400},
        {id:'fin',k:'이자 · 배당 (한 해)',u:'만원',v:0},{id:'fo',k:'이자 · 배당이 공단 기준을 넘나',sel:['모름','넘음','안 넘음'],v:'모름'},{id:'priv',k:'연금저축 · IRP 연금 (한 해)',u:'만원',v:1800},{id:'nt',k:'비과세 연금 (한 해)',u:'만원',v:1200}],
      run:function(x){var half=(x.pub+x.wage)*BASE.evPub.v/100,full=x.biz*BASE.evBiz.v/100,fin=x.fin*BASE.evBiz.v/100,fo=x.fin?x.fo:'안 넘음',lo=half+full+(fo==='넘음'?fin:0),hi=half+full+(fo==='안 넘음'?0:fin);
        var h1=lo*BASE.hi.v/100,l1=h1*BASE.ltc.v/100,y1=h1+l1,h2=hi*BASE.hi.v/100*(1+BASE.ltc.v/100),rng=Math.abs(hi-lo)>0.001;
        return {steps:[
        {t:'비과세는 뺀다',say:'소득세법의 비과세소득은 처음부터 소득월액에 넣지 않습니다(국민건강보험법 시행령 제41조).',f:'비과세 연금 '+scN(x.nt)+' → 0',r:'0'},
        {t:'사적연금은 지금 빼고',say:'연금저축 · IRP 연금은 <b>지금 제도</b>에서 공단이 부과하지 않습니다 — 바뀔 수 있습니다.',f:'연금저축 · IRP '+scN(x.priv)+' → 0',r:'0 (지금 제도)'},
        {t:'절반만 반영하는 돈',say:'공적연금 · 근로소득은 '+BASE.evPub.v+'%만 셉니다.',f:'('+scN(x.pub)+' + '+scN(x.wage)+') × '+BASE.evPub.v+'% = '+scN(half),r:scM(half)},
        {t:'전부 반영하는 돈',say:'사업(임대) 소득금액은 '+BASE.evBiz.v+'%를 셉니다.',f:scN(x.biz)+' × '+BASE.evBiz.v+'% = '+scN(full),r:scM(full)},
        {t:'이자 · 배당',say:'공단 기준을 넘으면 '+BASE.evBiz.v+'% 반영, 안 넘으면 0 — 기준 금액은 그해 공단 값으로 봅니다.',f:fo==='모름'?'모름 → 0 ~ '+scN(fin)+' 두 경우':(fo==='넘음'?scN(x.fin)+' × '+BASE.evBiz.v+'% = '+scN(fin):'안 넘음 → 0'),r:fo==='모름'?'0 ~ '+scM(fin):scM(fo==='넘음'?fin:0)},
        {t:'셈에 들어가는 소득',say:'반영한 몫을 모두 더합니다.',f:rng?scN(lo)+' ~ '+scN(hi):scN(half)+' + '+scN(full)+(fo==='넘음'?' + '+scN(fin):'')+' = '+scN(lo),r:rng?scM(lo)+' ~ '+scM(hi):scM(lo)},
        {t:'× 건강보험료율',say:'2027년 건보료율 '+BASE.hi.v+'%(동결)를 곱합니다.',f:scN(lo)+' × '+BASE.hi.v+'% = '+scN(h1,2),r:scM(h1)},
        {t:'+ 장기요양',say:'장기요양보험료는 건보료의 '+BASE.ltc.v+'%입니다 — 2027년 오른 것은 이것입니다.',f:scN(h1,2)+' × '+BASE.ltc.v+'% = '+scN(l1,2),r:scM(l1)},
        {t:'한 해 · 한 달',say:'더하고 12로 나누면 한 달 소득분입니다.',f:scN(h1,2)+' + '+scN(l1,2)+' = '+scN(y1)+' → ÷ 12 = '+scN(y1/12),r:'월 '+scM(y1/12)+(rng?' ~ '+scM(h2/12):'')},
        {t:'재산분은 따로',say:'재산은 점수 × 점수당 '+BASE.pt.v+'원 — 고지서의 재산분 값을 그대로 더합니다(점수표는 공단 값).',f:'고지서 재산분 + 위 소득분',r:'고지서 값'}],
        note:'피부양자 여부 · 소득 기준 · 재산 기준은 공단에서 확인합니다. 지역가입자 소득분만 셉니다.',
        big:'월 '+scM(y1/12)+(rng?' ~ '+scM(h2/12):''),sub:'한 해 '+scM(y1)+(rng?' ~ '+scM(h2):'')+' · 소득분만 · 재산분 별도'};}},
    pen:{t:'③ 연금저축 · IRP — 받을 때 세금',q:'세금은 사라진 게 아니라 미뤄졌다',
      ins:[{id:'A',k:'한 해 받는 연금',u:'만원',v:1800},{id:'pr',k:'연금소득세율 (나이에 따라 · 그해 국세청 표)',sel:[5.5,4.4,3.3],v:5.5,u:'%'},{id:'L',k:'사적연금 기준 (그해 국세청 값)',u:'만원',v:'',blank:1,ph:'국세청 값'},{id:'m',k:'다른 소득의 맨 위 칸 세율',sel:MT_OPTS,v:24,u:'%'}],
      run:function(x){var lo=x.A*x.pr/100,co=x.A*x.m*1.1/100,se=x.A*BASE.sep.v/100,pk=Math.min(co,se),known=x.L!=null,inn=known&&x.A<=x.L;return {steps:[
        {t:'왜 지금 내나',say:'넣을 때 세액공제로 돌려받고, 굴리는 동안 안 냈던 세금을 <b>받을 때</b> 냅니다 — 미뤄 둔 세금입니다.',f:'넣을 때 공제 → 굴릴 때 0 → 받을 때 과세',r:'과세이연'},
        {t:'기준 안쪽이면',say:'연금소득세율(나이에 따라)만 냅니다.',f:scN(x.A)+' × '+x.pr+'% = '+scN(lo),r:scM(lo)},
        {t:'기준을 넘으면 — 합산',say:'다른 소득과 합쳐 맨 위 칸 세율을 맞습니다.',f:scN(x.A)+' × '+x.m+'% × 1.1 = '+scN(co),r:scM(co)},
        {t:'기준을 넘으면 — 분리과세',say:'합산 대신 '+BASE.sep.v+'%로 따로 낼 수 있습니다(소득세법 제14조 · 제64조의4).',f:scN(x.A)+' × '+BASE.sep.v+'% = '+scN(se),r:scM(se)},
        {t:'작은 쪽을 고른다',say:'둘 중 세금이 작은 쪽을 고릅니다.',f:'min('+scN(co)+', '+scN(se)+') = '+scN(pk),r:scM(pk)},
        {t:'이 고객은',say:known?(inn?'기준 안쪽입니다.':'기준을 넘습니다.'):'기준 칸이 비어 있어 <b>두 경우를 다</b> 보여 드립니다 — 기준 금액을 지어 넣지 않습니다.',f:known?(inn?scN(x.A)+' ≤ '+scN(x.L):scN(x.A)+' > '+scN(x.L)):'기준 = 빈칸',r:known?scM(inn?lo:pk):scM(lo)+' 또는 '+scM(pk)}],
        note:'연금 외로 빼면 기타소득세 '+BASE.early.v+'%. 세율 구간 · 기준 금액은 그해 국세청 값으로 넣습니다.',
        big:known?scM(inn?lo:pk)+' / 해':scM(lo)+' 또는 '+scM(pk),sub:known?'':'기준을 넣으면 하나로 좁혀집니다'};}},
    fin:{t:'④ 금융소득 종합과세 — 비교과세',q:'이자 · 배당이 기준을 넘으면 정확히 얼마가 더 나가나',
      ins:[{id:'F',k:'이자 · 배당 (한 해)',u:'만원',v:3000},{id:'L',k:'금융소득 기준 (그해 국세청 값)',u:'만원',v:'',blank:1,ph:'국세청 값'},{id:'m',k:'다른 소득의 맨 위 칸 세율',sel:MT_OPTS,v:24,u:'%'}],
      run:function(x){var base=x.F*BASE.intTax.v/100,ex=Math.max(0,x.m*1.1/100-BASE.intTax.v/100),known=x.L!=null,ov=known?Math.max(0,x.F-x.L):null,add=known?ov*ex:null;return {steps:[
        {t:'먼저 원천징수',say:'이자 · 배당을 받을 때 '+BASE.intTax.v+'%가 이미 떼어집니다.',f:scN(x.F)+' × '+BASE.intTax.v+'% = '+scN(base),r:scM(base)},
        {t:'기준을 넘는 몫',say:'기준 안쪽은 원천징수로 끝, <b>넘는 몫</b>만 다른 소득과 합쳐집니다.',f:known?scN(x.F)+' − '+scN(x.L)+' = '+scN(ov):'기준 = 빈칸 → 넘는 몫을 모릅니다',r:known?scM(ov):'모름'},
        {t:'넘는 몫의 세율 차',say:'합쳐지면 맨 위 칸 세율(지방세 포함)을 맞고, 이미 낸 '+BASE.intTax.v+'%를 뺀 차만큼 더 냅니다.',f:'('+x.m+'% × 1.1) − '+BASE.intTax.v+'% = '+scP(ex*100),r:'100만원마다 '+scM(ex*100)},
        {t:'더 내는 세금',say:'넘는 몫 × 세율 차.',f:known?scN(ov)+' × '+scP(ex*100)+' = '+scN(add):'넘는 몫 × '+scP(ex*100)+' (기준을 넣으면 셉니다)',r:known?scM(add):'—'},
        {t:'비교과세 — 큰 쪽',say:'「합산해 누진 세율로 센 세금」 과 「전부 원천징수 세율로 센 세금」 중 <b>큰 쪽</b>을 냅니다(소득세법 제62조) — 원천징수보다 적게 내지는 않습니다.',f:'max(합산 계산, 원천징수 계산)',r:'큰 쪽'},
        {t:'건보료도 따라온다',say:'공단 기준을 넘는 이자 · 배당은 건보료에 '+BASE.evBiz.v+'% 반영됩니다(② 계산기).',f:scN(x.F)+' × '+BASE.evBiz.v+'% × '+BASE.hi.v+'% × (1 + '+BASE.ltc.v+'%) = '+scN(x.F*BASE.evBiz.v/100*hiF()),r:scM(x.F*BASE.evBiz.v/100*hiF())+'까지'}],
        note:'실제는 다른 소득과 합친 과세표준으로 계산합니다 — 이 계산은 구조를 보이는 근사입니다. 개별 세액은 세무 전문가에게.',
        big:known?scM(base+add)+' / 해':scM(base)+' + 넘는 몫 × '+scP(ex*100),sub:known?'원천징수 '+scM(base)+' + 더 냄 '+scM(add):'기준을 넣으면 셉니다'};}},
    gap:{t:'⑤ 국민연금만으로 될까 — 빈칸과 필요 목돈',q:'한 달 빈칸 → 받는 내내 필요한 돈 → 지금부터 매달 얼마',
      ins:[{id:'need',k:'한 달 필요한 돈 (조사 평균: 부부 298.1 · 개인 197.6)',u:'만원',v:298.1},{id:'np',k:'국민연금 예상 (월 · 공단 「내 연금」)',u:'만원',v:'',blank:1,ph:'공단 예상액'},{id:'rp',k:'퇴직연금 · 그 밖 연금 (월)',u:'만원',v:0},
        {id:'yrs',k:'받는 해 (가정)',u:'년',v:25},{id:'n',k:'모을 해',u:'년',v:20},{id:'r',k:'모으는 동안 수익률 (가정)',u:'%',v:4}],
      run:function(x){var avg=(x.need===298.1||x.need===197.6),tag=avg?' <b>(국민연금연구원 조사 평균 — 고객 값이 아님)</b>':'';
        if(x.np==null)return {steps:[{t:'필요한 돈',say:'한 달 필요한 돈'+tag,f:scN(x.need)+'만원',r:scM(x.need)},{t:'국민연금 예상액',say:'공단 「내 연금 알아보기」 의 <b>예상 연금액</b>을 넣어 주세요. 이 칸이 비면 빈칸을 셀 수 없어 <b>아무 숫자도 만들지 않습니다</b>.',f:'국민연금 = 빈칸',r:'—'}],big:'국민연금 예상액을 넣으세요',sub:'아무 숫자도 만들지 않습니다'};
        var g=Math.max(0,x.need-x.np-x.rp),y=g*12,tot=y*x.yrs,i=x.r/100/12,mo=x.n*12,pm=i?tot*i/((Math.pow(1+i,mo)-1)*(1+i)):tot/mo,pm0=tot/mo;return {steps:[
        {t:'한 달 빈칸',say:'필요한 돈에서 국민연금과 다른 연금을 뺍니다.'+tag,f:scN(x.need)+' − '+scN(x.np)+' − '+scN(x.rp)+' = '+scN(g),r:'월 '+scM(g)},
        {t:'한 해 빈칸',say:'열두 달.',f:scN(g)+' × 12 = '+scN(y),r:scM(y)},
        {t:'받는 내내 필요한 돈',say:'받는 해만큼 — 물가와 그동안 굴리는 몫은 빼고 단순히 곱했습니다.',f:scN(y)+' × '+x.yrs+'년 = '+scN(tot),r:scM(tot)},
        {t:'굴리지 않고 모으면',say:'모을 달수로 나눕니다.',f:scN(tot)+' ÷ '+mo+'개월 = '+scN(pm0),r:'월 '+scM(pm0)},
        {t:'연 '+x.r+'%로 굴리며 모으면 (가정)',say:'매달 넣은 돈이 이자에 이자를 낳아 <b>덜 넣어도</b> 됩니다 — 수익률이 왜 중요한지가 여기서 보입니다.',f:'목돈 × 월이율 ÷ ((1 + 월이율)^'+mo+' − 1) ÷ (1 + 월이율) = '+scN(pm),r:'월 '+scM(pm)},
        {t:'차이',say:'같은 목돈을 만드는 데 매달 덜 내는 몫.',f:scN(pm0)+' − '+scN(pm)+' = '+scN(pm0-pm),r:'월 '+scM(pm0-pm)+' 덜'}],
        note:'수익률은 <b>가정</b>입니다. 물가가 오르면 필요한 돈도 오릅니다(⑥ 계산기). 국민연금 예상액은 공단 값으로.',
        big:'월 '+scM(pm),sub:'빈칸 월 '+scM(g)+' · 필요 목돈 '+scM(tot)+(avg?' · 필요액은 조사 평균':'')};}},
    infl:{t:'⑥ 물가와 복리 — 왜 오래 둘 돈은 굴려야 하나',q:'가만히 둔 1억은 30년 뒤 얼마짜리인가',
      ins:[{id:'amt',k:'지금 돈',u:'만원',v:10000},{id:'inf',k:'물가 (가정)',u:'%',v:2.5},{id:'r',k:'굴리는 수익률 (가정)',u:'%',v:5},{id:'n',k:'기간',u:'년',v:30}],
      run:function(x){var half=x.inf>0?72/x.inf:null,price=x.amt*Math.pow(1+x.inf/100,x.n),real=x.amt/Math.pow(1+x.inf/100,x.n),gr=x.amt*Math.pow(1+x.r/100,x.n),greal=gr/Math.pow(1+x.inf/100,x.n);return {steps:[
        {t:'72법칙 — 돈 가치가 반이 되는 해',say:'72를 물가로 나누면 돈의 가치가 절반이 되는 데 걸리는 해입니다.',f:half?'72 ÷ '+x.inf+' = '+scN(half):'물가 0 → 반감 없음',r:half?'약 '+scN(half,0)+'년':'—'},
        {t:x.n+'년 뒤 같은 물건 값',say:'지금 '+scM(x.amt)+'짜리가 물가만큼 오릅니다.',f:scN(x.amt)+' × (1 + '+x.inf+'%)^'+x.n+' = '+scN(price),r:scM(price)},
        {t:'가만히 둔 돈의 가치',say:'금고에 둔 '+scM(x.amt)+'은 그때 돈으로 이만큼의 값어치입니다.',f:scN(x.amt)+' ÷ (1 + '+x.inf+'%)^'+x.n+' = '+scN(real),r:scM(real)},
        {t:'연 '+x.r+'%로 굴리면 (가정)',say:'이자에 이자가 붙습니다(복리).',f:scN(x.amt)+' × (1 + '+x.r+'%)^'+x.n+' = '+scN(gr),r:scM(gr)},
        {t:'굴린 돈의 실제 가치',say:'물가를 빼고 다시 봅니다 — 이 숫자가 「진짜로 늘어난 몫」 입니다.',f:scN(gr)+' ÷ (1 + '+x.inf+'%)^'+x.n+' = '+scN(greal),r:scM(greal)}],
        note:'물가 · 수익률은 모두 <b>가정</b>입니다. 투자 수익은 보장되지 않고 손실이 날 수 있습니다.',
        big:scM(real)+' → '+scM(greal),sub:'가만히 두면 · 굴리면 (물가 뺀 값 · 가정)'};}},
    cmp:{t:'⑦ 같은 돈 — 예금 vs 변액 (사업비 · 세금 넣고)',q:'사업비를 내고도 남는가 · 몇 % 넘어야 이기나',
      ins:[{id:'P',k:'매달 넣는 돈',u:'만원',v:50},{id:'n',k:'넣는 해',u:'년',v:10},{id:'T',k:'찾는 때까지 (넣는 해 포함)',u:'년',v:30},{id:'r1',k:'예금 금리 (가정)',u:'%',v:3},{id:'r2',k:'변액 펀드 수익률 (가정)',u:'%',v:5},
        {id:'e',k:'사업비율 (납입보험료 대비 · 제안서)',u:'%',v:'',blank:1,ph:'제안서'},{id:'f',k:'펀드 운용 · 관리 보수 (연 · 제안서)',u:'%',v:'',blank:1,ph:'제안서'}],
      run:function(x){var mo=x.n*12,rest=Math.max(0,x.T-x.n)*12,paid=x.P*mo,i1=x.r1/100*(1-BASE.intTax.v/100)/12,d1=scFV(x.P,i1,mo),d2=scGrow(d1,i1,rest);
        var s=[{t:'넣는 돈 합계',say:'매달 넣는 돈 × 넣는 달수.',f:scN(x.P)+' × '+mo+'개월 = '+scN(paid),r:scM(paid)},
          {t:'예금 — 세금 뗀 금리',say:'이자에서 '+BASE.intTax.v+'%가 떼어집니다(금융소득 기준 안쪽일 때).',f:x.r1+'% × (1 − '+BASE.intTax.v+'%) = '+scP(x.r1*(1-BASE.intTax.v/100)),r:scP(x.r1*(1-BASE.intTax.v/100))},
          {t:'예금 — '+x.T+'년 뒤',say:'넣는 동안 쌓고, 남은 해 동안 더 굴립니다(가정).',f:'적립 '+scN(d1)+' → 남은 '+(rest/12)+'년 굴려 '+scN(d2),r:scM(d2)}];
        if(x.e==null||x.f==null){s.push({t:'변액 — 사업비 · 보수',say:'제안서의 <b>사업비율</b>과 <b>펀드 보수</b>를 넣어 주세요. 비어 있으면 변액 쪽은 <b>아무 숫자도 만들지 않습니다</b>.',f:'사업비율 = '+(x.e==null?'빈칸':x.e+'%')+' · 보수 = '+(x.f==null?'빈칸':x.f+'%'),r:'—'});
          return {steps:s,note:'수익률은 <b>가정</b>입니다.',big:'예금 '+scM(d2),sub:'변액은 제안서 값을 넣으면 셉니다'};}
        var inv=x.P*(1-x.e/100),fee=paid*x.e/100,i2=(x.r2-x.f)/100/12,v1=scFV(inv,i2,mo),v2=scGrow(v1,i2,rest);
        function vAt(r){var ii=(r-x.f)/100/12;return scGrow(scFV(inv,ii,mo),ii,rest);}
        var lo=-5,hi=30;for(var k=0;k<60;k++){var md=(lo+hi)/2;if(vAt(md)<d2)lo=md;else hi=md;}var be=(lo+hi)/2,same=vAt(x.r1);
        s.push({t:'변액 — 사업비 빼고 투입',say:'매달 보험료에서 사업비가 먼저 빠지고 나머지가 펀드로 갑니다(실제는 초기에 더 많이 빠지는 구조 — 제안서 표로 확인).',f:scN(x.P)+' × (1 − '+x.e+'%) = '+scN(inv)+' · 사업비 합계 '+scN(paid)+' × '+x.e+'% = '+scN(fee),r:'매달 '+scM(inv)+' 투입 · 사업비 '+scM(fee)},
          {t:'변액 — 보수 빼고 굴림',say:'펀드 수익률에서 보수를 뺀 만큼 자랍니다(가정).',f:x.r2+'% − '+x.f+'% = '+scP(x.r2-x.f)+' → 적립 '+scN(v1)+' → 남은 '+(rest/12)+'년 굴려 '+scN(v2),r:scM(v2)},
          {t:'세금',say:'예금은 해마다 이자에 세금 · 변액연금은 <b>요건 충족 시 비과세</b>라 차익에 세금이 없습니다.',f:'예금: 위에서 이미 뗌 · 변액: 0 (요건 충족 시)',r:'비과세(요건 충족 시)'},
          {t:x.T+'년 뒤 차이',say:'같은 돈을 넣고 찾을 때의 차이입니다.',f:scN(v2)+' − '+scN(d2)+' = '+scN(v2-d2),r:scM(v2-d2)},
          {t:'수익률이 예금과 같다면',say:'펀드가 예금만큼만 벌면 사업비 · 보수 때문에 <b>변액이 집니다</b> — 숨기지 않고 보여 드립니다.',f:'변액도 '+x.r1+'%라면 '+scN(same)+' vs 예금 '+scN(d2),r:scM(same-d2)},
          {t:'이기는 문턱',say:'변액이 예금을 넘으려면 펀드가 해마다 이만큼은 벌어야 합니다 — 오래 둘수록 문턱이 낮아집니다.',f:'변액 = 예금 이 되는 수익률',r:'연 '+scP(be)});
        return {steps:s,note:'수익률은 모두 <b>가정</b>이고 보장되지 않습니다. 변액은 원금 손실이 날 수 있습니다. 사업비는 납입 기간 평균으로 단순화했습니다 — 정확한 값은 제안서의 해지환급금 표로.',
          big:scM(v2)+' vs '+scM(d2),sub:'변액 vs 예금 · 문턱 연 '+scP(be)+' (가정)'};}},
    bonus:{t:'⑧ 사업비와 유지보너스 — 오래 두면 무엇이 돌아오나',q:'동행 Plus 같은 「장기 유지 보너스」 를 제안서 값으로 세 본다',
      ins:[{id:'P',k:'매달 기본보험료',u:'만원',v:50},{id:'n',k:'넣는 해',u:'년',v:10},{id:'e',k:'사업비율 (제안서)',u:'%',v:'',blank:1,ph:'제안서'},
        {id:'b',k:'유지보너스 (총 납입 대비 % · 상품설명서)',u:'%',v:'',blank:1,ph:'상품설명서'},{id:'bAmt',k:'또는 제안서의 유지보너스 금액',u:'만원',v:'',blank:1,ph:'제안서 표'},{id:'k',k:'보너스 뒤 더 굴리는 해',u:'년',v:15},{id:'r',k:'수익률 (가정)',u:'%',v:5}],
      run:function(x){var paid=x.P*12*x.n,s=[{t:'넣는 돈 합계',say:'매달 기본보험료 × 넣는 달수.',f:scN(x.P)+' × '+(x.n*12)+'개월 = '+scN(paid),r:scM(paid)}];
        if(x.e==null){s.push({t:'사업비',say:'제안서의 <b>사업비율</b>을 넣어 주세요 — 비어 있으면 <b>아무 숫자도 만들지 않습니다</b>.',f:'사업비율 = 빈칸',r:'—'});return {steps:s,big:'사업비율을 넣으세요',sub:'아무 숫자도 만들지 않습니다'};}
        var fee=paid*x.e/100;s.push({t:'사업비 합계',say:'설계 · 계약 · 관리에 드는 몫 — 고객이 변액을 싫어하는 이유가 이 숫자입니다.',f:scN(paid)+' × '+x.e+'% = '+scN(fee),r:scM(fee)});
        var bn=x.bAmt!=null?x.bAmt:(x.b!=null?paid*x.b/100:null);
        if(bn==null){s.push({t:'유지보너스',say:'상품설명서의 <b>유지보너스 율</b>이나 제안서 표의 <b>보너스 금액</b>을 넣어 주세요 — 지어 넣지 않습니다.',f:'유지보너스 = 빈칸',r:'—'});return {steps:s,big:'사업비 '+scM(fee),sub:'유지보너스를 넣으면 돌아오는 몫을 셉니다'};}
        var cov=fee>0?bn/fee*100:null,gr=bn*Math.pow(1+x.r/100,x.k);
        s.push({t:'유지보너스',say:'오래 유지하면 적립액에 <b>더해 주는</b> 돈입니다.',f:x.bAmt!=null?'제안서 금액 '+scN(bn):scN(paid)+' × '+x.b+'% = '+scN(bn),r:scM(bn)},
          {t:'사업비와 견주면',say:'보너스가 낸 사업비의 몇 %만큼인지 <b>크기를 견줘</b> 봅니다 — 상품이 이것을 「사업비 환급」 이라고 정한 것은 아닙니다(정의는 상품설명서).',f:scN(bn)+' ÷ '+scN(fee)+' = '+(cov==null?'—':scP(cov)),r:cov==null?'—':scP(cov)},
          {t:'보너스도 같이 자란다 (가정)',say:'적립액에 더해진 보너스도 펀드 안에서 함께 굴러갑니다.',f:scN(bn)+' × (1 + '+x.r+'%)^'+x.k+' = '+scN(gr),r:scM(gr)},
          {t:'조건',say:'보너스가 생기기 <b>전에 해지하면 지급되지 않습니다</b> — 오래 두는 사람에게만 돌아오는 몫입니다. 지급 시점 · 방식은 상품설명서로.',f:'유지 → 보너스 · 중도 해지 → 0',r:'오래 둘 때만'});
        return {steps:s,note:'보너스 율 · 금액 · 지급 시점은 반드시 상품설명서 · 제안서의 값으로. 수익률은 <b>가정</b>입니다.',
          big:'유지보너스 '+scM(bn),sub:'사업비 '+scM(fee)+'의 '+(cov==null?'—':scP(cov))+' · 굴러서 '+scM(gr)+' (가정)'};}}
  };
  var STEP_ORDER=['tax','hi','pen','fin','gap','infl','cmp','bonus'];
  /* 그리기 — px 는 화면마다 겹치지 않는 머리 글자 */
  function scHTML(id,px){var c=STEP[id];px=px||id;
    return '<div class="scw" data-sc="'+id+'" data-px="'+px+'"><div class="sch"><b>'+c.t+'</b><span>'+c.q+'</span></div><div class="scg"><div class="scin">'+
      c.ins.map(function(n){var fid=px+'_'+n.id,lab='<span>'+n.k+'</span>';
        if(n.sel)return '<label class="sci">'+lab+'<select id="'+fid+'">'+n.sel.map(function(o){return '<option value="'+o+'"'+(o==n.v?' selected':'')+'>'+o+(n.u==='%'?'%':'')+'</option>';}).join('')+'</select></label>';
        return '<label class="sci'+(n.blank?' blank':'')+'">'+lab+'<input id="'+fid+'" type="number" inputmode="decimal" step="any" value="'+n.v+'"'+(n.ph?' placeholder="'+n.ph+'"':'')+'><em>'+n.u+'</em></label>';}).join('')+
      '<p class="scnote2">숫자는 이 화면 안에서만 셉니다 · 저장 0</p></div><div class="scr"><div class="scout" id="'+px+'_out"></div><ol class="scst" id="'+px+'_st"></ol><p class="scnote" id="'+px+'_nt"></p></div></div></div>';}
  function scVals(id,px){var c=STEP[id],o={};c.ins.forEach(function(n){var e=document.getElementById(px+'_'+n.id);if(!e)return;var s=e.value;
    if(n.sel){o[n.id]=isFinite(parseFloat(s))&&String(parseFloat(s))===s?parseFloat(s):s;return;}
    if(s===''){o[n.id]=n.blank?null:0;return;}var v=parseFloat(s);o[n.id]=isFinite(v)?v:(n.blank?null:0);});return o;}
  function scRun(id,px){var r=STEP[id].run(scVals(id,px)),st=document.getElementById(px+'_st');if(!st)return r;
    st.innerHTML=r.steps.map(function(s,i){return '<li><i>'+(i+1)+'</i><div><b>'+s.t+'</b><p>'+s.say+'</p><code>'+s.f+'</code></div><em>'+s.r+'</em></li>';}).join('');
    document.getElementById(px+'_out').innerHTML='<b>'+r.big+'</b><span>'+(r.sub||'')+'</span>';document.getElementById(px+'_nt').innerHTML=r.note||'';return r;}
  function scBind(root){[].forEach.call((root||document).querySelectorAll('[data-sc]'),function(w){var id=w.getAttribute('data-sc'),px=w.getAttribute('data-px');
    STEP[id].ins.forEach(function(n){var e=document.getElementById(px+'_'+n.id);if(e&&!e._sc){e._sc=1;e.addEventListener('input',function(){scRun(id,px);});e.addEventListener('change',function(){scRun(id,px);});
      e.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key==='Escape'){ev.preventDefault();e.blur();}});}});scRun(id,px);});}
  (function scCss(){if(typeof document==='undefined'||!document.documentElement)return;var st=document.createElement('style');st.id='stepCss';st.textContent=
    '.scw{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px;margin:0 0 18px;box-shadow:var(--sh)}'+
    '.sch b{display:block;font-size:19px;font-family:var(--fh);font-weight:var(--fhw);color:var(--ink);line-height:1.35}.sch span{font-size:13.5px;color:var(--ink3);font-weight:600}'+
    '.scg{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:16px;margin-top:12px}'+
    '.sci{display:grid;grid-template-columns:1fr 96px 30px;align-items:center;gap:6px;padding:5px 0;border-bottom:1px solid var(--line2)}.sci span{font-size:13px;color:var(--ink2);font-weight:700;line-height:1.3}'+
    '.sci input,.sci select{width:100%;font:inherit;font-size:16px;font-weight:800;text-align:right;border:2px solid var(--line);border-radius:10px;padding:5px 7px;color:var(--ac-d);background:var(--card);min-height:36px}.sci select{grid-column:span 2;text-align:left}'+
    '.sci input:focus,.sci select:focus{outline:none;border-color:var(--ac)}.sci input::placeholder{color:var(--ink4);font-weight:600;font-size:12.5px}.sci em{font-style:normal;font-size:12px;color:var(--ink3)}'+
    '.sci.blank input{border-style:dashed;background:var(--ac-ll)}.scnote2{font-size:11.5px;color:var(--ink3);margin:6px 0 0}'+
    '.scw .scout b,.scw .scout span{color:#fff}.scout{background:var(--ac);color:#fff;border-radius:14px;padding:11px 14px;margin-bottom:10px}.scout b{display:block;font-size:22px;font-weight:900;line-height:1.3}.scout span{font-size:12.5px;opacity:.85;font-weight:600}'+
    '.scst{list-style:none;margin:0;padding:0;counter-reset:none}.scst li{display:grid;grid-template-columns:26px 1fr auto;gap:10px;align-items:start;padding:8px 0;border-bottom:1px dashed var(--line)}'+
    '.scst li i{font-style:normal;width:24px;height:24px;border-radius:8px;background:var(--ac-l);color:var(--ac-dd);font-weight:900;font-size:12.5px;display:flex;align-items:center;justify-content:center}'+
    '.scst li b{font-size:14.5px;color:var(--ink)}.scst li p{font-size:13px;color:var(--ink2);line-height:1.5;margin:1px 0 3px}.scst li code{display:inline-block;font-family:inherit;font-size:13px;font-weight:700;background:var(--hi-l);color:var(--ink);border-radius:7px;padding:2px 8px;line-height:1.5}'+
    '.scst li em{font-style:normal;font-size:14px;font-weight:900;color:var(--ac-d);white-space:nowrap;text-align:right;padding-top:1px}'+
    '.npq{margin:12px 0 16px;padding:14px 18px;border-left:5px solid var(--ac);background:var(--ac-ll);border-radius:0 14px 14px 0;font-size:15.5px;font-weight:700;color:var(--ink);line-height:1.6}.npq span{display:block;font-size:12px;color:var(--ink3);font-weight:800;margin-bottom:4px}.npq em{display:block;font-style:normal;font-size:13.5px;color:var(--ac-d);font-weight:800;margin-top:6px}'+
    '.scnote{font-size:12px;color:var(--ink3);line-height:1.55;margin:8px 0 0}'+
    '@media(max-width:760px){.scg{grid-template-columns:1fr}.scst li{grid-template-columns:24px 1fr}.scst li em{grid-column:2;text-align:left}}';
    (document.head||document.documentElement).appendChild(st);})();

  /* ══ 국민연금 → 개인연금 → 변액 → 동행 — 판 X798 · 그림은 모두 직접 그립니다 (9번)
     ★ 찍는 숫자는 <b>NP 한 표</b>에서만 읽고, 표의 값마다 출처를 붙입니다 — 그림 · 교재 · 덱이 이 한 벌을 씁니다 (5번).
     ★ 확인한 점만 찍습니다. 사이를 잇는 선은 「모양은 설명용」 이라고 그림에 적습니다 (1번). ══ */
  var NP={
    hist:[{y:'1973.12',k:'국민복지연금법 제정',d:'오일쇼크 · 긴급조치로 시행 유보',c:'gray'},{y:'1986.12',k:'국민연금법 국회 통과',d:'다시 만든 법',c:'blue'},
      {y:'1988.1',k:'국민연금 시행',d:'10인 이상 사업장부터',c:'blue'},{y:'1998',k:'1차 개혁',d:'소득대체율 70 → 60%',c:'warn'},{y:'2025.3',k:'18년 만의 개혁',d:'보험료율 13% · 소득대체율 43%',c:'neg'}],
    histSrc:'국가기록원 「국민연금제도」 · 한국보건사회연구원 · 뉴시스 2025.3.20 (국회 본회의 통과)',
    rr:[{y:1988,v:70},{y:1998,v:60},{y:2025,v:41.5},{y:2026,v:43}],rrSrc:'소득대체율 — 40년 가입 기준 · 보사연 · 2025 개정 국민연금법',
    pr:{from:9,to:13,y0:2026,step:0.5,first:9.5},
    tfr:[{y:2015,v:1.24},{y:2023,v:0.72},{y:2024,v:0.75}],tfrSrc:'통계청 「2024년 출생 통계(잠정)」 2025.2.26',
    fund:{peakY:2040,peak:1755,defY:2041,outY:2055,ret1:2060,src:'보건복지부 「제5차 국민연금 재정계산」 2023.3.31 — 보험료율 9% 그대로일 때',after:'개혁 뒤: 공단 단순 추정 소진 5~7년 늦춰짐 (2026.6 보도)'},
    need:{one:{lo:139.2,ok:197.6},two:{lo:216.6,ok:298.1},src:'국민연금연구원 제10차 국민노후보장패널 부가조사 · 한국경제 2025.12.31 — 조사 평균'},
    dh:{fund:'미국주식형',r10:354,asOf:'2026.09.15 생명보험협회 공시 기준',src:'메트라이프생명 GA 소식지 2026.10',t1:'1종 — 납입완료 1년 뒤부터 5년 동안 나눠',t2:'2종 — 연금개시 때 한 번에'},
    clause:'이 보험계약을 중도 해지할 경우 해약환급금은 납입한 보험료에서 경과된 기간의 위험보험료, 사업비 등이 차감되므로 납입보험료보다 적거나 없을 수도 있습니다.'
  };
  function npC(k){return {gray:C.gray,blue:C.blue,warn:C.warn,neg:C.neg}[k]||C.blue;}
  function npT(k){return {gray:C.sub,blue:C.blueT,warn:C.warnT,neg:C.negT}[k]||C.blueT;}

  /* 1973 → 2025 — 태어난 길 */
  (function(){var s='<line x1="70" x2="1066" y1="170" y2="170" stroke="#D1D6DB" stroke-width="6" stroke-linecap="round"/>',n=NP.hist.length;
    NP.hist.forEach(function(h,i){var x=110+i*(916/(n-1)),up=i%2===0;
      s+='<g data-r="'+(i+1)+'"><circle cx="'+x+'" cy="170" r="16" fill="'+npC(h.c)+'"/><circle cx="'+x+'" cy="170" r="6" fill="#fff"/>'+
        T(x,up?100:236,h.y,{s:24,w:900,c:npT(h.c),a:'middle'})+T(x,up?128:264,h.k,{s:18,w:800,c:C.ink,a:'middle'})+T(x,up?152:288,h.d,{s:14,w:700,c:C.mute,a:'middle'})+'</g>';});
    s+=T(568,340,'세 번 태어났다 — 만들고, 미루고, 다시 만들었다',{s:17,w:800,c:C.sub,a:'middle'});
    put('npHist',sv(1136,360,s));})();

  /* 소득대체율 70 → 60 → 41.5 → 43 · 보험료율 9 → 13 */
  (function(){var s='',x0=90,base=300,k=230/75,yr=function(y){return x0+(y-1988)*(560/38);};
    s+=T(x0,32,'받는 쪽 · 소득대체율',{s:20,w:800,c:C.ink2});
    var P=NP.rr.map(function(p){return [yr(p.y),base-p.v*k];});
    s+='<path d="M'+P[0][0]+','+P[0][1]+' L'+P[1][0]+','+P[1][1]+'" stroke="'+C.blue+'" stroke-width="5" fill="none"/>';
    s+='<path d="M'+P[1][0]+','+P[1][1]+' L'+P[2][0]+','+P[2][1]+'" stroke="'+C.blue+'" stroke-width="4" stroke-dasharray="8 7" fill="none"/>'+T((P[1][0]+P[2][0])/2,(P[1][1]+P[2][1])/2+34,'단계적으로 낮아짐 (선 모양은 설명용)',{s:13,w:700,c:C.mute,a:'middle'});
    s+='<path d="M'+P[2][0]+','+P[2][1]+' L'+P[3][0]+','+P[3][1]+'" stroke="'+C.neg+'" stroke-width="5" fill="none"/>';
    NP.rr.forEach(function(p,i){var q=P[i];s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="9" fill="'+(i===3?C.neg:C.blue)+'"/>'+T(q[0]+(i===2?-14:(i===3?14:0)),q[1]-18,p.v+'%',{s:i===0||i===3?28:22,w:900,c:i===3?C.negT:C.blueT,a:i===2?'end':(i===3?'start':'middle')})+
      T(q[0]+(i===2?-12:(i===3?12:0)),base+30,p.y,{s:15,w:700,c:C.mute,a:i===2?'end':(i===3?'start':'middle')});});
    s+='<line x1="'+x0+'" x2="'+(x0+600)+'" y1="'+base+'" y2="'+base+'" stroke="#D1D6DB" stroke-width="3"/>';
    var bx=760,bb=300,bk=200/13,pr=NP.pr;s+=T(bx,32,'내는 쪽 · 보험료율',{s:20,w:800,c:C.ink2});
    [[pr.from,'지금까지',C.gray],[pr.first,pr.y0+'.1',C.blue],[pr.to,'8년 뒤',C.blueT]].forEach(function(b,i){var x=bx+i*120,h=b[0]*bk;
      s+=R(x,bb-h,84,h,b[2],{rx:10})+T(x+42,bb-h-12,b[0]+'%',{s:i===2?28:22,w:900,c:i===0?C.sub:C.blueT,a:'middle'})+T(x+42,bb+30,b[1],{s:15,w:700,c:C.mute,a:'middle'});});
    s+=T(bx+180,bb+60,'해마다 '+pr.step+'%p씩',{s:15,w:800,c:C.blueT,a:'middle'});
    put('npRate',sv(1136,370,s));})();

  /* 합계출산율 */
  (function(){var s='',base=300,k=200/1.3;
    NP.tfr.forEach(function(p,i){var x=140+i*260,h=p.v*k;s+=R(x,base-h,150,h,i===0?C.gray:C.neg,{rx:12,op:i===0?1:.9})+T(x+75,base-h-16,p.v.toFixed(2),{s:i?44:36,w:900,c:i?C.negT:C.sub,a:'middle'})+T(x+75,base+34,p.y+'년',{s:18,w:800,c:C.mute,a:'middle'});});
    s+='<g data-r="1">'+R(860,90,240,170,C.negL,{rx:18})+T(980,142,'한 여성이 평생',{s:17,w:800,c:C.negT,a:'middle'})+T(980,172,'낳는 아이 수',{s:17,w:800,c:C.negT,a:'middle'})+T(980,224,'1명이 안 된다',{s:26,w:900,c:C.negT,a:'middle'})+'</g>';
    put('npTfr',sv(1136,350,s));})();

  /* 기금 — 5차 재정계산의 찍힌 점만 (곡선 모양은 설명용) */
  (function(){var f=NP.fund,s='',x0=80,x1=1060,y0=300,yr=function(y){return x0+(y-2023)*((x1-x0)/(2072-2023));},top=80;
    var xp=yr(f.peakY),xo=yr(f.outY),x23=yr(2023);
    s+='<line x1="'+x0+'" x2="'+x1+'" y1="'+y0+'" y2="'+y0+'" stroke="#D1D6DB" stroke-width="3"/>';
    s+='<path d="M'+x23+','+y0+' L'+x23+','+(y0-120)+' C'+(x23+150)+','+(top+10)+' '+(xp-70)+','+top+' '+xp+','+top+' C'+(xp+90)+','+top+' '+(xo-60)+','+(y0-60)+' '+xo+','+y0+' Z" fill="'+C.blueL+'" stroke="'+C.blue+'" stroke-width="5"/>';
    s+='<circle cx="'+xp+'" cy="'+top+'" r="10" fill="'+C.blueT+'"/>'+T(xp,top-20,f.peakY+' · 최고 '+f.peak.toLocaleString()+'조원',{s:20,w:900,c:C.blueT,a:'middle'});
    s+='<line x1="'+yr(f.defY)+'" x2="'+yr(f.defY)+'" y1="'+(top+12)+'" y2="'+y0+'" stroke="'+C.warn+'" stroke-width="3" stroke-dasharray="6 6"/>'+T(yr(f.defY)+10,y0-20,f.defY+' 적자 시작',{s:17,w:800,c:C.warnT});
    s+='<g data-r="1"><circle cx="'+xo+'" cy="'+y0+'" r="14" fill="'+C.neg+'"/>'+T(xo,y0+38,f.outY+' 소진',{s:24,w:900,c:C.negT,a:'middle'})+'</g>';
    s+='<g data-r="2"><line x1="'+xo+'" x2="'+yr(f.ret1)+'" y1="'+(y0+60)+'" y2="'+(y0+60)+'" stroke="'+C.pos+'" stroke-width="4" stroke-dasharray="4 6"/><circle cx="'+yr(f.ret1)+'" cy="'+(y0+60)+'" r="8" fill="'+C.pos+'"/>'+T(yr(f.ret1)+14,y0+66,'수익률 +1%p 면 '+f.ret1,{s:16,w:800,c:C.posT})+'</g>';
    s+=T(x23,y0+30,'2023',{s:14,w:700,c:C.mute,a:'middle'})+T(x1,top-40,'곡선 모양은 설명용 · 찍힌 점만 발표 값',{s:13,w:700,c:C.mute,a:'end'});
    put('npFund',sv(1136,390,s));})();

  /* 부과식 — 그해 걷어 그해 준다 */
  (function(){var s='';
    for(var i=0;i<6;i++)s+=man(110+i*70,300,.62,{c:C.blue});
    s+=T(285,340,'일하는 세대 — 그해 보험료',{s:18,w:800,c:C.blueT,a:'middle'});
    s+='<path d="M520,200 L640,200" stroke="#B0B8C1" stroke-width="6" marker-end="url(#npA)"/><defs><marker id="npA" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10Z" fill="#B0B8C1"/></marker></defs>';
    s+=R(530,120,100,60,C.blueL,{rx:12})+T(580,157,'기금',{s:20,w:900,c:C.blueT,a:'middle'});
    for(var j=0;j<4;j++)s+=man(720+j*90,300,.62,{c:'#8B95A1',old:1});
    s+=T(855,340,'받는 세대',{s:18,w:800,c:C.sub,a:'middle'});
    s+='<g data-r="1">'+R(280,24,580,64,C.negL,{rx:16})+T(570,64,'기금이 비면 → 그해 걷은 만큼만 줄 수 있다 (부과식)',{s:20,w:900,c:C.negT,a:'middle'})+'</g>';
    put('npPayGo',sv(1136,360,s));})();

  /* 사업비 — 무엇을 사는 돈인가 */
  (function(){var B=[['speech','설계 · 설명','상품을 고르고','해지표를 같이 읽는 일'],['shield','오래 사는 위험','종신형 연금 — 오래 살아도','끊기지 않게 짊어지는 몫'],
      ['chart','펀드 관리','펀드를 골라 담고','바꾸고 유지하는 일'],['calendar','평생 관리','30년 동안 수익자 · 받는','방식이 바뀔 때마다'],['seedling','안 깨는 틀','매달 빠져나가','「오래」 가게 하는 힘']],s='';
    B.forEach(function(b,i){var x=40+i*214;s+='<g data-r="'+(i+1)+'">'+R(x,40,198,250,'#fff',{rx:18,st:C.line,sw:2})+ICO(b[0],x+99,100,72)+T(x+99,172,b[1],{s:21,w:900,c:C.ink,a:'middle'})+
      T(x+99,210,b[2],{s:14,w:700,c:C.sub,a:'middle'})+T(x+99,234,b[3],{s:14,w:700,c:C.sub,a:'middle'})+'</g>';});
    s+=T(568,330,'사업비는 「사라지는 돈」 이 아니라 「서비스 값」 — 무엇을 사는지 알고 내면 비싼지 싼지 판단할 수 있다',{s:16,w:800,c:C.sub,a:'middle'});
    put('npCost',sv(1136,350,s));})();

  /* 유지보너스 — 언제 돌아오나 (동행 Plus · 소식지 기준) */
  (function(){var s='',y=170,dh=NP.dh;
    s+='<line x1="80" x2="1060" y1="'+y+'" y2="'+y+'" stroke="#D1D6DB" stroke-width="8" stroke-linecap="round"/>';
    s+=R(80,y-14,380,28,C.blue,{rx:14})+T(270,y-30,'납입 — 사업비가 빠지는 때',{s:18,w:800,c:C.blueT,a:'middle'});
    s+='<circle cx="460" cy="'+y+'" r="14" fill="'+C.blueT+'"/>'+T(460,y+48,'납입완료',{s:17,w:800,c:C.ink2,a:'middle'});
    s+='<g data-r="1">'+R(540,y-14,300,28,C.pos,{rx:14})+T(690,y-30,dh.t1,{s:16,w:800,c:C.posT,a:'middle'})+'</g>';
    s+='<g data-r="2"><circle cx="980" cy="'+y+'" r="18" fill="'+C.pos+'"/>'+T(980,y-34,'연금개시',{s:17,w:800,c:C.ink2,a:'middle'})+T(980,y+52,dh.t2,{s:15,w:800,c:C.posT,a:'middle'})+'</g>';
    s+='<g data-r="3">'+R(160,250,820,70,C.warnL,{rx:16})+T(570,282,'보너스가 생기기 전에 해지하면 지급되지 않습니다 — 오래 두는 사람에게만 돌아오는 몫',{s:17,w:900,c:C.warnT,a:'middle'})+T(570,306,'지급률 · 방식은 상품설명서 · 제안서로 확인 ('+dh.src+')',{s:13,w:700,c:C.warnT,a:'middle'})+'</g>';
    put('npBonus',sv(1136,340,s));})();
  /* 글 속 「@NP:이름」 — 교재 · 덱이 같은 값을 NP 한 표에서 읽습니다 */
  function npTok(k){var f=NP.fund,n=NP.need;return ({histSrc:NP.histSrc,rrSrc:NP.rrSrc,tfrSrc:NP.tfrSrc,fundSrc:f.src+' · '+f.after,needSrc:n.src,
    two:'월 '+n.two.ok+'만원(최소 '+n.two.lo+'만원)',one:'월 '+n.one.ok+'만원(최소 '+n.one.lo+'만원)',r10:NP.dh.r10+'%',asOf:NP.dh.asOf,dhSrc:NP.dh.src+' · '+NP.dh.asOf+' · 유지보너스 조건은 상품설명서'})[k];}
  function npFill(x){return String(x).replace(/@NP:(\w+)/g,function(m,k){var v=npTok(k);return v==null?m:v;});}
  function npClause(){return '<blockquote class="npq"><span>약관 · 상품설명서에 적힌 그대로</span>「'+NP.clause+'」<em>그래서 「깰 일 없는 돈 · 오래 둘 돈」 만 담습니다</em></blockquote>';}

  /* ══ 변액 확신 40장 — 판 X799 · 사장님 말씀 2026-12-06 「계산기는 빼고 오직 지식과 분석 변액에 대한 확신이 생기도록 교재를 40장으로 맞춰서 짜」
     분석 그림 넷 — 숫자를 지어내지 않습니다. 모양만 보이는 그림은 그림 안에 「모양은 설명용」 이라고 적습니다 (1번 · 9번). ══ */

  /* 기간이 길수록 「한 해 평균」 의 흔들림이 좁아진다 — 모양은 설명용 */
  (function(){var s='',x0=120,base=350,mid=200,H=[128,88,60,40],K=['1년','5년','10년','20년'];
    s+='<line x1="'+(x0-20)+'" x2="1000" y1="'+mid+'" y2="'+mid+'" stroke="'+C.blueT+'" stroke-width="3" stroke-dasharray="10 8"/>'+T(1010,mid-4,'평균',{s:16,w:800,c:C.blueT})+T(1010,mid+18,'근처',{s:16,w:800,c:C.blueT});
    K.forEach(function(k,i){var x=x0+80+i*220,h=H[i];s+='<g data-r="'+(i+1)+'">'+R(x,mid-h,110,h*2,i===0?C.negL:C.blueL,{rx:16})+
      R(x+35,mid-h,40,h*2,i===0?C.neg:C.blue,{rx:12,op:.85})+T(x+55,base+40,k+' 둔 사람',{s:19,w:800,c:C.ink2,a:'middle'})+
      T(x+55,mid-h-14,'좋은 해',{s:14,w:700,c:C.posT,a:'middle'})+T(x+55,mid+h+26,'나쁜 해',{s:14,w:700,c:C.negT,a:'middle'})+'</g>';});
    s+=T(40,30,'「한 해 평균 수익률」 이 퍼지는 폭',{s:20,w:800,c:C.ink2})+T(1100,30,'모양은 설명용 · 실제 폭은 시장 · 펀드마다 다르고 오래 둬도 손실은 날 수 있어요',{s:14,w:700,c:C.mute,a:'end'});
    put('cvTime',sv(1136,410,s));})();

  /* 사업비는 앞에 몰린다 — 오래 둘수록 한 해에 나누는 몫이 작아진다 (모양은 설명용) */
  (function(){var s='',x0=90,base=300,n=12;
    for(var i=0;i<n;i++){var h=i<3?150-i*25:(i<7?40:22),x=x0+i*44;s+=R(x,base-h,34,h,i<3?C.neg:C.warn,{rx:6,op:i<3?.9:.55});}
    s+=T(x0,base+30,'처음 몇 해',{s:15,w:800,c:C.negT})+T(x0+n*44-10,base+30,'뒤로 갈수록',{s:15,w:800,c:C.warnT,a:'end'})+T(x0,50,'해마다 빠지는 사업비',{s:20,w:800,c:C.ink2});
    s+='<g data-r="1">';var X=660,W=420;s+=T(X,50,'둔 해로 나누면 — 한 해 몫',{s:20,w:800,c:C.ink2});
    [['일찍 깨면',W,C.neg],['오래 두면',W*.45,C.warn],['아주 오래 두면',W*.25,C.pos]].forEach(function(r,i){var y=90+i*70;s+=T(X,y+30,r[0],{s:17,w:800,c:C.ink2})+R(X+140,y+8,r[1]-140>20?r[1]-140:30,34,r[2],{rx:10});});
    s+='</g>'+T(568,360,'모양은 설명용 · 실제 사업비 · 깰 때 받는 돈은 상품마다 달라 제안서의 표로 봐요',{s:14,w:700,c:C.mute,a:'middle'});
    put('cvCost',sv(1136,380,s));})();

  /* 「변액은 손해」 — 왜 손해를 봤나 네 갈래 */
  (function(){var B=[['hourglass','일찍 깼다','비용이 몰린 처음 몇 해에 깸','→ 깰 일 없는 돈만'],['bars','안전한 칸에 그냥 둠','30년을 안전한 펀드에만','→ 기간에 맞게 담는다'],
      ['warn','제일 쌀 때 팔았다','시장이 떨어진 날 겁나서 깸','→ 매달 넣으면 쌀 때 더 산다'],['cross','넣다 말다','쉬기 · 줄이기를 되풀이','→ 끝까지 갈 수 있는 금액']],s='';
    B.forEach(function(b,i){var x=40+i*270;s+='<g data-r="'+(i+1)+'">'+R(x,40,250,300,'#fff',{rx:20,st:C.line,sw:2})+ICO(b[0],x+125,108,76)+T(x+125,186,b[1],{s:23,w:900,c:C.ink,a:'middle'})+
      T(x+125,222,b[2],{s:15,w:700,c:C.sub,a:'middle'})+R(x+18,252,214,62,C.posL,{rx:14})+T(x+125,290,b[3],{s:15,w:800,c:C.posT,a:'middle'})+'</g>';});
    s+=T(568,380,'상품이 나빴다기보다 「돈의 성격」 과 「쓰는 법」 이 안 맞았어요 — 그래도 손실은 날 수 있어요',{s:16,w:800,c:C.sub,a:'middle'});
    put('cvWhyLoss',sv(1136,400,s));})();

  /* 맞는 돈 · 안 맞는 돈 */
  (function(){var s='',L=[['10년 넘게 안 쓸 돈','물가를 이겨야 하는 돈'],['평생 나눠 받을 돈','오래 살수록 필요한 돈'],['흔들림을 견딜 수 있는 몫','떨어져도 기다릴 수 있는 돈']],
      Rr=[['곧 쓸 돈','집 · 학비 · 몇 해 안 계획'],['비상금','언제 빼야 할지 모르는 돈'],['원금이 꼭 있어야 하는 돈','손실을 견디기 어려운 성향']];
    s+=R(40,30,510,330,C.posL,{rx:22})+T(295,78,'변액에 맞는 돈',{s:26,w:900,c:C.posT,a:'middle'});
    s+=R(586,30,510,330,C.negL,{rx:22})+T(841,78,'변액에 안 맞는 돈',{s:26,w:900,c:C.negT,a:'middle'});
    L.forEach(function(r,i){var y=116+i*80;s+='<g data-r="1"><circle cx="86" cy="'+(y+18)+'" r="16" fill="'+C.pos+'"/>'+T(86,y+25,'✓',{s:18,w:900,c:'#fff',a:'middle'})+T(118,y+18,r[0],{s:21,w:900,c:C.ink})+T(118,y+44,r[1],{s:15,w:700,c:C.sub})+'</g>';});
    Rr.forEach(function(r,i){var y=116+i*80;s+='<g data-r="2"><circle cx="632" cy="'+(y+18)+'" r="16" fill="'+C.neg+'"/>'+T(632,y+25,'✕',{s:18,w:900,c:'#fff',a:'middle'})+T(664,y+18,r[0],{s:21,w:900,c:C.ink})+T(664,y+44,r[1],{s:15,w:700,c:C.sub})+'</g>';});
    s+=T(568,394,'안 맞는 돈을 빼고 남은 만큼만 — 그래야 끝까지 가요 (금융소비자보호법 적합성 원칙)',{s:16,w:800,c:C.sub,a:'middle'});
    put('cvFit',sv(1136,410,s));})();

  /* ══ 변액, 파는 사람의 확신 — 판 X800 · 사장님 말씀 2026-12-06 「이대로는 전혀 와닿지가 않고, 그냥 지식만 겉도는 느낌인데, 변액을 전문적으로 판매해야 하는 사람의 입장에서는 아쉬워」 → 「응 추천안으로 가고, 왼쪽에 목록을 없애고 PPT 버전으로 가보자」
     숫자는 PX 표 한 곳에만 둡니다 — 그림도 장의 출처 줄(data-px)도 여기서 읽습니다 (5번). 모두 원문을 열어 대조한 값입니다 (1 · 9번). ══ */
  var PX={
    gap:{fund:9.9,inv:8.7,lo:0.4,hi:2.1,yrs:'2016~2025',
      src:'Morningstar 「Mind the Gap 2026」 — 2025년 12월 31일까지 10년 · 미국 뮤추얼펀드 · ETF 전체 · 투자자 수익률(돈이 들고 난 시점을 넣은 수익률) · 미국 자료이며 한국 변액보험의 수치가 아닙니다'},
    keep:{y1:87.9,y2:73.8,y3:58.5,y5:45.7,
      src:'금융감독원 「2025년 보험회사 판매채널 영업효율 및 감독방향」(2026.4.29) — 보험사 전체 기준 · 변액보험만 따로 낸 수치가 아닙니다'},
    nation:[['한국',73.8],['미국',89.4],['대만',90.0],['일본',90.9],['싱가포르',96.5]],
    r102:{v:102.1,infl:20,
      src:'아시아경제 2025.9.16 보도 — 허영 의원실 자료 인용 · 10년 넘게 유지한 변액보험 환급률 102.1% · 같은 기간 물가 누적 약 20% · 표본 · 산정 기준은 보도에 없습니다'},
    long:{a10:100.8,b10:111.7,a20:134.7,b20:144.6,
      src:'뉴스토마토 2026.4.6 「저축성보험 환급률 최고 147%…관건은 \'유지\'」 — 생명보험협회 공시 · 변액형 저축보험 10년 시점 100.8~111.7% · 20년 유지 134.7~144.6%(위쪽 상품) · 가정 수익률과 기준일은 보도에 없어 상품 공시로 확인합니다'}
  };
  function pxTok(k){var g=PX.gap,K=PX.keep,r=PX.r102,L=PX.long;return ({gapSrc:g.src,keepSrc:K.src,r102Src:r.src,longSrc:L.src,
    fund:g.fund+'%',inv:g.inv+'%',gapPt:(Math.round((g.fund-g.inv)*10)/10)+'%p',y1:K.y1+'%',y2:K.y2+'%',y3:K.y3+'%',y5:K.y5+'%',
    gone5:'절반 넘게',r102:r.v+'%',infl:'약 '+r.infl+'%',l10:L.a10+'~'+L.b10+'%',l20:L.a20+'~'+L.b20+'%',
    nation:PX.nation.map(function(n){return n[0]+' '+n[1].toFixed(1);}).join(' · ')})[k];}

  /* 10년을 넣어도 원금 — 변액의 평균 성적표 */
  (function(){var r=PX.r102,s='',x0=300,k=6.4,y=110;
    var X=function(v){return x0+(v-60)*k;};
    s+=T(40,48,'10년 넘게 유지한 변액보험 — 낸 돈 100 에 돌려받은 돈',{s:20,w:800,c:C.ink2});
    s+=R(x0,y,X(r.v)-x0,70,C.warn,{rx:14})+T(X(r.v)-16,y+48,r.v+'%',{s:36,w:900,c:'#fff',a:'end'})+T(40,y+44,'돌려받은 돈 (평균)',{s:21,w:800,c:C.ink});
    s+='<line x1="'+X(100)+'" x2="'+X(100)+'" y1="'+(y-26)+'" y2="'+(y+150)+'" stroke="'+C.ink2+'" stroke-width="3"/>'+T(X(100)-8,y-34,'원금 100',{s:16,w:800,c:C.ink2,a:'end'});
    s+='<g data-r="1"><line x1="'+X(100+r.infl)+'" x2="'+X(100+r.infl)+'" y1="'+(y-26)+'" y2="'+(y+150)+'" stroke="'+C.neg+'" stroke-width="3" stroke-dasharray="9 7"/>'+
      T(X(100+r.infl)+8,y-34,'물가만큼 늘려면 약 '+(100+r.infl),{s:16,w:800,c:C.negT})+
      R(x0,y+100,X(100+r.infl)-x0,40,C.negL,{rx:10})+T(40,y+128,'같은 기간 물가',{s:18,w:800,c:C.negT})+T(X(100+r.infl)+12,y+128,'누적 약 '+r.infl+'%',{s:20,w:900,c:C.negT})+'</g>';
    s+='<g data-r="2">'+R(40,300,1056,60,C.blueL,{rx:14})+T(568,338,'실제 결과예요 — 「변액은 좋다」 가 아니라 「왜 이렇게 됐을까」 부터 시작해요',{s:18,w:800,c:C.blueT,a:'middle'})+'</g>';
    s+=T(1096,48,'막대는 60부터 그렸습니다',{s:13,w:600,c:C.mute,a:'end'});
    put('px102',sv(1136,380,s));})();

  /* 몇 년 남나 — 보험계약 유지율 */
  (function(){var K=PX.keep,s='',L=[['1년 뒤',K.y1],['2년 뒤',K.y2],['3년 뒤',K.y3],['5년 뒤',K.y5]];
    s+=T(40,40,'100건 가입하면 몇 건이 남아 있나 (2025년 · 보험사 전체)',{s:20,w:800,c:C.ink2});
    L.forEach(function(l,i){var x=60+i*260,n=Math.round(l[1]/10),last=i===3;s+='<g data-r="'+(i?1:0)+'">';
      for(var j=0;j<10;j++){var cx=x+30+(j%5)*38,cy=110+Math.floor(j/5)*92;s+=man(cx,cy+60,.62,{c:j<n?(last?C.neg:C.blue):'#D1D6DB',pt:j<n?'#333D4B':'#D1D6DB',hr:j<n?'#333D4B':'#D1D6DB'});}
      s+=T(x+106,330,l[1]+'%',{s:32,w:900,c:last?C.negT:C.blueT,a:'middle'})+T(x+106,362,l[0],{s:18,w:800,c:C.ink2,a:'middle'})+'</g>';});
    s+=T(1096,40,'사람 하나 = 10건 · 반올림',{s:13,w:600,c:C.mute,a:'end'});
    put('pxKeep',sv(1136,380,s));})();

  /* 2년 유지율 — 다른 나라 */
  (function(){var s='';s+=T(40,40,'가입하고 2년 뒤에도 남아 있는 계약 (%)',{s:20,w:800,c:C.ink2});
    PX.nation.forEach(function(r,i){var y=74+i*60,w=(r[1]-60)*20,me=i===0;s+='<g data-r="'+(me?0:1)+'">'+T(40,y+30,r[0],{s:21,w:800,c:me?C.negT:C.ink2})+R(190,y+4,w,40,me?C.neg:C.gray,{rx:10})+T(204+w,y+33,r[1].toFixed(1)+'%',{s:22,w:900,c:me?C.negT:C.sub})+'</g>';});
    s+=T(1096,40,'막대는 60%부터 그렸습니다',{s:13,w:600,c:C.mute,a:'end'});
    put('pxNation',sv(1136,390,s));})();

  /* 10년과 20년 — 공시 환급률 범위 */
  (function(){var L=PX.long,s='',x0=260,k=11,X=function(v){return x0+(v-90)*k;};
    s+=T(40,40,'변액 저축보험 — 보험사가 공개한 「낸 돈 100 에 돌려받는 돈」 · 상품마다 범위',{s:20,w:800,c:C.ink2});
    s+='<line x1="'+X(100)+'" x2="'+X(100)+'" y1="70" y2="300" stroke="'+C.ink2+'" stroke-width="3"/>'+T(X(100),64,'원금 100',{s:15,w:800,c:C.ink2,a:'middle'});
    [['10년에 깨면',L.a10,L.b10,C.warn,C.warnT,110],['20년 두면',L.a20,L.b20,C.pos,C.posT,210]].forEach(function(r,i){s+='<g data-r="'+i+'">'+T(40,r[5]+38,r[0],{s:22,w:900,c:C.ink})+
      R(X(r[1]),r[5],X(r[2])-X(r[1]),58,r[3],{rx:14})+T(X(r[2])+14,r[5]+38,r[1]+' ~ '+r[2]+'%',{s:22,w:900,c:r[4]})+'</g>';});
    s+='<g data-r="2">'+R(40,310,1056,56,C.posL,{rx:14})+T(568,346,'같은 종류 상품인데 10년과 20년이 이만큼 달라요 — 첫째는 「끝까지 갔나」',{s:18,w:800,c:C.posT,a:'middle'})+'</g>';
    s+=T(1096,40,'보험사 공개 값 · 가정한 수익률은 상품 공시로 · 막대는 90부터',{s:13,w:600,c:C.mute,a:'end'});
    put('pxLong',sv(1136,380,s));})();

  /* 투자자 갭 */
  (function(){var g=PX.gap,s='',k=40;s+=T(40,44,'같은 펀드 · 같은 10년 ('+g.yrs+' · 미국 펀드 · ETF 전체) — 한 해 평균',{s:19,w:800,c:C.ink2});
    [['펀드가 번 것',g.fund,C.blue,C.blueT],['투자자가 가져간 것',g.inv,C.warn,C.warnT]].forEach(function(r,i){var y=90+i*92,w=r[1]*k;s+=T(40,y+38,r[0],{s:21,w:800,c:C.ink})+R(250,y,w,58,r[2],{rx:12})+T(250+g.fund*k+16,y+40,'연 '+r[1]+'%',{s:30,w:900,c:r[3]});});
    s+='<g data-r="1">'+R(250+g.inv*k,184,(g.fund-g.inv)*k,54,'none',{rx:8,st:C.neg,sw:3})+T(250+(g.inv+0.6)*k,300,'−'+(Math.round((g.fund-g.inv)*10)/10)+'%p · 해마다',{s:20,w:900,c:C.negT,a:'middle'})+'</g>';
    s+='<g data-r="2">'+R(830,70,296,250,C.negL,{rx:20})+T(978,108,'많이 흔들릴수록 더 잃었어요',{s:17,w:800,c:C.negT,a:'middle'});
    [['덜 흔들리는 펀드',g.lo],['많이 흔들리는 펀드',g.hi]].forEach(function(r,i){var y=140+i*84;s+=T(854,y+20,r[0],{s:16,w:700,c:C.sub})+R(854,y+32,r[1]*72,30,C.neg,{rx:8})+T(864+r[1]*72,y+55,'−'+r[1]+'%p',{s:20,w:900,c:C.negT});});
    s+='</g>';put('pxGap',sv(1136,340,s));})();

  /* 결과를 만드는 넷 — 숫자 없음 */
  (function(){var s='',B=[['상품','비용 · 지켜 주는 것 · 펀드 목록','보험사가 만들어요',C.gray,C.ink2],['유지','끝까지 갔나','설계사 + 고객',C.blue,C.blueT],['펀드 관리','기간에 맞는 바구니 · 바꿀 때','설계사 + 고객',C.pos,C.posT],['흔들리는 날 버티기','떨어질 때 깨지 않았나','설계사가 옆에 있을 때',C.warn,C.warnT]];
    B.forEach(function(b,i){var x=30+i*250;s+='<g data-r="'+i+'">'+R(x,70,210,190,'#fff',{rx:20,st:b[3],sw:4})+T(x+105,128,b[0],{s:26,w:900,c:b[4],a:'middle'})+T(x+105,166,b[1],{s:15,w:700,c:C.sub,a:'middle'})+
      R(x+20,196,170,40,b[3],{rx:12,op:.16})+T(x+105,223,b[2],{s:15,w:800,c:b[4],a:'middle'})+(i<3?T(x+230,175,'×',{s:34,w:900,c:C.mute,a:'middle'}):'')+'</g>';});
    s+='<g data-r="3">'+T(1030,150,'=',{s:40,w:900,c:C.ink,a:'middle'})+T(1030,190,'고객이',{s:16,w:800,c:C.ink,a:'middle'})+T(1030,212,'받는 결과',{s:16,w:800,c:C.ink,a:'middle'})+'</g>';
    s+='<g data-r="4">'+R(30,290,1076,62,C.blueL,{rx:14})+T(568,329,'넷 중 셋에 설계사가 들어가요 — 그래서 변액은 「팔고 끝」 이 아니라 「같이 가는 상품」 이에요',{s:18,w:800,c:C.blueT,a:'middle'})+'</g>';
    s+=T(30,40,'변액의 결과는 무엇이 만들까',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    put('pxFormula',sv(1136,370,s));})();

  /* 보험료 한 장의 길 — 숫자 없음 */
  (function(){var s='',B=[['보험료','매달 내는 돈',C.ink2,'#fff'],['먼저 빠지는 돈','사업비 · 보장 비용\n— 제안서의 표',C.neg,C.negL],['펀드','남은 돈이 들어가요',C.blue,C.blueL],['산 개수','들어간 돈 ÷ 그날 한 개 값',C.pos,C.posL],['모인 돈','산 개수 × 오늘 한 개 값',C.warn,C.warnL]];
    B.forEach(function(b,i){var x=24+i*222;s+='<g data-r="'+(i?1:0)+'">'+R(x,80,192,150,b[3],{rx:18,st:b[2],sw:3})+T(x+96,128,b[0],{s:21,w:900,c:b[2],a:'middle'});b[1].split('\n').forEach(function(l,j){s+=T(x+96,166+j*24,l,{s:15,w:700,c:C.sub,a:'middle'});});if(i<4)s+=T(x+207,164,'→',{s:28,w:900,c:C.mute,a:'middle'});s+='</g>';});
    s+='<g data-r="2">'+R(470,270,640,92,C.negL,{rx:16})+T(790,306,'깨면 — 모인 돈 − 깰 때 떼는 돈 = 돌려받는 돈',{s:20,w:900,c:C.negT,a:'middle'})+T(790,340,'「왜 원금이 안 돼요?」 의 답은 2번 칸과 이 줄에 있어요',{s:16,w:700,c:C.sub,a:'middle'})+'</g>';
    s+=T(24,40,'고객이 낸 돈은 이렇게 가요',{s:20,w:800,c:C.ink2})+T(1110,40,'구조 그림 · 빠지는 돈 · 깰 때 떼는 돈은 상품마다 — 제안서의 표로',{s:14,w:700,c:C.mute,a:'end'});
    put('pxFlow',sv(1136,380,s));})();

  /* 설계사가 전화하는 여섯 날 */
  (function(){var K=PX.keep,s='',D=[['가입하는 날','깰 일 없는 돈인가 · 맞는지 확인'],['1년','첫 점검 · 1년 뒤 남는 계약 '+K.y1+'%'],['3년 안','제일 많이 깨는 때 · 3년 뒤 '+K.y3+'%'],['시장이 크게 떨어진 날','깨기 전에 먼저 전화'],['10년','요건 충족 시 비과세 · 조건 다시 보기'],['연금 받는 날','평생 · 정한 기간 고르기']];
    s+='<line x1="70" x2="1070" y1="170" y2="170" stroke="'+C.line+'" stroke-width="6" stroke-linecap="round"/>';
    D.forEach(function(d,i){var x=90+i*192,hot=i===2||i===3;s+='<g data-r="'+(i>2?1:0)+'"><circle cx="'+x+'" cy="170" r="'+(hot?22:16)+'" fill="'+(hot?C.neg:C.blue)+'"/>'+T(x,177,String(i+1),{s:16,w:900,c:'#fff',a:'middle'})+T(x,(i%2?240:110),d[0],{s:19,w:900,c:hot?C.negT:C.ink,a:'middle'})+T(x,(i%2?268:138),d[1],{s:14,w:700,c:C.sub,a:'middle'})+'</g>';});
    s+=T(568,330,'남는 계약 비율 — 금융감독원 (2026.4.29) · 보험사 전체 기준',{s:14,w:700,c:C.mute,a:'middle'});
    put('pxDays',sv(1136,350,s));})();

  /* ══ 판 X801 — 비과세 · 고액계약 심화 20장의 그림 · 판 X803 쉬운 말 (사장님 말씀 2026-12-07 「비과세에 대해 자세히, 그리고 어떤 식으로 고액계약을 풀어나가면 좋을지도」)
     ★ 요건은 소득세법 시행령 제25조(국가법령정보센터 조문정보 · 시행 2026.12.3 판)와 대조한 「무엇을 세는가」 만 적습니다.
       한도 금액 · 나이 · 기간 · 배수 같은 숫자는 적지 않습니다 (2번) — 바뀌는 값이라 계약할 때의 법으로 확인합니다.
     ★ 모두 구조 그림 · 숫자 없음. 세율은 BASE 한 곳에서 읽습니다 (5번). ══ */

  /* 보험차익의 갈림길 — 요건을 다 지키면 이자소득에서 빠진다 */
  (function(){var s='';
    s+=T(30,40,'비과세는 「상품」 이 아니라 「갈림길」 이에요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    s+=R(30,150,250,110,'#fff',{rx:18,st:C.ink2,sw:3})+T(155,192,'받은 돈 − 낸 돈',{s:20,w:900,c:C.ink,a:'middle'})+T(155,224,'= 불어난 몫 (보험차익)',{s:16,w:800,c:C.sub,a:'middle'});
    s+=T(300,212,'→',{s:30,w:900,c:C.mute});
    s+='<polygon points="440,130 540,205 440,280 340,205" fill="'+C.warnL+'" stroke="'+C.warn+'" stroke-width="3"/>'+T(440,200,'요건을',{s:17,w:900,c:C.warnT,a:'middle'})+T(440,224,'다 지켰나?',{s:17,w:900,c:C.warnT,a:'middle'});
    s+='<g data-r="1"><path d="M540 205 L600 127 L620 127" fill="none" stroke="'+C.pos+'" stroke-width="4"/>'+T(566,150,'네',{s:16,w:900,c:C.posT})+
      R(620,56,486,142,C.posL,{rx:16,st:C.pos,sw:3})+T(640,88,'이자로 번 돈으로 안 쳐요 — 소득이 아니에요',{s:19,w:900,c:C.posT});
    ['세금 0','합쳐 매기는 세금 밖','건보료 소득 밖','피부양자 판정 밖'].forEach(function(t,i){var x=640+(i%2)*226,y=102+Math.floor(i/2)*46;s+=R(x,y,218,38,'#fff',{rx:10})+T(x+109,y+26,t,{s:16,w:800,c:C.posT,a:'middle'});});
    s+='</g><g data-r="2"><path d="M540 205 L600 285 L620 285" fill="none" stroke="'+C.neg+'" stroke-width="4"/>'+T(548,322,'하나라도 아니오',{s:16,w:900,c:C.negT,a:'middle'})+
      R(620,214,486,142,C.negL,{rx:16,st:C.neg,sw:3})+T(640,246,'예금 이자와 똑같이 세금을 내요',{s:19,w:900,c:C.negT});
    ['이자 세금 '+BASE.intTax.v+'% 떼고','선 넘으면 합쳐서 매김','건보료 소득에 잡혀요'].forEach(function(t,i){var x=640+(i%2)*226,y=260+Math.floor(i/2)*46;s+=R(x,y,218,38,'#fff',{rx:10})+T(x+109,y+26,t,{s:16,w:800,c:C.negT,a:'middle'});});
    s+='</g>'+T(30,350,'요건 충족 시 · 개별 세액은 세무 전문가와',{s:14,w:700,c:C.mute});
    put('tfRoot',sv(1136,370,s));})();

  /* 문은 셋 — 시행령 제25조 ③1호 · ③2호 · ④ (숫자 없음) */
  (function(){var s='',D=[
    ['한 번에 넣기 (일시납)','시행령 제25조 ③1호',C.blue,C.blueT,C.blueL,['오래 둬야 해요','계약자 1명당 보험료를 다 더해 한도','월적립식 · 종신형 보험료는','  그 합계에서 빼고 세요','오래 두기 전 「정한 기간 연금」 으로','  나눠 받으면 빠져요'],'한도 안에서 한 번에'],
    ['매달 넣기 (월적립식)','시행령 제25조 ③2호',C.pos,C.posT,C.posL,['정한 기간 이상 매달 · 오래 둬요','매달 내는 돈(기본보험료)은 같게','  (정해진 배수 안에서만 늘림)','미리 당겨 내기(선납)는 짧게','계약자 1명당 매달 합계에 한도','  — 더 넣은 돈(추가납입)도 세요'],'한도 안에서 매달'],
    ['평생 연금 (종신형)','시행령 제25조 ④',C.warn,C.warnT,C.warnL,['정한 나이부터 돌아가실 때까지','  연금으로만 받아요','계약자 = 피보험자 = 수익자 (한 사람)','받기 시작하면 깰 수 없어요','해마다 받는 연금에 상한(계산식)','보험료 합계 한도는 조문에 없어요'],'큰돈의 문 — 대신 연금으로만']];
    D.forEach(function(d,i){var x=24+i*372;s+='<g data-r="'+i+'">'+R(x,60,352,330,'#fff',{rx:20,st:d[2],sw:4})+R(x,60,352,72,d[4],{rx:20})+
      T(x+176,96,d[0],{s:24,w:900,c:d[3],a:'middle'})+T(x+176,121,d[1],{s:14,w:700,c:C.sub,a:'middle'});
      d[5].forEach(function(l,j){var ind=l.indexOf('  ')===0;s+=(ind?'':'<circle cx="'+(x+26)+'" cy="'+(164+j*32)+'" r="4" fill="'+d[2]+'"/>')+T(x+40,170+j*32,l.replace(/^  /,''),{s:16,w:ind?700:800,c:ind?C.sub:C.ink});});
      s+=R(x+20,338,312,38,d[2],{rx:12,op:.16})+T(x+176,363,d[6],{s:16,w:900,c:d[3],a:'middle'})+'</g>';});
    s+=T(24,40,'세금 없이 들어가는 문은 셋 — 하나를 골라 처음부터 끝까지 지켜요',{s:20,w:800,c:C.ink2})+T(1112,40,'구조 그림 · 한도 · 나이 · 기간 숫자는 계약할 때의 법으로',{s:13,w:600,c:C.mute,a:'end'});
    put('tfDoors',sv(1136,400,s));})();

  /* 시계가 다시 도는 날 — 시행령 제25조 ⑥ */
  (function(){var s='';
    s+=T(30,40,'이런 날엔 「처음 낸 날(최초납입일)」 이 그날로 바뀌어요 — 시계가 처음부터 다시',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    s+='<line x1="60" x2="540" y1="130" y2="130" stroke="'+C.blue+'" stroke-width="8" stroke-linecap="round"/><circle cx="60" cy="130" r="14" fill="'+C.blue+'"/>'+T(60,100,'처음 낸 날',{s:16,w:800,c:C.blueT,a:'middle'})+T(300,170,'여기까지 쌓은 시간',{s:16,w:800,c:C.blueT,a:'middle'});
    s+='<g data-r="1"><line x1="560" x2="560" y1="80" y2="190" stroke="'+C.neg+'" stroke-width="4" stroke-dasharray="8 6"/>'+T(560,70,'바뀐 날',{s:16,w:900,c:C.negT,a:'middle'})+
      '<line x1="580" x2="1076" y1="130" y2="130" stroke="'+C.warn+'" stroke-width="8" stroke-linecap="round"/><circle cx="580" cy="130" r="14" fill="'+C.warn+'"/>'+T(830,170,'이날부터 다시 세요',{s:16,w:900,c:C.warnT,a:'middle'})+'</g>';
    s+='<g data-r="2">';[['계약자를 바꿈','(돌아가셔서 바뀐 건 빼고)'],['지키는 보험 → 모으는 보험','(보장성 → 저축성으로 바꿈)'],['매달 내는 돈(기본보험료)을','정해진 배수 넘게 늘림']].forEach(function(e,i){var x=40+i*360;s+=R(x,220,340,92,C.negL,{rx:16})+T(x+170,258,e[0],{s:19,w:900,c:C.negT,a:'middle'})+T(x+170,286,e[1],{s:15,w:700,c:C.sub,a:'middle'});});
    s+='</g>'+T(568,346,'출처 · 소득세법 시행령 제25조 ⑥ (국가법령정보센터) — 매달 넣는 계약(월적립식)은 그때까지 낸 기간을 이어서 봐 주는 예외(단서)가 있어요',{s:14,w:700,c:C.mute,a:'middle'});
    put('tfClock',sv(1136,360,s));})();

  /* 금융소득 종합과세 — 넘는 몫이 맨 위 칸 (숫자 없음) */
  (function(){var s='',x=420;
    s+=T(30,40,'이자 · 배당이 선을 넘으면 — 넘는 몫이 월급 · 임대료 위에 얹혀요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 「선」 의 금액은 그해 국세청 값으로',{s:13,w:600,c:C.mute,a:'end'});
    s+=R(x,240,260,90,C.gray2,{rx:8})+T(x+130,292,'사업 · 월급 · 임대 소득',{s:17,w:800,c:C.ink2,a:'middle'});
    s+='<g data-r="1">'+R(x,150,260,86,C.neg,{rx:8})+T(x+130,188,'선을 넘은 이자 · 배당',{s:17,w:900,c:'#fff',a:'middle'})+T(x+130,214,'→ 제일 비싼 세율 칸',{s:15,w:800,c:'#fff',a:'middle'})+'</g>';
    s+='<path d="M'+(x-10)+' 140 L'+(x-10)+' 332 L'+(x+270)+' 332 L'+(x+270)+' 140" fill="none" stroke="'+C.ink2+'" stroke-width="4"/>'+T(x+130,360,'한 바구니에 합쳐 매겨요 — 많을수록 세율이 올라가요',{s:16,w:800,c:C.ink2,a:'middle'});
    s+=R(60,200,260,90,C.blueL,{rx:14})+T(190,238,'선 안쪽 이자 · 배당',{s:17,w:800,c:C.blueT,a:'middle'})+T(190,266,BASE.intTax.v+'% 떼고 끝',{s:15,w:700,c:C.blueT,a:'middle'});
    s+='<g data-r="2">'+R(800,150,300,140,C.posL,{rx:16,st:C.pos,sw:3})+T(950,190,'세금 없는 불어난 몫',{s:20,w:900,c:C.posT,a:'middle'})+T(950,222,'처음부터 소득이 아니라',{s:15,w:700,c:C.posT,a:'middle'})+T(950,246,'바구니 밖에 있어요',{s:15,w:700,c:C.posT,a:'middle'})+T(950,274,'(요건 충족 시)',{s:14,w:800,c:C.posT,a:'middle'})+'</g>';
    put('tfTop',sv(1136,380,s));})();

  /* 고액계약을 풀어 가는 다섯 걸음 */
  (function(){var s='',D=[['재산 한 장','어디에 얼마 · 누구 이름'],['돈에 이름','쓸 돈 · 키울 돈 · 남길 돈'],['세금 지도','이자 · 건보료 · 상속'],['세 문에 나눠','한도와 조건 안에서'],['같이 확인 · 기록','세무 전문가 · 맞는지 확인']];
    s+='<line x1="100" x2="1036" y1="170" y2="170" stroke="'+C.line+'" stroke-width="6" stroke-linecap="round"/>';
    D.forEach(function(d,i){var x=110+i*229,hot=i===3;s+='<g data-r="'+(i<2?0:i-1)+'"><circle cx="'+x+'" cy="170" r="'+(hot?26:20)+'" fill="'+(hot?C.warn:C.blue)+'"/>'+T(x,178,String(i+1),{s:19,w:900,c:'#fff',a:'middle'})+
      T(x,(i%2?240:112),d[0],{s:21,w:900,c:hot?C.warnT:C.ink,a:'middle'})+T(x,(i%2?268:140),d[1],{s:15,w:700,c:C.sub,a:'middle'})+'</g>';});
    s+=T(30,40,'큰 계약일수록 순서가 결과를 만들어요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    s+=T(568,320,'1 · 2 · 3 을 건너뛰고 4 부터 꺼내면 — 「얼마 넣으세요?」 만 남아요',{s:16,w:800,c:C.negT,a:'middle'});
    put('tfSteps',sv(1136,340,s));})();

  /* 큰돈을 세 문(과 그 밖)에 나눠 담기 */
  (function(){var s='',B=[
    ['몇 해 안에 쓸 돈','예금 · 짧은 그릇','변액에 넣지 않아요',C.gray,C.ink2,'#fff'],
    ['매달 넣을 수 있는 몫','월적립식 문','매달 합계 한도 안 · 추가납입도 셈',C.pos,C.posT,C.posL],
    ['한 번에 넣을 몫','일시납 문','다른 회사 계약까지 합쳐 한도 안',C.blue,C.blueT,C.blueL],
    ['평생 연금으로 받을 몫','종신형 연금 문','연금으로만 · 시작 뒤 못 깸',C.warn,C.warnT,C.warnL],
    ['넣을 때 세금 돌려받을 몫','연금저축 · IRP','받을 때 세금을 내요 (비과세 아님)',C.ink2,C.ink2,C.bg]];
    s+=R(30,140,210,130,C.ink2,{rx:18})+T(135,196,'큰돈',{s:28,w:900,c:'#fff',a:'middle'})+T(135,228,'이름부터 붙여요',{s:15,w:700,c:'#fff',a:'middle'});
    B.forEach(function(b,i){var y=64+i*60;s+='<g data-r="'+(i?1:0)+'"><path d="M240 205 C300 205 300 '+(y+24)+' 360 '+(y+24)+'" fill="none" stroke="'+b[3]+'" stroke-width="3"/>'+
      R(360,y,250,48,b[5],{rx:12,st:b[3],sw:2})+T(374,y+31,b[0],{s:16,w:800,c:b[4]})+T(630,y+31,'→',{s:20,w:900,c:C.mute})+
      R(664,y,442,48,'#fff',{rx:12,st:b[3],sw:2})+T(680,y+31,'<tspan font-weight="900">'+b[1]+'</tspan>  ·  '+b[2],{s:16,w:700,c:b[4]})+'</g>';});
    s+=T(30,40,'큰돈은 한 그릇에 다 넣지 않아요 — 이름별로 맞는 문에',{s:20,w:800,c:C.ink2})+T(1106,40,'설명용 · 숫자 없음 · 한도 · 요건은 계약할 때의 법으로',{s:13,w:600,c:C.mute,a:'end'});
    put('tfSplit',sv(1136,380,s));})();
  /* ══ 판 X777 — 금리와 변액 덱의 그림 (사장님 말씀 2026-12-07 「은행 금리의 무서움을 먼저 풀어주고 세계 경제시장에 이해와 금리 상승과 인하 그 속에서 변액의 위치등까지 풀어줘」)
     ★ 숫자 그림은 RT 표 한 곳에서만 읽습니다 (5번) — 표의 값마다 출처를 같이 둡니다.
     ★ 구조 그림은 숫자 없이 모양만 — 「구조 그림」 이라고 밝힙니다. 계산 그림은 「설명용 계산」 이라고 밝힙니다 (1번). ══ */

  /* 금리와 채권 값은 시소 — 구조 그림 */
  (function(){var s='';
    s+=T(30,40,'금리와 채권 값은 시소예요 — 한쪽이 오르면 다른 쪽이 내려가요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    s+='<polygon points="568,300 540,350 596,350" fill="'+C.ink2+'"/>';
    s+='<g data-r="1"><line x1="250" y1="230" x2="886" y2="370" stroke="'+C.ink2+'" stroke-width="10" stroke-linecap="round" transform="rotate(0)"/>';
    s+=R(170,160,190,70,C.negL,{rx:16,st:C.neg,sw:3})+T(265,192,'금리 ↑',{s:24,w:900,c:C.negT,a:'middle'})+T(265,218,'새 채권 이자가 높아요',{s:14,w:700,c:C.negT,a:'middle'});
    s+=R(796,300,190,70,C.blueL,{rx:16,st:C.blue,sw:3})+T(891,332,'채권 값 ↓',{s:24,w:900,c:C.blueT,a:'middle'})+T(891,358,'옛 채권은 덜 매력적',{s:14,w:700,c:C.blueT,a:'middle'})+'</g>';
    s+='<g data-r="2">'+R(640,70,440,96,'#fff',{rx:14,st:C.line,sw:2})+T(660,104,'왜 그럴까요?',{s:17,w:900,c:C.ink})+T(660,132,'이자 2짜리 옛 채권을, 이자 4짜리 새 채권이 나온 뒤에',{s:15,w:700,c:C.sub})+T(660,154,'누가 같은 값에 살까요 — 값을 깎아야 팔려요',{s:15,w:700,c:C.sub})+'</g>';
    s+=T(568,400,'반대로 금리가 내리면 옛 채권 값이 올라요 · 오래 남은 채권일수록 더 크게 움직여요',{s:16,w:800,c:C.ink2,a:'middle'});
    put('rtSeesaw',sv(1136,420,s));})();

  /* 미국 금리가 한국까지 오는 길 — 구조 그림 */
  (function(){var s='',D=[['미국이 금리를 올림','연준(미국 중앙은행)'],['돈이 미국으로','더 높은 이자를 찾아'],['원화 값 ↓ · 환율 ↑','달러가 귀해져요'],['수입 물가 ↑','기름 · 먹거리 값'],['한국도 금리를 고민','한국은행']];
    s+=T(30,40,'미국의 금리는 바다 건너 한국 물가까지 와요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 늘 이렇게만 움직이지는 않아요',{s:13,w:600,c:C.mute,a:'end'});
    D.forEach(function(d,i){var x=30+i*222,col=i===0?C.blue:(i===4?C.warn:C.ink2),bg=i===0?C.blueL:(i===4?C.warnL:'#fff');
      s+='<g data-r="'+(i<2?0:i-1)+'">'+R(x,120,196,120,bg,{rx:18,st:col,sw:3})+T(x+98,170,d[0],{s:17,w:900,c:i===0?C.blueT:(i===4?C.warnT:C.ink),a:'middle'})+T(x+98,200,d[1],{s:14,w:700,c:C.sub,a:'middle'});
      if(i<4)s+=T(x+209,188,'→',{s:24,w:900,c:C.mute,a:'middle'});s+='</g>';});
    s+=T(568,300,'그래서 「한국 금리만」 보면 반쪽이에요 — 미국과의 금리 차이 · 환율 · 물가를 같이 봐요',{s:17,w:800,c:C.ink2,a:'middle'});
    put('rtChain',sv(1136,330,s));})();

  /* 금리를 올리는 때 · 내리는 때 — 구조 그림 */
  (function(){var s='';
    s+=T(30,40,'중앙은행이 금리를 움직이는 이유는 크게 둘이에요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    s+='<g data-r="1">'+R(40,70,500,270,C.negL,{rx:22})+T(290,116,'🔥 올릴 때 (인상)',{s:26,w:900,c:C.negT,a:'middle'});
    ['물가가 너무 빨리 올라요','경기가 뜨거워 돈이 넘쳐요','환율이 크게 올라요'].forEach(function(t,i){s+=R(70,140+i*56,440,44,'#fff',{rx:12})+T(92,169+i*56,'· '+t,{s:17,w:800,c:C.ink});});
    s+=T(290,330,'→ 돈을 빌리기 비싸게 → 씀씀이를 식혀요',{s:15,w:800,c:C.negT,a:'middle'})+'</g>';
    s+='<g data-r="2">'+R(596,70,500,270,C.blueL,{rx:22})+T(846,116,'❄️ 내릴 때 (인하)',{s:26,w:900,c:C.blueT,a:'middle'});
    ['경기가 식어 일자리가 줄어요','물가가 안정됐어요','큰 충격(위기)이 왔어요'].forEach(function(t,i){s+=R(626,140+i*56,440,44,'#fff',{rx:12})+T(648,169+i*56,'· '+t,{s:17,w:800,c:C.ink});});
    s+=T(846,330,'→ 돈을 빌리기 싸게 → 씀씀이를 데워요',{s:15,w:800,c:C.blueT,a:'middle'})+'</g>';
    put('rtWhy',sv(1136,360,s));})();

  /* 금리가 움직일 때 그릇마다 — 구조 그림 */
  (function(){var s='',H=['','금리가 오를 때','금리가 내릴 때','물가가 오를 때'],B=[
    ['예금 · 적금','새로 드는 이자 ↑','다시 들 때 이자 ↓','이자보다 물가가 빠르면 손해',C.gray,C.ink2],
    ['금리형 연금보험','공시이율 천천히 ↑','공시이율 천천히 ↓ (바닥 있음)','금리를 따라가요',C.warn,C.warnT],
    ['채권형 펀드','값 ↓ (잠깐 손실)','값 ↑','이자만큼만',C.blue,C.blueT],
    ['주식형 펀드','흔들림 커요','경기 따라 달라요','오래 두면 물가를 이길 힘',C.pos,C.posT]];
    s+=T(30,40,'금리가 움직이면 — 그릇마다 다르게 반응해요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 늘 이렇게만 움직이지는 않아요 · 손실 가능',{s:13,w:600,c:C.mute,a:'end'});
    H.forEach(function(h,j){if(j)s+=T(250+(j-1)*290+140,86,h,{s:17,w:900,c:C.sub,a:'middle'});});
    B.forEach(function(b,i){var y=104+i*68;s+='<g data-r="'+(i<2?1:2)+'">'+R(30,y,212,56,'#fff',{rx:12,st:b[4],sw:3})+T(136,y+35,b[0],{s:17,w:900,c:b[5],a:'middle'});
      [1,2,3].forEach(function(j){s+=R(250+(j-1)*290,y,280,56,j===3?C.bg:'#fff',{rx:12,st:C.line,sw:1.5})+T(390+(j-1)*290,y+35,b[j],{s:15,w:800,c:C.ink2,a:'middle'});});s+='</g>';});
    s+=T(568,392,'변액은 이 중 채권형 · 주식형 펀드를 담는 그릇 — 보험 안에서 펀드를 바꿔 담을 수 있어요',{s:16,w:800,c:C.blueT,a:'middle'});
    put('rtBowls',sv(1136,410,s));})();

  /* ══ 판 X777 — RT 표 : 이 덱의 숫자는 전부 여기 한 곳 (5번) · 값마다 출처 ══ */
  var RT={
    /* 한국은행 「기준금리 추이」 bok.or.kr/portal/singl/baseRate/list.do — 2019.1 은 2018.11.30 이후 수준 */
    bok:[['2019-01-01',1.75],['2019-07-18',1.50],['2019-10-16',1.25],['2020-03-17',0.75],['2020-05-28',0.50],['2021-08-26',0.75],['2021-11-25',1.00],['2022-01-14',1.25],['2022-04-14',1.50],['2022-05-26',1.75],['2022-07-13',2.25],['2022-08-25',2.50],['2022-10-12',3.00],['2022-11-24',3.25],['2023-01-13',3.50],['2024-10-11',3.25],['2024-11-28',3.00],['2025-02-25',2.75],['2025-05-29',2.50],['2026-07-16',2.75],['2026-08-27',3.00],['2026-11-26',3.25]],
    /* 미 연준 Open Market Operations 표 federalreserve.gov/monetarypolicy/openmarket.htm — 적용일 · 목표 범위 윗끝 · 2021 은 변동 없음 · 2026.10.28 동결(Fed 보도자료 monetary20261028a) · 2026.12.9 인상 4~4.25%, 12.10 적용(monetary20261209a) */
    fed:[['2019-01-01',2.50],['2019-08-01',2.25],['2019-09-19',2.00],['2019-10-31',1.75],['2020-03-04',1.25],['2020-03-16',0.25],['2022-03-17',0.50],['2022-05-05',1.00],['2022-06-16',1.75],['2022-07-28',2.50],['2022-09-22',3.25],['2022-11-03',4.00],['2022-12-15',4.50],['2023-02-02',4.75],['2023-03-23',5.00],['2023-05-04',5.25],['2023-07-27',5.50],['2024-09-19',5.00],['2024-11-08',4.75],['2024-12-19',4.50],['2025-09-18',4.25],['2025-10-30',4.00],['2025-12-11',3.75],['2026-09-17',4.00],['2026-12-10',4.25]],
    end:'2026-12-19',
    /* 정기예금 금리 — 한국은행 ECOS 121Y002 예금은행 수신금리(신규취급액) 연평균 · 물가 — 국가데이터처 소비자물가 연간 상승률 (e-나라지표) */
    yr:[2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025],
    dep:[1.72,1.47,1.51,1.84,1.74,1.04,1.05,2.73,3.68,3.45,2.71],
    cpi:[0.7,1.0,1.9,1.5,0.4,0.5,2.5,5.1,3.6,2.3,2.1],
    dep2610:3.56,cpi2611:2.7,dep1998:13.39,
    tax:15.4, /* 금감원 금융상품통합비교공시 — 「이자소득 원천징수세 15.4%(소득세 14%, 지방소득세 1.4%)」 일반과세 기준 */
    /* 2022 · 2023 — AP 2022.12.30 · 뉴시스 2022.12.29 · S&P DJI 2023.12 · 비즈워치 2023.12.28 */
    mk:[['S&P500 (미국 · 배당 포함)',-18.1,26.29],['코스피 (한국)',-24.9,18.7]],
    /* 변액 펀드 유형별 최근 1년 — 생보협회 공시 · 2026년 2분기 기준 · 순자산 가중평균 · 사업비 미반영 (헤럴드경제 2026.9.25) */
    /* 국민연금 기금 소진 — 누가 · 어떤 수익률을 가정했나가 숫자보다 중요 (개혁 전은 NP.fund 한 곳에서 읽음)
       정부 개혁 후 — 정은경 복지부 장관 연금특위 발언 (MTN 2026.8.22) · 국회예산정책처 「기금운용실적 개선에 따른 국민연금 재정 수정전망」 (서울신문 2026.6.21) */
    npOut:[['정부 추계 · 개혁 뒤',2064,'수익률 4.5% 가정'],['국회예산정책처 · 2026.6',2069,'수익률 4.6% 가정'],['정부 · 수익률을 올리면',2071,'수익률 5.5% 가정']],
    /* 기금 — 뉴시스 2026.2.27 (2025 수익률 잠정) · MTN 2026.11.27 (2026.9 말) */
    npRet25:18.82,npFund2606:1865.6,npFund2609:1663.7,
    /* 국민연금공단 공표통계 2026.8 말 — 수급자 · 가입자 */
    npRecv:7989551,npMem:21567000,
    /* 건강보험 — 건보공단 2025 결산 (데일리메디 2026.1.28) · 국회예산정책처 재추계 (헤럴드경제 2026.6.9) */
    hiBal25:4996,hiRes25:30.2217,hiDef:2026,hiOut:[2029,2031],
    /* 2025 건강보험통계연보 (세계일보 2026.11.30) — 전체 · 65세 이상 진료비(조원) · 적용인구 중 노인 비율 · 1인당(만원) */
    med:{all:124.4588,old:57.6528,pop:19.9,pAll:242.2,pOld:576.1},
    /* 합계출산율 — NP.tfr(2015 · 2023 · 2024)에 더하는 해만: 2020 뉴시스 2021.8.25 · 2025 국가데이터처 「2025년 출생통계」 2026.8.26 · 2026년 3분기 「2026년 9월 인구동향」 2026.11.25 */
    tfrAdd:[{y:2020,v:0.84},{y:2025,v:0.80}],tfrQ:{k:'2026 3분기',v:0.90},
    /* 통계청 「장래인구추계 2022~2072」 2023.12.14 중위 — 만 명 · % (노년부양비는 뉴시스 2023.12.14) */
    pop:{a:{y:2022,n:5167,w:71.1,o:17.4},b:{y:2072,n:3622,w:45.8,o:47.7},dep:[24.4,104.2]},
    /* 한국은행 BOK 이슈노트 제2024-17호 「2차 베이비부머의 은퇴연령 진입에 따른 경제적 영향 평가」 2024.7.1 */
    boom:{g1:{k:'1차 (1955~63년생)',n:705,sh:13.7},g2:{k:'2차 (1964~74년생)',n:954,sh:18.6},gr:[['1차 은퇴 · 2015~23',-0.33],['2차 · 60대 고용률 그대로',-0.38],['2차 · 고용률이 추세대로 오르면',-0.24],['2차 · 일본처럼 계속 고용하면',-0.16]]},
    vf:[['국내 주식형',197.50],['국내 주식혼합형',72.64],['해외 주식형',39.04],['국내 채권혼합형',34.25],['해외 채권형',7.20],['국내 채권형',-4.41],['국내외 채권형',-6.01]]
  };
  function rtT(d){var p=d.split('-');return +p[0]+(+p[1]-1)/12+(+p[2]-1)/365;}
  /* 계단 선 — 금리는 정한 날부터 다음 결정까지 그대로예요 */
  function rtStep(a,X,Y,end){var d='',py=null;a.forEach(function(r,i){var x=X(rtT(r[0])),y=Y(r[1]);d+=(i?' L'+x.toFixed(1)+','+py.toFixed(1)+' L':'M')+x.toFixed(1)+','+y.toFixed(1);py=y;});return d+' L'+X(rtT(end)).toFixed(1)+','+py.toFixed(1);}
  function rtAxis(x0,x1,y0,y1,X,Y,ymax,step,yl){var s='';for(var v=0;v<=ymax+1e-9;v+=step){s+='<line x1="'+x0+'" x2="'+x1+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="'+C.line+'" stroke-width="'+(v?1.5:2.5)+'"/>'+T(x0-12,Y(v)+6,v+'%',{s:15,w:700,c:C.mute,a:'end'});}
    for(var y=2019;y<=2026;y++)s+=T(X(y+.5),y1+28,y+'',{s:16,w:800,c:C.sub,a:'middle'})+'<line x1="'+X(y)+'" x2="'+X(y)+'" y1="'+y1+'" y2="'+(y1+8)+'" stroke="'+C.gray+'" stroke-width="2"/>';return s;}

  /* 한국 기준금리와 정기예금 금리 — 숫자 그림 */
  (function(){var x0=90,x1=1100,y0=70,y1=350,X=function(t){return x0+(x1-x0)*(t-2019)/8;},Y=function(v){return y1-(y1-y0)*v/4;},s='';
    s+=T(30,36,'한국 기준금리(계단) 와 정기예금 금리(점) — 예금 이자는 기준금리를 따라가요',{s:19,w:800,c:C.ink2})+rtAxis(x0,x1,y0,y1,X,Y,4,1);
    s+=R(X(2023.04),y0-6,X(2024.78)-X(2023.04),y1-y0+6,C.blueL,{rx:8,op:.7})+T((X(2023.04)+X(2024.78))/2,y1-12,'높을 때',{s:14,w:800,c:C.blueT,a:'middle'});
    s+=R(X(2025.4),y0-6,X(2026.54)-X(2025.4),y1-y0+6,C.negL,{rx:8,op:.8})+T((X(2025.4)+X(2026.54))/2,y1-12,'다시 들 때 이자 ↓',{s:14,w:800,c:C.negT,a:'middle'});
    s+='<path d="'+rtStep(RT.bok,X,Y,RT.end)+'" fill="none" stroke="'+C.blue+'" stroke-width="5" stroke-linejoin="round"/>';
    var g='';RT.yr.forEach(function(y,i){if(y<2019)return;g+='<circle cx="'+X(y+.5)+'" cy="'+Y(RT.dep[i])+'" r="9" fill="'+C.pos+'" stroke="#fff" stroke-width="3"/>'+T(X(y+.5),Y(RT.dep[i])-16,RT.dep[i].toFixed(2),{s:15,w:900,c:C.posT,a:'middle'});});
    g+='<circle cx="'+X(2026.79)+'" cy="'+Y(RT.dep2610)+'" r="9" fill="#fff" stroke="'+C.pos+'" stroke-width="4"/>'+T(X(2026.79),Y(RT.dep2610)-18,RT.dep2610+' (10월)',{s:15,w:900,c:C.posT,a:'middle'});
    s+='<g data-r="1">'+g+'</g>';
    s+=T(X(2020.4),Y(.5)+28,'0.50% 가장 낮았던 때',{s:14,w:800,c:C.blueT,a:'middle'})+T(X(2023.3),Y(3.5)+24,'3.50%',{s:15,w:900,c:C.blueT})+T(X(2026.95),Y(3.25)+62,'지금 3.25%',{s:15,w:900,c:C.blueT,a:'end'});
    s+=R(x0,y1+46,18,8,C.blue,{rx:3})+T(x0+26,y1+56,'한국은행 기준금리',{s:14,w:700,c:C.sub})+'<circle cx="'+(x0+220)+'" cy="'+(y1+50)+'" r="7" fill="'+C.pos+'"/>'+T(x0+234,y1+56,'정기예금 금리 (새로 든 것 · 한 해 평균)',{s:14,w:700,c:C.sub});
    put('rtBok',sv(1136,420,s));})();

  /* 미국과 한국의 기준금리 — 숫자 그림 */
  (function(){var x0=90,x1=1100,y0=60,y1=350,X=function(t){return x0+(x1-x0)*(t-2019)/8;},Y=function(v){return y1-(y1-y0)*v/6;},s='';
    s+=T(30,34,'미국(빨강) 이 먼저 · 더 크게 움직이고, 한국(파랑) 이 따라가요',{s:19,w:800,c:C.ink2})+rtAxis(x0,x1,y0,y1,X,Y,6,1);
    s+='<path d="'+rtStep(RT.bok,X,Y,RT.end)+'" fill="none" stroke="'+C.blue+'" stroke-width="5" stroke-linejoin="round"/>';
    s+='<g data-r="1"><path d="'+rtStep(RT.fed,X,Y,RT.end)+'" fill="none" stroke="'+C.neg+'" stroke-width="5" stroke-linejoin="round"/>';
    s+=T(X(2023.6),Y(5.5)-12,'미국 5.50% (2023.7)',{s:15,w:900,c:C.negT,a:'middle'})+T(X(2021),Y(1.1),'둘 다 0 가까이 (2020~21)',{s:15,w:800,c:C.sub,a:'middle'})+T(X(2026.95),Y(RT.fed[RT.fed.length-1][1])-14,'미국 '+RT.fed[RT.fed.length-1][1].toFixed(2)+'%',{s:15,w:900,c:C.negT,a:'end'})+'</g>';
    s+=T(X(2026.95),Y(3.25)+48,'한국 3.25%',{s:15,w:900,c:C.blueT,a:'end'});
    s+=R(x0,y1+46,18,8,C.neg,{rx:3})+T(x0+26,y1+56,'미국 연준 (목표 범위 윗끝 · 적용일)',{s:14,w:700,c:C.sub})+R(x0+330,y1+46,18,8,C.blue,{rx:3})+T(x0+356,y1+56,'한국은행 기준금리',{s:14,w:700,c:C.sub});
    put('rtFedBok',sv(1136,420,s));})();

  /* 정기예금 금리와 물가 — 숫자 그림 */
  (function(){var x0=80,x1=1110,y0=60,y1=300,n=RT.yr.length,cw=(x1-x0)/n,Y=function(v){return y1-(y1-y0)*v/5.5;},s='';
    s+=T(30,34,'해마다 — 예금 이자(파랑) 와 물가가 오른 만큼(빨강)',{s:19,w:800,c:C.ink2});
    [0,1,2,3,4,5].forEach(function(v){s+='<line x1="'+x0+'" x2="'+x1+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="'+C.line+'" stroke-width="'+(v?1.5:2.5)+'"/>'+T(x0-10,Y(v)+6,v+'%',{s:14,w:700,c:C.mute,a:'end'});});
    RT.yr.forEach(function(y,i){var cx=x0+cw*i+cw/2,d=RT.dep[i],p=RT.cpi[i],r=d-p,neg=r<0,bw=30;
      if(neg)s+=R(x0+cw*i+4,y0-10,cw-8,y1-y0+86,C.negL,{rx:10});
      s+=R(cx-bw-2,Y(d),bw,y1-Y(d),C.blue,{rx:5})+R(cx+2,Y(p),bw,y1-Y(p),C.neg,{rx:5,op:.85});
      s+=T(cx,y1+26,y+'',{s:15,w:800,c:C.sub,a:'middle'});
      s+='<g data-r="1">'+T(cx,y1+54,(r>0?'+':'')+r.toFixed(2),{s:16,w:900,c:neg?C.negT:C.posT,a:'middle'})+'</g>';});
    s+='<g data-r="1">'+T(x0-10,y1+54,'남은 것',{s:13,w:800,c:C.mute,a:'end'})+'</g>';
    s+=R(x0,y1+72,18,10,C.blue,{rx:3})+T(x0+26,y1+82,'정기예금 금리 (새로 든 것 · 한 해 평균)',{s:14,w:700,c:C.sub})+R(x0+360,y1+72,18,10,C.neg,{rx:3})+T(x0+386,y1+82,'소비자물가 상승률',{s:14,w:700,c:C.sub})+T(x1,y1+82,'세금 떼기 전 · 단위 %p',{s:13,w:700,c:C.mute,a:'end'});
    put('rtReal',sv(1136,400,s));})();

  /* 2022년 1억 한 해 — 설명용 계산 (RT 2022 값으로) */
  (function(){var i=RT.yr.indexOf(2022),d=RT.dep[i],p=RT.cpi[i],it=10000*d/100,tx=Math.round(it*RT.tax/100),net=Math.round(it)-tx,need=Math.round(10000*p/100),gap=need-net,k=620/need,x0=300,s='';
    s+=T(30,36,'2022년, 1억을 1년 맡겼다면',{s:20,w:800,c:C.ink2})+T(1106,36,'설명용 계산 · 그해 평균 금리 · 물가로',{s:13,w:700,c:C.mute,a:'end'});
    function row(y,lab,sub,w,col,txt,r){return '<g data-r="'+r+'">'+T(x0-20,y+30,lab,{s:20,w:800,c:C.ink2,a:'end'})+(sub?T(x0-20,y+54,sub,{s:14,w:700,c:C.mute,a:'end'}):'')+R(x0,y+6,w,46,col,{rx:12})+T(x0+w+14,y+38,txt,{s:20,w:900,c:C.ink})+'</g>';}
    s+=row(66,'붙은 이자','금리 '+d+'%',it*k,C.blue2,Math.round(it)+'만원',0);
    s+=row(136,'세금 떼고','일반과세 '+RT.tax+'%',net*k,C.blue,net+'만원 (−'+tx+'만원)',1);
    s+=row(206,'물가를 따라잡는 데','물가 '+p+'% 올랐어요',need*k,C.neg,need+'만원 필요',2);
    s+='<g data-r="3">'+R(x0+net*k,282,gap*k,46,C.negL,{rx:10,st:C.neg,sw:3,da:'8 6'})+T(x0+net*k+gap*k/2,312,'모자라요 '+gap+'만원',{s:20,w:900,c:C.negT,a:'middle'})+
      T(568,372,'통장의 숫자는 1억 '+net+'만원으로 늘었지만 — 살 수 있는 물건은 오히려 줄었어요',{s:18,w:800,c:C.negT,a:'middle'})+'</g>';
    put('rtYear',sv(1136,396,s));})();

  /* 11년 동안 매년 예금으로 굴렸다면 — 설명용 계산 (RT 값으로) */
  (function(){var a=1,b=1,c=1;RT.yr.forEach(function(y,i){c*=1+RT.dep[i]/100;a*=1+RT.dep[i]*(1-RT.tax/100)/100;b*=1+RT.cpi[i]/100;});
    var A=Math.round(a*10000),B=Math.round(b*10000),Cc=Math.round(c*10000),x0=330,k=560/(Cc-8000),s='';
    function bar(y,lab,sub,v,col,r){return '<g data-r="'+r+'">'+T(x0-20,y+30,lab,{s:20,w:800,c:C.ink2,a:'end'})+T(x0-20,y+54,sub,{s:14,w:700,c:C.mute,a:'end'})+R(x0,y+6,(v-8000)*k,48,col,{rx:12})+T(x0+(v-8000)*k+14,y+40,eok(v),{s:22,w:900,c:C.ink})+'</g>';}
    s+=T(30,36,'2015년 초 1억 → 2025년 말 — 해마다 1년짜리 예금으로 다시 넣었다면',{s:19,w:800,c:C.ink2})+T(1106,36,'설명용 계산',{s:13,w:700,c:C.mute,a:'end'});
    s+=bar(66,'세금 떼기 전','11년 이자 그대로',Cc,C.blue2,0)+bar(146,'세금 떼고','이자마다 '+RT.tax+'%',A,C.blue,1)+bar(226,'물가를 따라잡으려면','11년 물가만큼',B,C.neg,2);
    s+='<g data-r="3">'+T(568,346,'세금까지 떼면 — 11년을 맡기고도 물가보다 '+(B-A)+'만원 뒤처져요',{s:20,w:900,c:C.negT,a:'middle'})+'</g>';
    s+=T(568,384,'막대는 8,000만원부터 그렸어요 · 그해 평균 금리로 1년씩 다시 들었다고 보고 · 수수료 · 우대금리는 빼고',{s:13,w:700,c:C.mute,a:'middle'});
    put('rtRoll',sv(1136,396,s));})();

  /* 2022년과 2023년 — 숫자 그림 */
  (function(){var y0=78,base=290,k=150/30,s='',cx=[330,800];
    s+=T(30,36,'금리를 확 올린 2022년, 그다음 해 2023년',{s:20,w:800,c:C.ink2})+'<line x1="120" x2="1016" y1="'+base+'" y2="'+base+'" stroke="'+C.ink2+'" stroke-width="3"/>';
    [['2022년','미국이 금리를 7번 올린 해',1],['2023년','7월 뒤로 올리기를 멈춘 해',2]].forEach(function(h,j){s+='<g data-r="'+h[2]+'">'+T(cx[j],y0-6,h[0],{s:24,w:900,c:j?C.posT:C.negT,a:'middle'})+T(cx[j],y0+18,h[1],{s:14,w:700,c:C.mute,a:'middle'});
      RT.mk.forEach(function(m,i){var v=m[1+j],x=cx[j]-170+i*190,h2=Math.abs(v)*k,col=v<0?C.neg:C.pos;
        s+=R(x,v<0?base:base-h2,150,h2,col,{rx:8})+T(x+75,v<0?base+h2+30:base-h2-12,(v>0?'+':'')+v+'%',{s:26,w:900,c:v<0?C.negT:C.posT,a:'middle'})+T(x+75,v<0?base-12:base+28,m[0].split(' ')[0],{s:18,w:800,c:C.sub,a:'middle'});});
      s+='</g>';});
    s+='<g data-r="1">'+T(568,494,'같은 2022년 미국 10년 국채 금리 1.52% → 3.88% — 시소 반대편 채권 값은 내려갔어요 · 나스닥 −33.1%',{s:16,w:800,c:C.negT,a:'middle'})+'</g>'+T(568,524,'떨어진 해 다음에 오른 해가 왔어요 — 늘 그렇다는 뜻은 아니에요',{s:16,w:800,c:C.ink2,a:'middle'});
    put('rtMk',sv(1136,540,s));})();

  /* 변액 펀드 유형별 최근 1년 — 숫자 그림 */
  (function(){var x0=330,zero=420,k=560/200,rh=46,s='';
    s+=T(30,34,'변액보험 펀드 — 같은 1년, 그릇마다 이렇게 달랐어요',{s:19,w:800,c:C.ink2})+T(1106,34,'2026년 2분기 기준 최근 1년 · 사업비 미반영',{s:13,w:700,c:C.mute,a:'end'});
    s+='<line x1="'+zero+'" x2="'+zero+'" y1="52" y2="'+(60+RT.vf.length*rh)+'" stroke="'+C.ink2+'" stroke-width="2.5"/>';
    RT.vf.forEach(function(r,i){var y=58+i*rh,v=r[1],w=Math.abs(v)*k,neg=v<0,bond=/채권/.test(r[0]);
      s+='<g data-r="'+(bond?2:1)+'">'+T(x0-14,y+28,r[0],{s:17,w:800,c:C.ink2,a:'end'})+R(neg?zero-w:zero,y+6,w,32,neg?C.neg:(bond?C.blue2:C.pos),{rx:7})+
        T(neg?zero-w-10:zero+w+10,y+30,(v>0?'+':'')+v.toFixed(2)+'%',{s:17,w:900,c:neg?C.negT:C.ink,a:neg?'end':'start'})+'</g>';});
    s+=T(568,60+RT.vf.length*rh+34,'주식이 크게 오른 해에, 금리가 오르자 채권형은 마이너스 — 1년 전엔 반대였어요',{s:17,w:800,c:C.blueT,a:'middle'});
    put('rtVf',sv(1136,60+RT.vf.length*rh+56,s));})();

  /* 노후의 네 기둥 — 줄어드는 것 · 늘어나는 것 · 키우는 것 · 지키는 것 — 구조 그림 */
  (function(){var s='',P=[
    ['bank','국민연금','받는 몫이 기준','나라가 주는 바닥 — 혼자로는 빈칸',C.blue,C.blueT,C.blueL],
    ['shield','건강보험료','은퇴 뒤에도 내는 돈','소득 · 재산에 따라 매겨요',C.neg,C.negT,C.negL],
    ['seedling','변액 · 펀드 그릇','물가를 이길 몫','손실 가능 · 오래 둘 돈만',C.pos,C.posT,C.posL],
    ['umbrella','비과세 틀','새는 것을 막는 몫','요건 충족 시 · 이자 세금 줄에서 빠짐',C.warn,C.warnT,C.warnL]];
    s+=T(30,36,'노후의 네 기둥 — 줄어드는 것 · 늘어나는 것 · 키우는 것 · 지키는 것',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    P.forEach(function(p,i){var x=36+i*270;s+='<g data-r="'+(i+1)+'">'+R(x,64,250,300,p[6],{rx:22})+R(x+18,84,214,110,'#fff',{rx:18})+ICO(p[0],x+125,139,84)+
      T(x+125,236,p[1],{s:24,w:900,c:p[5],a:'middle'})+T(x+125,270,p[2],{s:17,w:800,c:C.ink,a:'middle'})+T(x+125,302,p[3].split(' — ')[0],{s:14,w:700,c:C.sub,a:'middle'})+(p[3].split(' — ')[1]?T(x+125,324,p[3].split(' — ')[1],{s:14,w:700,c:C.sub,a:'middle'}):'')+'</g>';});
    s+=T(568,404,'하나로 다 되는 그릇은 없어요 — 넷을 같이 봐야 은퇴 뒤 「쓸 수 있는 돈」 이 보여요',{s:17,w:800,c:C.ink2,a:'middle'});
    put('rtPillars',sv(1136,420,s));})();

  /* 국민연금 기금이 바닥나는 해 — 가정마다 달라요 — 숫자 그림 (개혁 전은 NP.fund) */
  (function(){var x0=380,x1=1090,X=function(y){return x0+(x1-x0)*(y-2025)/55;},rows=[['개혁 전 · 5차 재정계산',NP.fund.outY,'2023.3 · 수익률 4.5% 가정',C.gray,C.sub]].concat(RT.npOut.map(function(r,i){return [r[0],r[1],r[2],i===1?C.blue:C.blue2,C.blueT];})),s='',rh=62,yb=40+rows.length*rh;
    for(var y=2025;y<=2080;y+=5)s+='<line x1="'+X(y)+'" x2="'+X(y)+'" y1="20" y2="'+yb+'" stroke="'+C.line+'" stroke-width="1.5"/>'+T(X(y),yb+24,y+'',{s:16,w:700,c:C.mute,a:'middle'});
    rows.forEach(function(r,i){var y=24+i*rh;s+='<g data-r="'+i+'">'+T(x0-16,y+24,r[0],{s:20,w:800,c:C.ink2,a:'end'})+T(x0-16,y+48,r[2],{s:15,w:700,c:C.mute,a:'end'})+
      R(x0,y+8,X(r[1])-x0,42,r[3],{rx:10})+'<circle cx="'+X(r[1])+'" cy="'+(y+29)+'" r="14" fill="'+C.neg+'"/>'+T(X(r[1])+22,y+38,r[1]+'년',{s:26,w:900,c:i?C.blueT:C.sub})+'</g>';});
    put('rtNpOut',sv(1136,yb+34,s));})();

  /* 건강보험 — 노인 인구 비중과 진료비 비중 — 숫자 그림 */
  (function(){var m=RT.med,sh=Math.round(m.old/m.all*1000)/10,x0=300,W=720,s='';
    s+=T(30,36,'2025년 건강보험 — 65세 이상은 다섯 명 중 한 명, 쓰는 병원비는 거의 절반',{s:19,w:800,c:C.ink2});
    function bar(y,lab,sub,v,col,r){return '<g data-r="'+r+'">'+T(x0-18,y+32,lab,{s:20,w:800,c:C.ink2,a:'end'})+T(x0-18,y+56,sub,{s:14,w:700,c:C.mute,a:'end'})+R(x0,y+10,W,50,C.bg,{rx:12})+R(x0,y+10,W*v/100,50,col,{rx:12})+T(x0+W*v/100+14,y+46,v+'%',{s:26,w:900,c:C.ink})+'</g>';}
    s+=bar(70,'사람 수','건강보험 적용 인구 중',m.pop,C.blue2,0)+bar(160,'병원비','전체 진료비 중',sh,C.neg,1);
    s+='<g data-r="2">'+R(x0,262,W,92,C.negL,{rx:18})+T(x0+30,300,'한 사람이 1년에 쓴 진료비',{s:17,w:800,c:C.negT})+T(x0+30,336,'전체 '+m.pAll+'만원 · 65세 이상 '+m.pOld+'만원 — 약 '+(m.pOld/m.pAll).toFixed(1)+'배',{s:22,w:900,c:C.negT})+'</g>';
    s+=T(568,392,'진료비 = 건강보험이 낸 몫 + 본인이 낸 몫 · 노인이 늘수록 같은 보험료로 감당하기 어려워져요',{s:14,w:700,c:C.mute,a:'middle'});
    put('rtMed',sv(1136,404,s));})();

  /* 합계출산율 — NP.tfr + RT.tfrAdd 를 해 순서로 (같은 해를 두 곳에 두지 않음) — 숫자 그림 */
  (function(){var D=NP.tfr.concat(RT.tfrAdd).sort(function(a,b){return a.y-b.y;}),base=300,k=200/1.3,s='',n=D.length;
    s+=T(30,36,'한 여성이 평생 낳을 것으로 보는 아이 수 (합계출산율)',{s:19,w:800,c:C.ink2});
    s+='<line x1="80" x2="1060" y1="'+(base-k)+'" y2="'+(base-k)+'" stroke="'+C.ink2+'" stroke-width="2" stroke-dasharray="6 6"/>'+T(84,base-k-10,'1명',{s:15,w:800,c:C.ink2});
    D.forEach(function(p,i){var x=110+i*158,h=p.v*k;s+=R(x,base-h,110,h,i===0?C.gray:C.neg,{rx:12,op:i===0?1:.88})+T(x+55,base-h-14,p.v.toFixed(2),{s:30,w:900,c:i?C.negT:C.sub,a:'middle'})+T(x+55,base+30,p.y+'년',{s:17,w:800,c:C.mute,a:'middle'});});
    var q=RT.tfrQ,x=110+n*158+40,h=q.v*k;s+='<g data-r="1">'+R(x,base-h,110,h,'#fff',{rx:12,st:C.pos,sw:4,da:'8 6'})+T(x+55,base-h-14,q.v.toFixed(2),{s:30,w:900,c:C.posT,a:'middle'})+T(x+55,base+30,q.k,{s:16,w:800,c:C.posT,a:'middle'})+T(x+55,base+52,'분기 · 잠정',{s:13,w:700,c:C.mute,a:'middle'})+'</g>';
    s+=T(568,384,'OECD 회원국 중 1명이 안 되는 나라는 한국뿐이에요 — 올해는 반가운 반등이 이어지고 있어요',{s:16,w:800,c:C.ink2,a:'middle'});
    put('rtTfr',sv(1136,400,s));})();

  /* 2022 → 2072 — 일하는 사람 · 받는 사람 — 숫자 그림 */
  (function(){var P=RT.pop,x0=210,W=880/P.a.n,s='';
    s+=T(30,36,'인구가 줄고, 나이 든 사람의 몫이 커져요 (중위 추계)',{s:19,w:800,c:C.ink2});
    [P.a,P.b].forEach(function(p,i){var y=74+i*130,w=p.n*W,ch=100-p.w-p.o,x=x0,g=T(x0-20,y+40,p.y+'년',{s:24,w:900,c:C.ink2,a:'end'})+T(x0-20,y+66,p.n.toLocaleString()+'만 명',{s:16,w:800,c:C.mute,a:'end'});
      [[ch,C.gray2,'아이'],[p.w,C.blue,'일하는 나이 15~64세'],[p.o,C.neg,'65세 이상']].forEach(function(b,j){var bw=w*b[0]/100;g+=R(x,y+12,bw,70,b[1],{rx:j===1?0:10})+(bw>90?T(x+bw/2,y+40,bw>200?b[2]:b[2].split(' ')[0],{s:17,w:800,c:j?'#fff':C.sub,a:'middle'})+T(x+bw/2,y+70,b[0].toFixed(1)+'%',{s:24,w:900,c:j?'#fff':C.sub,a:'middle'}):'');x+=bw;});
      s+='<g data-r="'+i+'">'+g+'</g>';});
    s+='<g data-r="2">'+R(x0,346,880,58,C.negL,{rx:16})+T(x0+440,383,'일하는 나이 100명이 돌보는 어르신 '+P.dep[0]+'명 → '+P.dep[1]+'명',{s:22,w:900,c:C.negT,a:'middle'})+'</g>';
    put('rtPop',sv(1136,420,s));})();

  /* 베이비부머 — 크기와 성장률 — 숫자 그림 */
  (function(){var B=RT.boom,s='',k=230/1000;
    s+=T(30,36,'두 번의 베이비붐 — 한 세대가 한꺼번에 은퇴 나이로 들어서요',{s:19,w:800,c:C.ink2});
    [B.g1,B.g2].forEach(function(g,i){var x=70+i*230,h=g.n*k;s+=R(x,345-h,170,h,i?C.warn:C.gray,{rx:14})+T(x+85,345-h-40,g.n+'만 명',{s:28,w:900,c:i?C.warnT:C.sub,a:'middle'})+T(x+85,345-h-14,'인구의 '+g.sh+'%',{s:15,w:800,c:C.mute,a:'middle'})+T(x+85,370,g.k,{s:16,w:800,c:C.ink2,a:'middle'});});
    var x0=780,zero=x0+320,kk=300/0.4;s+=T(x0+150,86,'한 해 경제성장률이 깎이는 폭',{s:17,w:900,c:C.ink2,a:'middle'})+'<line x1="'+zero+'" x2="'+zero+'" y1="100" y2="380" stroke="'+C.ink2+'" stroke-width="2.5"/>';
    B.gr.forEach(function(r,i){var y=110+i*68,w=-r[1]*kk;s+='<g data-r="'+(i<2?1:2)+'">'+T(zero-w-8,y+20,r[0],{s:13,w:800,c:C.sub,a:'end'})+R(zero-w,y+28,w,26,i<2?C.neg:C.pos,{rx:6})+T(zero-w-8,y+48,String(r[1]).replace('-','−')+'%p',{s:18,w:900,c:i<2?C.negT:C.posT,a:'end'})+'</g>';});
    s+=T(568,410,'더 오래 일할 수 있으면 깎이는 폭이 줄어요 — 한국은행 계산',{s:15,w:800,c:C.ink2,a:'middle'});
    put('rtBoom',sv(1136,424,s));})();

  /* ══ 판 X1082 · 사장님 말씀 2026-12-19 「그리고 달러 기축통화의 매력 물가상승을 잡는 매력 그리고 미국에 세금이 어떻게 발생하는지
        채권과 금리 그리고 펀드 etf의 종류 와 핫한 etf 내용까지」 — 달러에서 ETF까지 덱의 그림. 숫자는 아래 US 표 한 곳 (5번) ══ */

  /* 달러에서 ETF까지 — 숫자는 이 표 한 곳. 덱 · 그림 · 점검(scripts/check-usdeck.js)이 여기만 봅니다. 출처는 덱의 출처 줄에 그대로 */
  var US={
    /* IMF COFER — 세계 외환보유액(배분된 몫) 중 달러 · 유로 비중(%) · IMF 2026.9.30 발표. 앞 분기 값은 자료마다 달라 가장 새 값 하나만 */
    cofer:[['2026년 2분기',56.70]],coferEur:20.60,
    bis:89.2,bis22:88.4,bisKrw:1.8,bisKrwRank:12,      /* BIS 3년 주기 조사 2025.4 — 외환거래에 달러가 끼는 비율(%) · 원화 비중 · 순위 */
    swift:52.09,swiftAt:'2026년 8월',                   /* SWIFT Global Currency Tracker — 국제 결제 중 달러(%) · Voronoi 2026.10.13 인용 */
    inv:74,                                            /* 미 연준 FEDS Note 2025.7.18 — 아시아태평양 무역 대금을 달러로 매기는 비율(%) · 1999~2019 평균 */
    /* 원/달러 — 위기 때 고점(종가) · 블록미디어 2022.9.23 · 뉴시스 2022.9.28 · 한국경제 2026.6.24 */
    krwPeak:[['1997.12.23',1962.0,'외환위기'],['2009.3.2',1570.3,'금융위기'],['2022.9.28',1439.9,'미국 급인상'],['2026.6.24',1541.8,'올해 상반기']],
    /* 해마다 평균 — OECD · FRED(CCUSMA02KRA618N, 2026.10.15 갱신) */
    krwYr:[2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025],krwAvg:[1131.3,1160.6,1130.6,1100.2,1165.3,1180.1,1144.5,1291.4,1306.0,1363.5,1421.8],
    krw26Hi:1555.8,krw26Lo:1312.8,krwNow:1338.1,krwNowAt:'12월 18일',   /* 뉴데일리 2026.10.26 · 파이낸셜뉴스 2026.12.12 · 아시아경제 2026.12.18 */
    cpiUs:3.7,cpiKr:2.7,                               /* 2026년 11월 1년 전보다 — 미 노동통계국 2026.12.17 · 국가데이터처(아시아경제 2026.12.2) */
    /* 미 국채 10년 — 미 재무부 Daily Treasury Par Yield Curve (날짜, %) · 고른 날만 */
    ust:[['2020-08-04',0.52,'2020년 가장 낮은 날'],['2020-12-31',0.93,''],['2023-10-19',4.98,'2023년 가장 높은 날'],['2023-12-29',3.88,''],['2025-12-31',4.18,'작년 말'],['2026-02-27',3.97,'올해 가장 낮은 날'],['2026-10-05',5.31,'올해 가장 높은 날'],['2026-12-18',4.98,'지금']],
    ktb10:3.677,                                       /* 국고채 10년 2026.12.18 — 연합인포맥스(KB Think 전재) */
    /* 국내 ETF 순자산(조원) — 한국거래소 2025 결산 · 아주경제 2026.12.16(한국거래소 자료) */
    etfKr:[['2024년 말',173.6],['2025년 말',297.2],['2026.6.22 가장 컸던 날',533.0],['2026.12.15',390.2]],etfKrN:1199,etfUs:16.36,etfUsAt:'2026년 8월 말',
    /* 서학개미가 가진 미국 ETF — 보관금액(억 달러) · 한국예탁결제원 세이브로 2026.10.1 · 자본시장뉴스 2026.10.12 */
    seo:[['SOXL','미국 반도체 3배',61.2,1],['QQQ','나스닥100',56.6,0],['VOO','S&P500',53.8,0],['TQQQ','나스닥100 3배',49.6,1],['SCHD','미국 배당',37.9,0]],
    /* 2026년 성적 — 2026.1.2 → 12.2 · 아주경제 2026.12.3 · 어느 통화 기준인지 기사에 없어요 */
    perf:[['KODEX 200 (한국 대표 200개)',32.6],['미국 S&P500 ETF',-0.02],['금',-26.2]],
    /* 개인이 하반기에 가장 많이 산 국내 ETF — 순매수(억원) · 2026.7.1~12.17 · 한국경제 2026.12.19(코스콤 ETF CHECK) · 0=지수 1=레버리지 2=커버드콜 */
    hot:[['TIGER 미국S&P500',25944,0],['KODEX 레버리지',18518,1],['KODEX 미국나스닥100',17298,0],['KODEX 코스닥150레버리지',17077,1],['KODEX 200타겟위클리커버드콜',15358,2]],
    hotH1:['KODEX SK하이닉스단일종목레버리지',36269],   /* 상반기 1위 · 같은 기사 */
    lev1:15,lev2:2,                                   /* 단일종목 레버리지 ETF 순자산 15조원대 → 2조원대 · 아주경제 2026.12.16 */
    ccSet:25.9                                        /* 커버드콜 ETF 설정액(조원) 2026년 10월 · 금융감독원 2026.12.1 */
  };
  if(typeof window!=='undefined')window.US=US;

  /* 왜 달러인가 — 구조 그림 */
  (function(){var s='',D=[['bank','세계에서 제일 큰 경제','미국 경제 · 금융시장이 제일 커요'],['memo','미국 국채','언제든 사고팔 수 있는 큰 시장'],['dollar','무역 값을 달러로','물건값 · 기름값을 달러로 매겨요'],['shield','위기 때 찾는 돈','겁이 나면 모두 달러로 모여요']];
    s+=T(30,40,'왜 세계는 달러를 쓸까요? — 네 가지 이유',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 숫자는 다음 장',{s:13,w:600,c:C.mute,a:'end'});
    D.forEach(function(d,i){var x=30+i*272;s+='<g data-r="'+(i<2?1:2)+'">'+R(x,74,256,250,'#fff',{rx:22,st:C.line,sw:2})+ICO(d[0],x+128,138,84)+T(x+128,222,d[1],{s:20,w:900,c:C.ink,a:'middle'})+T(x+128,256,d[2],{s:14,w:700,c:C.sub,a:'middle'})+'</g>';});
    s+=T(568,370,'그래서 달러는 「세계가 같이 쓰는 돈(기축통화)」 이에요 — 원화는 한국 안에서 주로 쓰는 돈이고요',{s:17,w:800,c:C.blueT,a:'middle'});
    put('usWhy',sv(1136,396,s));})();

  /* 숫자로 본 달러 — 숫자 그림 */
  (function(){var s='',x0=420,W=620,last=US.cofer[US.cofer.length-1],Rw=[
    ['세계 나라들이 쌓아 둔 외화 중','IMF · '+last[0],last[1],C.blue,1],['세계 외환거래에 달러가 끼는 비율','BIS · 2025년 4월 · 한 거래에 돈이 둘',US.bis,C.blue,1],
    ['나라 사이 결제 중','SWIFT · '+US.swiftAt,US.swift,C.blue2,2],['아시아 · 태평양 무역 값을 달러로','미 연준 · 1999~2019 평균',US.inv,C.blue2,2]];
    s+=T(30,38,'숫자로 본 달러 — 세계 돈의 절반 넘게가 달러예요',{s:20,w:800,c:C.ink2});
    Rw.forEach(function(r,i){var y=66+i*78,w=W*r[2]/100;s+='<g data-r="'+r[4]+'">'+T(x0-20,y+28,r[0],{s:17,w:900,c:C.ink2,a:'end'})+T(x0-20,y+50,r[1],{s:13,w:700,c:C.mute,a:'end'})+
      R(x0,y+8,W,44,C.bg,{rx:12})+R(x0,y+8,w,44,r[3],{rx:12})+T(x0+w+12,y+40,r[2]+'%',{s:22,w:900,c:C.blueT})+'</g>';});
    s+='<g data-r="3">'+T(568,394,'원화는 세계 외환거래의 '+US.bisKrw+'% · '+US.bisKrwRank+'위 — 외환보유액 2위 유로는 '+US.coferEur+'%',{s:16,w:800,c:C.sub,a:'middle'})+'</g>';
    put('usShare',sv(1136,410,s));})();

  /* 원/달러 — 해마다 평균(선) · 위기 때 고점(점) · 올해 */
  (function(){var s='',X0=110,X1=1010,Y0=360,Y1=70,lo=1000,hi=2000,yr=US.krwYr,av=US.krwAvg,OF=[[14,-12,null],[14,-12,null],[-16,-12,'end'],[-16,-40,'end']];
    function X(t){return X0+(t-1996)/(2027-1996)*(X1-X0);}function Y(v){return Y0-(v-lo)/(hi-lo)*(Y0-Y1);}
    s+=T(30,36,'원/달러 환율 — 큰 위기 때마다 달러가 비싸졌어요',{s:20,w:800,c:C.ink2})+T(1106,36,'1달러 = 원 · 선은 해마다 평균 · 점은 그때 가장 비쌌던 날(종가)',{s:13,w:700,c:C.mute,a:'end'});
    [1000,1250,1500,1750,2000].forEach(function(v){s+='<line x1="'+X0+'" x2="'+X1+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="'+C.line+'" stroke-width="1.5"/>'+T(X0-12,Y(v)+5,v.toLocaleString(),{s:13,w:700,c:C.mute,a:'end'});});
    [2000,2005,2010,2015,2020,2025].forEach(function(t){s+=T(X(t),Y0+26,t+'',{s:13,w:700,c:C.mute,a:'middle'});});
    var pts=yr.map(function(t,i){return X(t+0.5).toFixed(1)+','+Y(av[i]).toFixed(1);}).join(' ');
    s+='<g data-r="1"><polyline points="'+pts+'" fill="none" stroke="'+C.blue+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'+T(X(2015.5),Y(av[0])+30,'해마다 평균 '+av[0].toLocaleString()+' → '+av[av.length-1].toLocaleString(),{s:15,w:800,c:C.blueT})+'</g>';
    US.krwPeak.forEach(function(p,i){var t=+p[0].split('.')[0]+(+p[0].split('.')[1]-.5)/12,x=X(t),y=Y(p[1]),o=OF[i]||OF[0];
      s+='<g data-r="2"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="9" fill="'+C.neg+'"/>'+T(x+o[0],y+o[1],p[2]+' '+p[1].toLocaleString(),{s:15,w:900,c:C.negT,a:o[2]})+T(x+o[0],y+o[1]+20,p[0],{s:12,w:700,c:C.mute,a:o[2]})+'</g>';});
    s+='<g data-r="3">'+R(X(2026.4)-8,Y(US.krw26Hi),16,Y(US.krw26Lo)-Y(US.krw26Hi),C.warn,{rx:8,op:.35})+T(X1+18,Y(US.krwNow)+5,'지금 '+US.krwNow.toLocaleString(),{s:15,w:900,c:C.warnT})+'</g>';
    put('usKrw',sv(1136,400,s));})();

  /* 올해 — 달러가 늘 오르기만 하진 않아요 */
  (function(){var s='',Rw=[['올해 가장 비쌌던 때','7월 초 · 장중',US.krw26Hi,C.neg],['올해 가장 쌌던 때','12월 7일 · 장중',US.krw26Lo,C.blue],['지금',US.krwNowAt,US.krwNow,C.warn]],x0=360,k=.62;
    s+=T(30,36,'2026년 — 1달러 값이 몇 달 만에 이만큼 움직였어요',{s:20,w:800,c:C.ink2})+T(1106,36,'1달러 = 원 · 막대는 1,000원부터',{s:13,w:700,c:C.mute,a:'end'});
    Rw.forEach(function(r,i){var y=70+i*86,w=(r[2]-1000)*k*1.6;s+='<g data-r="'+(i+1)+'">'+T(x0-20,y+30,r[0],{s:19,w:900,c:C.ink2,a:'end'})+T(x0-20,y+54,r[1],{s:13,w:700,c:C.mute,a:'end'})+R(x0,y+8,w,52,r[3],{rx:12})+T(x0+w+14,y+44,r[2].toLocaleString()+'원',{s:24,w:900,c:C.ink})+'</g>';});
    s+='<g data-r="4">'+T(568,350,'몇 달 사이 1달러에 '+Math.round(US.krw26Hi-US.krw26Lo)+'원 넘게 움직였어요 — 달러도 「오르기도 · 내리기도」 하는 자산이에요',{s:17,w:900,c:C.ink2,a:'middle'})+'</g>';
    put('usKrw26',sv(1136,380,s));})();

  /* 물가연동 국채(TIPS) — 원금이 물가만큼 커져요 · 구조 그림 */
  (function(){var s='',x0=80,w=130,g=52;
    s+=T(30,36,'물가연동 국채 — 물가가 오르면 원금이 같이 커져요',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 미국 재무부 설명 · 숫자는 그림용',{s:13,w:700,c:C.mute,a:'end'});
    var H=[120,138,160,184];['처음 산 원금','물가가 오름','또 오름','만기'].forEach(function(l,i){var x=x0+i*(w+g),h=H[i]*1.2,y=330-h;
      s+='<g data-r="'+(i<2?1:2)+'">'+R(x,y,w,h,i===3?C.pos:C.blue,{rx:14,op:i===0?.55:1})+T(x+w/2,350,l,{s:17,w:900,c:C.ink2,a:'middle'})+(i?T(x+w/2,y-12,'원금 ↑',{s:15,w:900,c:C.blueT,a:'middle'}):'')+'</g>';});
    s+='<g data-r="3">'+R(800,90,306,230,C.posL,{rx:20})+ICO('shield',953,140,60)+T(953,206,'이자도 커진 원금에 붙어요',{s:17,w:900,c:C.posT,a:'middle'})+T(953,240,'만기에는 처음 원금보다',{s:16,w:800,c:C.ink2,a:'middle'})+T(953,266,'적게 주지 않아요',{s:16,w:800,c:C.ink2,a:'middle'})+T(953,300,'중간에 팔면 값은 흔들려요',{s:13,w:700,c:C.mute,a:'middle'})+'</g>';
    put('usTips',sv(1136,370,s));})();

  /* 미국 투자에 세금이 생기는 세 자리 — 구조 그림 · 숫자 없음(규칙 2) */
  (function(){var s='',D=[['coin','받을 때','배당 · 분배금',['미국에서 먼저 떼고','들어와요'],C.blue,C.blueL],['chart','팔 때','오른 만큼(양도차익)',['어디에 상장됐나에 따라','세금 이름이 달라요'],C.warn,C.warnL],['house','남길 때','상속',['미국 자산이 많으면','미국에 신고가','필요할 수 있어요'],C.neg,C.negL]];
    s+=T(30,36,'미국에 투자하면 — 세금은 이 세 자리에서 생겨요',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 세율 · 한도는 적지 않아요 · 요건 충족 시 · 세무 전문가 확인',{s:13,w:700,c:C.mute,a:'end'});
    D.forEach(function(d,i){var x=30+i*362;s+='<g data-r="'+(i+1)+'">'+R(x,70,346,270,d[5],{rx:22})+ICO(d[0],x+60,124,64)+T(x+106,116,d[1],{s:26,w:900,c:d[4]})+T(x+106,146,d[2],{s:16,w:800,c:C.ink2})+
      d[3].map(function(l,j){return T(x+24,212+j*32,l,{s:19,w:800,c:C.ink});}).join('')+'</g>';});
    put('usTax',sv(1136,370,s));})();

  /* 한국 상장 vs 미국 상장 — 같은 미국 지수라도 세금 이름이 달라요 · 구조 그림 */
  (function(){var s='',Rw=[['어디서 사나','한국 증권사 · 원화로','미국 시장 · 달러로'],['오른 만큼 팔면','배당소득으로 떼고 들어와요','양도소득세 · 다음 해에 스스로 신고'],['다른 소득과','금융소득에 합쳐져요(종합과세 가능)','따로 계산해요(분리과세)'],['연금계좌 · ISA','담을 수 있어요 — 요건 충족 시 세금을 뒤로','담을 수 없어요']];
    s+=T(30,40,'같은 「미국 대표 지수」 라도 — 어디에 상장됐나에 따라 세금이 달라요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 요건 충족 시 · 세율 없음',{s:13,w:600,c:C.mute,a:'end'});
    s+=T(497,86,'한국에 상장된 미국 ETF',{s:20,w:900,c:C.blueT,a:'middle'})+T(925,86,'미국에 상장된 ETF',{s:20,w:900,c:C.warnT,a:'middle'});
    Rw.forEach(function(r,i){var y=104+i*68;s+='<g data-r="'+(i<2?1:2)+'">'+R(30,y,220,58,C.bg,{rx:12})+T(140,y+37,r[0],{s:18,w:900,c:C.ink2,a:'middle'})+
      R(262,y,470,58,C.blueL,{rx:12})+T(497,y+37,r[1],{s:18,w:800,c:C.blueT,a:'middle'})+R(744,y,362,58,C.warnL,{rx:12})+T(925,y+37,r[2],{s:17,w:800,c:C.warnT,a:'middle'})+'</g>';});
    put('usTaxWhere',sv(1136,390,s));})();

  /* 미 국채 10년 금리 — 고른 날 · 막대 */
  (function(){var s='',x0=80,W=1000,n=US.ust.length,bw=78,gp=(W-bw*n)/(n-1),Y0=330,k=46;
    s+=T(30,36,'미국 국채 10년 금리 — 4년 사이 0%대에서 5%대까지',{s:20,w:800,c:C.ink2})+T(1106,36,'연 % · 미국 재무부 · 고른 날만',{s:13,w:700,c:C.mute,a:'end'});
    US.ust.forEach(function(u,i){var x=x0+i*(bw+gp),h=u[1]*k,c=u[2]==='지금'?C.warn:(u[1]>=4.9?C.neg:C.blue);
      s+='<g data-r="'+(i<4?1:2)+'">'+R(x,Y0-h,bw,h,c,{rx:10})+T(x+bw/2,Y0-h-12,u[1].toFixed(2)+'%',{s:18,w:900,c:C.ink,a:'middle'})+T(x+bw/2,Y0+24,u[0].slice(0,7).replace('-','.'),{s:13,w:800,c:C.sub,a:'middle'})+(u[2]?T(x+bw/2,Y0+44,u[2],{s:12,w:700,c:C.mute,a:'middle'}):'')+'</g>';});
    s+='<g data-r="3">'+T(568,392,'한국 국고채 10년은 지금 '+US.ktb10+'% — 미국 쪽이 더 높아요',{s:16,w:800,c:C.ink2,a:'middle'})+'</g>';
    put('usUst',sv(1136,404,s));})();

  /* 국내 ETF 시장 크기 — 조원 */
  (function(){var s='',x0=330,k=1.25;
    s+=T(30,36,'국내 ETF 시장 — 2년 만에 세 배, 그리고 반년 만에 크게 줄었어요',{s:20,w:800,c:C.ink2})+T(1106,36,'순자산 · 조원 · 한국거래소',{s:13,w:700,c:C.mute,a:'end'});
    US.etfKr.forEach(function(e,i){var y=66+i*72,w=e[1]*k;s+='<g data-r="'+(i<2?1:2)+'">'+T(x0-20,y+38,e[0],{s:17,w:900,c:C.ink2,a:'end'})+R(x0,y+10,w,46,i===2?C.warn:(i===3?C.neg:C.blue),{rx:12})+T(x0+w+12,y+42,e[1].toFixed(1)+'조',{s:22,w:900,c:C.ink})+'</g>';});
    s+='<g data-r="3">'+T(568,370,'상장된 ETF '+US.etfKrN.toLocaleString()+'개 · 미국 ETF 시장은 '+US.etfUs+'조 달러('+US.etfUsAt+')',{s:16,w:800,c:C.sub,a:'middle'})+'</g>';
    put('usEtfSize',sv(1136,390,s));})();

  /* 개인이 하반기에 가장 많이 산 국내 ETF */
  (function(){var s='',x0=420,max=US.hot[0][1],W=560,col=[C.blue,C.warn,C.neg];var lab=['지수','레버리지','커버드콜'];
    s+=T(30,36,'올해 하반기 — 개인이 가장 많이 산 국내 ETF',{s:20,w:800,c:C.ink2})+T(1106,36,'순매수 · 억원 · 7.1~12.17',{s:13,w:700,c:C.mute,a:'end'});
    US.hot.forEach(function(h,i){var y=62+i*64,w=W*h[1]/max;s+='<g data-r="'+(i<2?1:2)+'">'+T(x0-20,y+34,h[0],{s:17,w:900,c:C.ink2,a:'end'})+R(x0,y+10,w,40,col[h[2]],{rx:10})+T(x0+w+12,y+38,h[1].toLocaleString()+'억',{s:19,w:900,c:C.ink})+T(x0+10,y+36,lab[h[2]],{s:13,w:900,c:'#fff'})+'</g>';});
    s+='<g data-r="3">'+T(568,392,'상반기 1위는 '+US.hotH1[0]+' '+US.hotH1[1].toLocaleString()+'억 — 한 종목 하루 움직임의 두 배를 따라가요',{s:15,w:800,c:C.negT,a:'middle'})+'</g>';
    put('usHot',sv(1136,404,s));})();

  /* 서학개미가 가진 미국 ETF — 억 달러 */
  (function(){var s='',x0=360,max=US.seo[0][2],W=600;
    s+=T(30,36,'서학개미가 가장 많이 가진 미국 ETF',{s:20,w:800,c:C.ink2})+T(1106,36,'보관금액 · 억 달러 · 한국예탁결제원 · 2026.10.1',{s:13,w:700,c:C.mute,a:'end'});
    US.seo.forEach(function(e,i){var y=62+i*64,w=W*e[2]/max;s+='<g data-r="'+(i<2?1:2)+'">'+T(x0-20,y+30,e[0],{s:20,w:900,c:C.ink2,a:'end'})+T(x0-20,y+50,e[1],{s:13,w:700,c:C.mute,a:'end'})+R(x0,y+10,w,40,e[3]?C.neg:C.blue,{rx:10})+T(x0+w+12,y+38,e[2].toFixed(1)+'억 달러',{s:19,w:900,c:C.ink})+(e[3]?T(x0+12,y+36,'3배',{s:13,w:900,c:'#fff'}):'')+'</g>';});
    var lv=US.seo.map(function(e,i){return e[3]?(i+1)+'위':'';}).filter(Boolean);
    s+='<g data-r="3">'+T(568,392,lv.join('와 ')+'가 「하루 움직임의 3배」 를 따라가는 ETF 예요',{s:16,w:800,c:C.negT,a:'middle'})+'</g>';
    put('usSeo',sv(1136,404,s));})();

  /* 2026년 성적 — 같은 해에도 이렇게 갈려요 */
  (function(){var s='',x0=568,k=8;
    s+=T(30,36,'올해 성적 — 같은 해에도 이렇게 갈렸어요',{s:20,w:800,c:C.ink2})+T(1106,36,'1월 2일 → 12월 2일 · 아주경제 · 통화 기준은 기사에 없어요',{s:13,w:700,c:C.mute,a:'end'});
    s+='<line x1="'+x0+'" x2="'+x0+'" y1="60" y2="320" stroke="'+C.ink2+'" stroke-width="2"/>';
    US.perf.forEach(function(p,i){var y=78+i*80,w=Math.abs(p[1])*k,neg=p[1]<0;s+='<g data-r="'+(i+1)+'">'+R(neg?x0-w:x0,y,Math.max(w,4),52,neg?C.neg:C.pos,{rx:12})+
      T(neg?x0+16:x0-16,y+34,p[0],{s:18,w:900,c:C.ink2,a:neg?null:'end'})+T(neg?x0-w-12:x0+w+12,y+36,(p[1]>0?'+':'')+p[1]+'%',{s:22,w:900,c:neg?C.negT:C.posT,a:neg?'end':null})+'</g>';});
    s+='<g data-r="4">'+T(568,350,'작년에 잘 된 것이 올해도 잘 되지는 않아요 — 그래서 한 곳에 몰지 않아요',{s:17,w:900,c:C.ink2,a:'middle'})+'</g>';
    put('usPerf',sv(1136,370,s));})();

  /* ══ 한국과 미국 — 그림은 모두 KU 표에서 (판 X1083) · 한국 = 파랑, 미국 = 주황 ══ */
  function kuPair(id,title,note,rows,H){var s='',x0=360,W=640;
    s+=T(30,36,title,{s:20,w:800,c:C.ink2})+T(1106,36,note,{s:13,w:700,c:C.mute,a:'end'});
    s+=R(780,52,18,18,C.blue,{rx:5})+T(806,67,'한국',{s:15,w:900,c:C.blueT})+R(870,52,18,18,C.warn,{rx:5})+T(896,67,'미국',{s:15,w:900,c:C.warnT});
    var gh=(H-110)/rows.length;
    rows.forEach(function(r,i){var y=86+i*gh,mx=r.max||Math.max(r.kr,r.us),bh=Math.min(36,gh/2-10);
      s+='<g data-r="'+(i+1)+'">'+T(x0-20,y+bh+6,r.k,{s:19,w:900,c:C.ink2,a:'end'})+(r.sub?T(x0-20,y+bh+30,r.sub,{s:13,w:700,c:C.mute,a:'end'}):'')+
        R(x0,y,W*r.kr/mx,bh,C.blue,{rx:10})+T(x0+W*r.kr/mx+12,y+bh-9,r.f(r.kr),{s:20,w:900,c:C.blueT})+
        R(x0,y+bh+8,W*r.us/mx,bh,C.warn,{rx:10})+T(x0+W*r.us/mx+12,y+2*bh-1,r.f(r.us),{s:20,w:900,c:C.warnT})+'</g>';});
    put(id,sv(1136,H,s));}
  function pct(v){return v.toFixed(1)+'%';}
  (function(){var tfrKr=(RT.tfrAdd.filter(function(t){return t.y===2025;})[0]||{}).v;
    kuPair('kuSize','경제 크기와 한 사람당 소득 — 미국이 훨씬 커요','IMF 2026년 10월 · 2025년 · 달러',[
      {k:'경제 전체 크기',sub:'명목 GDP',kr:KU.gdp.kr,us:KU.gdp.us,f:function(v){return (v/1000).toFixed(2)+'조 달러';}},
      {k:'한 사람당',sub:'1인당 GDP',kr:KU.pc.kr,us:KU.pc.us,f:function(v){return (v/10000).toFixed(2)+'만 달러';}}],380);
    kuPair('kuStruct','한국은 「파는 나라」, 미국은 「쓰는 나라」 예요','OECD 국민계정 2025 · GDP 중 비율로 계산',[
      {k:'수출',sub:'밖에 파는 몫',kr:KU.exp.kr,us:KU.exp.us,max:80,f:pct},
      {k:'가계 소비',sub:'안에서 쓰는 몫',kr:KU.con.kr,us:KU.con.us,max:80,f:pct}],380);
    kuPair('kuPop','사람 — 한국은 덜 태어나고, 더 늙고, 더 오래 살아요','국가데이터처 · 행정안전부 · 미 CDC · 미 인구조사국',[
      {k:'아이 수(출산율)',sub:'엄마 한 명이 평생',kr:tfrKr,us:KU.tfrUs,max:2,f:function(v){return v.toFixed(2)+'명';}},
      {k:'65세 이상',sub:'인구 중 비율',kr:KU.old.kr,us:KU.old.us,max:30,f:pct},
      {k:'기대수명',sub:'태어나면 평균',kr:KU.life.kr,us:KU.life.us,max:100,f:function(v){return v.toFixed(1)+'세';}}],440);
    kuPair('kuPa','퇴직연금 · 개인연금에 모아 둔 돈 — 경제 크기와 견주면','OECD 「Pensions at a Glance 2025」 · 2024년 말 · GDP 대비',[
      {k:'사적연금 자산',sub:'GDP 대비',kr:KU.pa.kr,us:KU.pa.us,max:170,f:pct}],230);
    kuPair('kuPov','노인 빈곤 — 한국은 미국보다 훨씬 많아요','OECD 「Pensions at a Glance 2025」 표 7.2 · 상대빈곤율',[
      {k:'66세 이상',sub:'OECD 평균 '+KU.pov.oecd.toFixed(1)+'%',kr:KU.pov.kr,us:KU.pov.us,max:60,f:pct},
      {k:'75세 넘으면',sub:'더 나이 들수록',kr:KU.pov.kr75,us:KU.pov.us75,max:60,f:pct}],360);
  })();

  /* 나라 연금이 채워 주는 몫 — 한 줄씩 (한국의 「사적연금까지」 칸은 OECD 표에 비어 있어 막대를 세우지 않아요 · 1번) */
  (function(){var s='',x0=420,k=8,Rw=[['한국 · 나라 연금만',KU.rr.kr,C.blue,1],['미국 · 나라 연금만',KU.rr.us,C.warn,1],['OECD 평균',KU.rr.oecd,C.gray,2],['미국 · 개인이 든 연금까지',KU.rr.usAll,C.warn,3]];
    s+=T(30,36,'은퇴하면 — 나라 연금이 월급의 몇 %를 채워 줄까요',{s:20,w:800,c:C.ink2})+T(1106,36,'OECD 「Pensions at a Glance 2025」 · 평균 월급 · 총소득대체율',{s:13,w:700,c:C.mute,a:'end'});
    Rw.forEach(function(r,i){var y=64+i*72,w=r[1]*k;s+='<g data-r="'+r[3]+'">'+T(x0-20,y+38,r[0],{s:18,w:900,c:C.ink2,a:'end'})+R(x0,y+10,w,44,r[2],{rx:12,op:i===3?.6:1})+T(x0+w+12,y+42,r[1].toFixed(1)+'%',{s:22,w:900,c:C.ink})+'</g>';});
    s+='<g data-r="3">'+T(568,370,'한국의 「개인이 든 연금까지」 는 OECD 표에 숫자가 없어 그리지 않았어요',{s:14,w:700,c:C.mute,a:'middle'})+'</g>';
    put('kuRr',sv(1136,386,s));})();

  /* 성장률 — 해마다 두 막대 */
  (function(){var s='',x0=180,Y0=320,k=60,gw=280;
    s+=T(30,36,'경제 성장률 — 한국은 해마다 크게 흔들려요',{s:20,w:800,c:C.ink2})+T(1106,36,'실질 % · 2024 · 2025 실적(한국은행 · 미 BEA) · 2026 IMF 전망',{s:13,w:700,c:C.mute,a:'end'});
    s+=R(780,52,18,18,C.blue,{rx:5})+T(806,67,'한국',{s:15,w:900,c:C.blueT})+R(870,52,18,18,C.warn,{rx:5})+T(896,67,'미국',{s:15,w:900,c:C.warnT});
    s+='<line x1="120" x2="1080" y1="'+Y0+'" y2="'+Y0+'" stroke="'+C.ink2+'" stroke-width="2"/>';
    KU.gr.forEach(function(g,i){var x=x0+i*gw;s+='<g data-r="'+(i+1)+'">'+R(x,Y0-g[1]*k,90,g[1]*k,C.blue,{rx:10,op:g[3]?.6:1})+T(x+45,Y0-g[1]*k-12,g[1].toFixed(1)+'%',{s:22,w:900,c:C.blueT,a:'middle'})+
      R(x+104,Y0-g[2]*k,90,g[2]*k,C.warn,{rx:10,op:g[3]?.6:1})+T(x+149,Y0-g[2]*k-12,g[2].toFixed(1)+'%',{s:22,w:900,c:C.warnT,a:'middle'})+T(x+97,Y0+30,g[0]+(g[3]?' ('+g[3]+')':''),{s:17,w:900,c:C.ink2,a:'middle'})+'</g>';});
    s+='<g data-r="4">'+T(568,388,'한국은행은 11월에 올해 한국 성장률을 '+KU.grBok26+'%로 더 높여 봤어요 — 반도체 수출 덕분이에요',{s:15,w:800,c:C.sub,a:'middle'})+'</g>';
    put('kuGrowth',sv(1136,404,s));})();

  /* 가계 재산 — 집 vs 금융 · 100% 막대 */
  (function(){var s='',x0=200,W=880;
    s+=T(30,36,'가계 재산 — 한국은 집에, 미국은 금융자산에',{s:20,w:800,c:C.ink2})+T(1106,36,'한국경제인협회 「주요국 가계 자산 구성 비교」 · 2024년',{s:13,w:700,c:C.mute,a:'end'});
    [['한국',KU.real.kr],['미국',KU.real.us]].forEach(function(r,i){var y=80+i*120,w=W*r[1]/100;
      s+='<g data-r="'+(i+1)+'">'+T(x0-24,y+50,r[0],{s:26,w:900,c:i?C.warnT:C.blueT,a:'end'})+R(x0,y,w,80,C.gray,{rx:14})+T(x0+20,y+50,'집 · 땅 같은 실물 '+r[1].toFixed(1)+'%',{s:20,w:900,c:'#fff'})+
        R(x0+w+6,y,W-w-6,80,i?C.warn:C.blue,{rx:14})+T(x0+W-20,y+50,'금융자산 '+(100-r[1]).toFixed(1)+'%',{s:20,w:900,c:'#fff',a:'end'})+'</g>';});
    s+='<g data-r="3">'+T(568,350,'한국 가계 재산의 셋 중 둘이 집 · 땅이에요 — 팔기 전엔 매달 쓸 돈이 되지 않아요',{s:17,w:900,c:C.ink2,a:'middle'})+'</g>';
    put('kuAsset',sv(1136,380,s));})();

  /* 금융자산 안 — 예금 · 보험연금 · 투자 */
  (function(){var s='',x0=200,W=880,col=[C.gray,C.pos,C.neg],lab=['현금 · 예금','보험 · 연금','주식 · 펀드 같은 투자'];
    s+=T(30,36,'금융자산 안을 열어 보면 — 한국은 예금, 미국은 투자',{s:20,w:800,c:C.ink2})+T(1106,36,'같은 자료 · 금융자산 중 % · 나머지는 기타',{s:13,w:700,c:C.mute,a:'end'});
    lab.forEach(function(l,j){s+=R(300+j*230,54,18,18,col[j],{rx:5})+T(326+j*230,69,l,{s:15,w:800,c:C.ink2});});
    [['한국',KU.fin.kr],['미국',KU.fin.us]].forEach(function(r,i){var y=96+i*112,x=x0;s+='<g data-r="'+(i+1)+'">'+T(x0-24,y+46,r[0],{s:26,w:900,c:i?C.warnT:C.blueT,a:'end'});
      r[1].forEach(function(v,j){var w=W*v/100;s+=R(x,y,w-4,74,col[j],{rx:12})+(w>70?T(x+w/2,y+46,v.toFixed(1)+'%',{s:20,w:900,c:'#fff',a:'middle'}):'');x+=w;});s+='</g>';});
    s+='<g data-r="3">'+T(568,352,'예금은 안전하지만 물가를 이기기 어렵고, 투자는 흔들리지만 오래 두면 불어날 수 있어요',{s:16,w:800,c:C.sub,a:'middle'})+'</g>';
    put('kuFin',sv(1136,376,s));})();

  /* 퇴직연금 — 어디에 두었나에 따라 10년 수익률 */
  (function(){var s='',x0=380,k=110,Rw=[['예금처럼 (원리금보장형)',KU.rp.r10safe,C.gray],['전체 평균',KU.rp.r10,C.blue],['투자로 (실적배당형)',KU.rp.r10inv,C.pos]];
    s+=T(30,36,'한국 퇴직연금 '+KU.rp.amt+'조원 — 어디에 두었나에 따라 10년이 달라요',{s:20,w:800,c:C.ink2})+T(1106,36,'고용노동부 · 금감원 퇴직연금 백서 · 10년 연평균 · 비용 뺀 뒤',{s:13,w:700,c:C.mute,a:'end'});
    Rw.forEach(function(r,i){var y=74+i*84,w=r[1]*k;s+='<g data-r="'+(i+1)+'">'+T(x0-20,y+38,r[0],{s:19,w:900,c:C.ink2,a:'end'})+R(x0,y+8,w,50,r[2],{rx:12})+T(x0+w+14,y+42,'연 '+r[1]+'%',{s:24,w:900,c:C.ink})+'</g>';});
    s+='<g data-r="4">'+T(568,350,'대부분이 예금처럼 두어서, 10년 평균이 물가를 겨우 따라가는 수준이었어요',{s:16,w:800,c:C.sub,a:'middle'})+'</g>';
    put('kuRp',sv(1136,370,s));})();

  /* 퇴직연금 — 연금으로 받나, 한 번에 받나 */
  (function(){var s='';
    s+=T(30,36,'퇴직연금을 받을 때 — 연금으로 받는 계좌는 열에 둘도 안 돼요',{s:20,w:800,c:C.ink2})+T(1106,36,'같은 백서 · 2025년에 받기 시작한 계좌 · 55세 이상',{s:13,w:700,c:C.mute,a:'end'});
    [['계좌 수로 보면',KU.rp.annAcc],['금액으로 보면',KU.rp.annAmt]].forEach(function(r,i){var cx=300+i*540,cy=200,R0=110,a=r[1]/100*2*Math.PI,x=cx+R0*Math.sin(a),y=cy-R0*Math.cos(a);
      s+='<g data-r="'+(i+1)+'"><circle cx="'+cx+'" cy="'+cy+'" r="'+R0+'" fill="none" stroke="'+C.gray+'" stroke-width="44" opacity=".35"/>'+
        '<path d="M'+cx+','+(cy-R0)+' A'+R0+','+R0+' 0 '+(r[1]>50?1:0)+' 1 '+x.toFixed(1)+','+y.toFixed(1)+'" fill="none" stroke="'+C.pos+'" stroke-width="44"/>'+
        T(cx,cy+10,r[1]+'%',{s:36,w:900,c:C.posT,a:'middle'})+T(cx,cy+40,'연금으로',{s:15,w:800,c:C.sub,a:'middle'})+T(cx,cy+R0+56,r[0],{s:19,w:900,c:C.ink2,a:'middle'})+'</g>';});
    s+='<g data-r="3">'+T(568,392,'큰 금액은 연금으로 받는 쪽이 늘었지만, 작은 계좌는 대부분 한 번에 찾아 써요',{s:16,w:800,c:C.sub,a:'middle'})+'</g>';
    put('kuAnn',sv(1136,404,s));})();

  /* 노후가 다른 네 가지 이유 — 구조 그림 */
  (function(){var s='',D=[['hourglass','더 오래 살아요','모아 둔 돈이 더 오래 버텨야 해요'],['house','집에 묶여 있어요','재산은 있는데 매달 쓸 돈이 없어요'],['bank','예금에 머물러요','안전하지만 물가를 이기기 어려워요'],['coin','한 번에 찾아 써요','연금이 아니라 목돈으로 끝나요']];
    s+=T(30,40,'한국과 미국의 노후가 다른 네 가지 이유',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 근거는 앞 장들의 숫자',{s:13,w:600,c:C.mute,a:'end'});
    D.forEach(function(d,i){var x=30+i*272;s+='<g data-r="'+(i<2?1:2)+'">'+R(x,74,256,250,'#fff',{rx:22,st:C.line,sw:2})+ICO(d[0],x+128,138,84)+T(x+128,222,d[1],{s:21,w:900,c:C.ink,a:'middle'})+T(x+128,256,d[2],{s:14,w:700,c:C.sub,a:'middle'})+'</g>';});
    s+='<g data-r="3">'+T(568,370,'그래서 한국의 노후 준비는 「더 모으기」 보다 「매달 나오게 바꾸기」 가 먼저예요',{s:18,w:900,c:C.blueT,a:'middle'})+'</g>';
    put('kuWhy',sv(1136,396,s));})();

  /* ══ 변액의 우위 · 깊이 공부 · 비과세 포트폴리오 — 판 X1084 · 사장님 말씀 2026-12-19 「지금까지 말한걸 합쳐서 변액의 우위와, 압도적인 공부를 할수 있도록 그리고 비과세 포트폴리오 예시 까지 해봐」
     PF 표는 「사실」 이 아니라 <b>예시</b>입니다 — 비율 · 금액은 설명을 위해 정한 것이고, 수익률은 하나도 적지 않습니다 (1번).
     세금은 요건만 · 숫자 없음 (2번). 그림 · 장의 숫자는 이 표 한 곳에서만 읽습니다 (5번) · 지키는 자 scripts/check-vaedge.js ══ */
  var PF={
    a:{who:'예시 A · 홍길동 님 · 30대 · 맞벌이 · 아이 하나',base:'한 달 저축 200만원',unit:'만원',
      split:[['비상금 · 적금',40,C.gray],['연금저축 · IRP',40,C.pos2],['ISA · 펀드',40,C.blue2],['변액 · 매달 넣는 문',80,C.blue]],
      fund:[['세계 주식',50,C.blueT],['한국 주식',20,C.blue2],['채권',30,C.pos]],
      why:['아주 오래 둘 돈이라 주식 몫을 크게','넣을 때 돌려받는 계좌는 연금저축 · IRP로','비상금이 먼저 차야 변액이 끝까지 가요']},
    b:{who:'예시 B · 홍길동 님 · 50대 · 은퇴 앞',base:'금융자산을 100으로 보면',unit:'%',
      split:[['비상금 · 예금',15,C.gray],['IRP · 퇴직금은 연금으로',35,C.pos2],['변액 · 한 번에 넣는 문',30,C.blueT],['변액 · 매달 넣는 문',20,C.blue2]],
      fund:[['세계 주식',35,C.blueT],['한국 주식',10,C.blue2],['채권',45,C.pos],['단기 자금',10,C.gray]],
      why:['쓸 날이 가까워 채권 몫을 늘려요','퇴직금은 한 번에 찾지 말고 연금으로','한 번에 넣는 문은 「그 사람」 기준 한도를 먼저 봐요']},
    c:{who:'예시 C · 홍길동 님 · 60대 · 금융자산이 큰 분',base:'금융자산을 100으로 보면',unit:'%',
      split:[['비상금 · 예금',20,C.gray],['본인 · 평생 연금 문',30,C.blueT],['본인 · 한 번에 넣는 문',20,C.blue],['배우자 이름 · 한 번에 넣는 문',15,C.blue2],['남길 돈 · 보장',15,C.warn]],
      fund:[['세계 주식',25,C.blueT],['한국 주식',5,C.blue2],['채권',55,C.pos],['단기 자금',15,C.gray]],
      why:['이자 · 배당이 쌓이는 예금을 이름별로 나눠요','평생 연금 문은 금액 한도 대신 「평생 연금으로만」','남길 돈은 「실제로 누가 냈나」 부터 — 세무 전문가와']},
    glide:[['30대',70,30,0],['40대',60,35,5],['50대',45,45,10],['60대',30,55,15],['연금 받을 때',20,60,20]]
  };
  if(typeof window!=='undefined')window.PF=PF;

  /* 지금까지 배운 다섯 가지 → 그래서 필요한 다섯 가지 — 구조 그림 */
  (function(){var s='',L=[['chart','예금 이자에서 물가를 빼면 마이너스인 해가 있어요','물가를 이길 몫','주식까지 담는 펀드'],
      ['dollar','큰 위기 때마다 달러가 비싸졌어요','세계 · 달러에 나눠 담기','세계 주식 · 채권 펀드'],
      ['bars','금리가 바뀌면 이기는 펀드도 바뀌어요','세금 없이 갈아 담기','계약 안에서 펀드 바꾸기'],
      ['bank','나라 연금은 월급의 '+KU.rr.kr.toFixed(1)+'%만 메워요','평생 매달 나오는 돈','종신형 연금 고르기'],
      ['coin','이자 · 배당이 많으면 세금 · 건보료가 따라와요','새는 세금 막기','요건 충족 시 비과세']];
    s+=T(30,34,'앞 세 강의에서 배운 것',{s:18,w:900,c:C.ink2})+T(640,34,'그래서 고객에게 필요한 것',{s:18,w:900,c:C.blueT})+T(1106,34,'구조 그림 · 근거는 앞 강의들의 숫자',{s:13,w:600,c:C.mute,a:'end'});
    L.forEach(function(r,i){var y=52+i*62;
      s+='<g data-r="1">'+R(30,y,530,52,'#fff',{rx:14,st:C.line,sw:2})+ICO(r[0],60,y+26,36)+T(88,y+33,r[1],{s:16,w:800,c:C.ink})+'</g>';
      s+='<g data-r="2"><path d="M570,'+(y+26)+' L628,'+(y+26)+'" stroke="'+C.blue+'" stroke-width="4"/><path d="M622,'+(y+18)+' L634,'+(y+26)+' L622,'+(y+34)+'" fill="none" stroke="'+C.blue+'" stroke-width="4"/>'+
        R(640,y,466,52,C.blueL,{rx:14})+T(660,y+33,r[2],{s:19,w:900,c:C.blueT})+T(1090,y+33,r[3],{s:14,w:800,c:C.sub,a:'end'})+'</g>';});
    s+='<g data-r="3">'+R(30,368,1076,48,C.blueT,{rx:14})+T(568,399,'다섯 가지를 한 그릇에 담을 수 있는 게 변액이에요 — 단, 오래 둘 돈일 때 · 원금은 보장되지 않아요',{s:18,w:900,c:'#fff',a:'middle'})+'</g>';
    put('vaNeed',sv(1136,430,s));})();

  /* 1강 · 변액이란 — 보험 + 펀드 = 변액 · 구조 그림 (판 X1085) */
  (function(){var s='',B=[['shield','보험','돌아가셨을 때 보장 · 평생 연금 · 바닥 지키기',C.posT,C.posL],['chart','펀드','주식 · 채권에 나눠 투자 · 펀드 갈아 담기',C.blueT,C.blueL],['star','변액','받을 돈이 펀드 실적에 따라 변해요',C.ink,'#EEF0F3']];
    s+=T(30,36,'변액은 — 보험이라는 그릇 안에서 펀드로 굴리는 상품이에요',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    B.forEach(function(b,i){var x=30+i*372;s+='<g data-r="'+(i+1)+'">'+R(x,64,320,232,b[4],{rx:24,st:i===2?C.ink2:b[3],sw:i===2?4:2})+ICO(b[0],x+160,126,76)+
      T(x+160,206,b[1],{s:34,w:900,c:b[3],a:'middle'})+T(x+160,250,b[2],{s:15,w:800,c:C.sub,a:'middle'})+'</g>';
      if(i<2)s+='<g data-r="'+(i+2)+'">'+T(x+346,196,i?'=':'+',{s:48,w:900,c:C.ink2,a:'middle'})+'</g>';});
    s+='<g data-r="3">'+R(30,318,1076,62,C.bg,{rx:16})+T(568,357,'이름 그대로 — 변할 변(變) · 금액 액(額). 오를 수도, 내릴 수도 있어요 (원금이 보장되지 않아요)',{s:18,w:900,c:C.ink,a:'middle'})+'</g>';
    put('vaWhat',sv(1136,396,s));})();

  /* 1강 · 금리형 보험과 변액 — 무엇이 다른가 (판 X1085) */
  (function(){var s='',H=['금리형 보험 (공시이율형)','변액 (실적배당형)'],
    Rw=[['돈이 불어나는 힘','보험사가 정한 이율','펀드가 번 만큼 · 잃은 만큼'],
      ['바닥','이율의 바닥(최저보증이율)이 있어요','손실 가능 · 바닥 지키기는 상품마다'],
      ['돈이 있는 곳','보험사의 일반 주머니(일반계정)','따로 떼어 둔 주머니(특별계정)'],
      ['물가를 이기나','이율이 물가보다 낮은 해가 많아요','이길 수도 · 질 수도 있어요'],
      ['내가 할 일','거의 없어요','펀드를 고르고 · 해마다 점검해요'],
      ['예금자보호','보호돼요 (한도 안에서)','주계약은 보호 대상이 아니에요 · 최저보증 보험금은 보호']],
    x0=300,cw=400,y0=78,rh=44;
    s+=R(x0+cw+6,14,cw-12,y0+Rw.length*rh-8,C.blueL,{rx:16,st:C.blue,sw:3});
    H.forEach(function(h,j){s+=T(x0+j*cw+cw/2,54,h,{s:20,w:900,c:j?C.blueT:C.ink2,a:'middle'});});
    Rw.forEach(function(r,i){var y=y0+i*rh;s+='<g data-r="'+(i<3?1:2)+'">'+(i%2?'':R(20,y,x0-24,rh-4,C.bg,{rx:8}))+T(36,y+27,r[0],{s:17,w:900,c:C.ink})+
      T(x0+20,y+27,r[1],{s:16,w:800,c:C.sub})+T(x0+cw+24,y+27,r[2],{s:16,w:900,c:C.blueT})+'</g>';});
    s+='<g data-r="3">'+T(568,y0+Rw.length*rh+30,'금리형은 「지키는 그릇」, 변액은 「키우는 그릇」 — 어느 쪽이 맞는지는 돈의 이름이 정해요',{s:17,w:900,c:C.blueT,a:'middle'})+'</g>';
    put('vaVsFixed',sv(1136,y0+Rw.length*rh+50,s));})();

  /* 1강 · 변액 한 계약의 일생 — 다섯 걸음 (판 X1085) */
  (function(){var s='',L=[['memo','가입하는 날','맞는 돈인지 묻고 · 설명 듣고'],['calendar','매달 넣기','쌀 때 더 많이 사져요'],['chart','펀드 고르기 · 바꾸기','계약 안에서 옮겨요'],['target','해마다 점검','비율이 벗어나면 되돌려요'],['hourglass','받는 날','연금으로 · 평생으로 고르기']];
    s+=T(30,36,'변액 한 계약은 — 파는 날이 아니라 받는 날까지가 한 일생이에요',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 걸음마다 할 일은 상품마다 조금씩 달라요',{s:13,w:600,c:C.mute,a:'end'});
    s+='<line x1="120" x2="1016" y1="150" y2="150" stroke="'+C.line+'" stroke-width="8" stroke-linecap="round"/>';
    L.forEach(function(l,i){var x=120+i*224;s+='<g data-r="'+(i<2?1:i<4?2:3)+'"><circle cx="'+x+'" cy="150" r="56" fill="#fff" stroke="'+(i===4?C.blueT:C.blue)+'" stroke-width="5"/>'+ICO(l[0],x,150,60)+
      T(x,248,l[1],{s:20,w:900,c:C.ink,a:'middle'})+T(x,278,l[2],{s:15,w:800,c:C.sub,a:'middle'})+T(x,76,(i+1)+'',{s:18,w:900,c:C.blueT,a:'middle'})+'</g>';});
    s+='<g data-r="3">'+R(30,312,1076,58,C.blueL,{rx:16})+T(568,348,'다섯 걸음마다 설계사가 같이 있어요 — 그게 사업비의 값이에요',{s:18,w:900,c:C.blueT,a:'middle'})+'</g>';
    put('vaLife',sv(1136,386,s));})();

  /* 그릇 넷 — 무엇이 되고 무엇이 안 되나 (정직하게 · 변액이 지는 줄까지) */
  (function(){var O='o',D='t',X='x',N='-',H=['예금 · 적금','펀드 · ETF (일반 계좌)','연금저축펀드 · IRP','변액 (연금 · 저축)'],
    Rw=[['물가를 이길 힘',[X,'금리만큼'],[O,'주식까지 담아요'],[O,'주식까지 담아요'],[O,'주식까지 담아요']],
      ['세계 · 달러 자산',[X,'원화 예금'],[O,'고르기 나름'],[O,'고르기 나름'],[O,'펀드 목록 안에서']],
      ['펀드를 갈아 담을 때',[N,'해당 없음'],[D,'팔 때 세금이 생길 수 있어요'],[O,'계좌 안에선 미뤄져요'],[O,'계약 안에서 세금 없이']],
      ['불어난 몫의 세금',[X,'이자마다 떼요'],[D,'종류마다 달라요'],[D,'받을 때 연금 세금'],[O,'요건 충족 시 비과세']],
      ['넣을 때 세금 돌려받기',[X,'없음'],[X,'없음'],[O,'요건 충족 시'],[X,'없음']],
      ['평생 매달 받기',[X,'아니요'],[X,'아니요'],[D,'정한 기간만'],[O,'종신형 고르면']],
      ['사망 보장 · 바닥 지키기',[X,'없음'],[X,'없음'],[X,'없음'],[O,'상품마다 달라요']],
      ['비용 · 일찍 깨면',[O,'거의 없음'],[D,'보수 · 수수료'],[D,'중간에 꺼내면 세금'],[X,'사업비 · 일찍 깨면 손해']],
      ['원금',[O,'예금자보호 (한도 안)'],[X,'손실 가능'],[X,'손실 가능'],[X,'손실 가능']]],
    x0=290,cw=204,y0=84,rh=36,s='',M={o:[C.pos,'○'],t:[C.warn,'△'],x:[C.gray,'✕'],'-':[C.gray2,'—']};
    s+=R(x0+3*cw+4,10,cw-8,y0+Rw.length*rh-4,C.blueL,{rx:16,st:C.blue,sw:3});
    H.forEach(function(h,j){s+=T(x0+j*cw+cw/2,52,h,{s:j===3?19:17,w:900,c:j===3?C.blueT:C.ink2,a:'middle'});});
    Rw.forEach(function(r,i){var y=y0+i*rh,st=i<4?1:2;s+='<g data-r="'+st+'">'+(i%2?'':R(20,y-2,x0-24,rh-2,C.bg,{rx:8}))+T(34,y+22,r[0],{s:16,w:900,c:C.ink});
      for(var j=0;j<4;j++){var c=r[j+1],m=M[c[0]],cx=x0+j*cw+22;s+='<circle cx="'+cx+'" cy="'+(y+16)+'" r="12" fill="'+m[0]+'"/>'+T(cx,y+22,m[1],{s:14,w:900,c:'#fff',a:'middle'})+T(cx+20,y+22,c[1],{s:14,w:800,c:j===3?C.blueT:C.sub});}
      s+='</g>';});
    s+='<g data-r="3">'+T(568,y0+Rw.length*rh+30,'오래 둘 돈이면 변액이 앞서는 줄이 많아요 — 대신 마지막 두 줄(비용 · 원금)은 변액이 져요. 그래서 「오래 둘 돈만」 이에요',{s:16,w:900,c:C.blueT,a:'middle'})+'</g>';
    put('vaEdge',sv(1136,y0+Rw.length*rh+48,s));})();

  /* 펀드를 갈아 담을 때 — 일반 계좌와 변액 · 구조 그림 (숫자 없음) */
  (function(){var s='',L=[['일반 계좌 · 펀드 · ETF',C.ink2,[['A 펀드',260,C.gray],['팔기',0],['세금',40,C.neg],['B 펀드',220,C.gray]]],
      ['변액 · 계약 안',C.blueT,[['A 펀드',260,C.blue2],['옮기기',0],['',0],['B 펀드',260,C.blue]]]];
    s+=T(30,36,'이익이 난 펀드를 다른 펀드로 옮길 때',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 숫자 없음',{s:13,w:600,c:C.mute,a:'end'});
    L.forEach(function(l,i){var y=82+i*150;s+='<g data-r="'+(i+1)+'">'+T(30,y+14,l[0],{s:20,w:900,c:l[1]});
      var b=l[2];s+=R(30,y+32,b[0][1],64,b[0][2],{rx:14})+T(30+b[0][1]/2,y+72,b[0][0],{s:20,w:900,c:'#fff',a:'middle'});
      s+='<path d="M310,'+(y+64)+' L420,'+(y+64)+'" stroke="'+l[1]+'" stroke-width="4"/><path d="M412,'+(y+54)+' L424,'+(y+64)+' L412,'+(y+74)+'" fill="none" stroke="'+l[1]+'" stroke-width="4"/>'+T(365,y+54,b[1][0],{s:16,w:900,c:l[1],a:'middle'});
      if(b[2][1])s+=R(440,y+32,b[2][1],64,C.negL,{rx:10,st:C.neg,sw:2})+T(440+b[2][1]/2,y+72,'세금',{s:15,w:900,c:C.negT,a:'middle'})+T(440+b[2][1]/2,y+118,'빠지는 몫',{s:14,w:800,c:C.negT,a:'middle'});
      var x3=b[2][1]?500:440;s+=R(x3,y+32,b[3][1],64,b[3][2],{rx:14})+T(x3+b[3][1]/2,y+72,b[3][0],{s:20,w:900,c:'#fff',a:'middle'});
      s+=T(x3+b[3][1]+24,y+60,i?'옮긴 그대로 다시 굴러가요':'세금만큼 줄어든 채로 다시 굴러가요',{s:18,w:900,c:i?C.blueT:C.negT})+
        T(x3+b[3][1]+24,y+88,i?'펀드 변경은 계약 안의 일이라 세금이 생기지 않아요':'이익을 「판 것」 으로 보는 경우 — 종류마다 달라요',{s:14,w:700,c:C.sub})+'</g>';});
    s+='<g data-r="3">'+T(568,392,'금리 · 시장이 바뀔 때마다 갈아 담아야 하는 30년 — 새는 데가 없는 그릇이 오래 갈수록 유리해요',{s:16,w:800,c:C.sub,a:'middle'})+'</g>';
    put('vaSwitch',sv(1136,410,s));})();

  /* 돈에 이름 붙이기 — 네 바구니 · 구조 그림 */
  (function(){var s='',B=[['umbrella','비상금','언제 쓸지 모르는 돈','예금 · 파킹통장',C.gray,'#F2F4F6'],
      ['calendar','몇 해 안에 쓸 돈','집 · 학비 · 차','적금 · 채권형 · ISA',C.pos,C.posL],
      ['seedling','오래 둘 돈','물가를 이겨야 하는 돈','변액 · 매달 넣는 문 · 연금저축 · IRP',C.blue,C.blueL],
      ['hourglass','평생 매달 쓸 돈','오래 살수록 필요한 돈','국민연금 · 종신형 연금 문',C.blueT,'#DCEBFF']];
    s+=T(30,36,'돈에 이름을 먼저 붙이고 — 이름마다 맞는 그릇에 담아요',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 그릇은 예시',{s:13,w:600,c:C.mute,a:'end'});
    B.forEach(function(b,i){var x=30+i*272;s+='<g data-r="'+(i+1)+'">'+R(x,60,256,262,b[5],{rx:24,st:b[4],sw:3})+ICO(b[0],x+128,112,62)+
      T(x+128,174,b[1],{s:23,w:900,c:C.ink,a:'middle'})+T(x+128,204,b[2],{s:15,w:700,c:C.sub,a:'middle'})+
      R(x+16,226,224,80,'#fff',{rx:14})+T(x+128,256,'담는 그릇',{s:13,w:800,c:C.mute,a:'middle'});
      var w=b[3].split(' · '),l1=w.slice(0,2).join(' · '),l2=w.slice(2).join(' · ');s+=T(x+128,280,l1,{s:15,w:900,c:b[4]===C.gray?C.ink2:b[4],a:'middle'})+(l2?T(x+128,298,l2,{s:15,w:900,c:b[4],a:'middle'}):'')+'</g>';});
    s+='<g data-r="4">'+T(568,356,'변액은 셋째 · 넷째 바구니만이에요 — 앞의 두 바구니가 먼저 차 있어야 변액이 끝까지 가요',{s:17,w:900,c:C.blueT,a:'middle'})+'</g>';
    put('pfBucket',sv(1136,376,s));})();

  /* 포트폴리오 예시 셋 — 왼쪽 나눔 고리 · 가운데 목록 · 오른쪽 변액 안 펀드 비율 */
  function pfCase(id,P){var s='',tot=0,cx=176,cy=200,R0=108,a0=0;P.split.forEach(function(p){tot+=p[1];});
    s+=T(30,36,P.who,{s:20,w:900,c:C.ink2})+T(1106,36,'예시 · 권유가 아니에요 · 수익률은 적지 않았어요',{s:13,w:700,c:C.mute,a:'end'});
    s+='<g data-r="1">';P.split.forEach(function(p){var a1=a0+p[1]/tot*2*Math.PI,x1=cx+R0*Math.sin(a0),y1=cy-R0*Math.cos(a0),x2=cx+R0*Math.sin(a1),y2=cy-R0*Math.cos(a1);
      s+='<path d="M'+x1.toFixed(1)+','+y1.toFixed(1)+' A'+R0+','+R0+' 0 '+((a1-a0)>Math.PI?1:0)+' 1 '+x2.toFixed(1)+','+y2.toFixed(1)+'" fill="none" stroke="'+p[2]+'" stroke-width="56"/>';a0=a1;});
    s+=T(cx,cy-4,P.unit==='%'?'100':String(tot),{s:30,w:900,c:C.ink,a:'middle'})+T(cx,cy+24,P.unit==='%'?'금융자산':'만원 · 한 달',{s:14,w:800,c:C.sub,a:'middle'})+T(cx,cy+R0+60,P.base,{s:16,w:800,c:C.ink2,a:'middle'});
    P.split.forEach(function(p,i){var y=78+i*52;s+=R(340,y,20,20,p[2],{rx:6})+T(372,y+17,p[0],{s:17,w:900,c:C.ink})+T(700,y+17,p[1]+(P.unit==='%'?'%':'만원'),{s:18,w:900,c:C.ink2,a:'end'});});
    s+='</g><g data-r="2">'+R(730,64,376,186,'#fff',{rx:18,st:C.blue,sw:2})+T(918,96,'변액 안 펀드 비율 (예시)',{s:17,w:900,c:C.blueT,a:'middle'});
    var x=752,W=332;P.fund.forEach(function(f){var w=W*f[1]/100;s+=R(x,112,w-3,52,f[2],{rx:10})+(w>56?T(x+w/2,145,f[1]+'%',{s:17,w:900,c:'#fff',a:'middle'}):'');x+=w;});
    P.fund.forEach(function(f,i){var xx=752+(i%2)*170,yy=192+Math.floor(i/2)*28;s+=R(xx,yy-14,16,16,f[2],{rx:4})+T(xx+24,yy,f[0]+' '+f[1]+'%',{s:15,w:800,c:C.ink2});});
    s+='</g><g data-r="3">'+R(730,264,376,118,C.blueL,{rx:18});P.why.forEach(function(w,i){s+=T(748,296+i*34,'· '+w,{s:15,w:800,c:C.blueT});});s+='</g>';
    put(id,sv(1136,400,s));}
  pfCase('pfA',PF.a);pfCase('pfB',PF.b);pfCase('pfC',PF.c);

  /* 나이에 따라 비율을 바꿔요 — 예시 */
  (function(){var s='',G=PF.glide,x0=170,bw=150,gap=46,H=250,y0=70;
    s+=T(30,36,'변액 안 펀드 비율 — 나이 · 쓸 날에 따라 이렇게 옮겨 가요',{s:20,w:800,c:C.ink2})+T(1106,36,'예시 · 성향과 상품의 펀드 목록에 따라 달라요',{s:13,w:700,c:C.mute,a:'end'});
    [['주식',C.blue],['채권',C.pos],['단기 자금',C.gray]].forEach(function(l,j){s+=R(30,90+j*40,20,20,l[1],{rx:6})+T(58,107+j*40,l[0],{s:16,w:800,c:C.ink2});});
    G.forEach(function(g,i){var x=x0+i*(bw+gap),y=y0;s+='<g data-r="'+(i<2?1:i<4?2:3)+'">';
      [[g[1],C.blue],[g[2],C.pos],[g[3],C.gray]].forEach(function(p){var h=H*p[0]/100;if(h>0){s+=R(x,y,bw,h-3,p[1],{rx:8})+(h>30?T(x+bw/2,y+h/2+7,p[0]+'%',{s:18,w:900,c:'#fff',a:'middle'}):'');}y+=h;});
      s+=T(x+bw/2,y0+H+30,g[0],{s:18,w:900,c:C.ink,a:'middle'})+'</g>';});
    s+='<g data-r="3">'+T(568,392,'그리고 해마다 한 번 — 비율이 많이 벗어났으면 처음 정한 비율로 되돌려요 (리밸런싱)',{s:17,w:900,c:C.blueT,a:'middle'})+'</g>';
    put('pfGlide',sv(1136,410,s));})();

  /* 금리가 1%p 오르면 채권 값은 — 만기가 길수록 더 흔들려요 · 설명용 계산 (표면이자 4% · 금리 4% → 5%) */
  (function(){function px(c,y,n){var p=0;for(var t=1;t<=n;t++)p+=c/Math.pow(1+y,t);return p+100/Math.pow(1+y,n);}
    var M=[[2,'2년 만기'],[10,'10년 만기'],[30,'30년 만기']],s='',x0=330,k=34;
    s+=T(30,36,'금리가 1%p 오르면 — 이미 가진 채권 값은 얼마나 내려갈까요?',{s:20,w:800,c:C.ink2})+T(1106,36,'설명용 계산 · 해마다 이자 4% 주는 채권 · 금리 4% → 5%',{s:13,w:700,c:C.mute,a:'end'});
    M.forEach(function(m,i){var d=px(4,.05,m[0])-100,y=78+i*92,w=-d*k;
      s+='<g data-r="'+(i+1)+'">'+T(x0-20,y+38,m[1],{s:22,w:900,c:C.ink2,a:'end'})+R(x0,y+10,w,50,i===2?C.neg:(i===1?C.warn:C.blue2),{rx:12})+T(x0+w+14,y+44,d.toFixed(1)+'%',{s:24,w:900,c:i===2?C.negT:(i===1?C.warnT:C.blueT)})+'</g>';});
    s+='<g data-r="4">'+T(568,370,'만기가 길수록 금리에 더 크게 흔들려요 — 반대로 금리가 내리면 긴 채권이 더 크게 올라요',{s:18,w:900,c:C.ink2,a:'middle'})+'</g>';
    s+=T(568,402,'만기까지 들고 가면 약속한 이자와 원금을 받아요(발행한 곳이 갚을 수 있을 때) — 중간에 팔 때 값이 흔들려요',{s:14,w:700,c:C.mute,a:'middle'});
    put('usDur',sv(1136,420,s));})();

  /* 펀드와 ETF — 무엇이 다른가 · 구조 그림 */
  (function(){var s='',H=['','펀드 (보통 펀드)','ETF (상장된 펀드)'],Rw=[
    ['어디서 사나','은행 · 증권사 · 보험 안에서','주식처럼 증권사 앱에서'],
    ['값이 정해지는 때','하루에 한 번 (사고 며칠 뒤 값)','장이 열린 동안 계속'],
    ['무엇이 담겼나','정해진 때에 알려 줘요','대부분 날마다 공개'],
    ['비용','상품마다 달라요','대체로 낮은 편 · 사고팔 때 거래 비용'],
    ['조심할 점','사고팔기가 느려요','쉽게 사고팔아 자주 손대기 쉬워요']];
    s+=T(30,40,'ETF 는 「주식처럼 사고파는 펀드」 예요',{s:20,w:800,c:C.ink2})+T(1106,40,'구조 그림 · 상품마다 다를 수 있어요',{s:13,w:600,c:C.mute,a:'end'});
    s+=T(565,86,H[1],{s:19,w:900,c:C.sub,a:'middle'})+T(905,86,H[2],{s:19,w:900,c:C.blueT,a:'middle'});
    Rw.forEach(function(r,i){var y=104+i*60;s+='<g data-r="'+(i<3?1:2)+'">'+R(30,y,250,50,C.bg,{rx:12})+T(155,y+32,r[0],{s:17,w:900,c:C.ink2,a:'middle'})+
      R(292,y,546,50,'#fff',{rx:12,st:C.line,sw:1.5})+T(565,y+32,r[1],{s:16,w:800,c:C.ink2,a:'middle'})+R(846,y,260,50,C.blueL,{rx:12})+T(976,y+32,r[2],{s:15,w:800,c:C.blueT,a:'middle'})+'</g>';});
    put('usEtfFund',sv(1136,420,s));})();

  /* 펀드 · ETF 종류 지도 — 흔들림 작은 것에서 큰 것까지 · 구조 그림 */
  (function(){var s='',G=[
    ['파킹 · 머니마켓','잠깐 둘 돈 · 금리만큼',C.gray,'#fff',0],['단기 채권','만기 짧은 빌려준 돈 문서',C.blue2,C.blueL,0],['물가연동 국채','물가만큼 원금이 커져요',C.blue,C.blueL,1],
    ['장기 채권','금리에 크게 흔들려요',C.blue,C.blueL,1],['배당 · 월배당','이익을 나눠 주는 회사들',C.pos,C.posL,1],['지수 (S&P500 · 나스닥100)','시장 전체를 한 바구니에',C.pos,C.posL,2],
    ['테마 (반도체 · AI · 전력)','한 업종에 몰아서',C.warn,C.warnL,2],['커버드콜','이자 같은 돈을 받는 대신 오를 때 덜 올라요',C.warn,C.warnL,3],['레버리지 · 인버스','하루 움직임의 두세 배 · 오래 들면 어긋나요',C.neg,C.negL,3]];
    s+=T(30,36,'펀드 · ETF 종류 지도 — 왼쪽은 덜 흔들리고, 오른쪽은 더 흔들려요',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 숫자 없음 · 손실 가능',{s:13,w:600,c:C.mute,a:'end'});
    s+='<defs><linearGradient id="usRisk" x1="0" x2="1"><stop offset="0" stop-color="'+C.blue2+'"/><stop offset=".55" stop-color="'+C.warn+'"/><stop offset="1" stop-color="'+C.neg+'"/></linearGradient></defs>';
    s+=R(40,64,1056,12,'url(#usRisk)',{rx:6})+T(40,98,'덜 흔들려요 · 덜 불어나요',{s:14,w:800,c:C.blueT})+T(1096,98,'더 흔들려요 · 크게 잃을 수도',{s:14,w:800,c:C.negT,a:'end'});
    G.forEach(function(g,i){var col=i%3,row=Math.floor(i/3),x=40+col*356,y=116+row*96;
      s+='<g data-r="'+g[4]+'">'+R(x,y,340,84,g[3],{rx:16,st:g[2],sw:3})+T(x+18,y+34,g[0],{s:18,w:900,c:C.ink})+T(x+18,y+62,g[1],{s:14,w:700,c:C.sub})+'</g>';});
    put('usEtfMap',sv(1136,420,s));})();

  /* ══ 연금, 니가 가진 매력이 뭔데? — 2시간 교육 (판 X1218 · 사장님 말씀 2026-12-25 「1월달에 내가 연금 니가 가진 매력이 뭔데? 로 정말 재미있게 조크를 넣어서 쉽되, 몰입이 되는 변액과 연금에 대한 이해 … 결론은 연금 = 보험 노후를 지키는건 연금이 아닌 보험이다, 분배 에 대해서도」)
     새 숫자는 없습니다 — KU · NP · RT · PX · BASE 표를 읽어 계산만 합니다 (5번). 모양만 보이는 그림은 그림 안에 「모양은 설명용」 (1번).
     덱의 글 속 숫자는 [data-pa] 가 paTok 으로 읽습니다 — 덱에 손으로 옮겨 적지 않습니다. 지키는 자: scripts/check-pawhy.js ══ */
  function paCum(arr,f){return arr.reduce(function(a,v){return a*(1+f(v)/100);},1);}
  var PA=(function(){var i0=RT.yr.indexOf(2016),cpi=RT.cpi.slice(i0),dep=RT.dep.slice(i0),y0=RT.yr[i0]-1,y1=RT.yr[RT.yr.length-1];
    var c=paCum(cpi,function(v){return v;}),d=paCum(dep,function(v){return v*(1-RT.tax/100);});
    return {y0:y0,y1:y1,n:y1-y0,cpi:c,dep:d,buy:10000/c};})();
  function paTok(k){var n=NP.need,m=RT.med,t=RT.tfrAdd.filter(function(x){return x.y===2025;})[0];return ({
    life:KU.life.kr+'세',lifeUs:KU.life.us+'세',
    need2:'월 '+n.two.ok+'만원',need1:'월 '+n.one.ok+'만원',needSrc:n.src,
    medAll:m.pAll+'만원',medOld:m.pOld+'만원',medX:'약 '+(m.pOld/m.pAll).toFixed(1)+'배',
    rr:NP.rr[NP.rr.length-1].v+'%',rr0:NP.rr[0].v+'%',pr:NP.pr.to+'%',pr0:NP.pr.from+'%',tfr:t?t.v.toFixed(2)+'명':null,
    cpiY:PA.y0+' → '+PA.y1,cpiCum:'약 '+((PA.cpi-1)*100).toFixed(1)+'%',depCum:'약 '+((PA.dep-1)*100).toFixed(1)+'%',buy:(Math.round(PA.buy/10)*10).toLocaleString()+'원어치',
    gapFund:PX.gap.fund+'%',gapInv:PX.gap.inv+'%',kuReal:KU.real.kr+'%',
    hi:BASE.hi.v+'%',intTax:BASE.intTax.v+'%',sep:BASE.sep.v+'%',penTax:BASE.penTax.v+'%',credit:BASE.credit.v+'%',brk:BASE.brk.v+'%',
    evPub:BASE.evPub.v+'%',evBiz:BASE.evBiz.v+'%'})[k];}
  if(typeof window!=='undefined'){window.paTok=paTok;window.PA=PA;}

  /* 노후 소개팅 — 참가자 넷 (첫마디 → 스페이스로 「그런데…」) */
  (function(){var P=[['bank','예금 씨','「저는 절대 안 잃어요」','그런데 — 물가 앞에선 조금씩 녹아요',C.gray,C.bg],
      ['chart','주식 씨','「저랑 있으면 심심할 틈이 없어요」','그런데 — 밤에 잠을 못 자요',C.warn,C.warnL],
      ['house','부동산 씨','「저 집 있어요, 든든하죠?」','그런데 — 생활비는 안 줘요 · 건보료는 같이 내요',C.neg,C.negL],
      ['hourglass','연금 씨','「저는… 매달 와요」','그런데 — 다들 지루하대요',C.blue,C.blueL]],s='';
    P.forEach(function(p,i){var x=24+i*276;s+=R(x,20,260,340,p[5],{rx:24,st:p[4],sw:3})+ICO(p[0],x+130,92,92)+T(x+130,182,p[1],{s:30,w:900,c:C.ink,a:'middle'})+
      T(x+130,222,p[2],{s:16,w:800,c:C.ink2,a:'middle'})+'<g data-r="'+(i+1)+'">'+R(x+16,252,228,86,'#fff',{rx:16})+T(x+130,288,p[3].split(' — ')[0]+' —',{s:15,w:900,c:C.sub,a:'middle'})+
      T(x+130,316,p[3].split(' — ')[1],{s:p[3].length>22?13:15,w:900,c:i===3?C.blueT:C.negT,a:'middle'})+'</g>';});
    s+=T(568,394,'구조 그림 · 오늘의 참가자는 모두 가상 인물이에요',{s:13,w:700,c:C.mute,a:'middle'});
    put('paCast',sv(1136,404,s));})();

  /* 모은 돈을 꺼내 쓰면 바닥이 오지만 · 평생 연금은 끝까지 — 모양은 설명용 */
  (function(){var s='',x0=110,x1=1080,y0=300,top=70,A=function(a){return x0+(a-65)*(x1-x0)/35;},life=KU.life.kr;
    s+='<line x1="'+x0+'" x2="'+x1+'" y1="'+y0+'" y2="'+y0+'" stroke="'+C.gray2+'" stroke-width="3"/>';
    [65,70,75,80,85,90,95,100].forEach(function(a){s+=T(A(a),y0+30,a+'세',{s:15,w:800,c:C.sub,a:'middle'});});
    s+='<path d="M'+A(65)+','+top+' C'+A(72)+','+(top+20)+' '+A(80)+','+(y0-60)+' '+A(84)+','+y0+'" fill="none" stroke="'+C.neg+'" stroke-width="6"/>'+
      T(A(70),top-14,'모아 둔 돈을 꺼내 쓰면',{s:18,w:900,c:C.negT})+'<circle cx="'+A(84)+'" cy="'+y0+'" r="11" fill="'+C.neg+'"/>'+T(A(84)+20,y0-14,'통장이 먼저 끝나요',{s:17,w:900,c:C.negT});
    s+='<g data-r="1"><path d="M'+A(65)+','+(y0-110)+' L'+A(100)+','+(y0-110)+'" fill="none" stroke="'+C.blue+'" stroke-width="7"/>'+
      T(A(98),y0-126,'평생 연금 — 살아 있는 동안 매달',{s:18,w:900,c:C.blueT,a:'end'})+'</g>';
    s+='<g data-r="2"><line x1="'+A(life)+'" x2="'+A(life)+'" y1="'+(top-10)+'" y2="'+y0+'" stroke="'+C.ink2+'" stroke-width="2.5" stroke-dasharray="7 7"/>'+
      R(A(life)+10,top+30,250,56,C.bg,{rx:12})+T(A(life)+24,top+54,'기대수명 '+life+'세는 「평균」',{s:16,w:900,c:C.ink2})+T(A(life)+24,top+76,'절반은 그보다 더 오래 살아요',{s:14,w:800,c:C.sub})+'</g>';
    s+=T(1100,36,'모양은 설명용 · 기대수명은 국가데이터처 「2025년 생명표」',{s:13,w:700,c:C.mute,a:'end'});
    put('paLong',sv(1136,350,s));})();

  /* 10년 동안 — 물가 vs 세금 뗀 예금 (RT 표로 계산) */
  (function(){var s='',base=320,c=PA.cpi,d=PA.dep,L=[[PA.y0+'년 1만원',1,C.gray,C.sub],['물가만큼 늘려면',c,C.neg,C.negT],['예금에 둔 1만원 (세금 뗀 뒤)',d,C.blue,C.blueT]];
    s+=T(40,40,PA.y0+'년 1만원이 '+PA.y1+'년에는 — '+PA.n+'년 동안',{s:20,w:800,c:C.ink2})+T(1096,40,'정기예금 금리 · 소비자물가 해마다 · 이자 원천징수 '+RT.tax+'% 뗌 · 단순 계산',{s:13,w:700,c:C.mute,a:'end'});
    L.forEach(function(l,i){var x=110+i*330,h=(l[1]-0.95)*560+50;s+='<g data-r="'+i+'">'+R(x,base-h,200,h,l[2],{rx:16,op:i?1:.7})+
      T(x+100,base-h-18,Math.round(l[1]*10000).toLocaleString()+'원',{s:30,w:900,c:l[3],a:'middle'})+T(x+100,base+34,l[0],{s:17,w:800,c:C.ink2,a:'middle'})+'</g>';});
    s+='<g data-r="3">'+R(110,base+56,860,48,c>d?C.negL:C.posL,{rx:12})+T(540,base+88,c>d?'통장 숫자는 늘었는데 — 살 수 있는 물건은 오히려 줄었어요':'세금 뗀 예금이 물가를 겨우 따라갔어요',{s:18,w:900,c:c>d?C.negT:C.posT,a:'middle'})+'</g>';
    put('paInfl',sv(1136,440,s));})();

  /* 종합과세 · 분리과세 · 비과세 — 계산대 세 줄 (구조 그림) */
  (function(){var L=[['종합과세','다 합쳐서 한 바구니에','근로 · 사업 · 임대 · 국민연금 + 기준을 넘은 연금 · 이자 — 많을수록 위 칸 세율 '+BASE.brk.v+'%',C.neg,C.negL,'계단을 올라가요'],
      ['분리과세','따로 떼어 정한 세율로 끝','이자 · 배당 '+BASE.intTax.v+'% 원천징수 · 사적연금은 기준을 넘으면 '+BASE.sep.v+'% 를 고를 수 있어요',C.warn,C.warnL,'그 자리에서 끝나요'],
      ['비과세','아예 계산대에 안 가요','요건을 지킨 연금보험의 보험차익 — 세금 0 · 다른 소득과 안 합쳐짐 · 건보료 소득에도 안 잡혀요 (요건 충족 시)',C.pos,C.posL,'바구니 밖이에요']],s='';
    s+=T(30,36,'같은 100만원이라도 — 어느 줄에 서느냐가 세금을 정해요',{s:20,w:800,c:C.ink2})+T(1106,36,'구조 그림 · 기준 금액은 그해 국세청 · 공단 값으로',{s:13,w:700,c:C.mute,a:'end'});
    L.forEach(function(l,i){var y=60+i*112;s+='<g data-r="'+(i+1)+'">'+R(30,y,1076,98,l[4],{rx:18,st:l[3],sw:3})+T(60,y+44,l[0],{s:30,w:900,c:l[3]})+T(60,y+76,l[1],{s:16,w:900,c:C.ink2})+
      T(300,y+44,l[5],{s:21,w:900,c:C.ink})+T(300,y+76,l[2],{s:15,w:700,c:C.sub})+'</g>';});
    put('paLanes',sv(1136,400,s));})();

  /* 노후의 집 — 바닥은 보장, 층은 연금, 지붕은 평생 (구조 그림) */
  (function(){var s='',x=230,w=680;
    s+='<g data-r="5"><path d="M'+(x-30)+',112 L'+(x+w/2)+',26 L'+(x+w+30)+',112 Z" fill="'+C.blueT+'"/>'+T(x+w/2,92,'지붕 · 평생 — 종신형으로 받는 몫',{s:19,w:900,c:'#fff',a:'middle'})+'</g>';
    var F=[['3층 · 개인연금','연금저축 · IRP (넣을 때 세액공제) + 비과세 변액연금 (키우는 몫 · 요건 충족 시)',C.blue,C.blueL,4],
      ['2층 · 퇴직연금','퇴직금은 한 번에 찾지 말고 연금으로',C.pos,C.posL,3],
      ['1층 · 국민연금','물가만큼 오르고 평생 — 바닥이에요',C.warn,C.warnL,2]];
    F.forEach(function(f,i){var y=120+i*68;s+='<g data-r="'+f[4]+'">'+R(x,y,w,60,f[3],{rx:10,st:f[2],sw:3})+T(x+20,y+38,f[0],{s:20,w:900,c:C.ink})+T(x+w-20,y+38,f[1],{s:14,w:800,c:C.sub,a:'end'})+'</g>';});
    s+='<g data-r="1">'+R(x-50,326,w+100,62,C.negL,{rx:12,st:C.neg,sw:3})+T(x+w/2,354,'바닥 · 보장 (실손 · 건강 · 간병) — 이게 없으면 연금이 병원비로 새요',{s:18,w:900,c:C.negT,a:'middle'})+
      T(x+w/2,378,'노후를 받치는 건 연금보다 먼저 보험이에요',{s:14,w:800,c:C.negT,a:'middle'})+'</g>';
    s+=T(1106,24,'구조 그림 · 층의 크기는 사람마다 달라요',{s:13,w:700,c:C.mute,a:'end'});
    put('paHouse',sv(1136,400,s));})();

  /* 반전 — 연금 씨의 본명 (구조 그림) */
  (function(){var s='';
    s+=R(60,60,330,250,C.blueL,{rx:26,st:C.blue,sw:4})+ICO('hourglass',225,140,96)+T(225,228,'연금 씨',{s:34,w:900,c:C.blueT,a:'middle'})+T(225,266,'「저는 매달 와요」',{s:17,w:800,c:C.sub,a:'middle'});
    s+='<g data-r="1"><path d="M410,185 L506,185" stroke="'+C.ink2+'" stroke-width="6"/><path d="M500,170 L526,185 L500,200 Z" fill="'+C.ink2+'"/>'+
      T(465,160,'가면을 벗으면',{s:16,w:900,c:C.ink2,a:'middle'})+'</g>';
    s+='<g data-r="2">'+R(540,40,540,290,C.posL,{rx:26,st:C.pos,sw:4})+ICO('shield',640,130,96)+T(700,120,'본명 · 보험',{s:38,w:900,c:C.posT})+T(700,156,'「오래 사는 위험」 을 대신 짊어지는 보험',{s:17,w:800,c:C.ink2})+
      T(580,218,'· 평생 연금 = 오래 살수록 받는 생존 보험',{s:17,w:800,c:C.ink2})+T(580,250,'· 비과세 그릇 = 보험이라서 갖는 자리 (요건 충족 시)',{s:17,w:800,c:C.ink2})+
      T(580,282,'· 먼저 떠나도 · 아파도 — 보험이 함께 지켜요',{s:17,w:800,c:C.ink2})+'</g>';
    s+='<g data-r="3">'+R(60,340,1020,50,C.ink,{rx:14})+T(570,373,'노후를 지키는 건 「연금」 이라는 이름이 아니라 — 「보험」 이라는 그릇이에요',{s:19,w:900,c:'#fff',a:'middle'})+'</g>';
    put('paMask',sv(1136,400,s));})();

  /* ═══ 「연금, 니가 가진 매력이 뭔데?」 크게 다시 — 큰 그림 (판 X1222 · 사장님 말씀 2026-12-26 「큰 거 뉴스 이미지 디자인 그래프 그리고 애니메이션 전부 다 넣어서 다시 만들어야 하지」)
     글씨까지 크게(24~44) 새로 그린 한 벌 · 숫자는 위 표(RT · NP · KU · PX · PA · PF) 그대로 읽고 덱에 옮겨 적지 않습니다 (CLAUDE.md 5번)
     모양만 설명하는 그림은 그림 안에 「설명용」 이라고 적습니다 (1번) · 지키는 자 scripts/check-pawhy.js */
  (function(){
    var W=1152,H=440,W2=760;function big(id,s){put(id,sv(W,H,s));}function half(id,s){put(id,sv(W2,H,s));}
    function fx(v,d){return (+v).toFixed(d==null?1:d);}
    function dash(x1,y1,x2,y2,c,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(w||3)+'" stroke-dasharray="10 8"/>';}
    function ln(x1,y1,x2,y2,c,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(w||2)+'"/>';}
    function key(x,y,c,t){return R(x,y-18,22,22,c,{rx:6})+T(x+32,y,t,{s:21,w:800,c:C.ink2});}

    /* 예금 씨 — 해마다 세금 뗀 예금 이자 vs 물가 (RT.yr · dep · cpi · tax) */
    (function(){var s='',n=RT.yr.length,x0=80,x1=1132,base=320,top=86,mx=6,bw=(x1-x0)/n;function Y(v){return base-(base-top)*v/mx;}
      s+=key(80,34,C.blue,'예금 이자 (세금 '+RT.tax+'% 뗀 뒤)')+key(470,34,C.neg,'물가가 오른 만큼')+T(1132,34,'빨간 칸 = 물가가 이긴 해',{s:20,w:800,c:C.negT,a:'end'});
      for(var v=0;v<=mx;v+=2)s+=ln(x0,Y(v),x1,Y(v),C.line,v?1.5:3)+T(x0-12,Y(v)+8,v+'%',{s:19,w:700,c:C.mute,a:'end'});
      RT.yr.forEach(function(y,i){var x=x0+i*bw,d=RT.dep[i]*(1-RT.tax/100),c=RT.cpi[i],r=d-c;
        if(r<0)s+=R(x+3,top-8,bw-6,base-top+8,C.negL,{rx:12});
        s+=R(x+bw*.16,Y(d),bw*.32,base-Y(d),C.blue,{rx:6})+R(x+bw*.52,Y(c),bw*.32,base-Y(c),C.neg,{rx:6})+
          T(x+bw/2,base+32,y+'',{s:20,w:800,c:C.ink2,a:'middle'})+T(x+bw/2,base+66,(r>=0?'+':'−')+fx(Math.abs(r),2),{s:22,w:900,c:r>=0?C.posT:C.negT,a:'middle'});});
      s+=T(x0-12,base+66,'남은 %p',{s:16,w:800,c:C.mute,a:'end'});
      big('paxDep',s);})();

    /* 주식 씨 — 펀드가 번 것 vs 투자자가 가져간 것 (PX.gap) */
    (function(){var g=PX.gap,s='',x0=360,sc=62;
      s+=T(40,48,'같은 펀드 · 같은 '+g.yrs+' · 한 해 평균',{s:24,w:800,c:C.sub});
      [['펀드가 번 것',g.fund,C.blue,C.blueT],['투자자가 가져간 것',g.inv,C.warn,'#B86E00']].forEach(function(r,i){var y=110+i*130;
        s+=T(x0-28,y+58,r[0],{s:30,w:900,c:C.ink,a:'end'})+R(x0,y+10,r[1]*sc,76,r[2],{rx:14})+T(x0+r[1]*sc+20,y+64,'연 '+r[1]+'%',{s:44,w:900,c:r[3]});});
      s+=R(x0,386,700,46,C.negL,{rx:12})+T(x0+350,417,'사람이 해마다 '+fx(g.fund-g.inv)+'%p 덜 가져갔어요 — 무서울 때 팔고, 오를 때 샀거든요',{s:22,w:900,c:C.negT,a:'middle'});
      big('paxGap',s);})();

    /* 부동산 씨 — 가계 자산 중 집 · 땅 vs 금융 (KU.real) */
    (function(){var s='',x0=210,w=880;
      [['한국',KU.real.kr],['미국',KU.real.us]].forEach(function(r,i){var y=70+i*170,a=w*r[1]/100;
        s+=T(x0-30,y+70,r[0],{s:40,w:900,c:C.ink,a:'end'})+R(x0,y+10,a,100,C.gray,{rx:16})+R(x0+a+6,y+10,w-a-6,100,i?C.warn:C.blue,{rx:16})+
          T(x0+24,y+72,'집 · 땅 '+r[1]+'%',{s:32,w:900,c:'#fff'})+T(x0+w-24,y+72,'금융 '+fx(100-r[1])+'%',{s:32,w:900,c:'#fff',a:'end'});});
      s+=T(x0+w/2,420,'집은 든든하지만 — 매달 생활비를 꺼내 주지는 않아요',{s:26,w:900,c:C.ink2,a:'middle'});
      big('paxAsset',s);})();

    /* 오래 사는 위험 — 꺼내 쓰는 통장 vs 평생 연금 (모양은 설명용 · 기대수명은 KU.life) */
    (function(){var s='',x0=90,x1=1110,base=340,X=function(a){return x0+(x1-x0)*(a-65)/35;},L=KU.life.kr,xl=X(L);
      s+=ln(x0,base,x1,base,C.ink2,3);for(var a=65;a<=100;a+=5)s+=T(X(a),base+38,a+'세',{s:22,w:800,c:C.sub,a:'middle'});
      s+='<path d="M'+X(65)+',70 C'+X(74)+',80 '+X(80)+',170 '+xl+','+base+'" fill="none" stroke="'+C.neg+'" stroke-width="9" stroke-linecap="round"/>';
      s+='<path d="M'+X(65)+',220 L'+X(100)+',220" fill="none" stroke="'+C.blue+'" stroke-width="10" stroke-linecap="round"/>';
      s+=dash(xl,40,xl,base,C.ink2,3)+'<circle cx="'+xl+'" cy="'+base+'" r="14" fill="'+C.neg+'"/>';
      s+=T(X(66),56,'모아 둔 돈을 꺼내 쓰면',{s:28,w:900,c:C.negT})+T(X(66),300,'↘ 통장이 먼저 끝나요',{s:26,w:900,c:C.negT});
      s+=T(X(100),202,'평생 연금 — 살아 있는 동안 매달',{s:28,w:900,c:C.blueT,a:'end'});
      s+=T(xl+16,70,'기대수명 '+L+'세 = 「평균」',{s:24,w:900,c:C.ink})+T(xl+16,100,'절반은 그보다 더 오래 살아요',{s:21,w:800,c:C.sub});
      s+=T(x1,428,'모양은 설명용 · 기대수명은 국가데이터처 생명표',{s:16,w:700,c:C.mute,a:'end'});
      big('paxLong',s);})();

    /* 병원비 — 노인 인구 비율 vs 진료비 비율 (RT.med) · 오림 옆 반폭 */
    (function(){var m=RT.med,sh=m.old/m.all*100,s='',x0=20,sc=11;
      [['65세 이상 사람 수 · 적용 인구 중',m.pop,'#8FA3BF','#4A5B78'],['65세 이상 병원비 · 전체 진료비 중',sh,C.neg,C.negT]].forEach(function(r,i){var y=20+i*140;
        s+=T(x0,y+30,r[0],{s:26,w:900,c:C.ink})+R(x0,y+50,r[1]*sc,76,r[2],{rx:14})+T(x0+r[1]*sc+18,y+108,fx(r[1])+'%',{s:50,w:900,c:r[3]});});
      s+=R(20,312,720,116,C.negL,{rx:18})+T(380,352,'한 사람이 1년에 쓴 진료비',{s:24,w:800,c:C.negT,a:'middle'})+
        T(380,402,'전체 '+m.pAll+'만 · 65세 이상 '+m.pOld+'만원',{s:32,w:900,c:C.negT,a:'middle'});
      half('paxMed',s);})();

    /* 물가 — 10년 전 1만원 (PA · RT) · 반폭 */
    (function(){var s='',base=310,c=PA.cpi,d=PA.dep,L=[[PA.y0+'년 1만원',1,C.gray,C.sub],['물가만큼 늘려면',c,C.neg,C.negT],['예금 (세금 뗀 뒤)',d,C.blue,C.blueT]];
      L.forEach(function(l,i){var x=30+i*245,h=(l[1]-0.95)*620+60;s+=R(x,base-h,210,h,l[2],{rx:18,op:i?1:.7})+
        T(x+105,base-h-20,Math.round(l[1]*10000).toLocaleString()+'원',{s:40,w:900,c:l[3],a:'middle'})+T(x+105,base+40,l[0],{s:24,w:800,c:C.ink2,a:'middle'});});
      s+=R(20,base+66,720,58,c>d?C.negL:C.posL,{rx:14})+T(380,base+104,c>d?'통장 숫자는 늘었는데 — 살 물건은 줄었어요':'세금 뗀 예금이 물가를 겨우 따라갔어요',{s:25,w:900,c:c>d?C.negT:C.posT,a:'middle'});
      half('paxInfl',s);})();

    /* 1억을 예금에 — 물가가 크게 오른 해 (RT 2022) · 반폭 */
    (function(){var i=RT.yr.indexOf(2022),dep=RT.dep[i],cpi=RT.cpi[i],a=Math.round(dep*100),b=Math.round(dep*100*(1-RT.tax/100)),c=Math.round(cpi*100),s='',x0=20,sc=0.86;
      s+=T(20,34,'2022년, 1억을 1년 맡겼다면',{s:27,w:900,c:C.ink2});
      [['붙은 이자 · 금리 '+dep+'%',a,C.blue2,C.blueT,''],['세금 '+RT.tax+'% 떼고',b,C.blue,C.blueT,' (−'+(a-b)+'만)'],['물가 '+cpi+'%를 따라잡으려면',c,C.neg,C.negT,' 필요']].forEach(function(r,k){var y=56+k*100;
        s+=T(x0,y+26,r[0],{s:22,w:800,c:C.sub})+R(x0,y+38,r[1]*sc,50,r[2],{rx:12})+T(x0+r[1]*sc+14,y+76,r[1]+'만원'+r[4],{s:30,w:900,c:r[3]});});
      s+=R(x0+b*sc,368,(c-b)*sc,58,'#fff',{rx:12,st:C.neg,sw:4})+T(x0+(b+c)/2*sc,407,'모자라요 '+(c-b)+'만원',{s:28,w:900,c:C.negT,a:'middle'});
      half('paxReal',s);})();

    /* 시간의 힘 — 한 해 평균의 흔들림 (모양은 설명용) */
    (function(){var s='',mid=210,Hs=[128,96,66,42],K=['1년','5년','10년','20년'];
      s+=dash(90,mid,1010,mid,C.blueT,4)+T(1024,mid-6,'평균',{s:22,w:900,c:C.blueT})+T(1024,mid+22,'근처',{s:22,w:900,c:C.blueT});
      K.forEach(function(k,i){var x=150+i*225,h=Hs[i];s+=R(x,mid-h,130,h*2,i?C.blueL:C.negL,{rx:20})+R(x+40,mid-h,50,h*2,i?C.blue:C.neg,{rx:14})+
        T(x+65,mid-h-14,'좋은 해',{s:19,w:800,c:C.posT,a:'middle'})+T(x+65,mid+h+30,'나쁜 해',{s:19,w:800,c:C.negT,a:'middle'})+T(x+65,412,k+' 둔 사람',{s:26,w:900,c:C.ink,a:'middle'});});
      s+=T(1132,30,'모양은 설명용 · 오래 둬도 손실은 날 수 있어요',{s:17,w:700,c:C.mute,a:'end'});
      big('paxTime',s);})();

    /* 매달 같은 돈 — 쌀 때 더 많이 (예시 숫자 · 설명용) */
    (function(){var s='',M=[['1월',1,10],['2월',0.5,20],['3월',1,10]],base=372;
      var px=function(i){return 230+i*345;},py=function(p){return 60+(1-p)*120;};
      s+='<path d="M'+px(0)+','+py(1)+' L'+px(1)+','+py(.5)+' L'+px(2)+','+py(1)+'" fill="none" stroke="'+C.neg+'" stroke-width="6"/>';
      M.forEach(function(m,i){var x=px(i);s+='<circle cx="'+x+'" cy="'+py(m[1])+'" r="12" fill="'+C.neg+'"/>'+T(x,py(m[1])-24,'1좌 '+(m[1]===1?'1만원':'5천원'),{s:24,w:900,c:C.negT,a:'middle'});
        for(var k=0;k<m[2];k++)s+=R(x-70,base-12-k*10.5,140,9,k%2?'#F5B700':'#FFC933',{rx:5});
        s+=T(x,base+40,m[0]+' 10만원 → '+m[2]+'좌',{s:26,w:900,c:C.ink,a:'middle'});});
      s+=T(1132,30,'예시 숫자 · 설명용',{s:17,w:700,c:C.mute,a:'end'});
      big('paxDca',s);})();

    /* 국민연금 — 받는 쪽(소득대체율)은 줄고 내는 쪽(보험료율)은 늘었어요 (NP.rr · NP.pr) */
    (function(){var s='',r=NP.rr,p=NP.pr,x0=70,x1=640,y=function(v){return 340-(v-30)*5.2;},X=function(yr){return x0+(x1-x0)*(yr-1988)/(2026-1988);};
      s+=T(x0,40,'받는 쪽 · 소득대체율',{s:26,w:900,c:C.blueT})+T(760,40,'내는 쪽 · 보험료율',{s:26,w:900,c:C.negT});
      var d='';r.forEach(function(q,i){d+=(i?' L':'M')+X(q.y)+','+y(q.v);});s+='<path d="'+d+'" fill="none" stroke="'+C.blue+'" stroke-width="7" stroke-linejoin="round"/>';
      r.forEach(function(q,i){var last=i===r.length-1;s+='<circle cx="'+X(q.y)+'" cy="'+y(q.v)+'" r="11" fill="'+(last?C.neg:C.blue)+'"/>'+T(X(q.y)+(i===r.length-2?-14:last?14:0),y(q.v)+(i===r.length-2?44:-22),q.v+'%',{s:i===0||last?38:28,w:900,c:last?C.negT:C.blueT,a:i===r.length-2?'end':last?'start':'middle'})+(i<2||last?T(X(q.y),380,q.y+'',{s:20,w:800,c:C.sub,a:last?'end':'middle'}):'');});
      var B=[['지금까지',p.from,C.gray],[p.y0+'년',p.first,C.blue2],['8년 뒤',p.to,C.neg]];
      B.forEach(function(b,i){var x=780+i*120,h=b[1]*20;s+=R(x,350-h,90,h,b[2],{rx:12})+T(x+45,350-h-16,b[1]+'%',{s:32,w:900,c:i===2?C.negT:C.ink2,a:'middle'})+T(x+45,384,b[0],{s:20,w:800,c:C.sub,a:'middle'});});
      s+=T(900,424,'해마다 '+p.step+'%p씩',{s:22,w:900,c:C.negT,a:'middle'});
      big('paxNpRate',s);})();

    /* 아이가 줄어요 — 합계출산율 (NP.tfr · RT.tfrAdd · RT.tfrQ) · 반폭 */
    (function(){var A=NP.tfr.concat(RT.tfrAdd).sort(function(a,b){return a.y-b.y;}),q=RT.tfrQ,s='',base=340,sc=210,n=A.length+1,bw=96,gap=(720-n*bw)/(n-1);
      var y1=base-sc;s+=dash(16,y1,744,y1,C.ink2,3)+T(20,y1-12,'1명',{s:24,w:900,c:C.ink2});
      A.forEach(function(a,i){var x=20+i*(bw+gap),h=a.v*sc;s+=R(x,base-h,bw,h,i?C.neg:C.gray,{rx:14})+T(x+bw/2,base-h-16,a.v.toFixed(2),{s:32,w:900,c:i?C.negT:C.ink2,a:'middle'})+T(x+bw/2,base+34,a.y+'',{s:24,w:800,c:C.sub,a:'middle'});});
      var x=20+A.length*(bw+gap),h=q.v*sc;s+=R(x,base-h,bw,h,'#fff',{rx:14,st:C.pos,sw:4})+T(x+bw/2,base-h-16,q.v.toFixed(2),{s:32,w:900,c:C.posT,a:'middle'})+T(x+bw/2,base+34,q.k.split(' ')[0],{s:22,w:800,c:C.sub,a:'middle'})+T(x+bw/2,base+62,q.k.split(' ')[1]+' · 잠정',{s:18,w:700,c:C.mute,a:'middle'});
      half('paxTfr',s);})();

    /* 기금이 바닥나는 해 — 누가 · 어떤 가정으로 (NP.fund · RT.npOut) · 반폭 */
    (function(){var F=NP.fund,A=[['개혁 전 · 5차 재정계산',F.outY,'보험료율 9% 그대로',true]].concat(RT.npOut.map(function(r){return [r[0],r[1],r[2],false];})),s='',x0=20,X=function(y){return x0+(y-2025)*8.4;};
      A.forEach(function(a,i){var yy=8+i*106;s+=T(x0,yy+28,a[0],{s:24,w:900,c:C.ink})+T(744,yy+28,a[2],{s:18,w:700,c:C.mute,a:'end'})+
        R(x0,yy+40,X(a[1])-x0,50,a[3]?C.gray:C.blue,{rx:12})+'<circle cx="'+X(a[1])+'" cy="'+(yy+65)+'" r="14" fill="'+C.neg+'"/>'+T(X(a[1])+22,yy+78,a[1]+'년',{s:36,w:900,c:a[3]?C.ink2:C.blueT});});
      half('paxNpOut',s);})();

    /* 기금이 비면 — 그해 걷어 그해 주는 방식 (구조 그림) */
    (function(){var s='';function man(x,y,c,old){return '<circle cx="'+x+'" cy="'+y+'" r="22" fill="'+c+'"/>'+R(x-26,y+28,52,70,c,{rx:20})+(old?ln(x+34,y+40,x+40,y+100,'#8A6A4A',6):'');}
      s+=R(276,20,600,64,C.negL,{rx:16})+T(576,62,'기금이 비면 → 그해 걷은 만큼만 줄 수 있어요',{s:28,w:900,c:C.negT,a:'middle'});
      for(var i=0;i<6;i++)s+=man(90+i*80,170,C.blue);
      s+=T(290,320,'일하는 세대 — 그해 보험료',{s:26,w:900,c:C.blueT,a:'middle'});
      s+='<path d="M600,210 L700,210" stroke="'+C.ink2+'" stroke-width="8"/><path d="M700,190 L740,210 L700,230 Z" fill="'+C.ink2+'"/>'+R(610,140,120,44,C.blueL,{rx:10})+T(670,170,'보험료',{s:22,w:900,c:C.blueT,a:'middle'});
      for(var j=0;j<4;j++)s+=man(800+j*86,170,'#B9A38A',true);
      s+=T(930,320,'받는 세대',{s:26,w:900,c:'#7A5E40',a:'middle'});
      s+=R(160,350,832,62,'#fff',{rx:14,st:C.neg,sw:3})+T(576,391,'아이가 줄면 — 일하는 사람 한 명이 짊어질 몫이 커져요',{s:26,w:900,c:C.negT,a:'middle'});
      big('paxPayGo',s);})();

    /* 세금은 꺼낼 때 — 소득마다 들어가는 바구니 (구조 그림) */
    (function(){var s='',K=[['이자',C.blue],['배당',C.blue],['사업',C.warn],['근로',C.blue],['연금',C.pos],['기타',C.blue]];
      K.forEach(function(k,i){var x=40+i*112;s+=R(x,30,100,80,k[1],{rx:14})+T(x+50,80,k[0],{s:28,w:900,c:'#fff',a:'middle'})+'<path d="M'+(x+50)+',112 L360,210" stroke="'+C.mute+'" stroke-width="3" fill="none"/>';});
      s+=R(110,210,500,110,C.ink,{rx:20})+T(360,258,'종합소득 — 한 바구니에',{s:32,w:900,c:'#fff',a:'middle'})+T(360,298,'합쳐서 누진세 '+BASE.brk.v+'%',{s:24,w:800,c:'#C8CCEA',a:'middle'});
      [['퇴직',760],['양도',900]].forEach(function(r){s+=R(r[1],30,120,80,'#E5E8EB',{rx:14})+T(r[1]+60,80,r[0],{s:28,w:900,c:C.sub,a:'middle'});});
      s+=T(890,140,'따로 · 바구니에 안 들어가요',{s:20,w:800,c:C.sub,a:'middle'});
      s+=R(690,200,420,124,C.posL,{rx:20,st:C.pos,sw:4})+T(900,250,'비과세 소득',{s:32,w:900,c:C.posT,a:'middle'})+T(900,292,'요건 충족 시 — 어느 바구니에도 안 잡혀요',{s:21,w:800,c:C.posT,a:'middle'});
      s+=T(576,400,'세금은 넣을 때가 아니라 — 꺼낼 때, 어느 바구니에 들어가느냐로 정해져요',{s:26,w:900,c:C.ink2,a:'middle'});
      big('paxKinds',s);})();

    /* 종합소득세 계단 (구간 금액은 그해 국세청 표 · 여기 안 적음) · 반폭 */
    (function(){var r=[6,15,24,35,38,40,42,45],s='',base=318;
      r.forEach(function(v,i){var x=20+i*92,h=40+i*30;s+=R(x,base-h,80,h,i<2?C.blue2:(i<4?C.blue:C.blueT),{rx:12})+T(x+40,base-h-14,v+'%',{s:28,w:900,c:C.blueT,a:'middle'})+T(x+40,base+30,(i+1)+'칸',{s:20,w:800,c:C.mute,a:'middle'});});
      s+=R(20,372,720,62,'#fff',{rx:16,st:C.line,sw:2})+T(40,412,'지방소득세 더하면 6.6~49.5%',{s:26,w:900,c:C.negT})+T(724,412,'구간 금액은 그해 국세청 표로',{s:19,w:800,c:C.blueT,a:'end'});
      half('paxStairs',s);})();

    /* 노후의 집 — 바닥은 보장, 층은 연금, 지붕은 평생 (구조 그림) */
    (function(){var s='',x=200,w=752;
      s+='<g data-r="5"><path d="M'+(x-36)+',104 L'+(x+w/2)+',14 L'+(x+w+36)+',104 Z" fill="'+C.blueT+'"/>'+T(x+w/2,86,'지붕 · 평생 — 종신형으로 받는 몫',{s:26,w:900,c:'#fff',a:'middle'})+'</g>';
      [['3층 · 개인연금','연금저축 · IRP + 비과세 변액연금(요건 충족 시)',C.blue,C.blueL,4],['2층 · 퇴직연금','퇴직금은 한 번에 찾지 말고 연금으로',C.pos,C.posL,3],['1층 · 국민연금','물가만큼 오르고 평생 — 바닥이에요',C.warn,C.warnL,2]].forEach(function(f,i){var y=112+i*78;
        s+='<g data-r="'+f[4]+'">'+R(x,y,w,70,f[3],{rx:12,st:f[2],sw:3})+T(x+24,y+45,f[0],{s:28,w:900,c:C.ink})+T(x+w-24,y+45,f[1],{s:20,w:800,c:C.sub,a:'end'})+'</g>';});
      s+='<g data-r="1">'+R(x-60,352,w+120,78,C.negL,{rx:14,st:C.neg,sw:4})+T(x+w/2,386,'바닥 · 보장 (실손 · 건강 · 간병)',{s:28,w:900,c:C.negT,a:'middle'})+T(x+w/2,418,'이게 없으면 연금이 병원비로 새요',{s:21,w:800,c:C.negT,a:'middle'})+'</g>';
      big('paxHouse',s);})();

    /* 나이 따라 — 변액 안 펀드 비율 (PF.glide · 예시) */
    (function(){var s='',G=PF.glide,x0=230,bw=150,gap=34,Hb=300,y0=50;
      [['주식',C.blue],['채권',C.pos],['단기 자금',C.gray]].forEach(function(l,j){s+=key(40,110+j*46,l[1],l[0]);});
      G.forEach(function(g,i){var x=x0+i*(bw+gap),y=y0;s+='<g data-r="'+(i<2?1:i<4?2:3)+'">';
        [[g[1],C.blue],[g[2],C.pos],[g[3],C.gray]].forEach(function(p){var h=Hb*p[0]/100;if(h>0){s+=R(x,y,bw,h-4,p[1],{rx:10})+(h>36?T(x+bw/2,y+h/2+10,p[0]+'%',{s:28,w:900,c:'#fff',a:'middle'}):'');}y+=h;});
        s+=T(x+bw/2,y0+Hb+38,g[0],{s:26,w:900,c:C.ink,a:'middle'})+'</g>';});
      s+=T(1132,428,'예시 · 성향과 상품의 펀드 목록에 따라 달라요',{s:17,w:700,c:C.mute,a:'end'});
      big('paxGlide',s);})();

    /* 소개팅 무대 — 조명 (꾸밈 그림) */
    put('paxSpot','<svg viewBox="0 0 1280 720" preserveAspectRatio="none"><defs><radialGradient id="paxsp" cx="50%" cy="0%" r="90%"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'+
      '<polygon class="beam" points="250,0 330,0 470,720 90,720" fill="url(#paxsp)"/><polygon class="beam b2" points="900,0 980,0 1200,720 700,720" fill="url(#paxsp)"/></svg>');
  })();
