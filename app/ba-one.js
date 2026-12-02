/* ══ 🎨 전 · 후 한 장에서 적기 (판 X675) ══════════════════════════════════
   사장님 말씀 (2026-12-02) —
     「보장분석 전후 너무 복잡해졌어, 왜 이러는건지 모르겟는데, <b>색깔 테마 구분해서</b>
      다시 정리해서 쉽게 사용할수 있도록해. <b>칸이 너무 세분화해서 나눠지고 있고</b>,
      간단하게 정리하고 <b>한장에서, 쉽게 보장분석 전후 입력할 수 있도록</b>해」

   ── 재어 보고 찾은 것 ───────────────────────────────────────────────────
   만들기 화면을 씨를 심어 띄워 재었습니다 (1440 · 390) —
     📜 한 장으로 다 보기   PC <b>7,352px</b>(8.2화면) · 폰 <b>17,439px</b>(20.7화면)
     걸음 ③ 「바꿀 것」 혼자  PC 6,392px · 칸 6개 · 단추 84개
     칸별 높이            ⑤ 표준 담보표 <b>3,585px(전체의 52%)</b> · ✏️ 담보 고치기 1,198px

   ★★ <b>전·후를 나란히 보는 곳과 적는 곳이 서로 달랐습니다.</b>
      ⑤ 표준 담보표는 전·후가 나란한 유일한 칸인데 <b>읽기만</b> 합니다(판 X629).
      금액은 ✏️ 담보 고치기에서 <b>한 계약씩 · 한 담보씩</b> 고칩니다 —
      그 칸의 보이는 입력칸은 <b>0개</b>라, 적으려면 계약을 고르고 판을 열어야 합니다.
      그래서 「세분화됐다」 고 느껴지는 것입니다. 사장님이 하고 싶은 일(전·후 적기)이
      <b>두 칸으로 갈려</b> 있었습니다.

   ── 이 칸이 하는 일 ─────────────────────────────────────────────────────
   담보 한 줄에 <b>지금 칸 · 바꾸면 칸</b>이 나란히 서고 <b>그 자리에서 칩니다</b>.
   위에서 어느 계약 · 어느 제안에 넣을지 한 번만 고르면 끝입니다.

   ★ <b>색으로 갈랐습니다</b> (사장님 말씀) — 🔵 지금은 회색 바탕, 🟢 바꾸면은 파란
     바탕. 차이는 늘면 초록 · 줄면 주황. 묶음은 STD 가 이미 들고 있는 그 빛깔(g.c)로
     왼쪽에 띠를 둡니다 — <b>색을 새로 만들지 않았습니다</b>.
   ★ <b>쓰는 자를 새로 만들지 않았습니다</b> (5번) — 이미 있는 <code>setCov</code> 하나를
     부릅니다. 금액을 읽는 글자(「3천」 · 「1억」)도 <code>covIn</code> 그대로입니다.
   ★ <b>담보 목록도 새로 적지 않았습니다</b> — <code>STD</code> 한 곳입니다.
   ★ <b>합계는 <code>calc()</code> 가 냅니다</b> — 표준표 · 보여주기와 같은 수입니다.
     ⚠ 칸의 수는 <b>고른 그 계약</b>의 값이고 아래 합계는 <b>모두 합친</b> 값이라
       서로 다를 수 있습니다. 그래서 머리글에 <b>어느 쪽인지 적습니다</b> — 「이 계약」 ·
       「모두 합쳐」. 안 적으면 한 화면이 같은 물음에 두 답을 합니다 (0-1번).
   ★ <b>✋ 손으로 고친 값이 있으면 말합니다</b> (1번) — <code>calc</code> 는 S.man 을
     계약보다 <b>위에</b> 둡니다. 그 담보는 칸에 쳐도 합계가 안 움직이므로, 그 줄에
     ✋ 를 달고 되돌리는 길을 줍니다. 모르고 계시면 「왜 안 바뀌지」 가 됩니다.
   ★ <b>아무것도 지우지 않았습니다</b> (6번) — ⑤ 표준 담보표 · ✏️ 담보 고치기는
     그대로 있습니다. 표준표는 걸음 ③ 에서 <b>접힌 채로</b> 서고(3,585px → 한 줄)
     단추로 폅니다. 「📜 한 장으로 다 보기」 에서는 <b>예전처럼 펴져</b> 있습니다.
   ★ <b>값이 없으면 지어내지 않습니다</b> (1번) — 빈 칸은 빈 칸으로 두고, 기존 보험이
     한 건도 없으면 「+ 손으로 적기」 로 보냅니다(이미 있는 addPol).
   ⛔ <b>고객에게 보여주기는 한 줄도 건드리지 않았습니다.</b>

   이름은 전부 bz* · CSS 는 #bzCard 안에만.                                */

/* 담은 것 — 어느 계약/제안에 넣나 · 빈 담보를 펴 두나 */
function bzS(){
  if(!S.bz||typeof S.bz!=='object')S.bz={};
  if(!S.bz.open||typeof S.bz.open!=='object')S.bz.open={};
  return S.bz;
}
/* 🔵 지금 쪽에 쓸 수 있는 계약 — 기존 보험 전부. 해지도 둡니다(지금은 들고 계신 것이라) */
function bzListB(){
  var L=[];
  (S.before||[]).forEach(function(p,i){ L.push({sd:'before',i:i,field:'cov',p:p}); });
  return L;
}
/* 🟢 바꾸면 쪽 — 새 제안(cov) + <b>배서</b> 계약의 바꾼 뒤(cov2).
   배서는 한 계약이 전·후 양쪽에 서는 것이 맞습니다 — 같은 계약을 고쳐 쓰는 것이니까요. */
function bzListA(){
  var L=[];
  /* ★ <b>새 제안을 먼저</b> 둡니다 — 기본으로 잡히는 것이 「바꿀 것」 이어야 합니다.
     배서는 그 뒤에 둡니다(같은 계약을 고쳐 쓰는 경우라 전·후 양쪽에 섭니다). */
  (S.after||[]).forEach(function(p,i){ L.push({sd:'after',i:i,field:'cov',p:p}); });
  (S.before||[]).forEach(function(p,i){ if((p.act||'keep')==='endo')L.push({sd:'before',i:i,field:'cov2',p:p}); });
  return L;
}
function bzKey(x){ return x?(x.sd+':'+x.i+':'+x.field):''; }
function bzNm(x){
  if(!x)return '';
  var n=x.p.nm||(x.sd==='before'?('계약 '+(x.i+1)):('새 제안 '+(x.i+1)));
  var co=x.p.co?(x.p.co+' '):'';
  var act=(x.sd==='after')?'새로':({keep:'유지',endo:(x.field==='cov2'?'배서 후':'배서 전'),cancel:'해지'}[x.p.act||'keep']||'');
  return co+n+(act?(' ('+act+')'):'');
}
/* 고른 것 — 없으면 맨 앞. 담아 둔 것이 사라졌으면 맨 앞으로 되돌립니다 */
function bzCur(side){
  var L=(side==='b')?bzListB():bzListA(), s=bzS(), want=(side==='b')?s.b:s.a, j;
  for(j=0;j<L.length;j++)if(bzKey(L[j])===want)return L[j];
  return L[0]||null;
}
function bzPick(side,v){ var s=bzS(); if(side==='b')s.b=v; else s.a=v; save(); bzPaint(); }
/* 그 계약의 담보 가방 — 없으면 만들지 않고 빈 것을 돌려줍니다(읽기 전용으로 씁니다) */
function bzBag(x){ return (x&&x.p&&x.p[x.field])?x.p[x.field]:{}; }
function bzVal(side,k){ var x=bzCur(side); return x?(bzBag(x)[k]||''):''; }
/* ✋ 손으로 고친 값이 있나 — calc 가 계약보다 위에 두는 그 값입니다 */
function bzMan(side,k){
  var m=(S.man&&S.man[side==='b'?'b':'a'])||{};
  return m.hasOwnProperty(k)?m[k]:null;
}
/* 적기 — <b>쓰는 자는 setCov 하나</b>입니다 (5번) */
function bzSet(side,k,v){
  var x=bzCur(side);
  if(!x)return;
  setCov(x.sd,x.i,x.field,k,v);
  bzPaint();
}
function bzOpen(mid){ var s=bzS(); s.open[mid]=!s.open[mid]; save(); bzPaint(); }
/* 다른 계약에 값이 있는 줄까지 보기 — <b>접은 것을 펴는 단추</b>입니다 (6번) */
function bzAll(on){ var s=bzS(); s.all=!!on; save(); bzPaint(); }
function bzAllOpen(on){ var s=bzS(); STD.forEach(function(g){ s.open[g.mid]=!!on; }); save(); bzPaint(); }

/* 한 줄을 세울까 — 기본은 <b>고른 두 계약에 값이 있는 줄</b>뿐입니다.
   ⚠ 처음에는 「합계에 값이 있으면」 으로 세웠는데, 계약이 넷이면 34줄이 서서 이 칸만
     PC 2,709px · 폰 3,380px 이 됐습니다 — <b>짧게 하려고 만든 칸이 길어졌습니다</b>.
     사장님이 하는 일은 <b>고른 그 계약에 적는 것</b>이라, 그 줄만 세우고 나머지는 단추로
     꺼냅니다 (6번 — 감추는 것이 아니라 접는 것).
   ⚠ 「채워야 할 빈 곳」 을 여기 세워 봤다가 걷었습니다 — 그 안내는 바로 아래
     <b>✏️ 담보 고치기</b> 의 「🕳 아직 비어 있는 곳」 이 이미 하는 일입니다. 두 곳이 같은 것을
     세우면 수가 갈리고, 재어 보니 줄이 34 → <b>36</b> 으로 <b>늘었습니다</b> (5번). */
function bzHas(k,C){
  if(bzVal('b',k)!==''||bzVal('a',k)!=='')return true;
  if(!bzS().all)return false;
  return (C.b[k]!==undefined&&C.b[k]!==null)||(C.a[k]!==undefined&&C.a[k]!==null);
}
function bzCell(side,k){
  var v=bzVal(side,k), mn=bzMan(side,k);
  return '<input class="bz-in '+(side==='b'?'b':'a')+'" inputmode="decimal" '+
    'value="'+esc(String(v))+'" placeholder="—" '+
    'aria-label="'+esc(bzLab(k))+' '+(side==='b'?'지금':'바꾸면')+'" '+
    'onchange="bzSet(\''+side+'\',\''+k+'\',this.value)">'+
    (mn!==null&&mn!==''?'<span class="bz-man" title="손으로 고친 값이 합계에 쓰입니다">✋</span>':'');
}
function bzLab(k){ return (typeof beNm==='function')?beNm(k):((typeof SNAME!=='undefined'&&SNAME[k])||k); }
function bzUnit(k){ return (typeof UNIT_LB!=='undefined')?(UNIT_LB[(typeof UNIT!=='undefined'&&UNIT[k])||'L']||''):''; }

function bzBody(){
  var C=calc(), s=bzS(), xb=bzCur('b'), xa=bzCur('a'), h='';
  var nHid=0, nRow=0, nMan=0, nOther=0;
  STD.forEach(function(g){
    var all=g.rows, open=!!s.open[g.mid], rows=[], hid=0;
    all.forEach(function(r){
      if(open||bzHas(r.k,C))rows.push(r);
      else{ hid++;
        /* 다른 계약에는 값이 있는 줄 — 몇 줄인지 말해 줍니다 (1번: 없는 것이 아니라 접은 것) */
        if((C.b[r.k]!=null)||(C.a[r.k]!=null))nOther++; }
    });
    nHid+=hid;
    if(!rows.length)return;
    h+='<div class="bz-g" style="border-left-color:'+g.c+'">'+
       '<div class="bz-gh"><span class="dot" style="background:'+g.c+'"></span>'+
       g.ic+' '+esc(g.mid)+'<span class="bz-gn">'+rows.length+'줄'+(hid?' · 빈 '+hid:'')+'</span>'+
       (hid?'<button type="button" class="bz-mini" onclick="bzOpen(\''+esc(g.mid)+'\')">빈 담보 '+hid+'개도 ▾</button>':
            (open&&all.length>rows.length-hid?'':(open?'<button type="button" class="bz-mini" onclick="bzOpen(\''+esc(g.mid)+'\')">접기 ▴</button>':'')))+
       '</div><table class="bz-t"><tr><th class="nm">보장</th><th class="b">🔵 지금</th><th class="a">🟢 바꾸면</th><th class="d">차이</th></tr>';
    rows.forEach(function(r){
      nRow++;
      var vb=num(bzVal('b',r.k)), va=num(bzVal('a',r.k));
      var d=(vb===null&&va===null)?null:((va||0)-(vb||0));
      var cls=(d===null||d===0)?'':(d>0?'up':'dn');
      if(bzMan('b',r.k)!==null||bzMan('a',r.k)!==null)nMan++;
      h+='<tr><td class="nm">'+esc(bzLab(r.k))+'<small>'+esc(bzUnit(r.k))+'</small></td>'+
         '<td class="b">'+bzCell('b',r.k)+'</td>'+
         '<td class="a">'+bzCell('a',r.k)+'</td>'+
         '<td class="d '+cls+'">'+(d===null||d===0?'':(d>0?'+':'')+man(d))+'</td></tr>';
    });
    h+='</table></div>';
  });
  if(!nRow)h='<div class="bz-none">적힌 담보가 없습니다 — <b>「빈 담보도 보기」</b> 를 누르거나, 위 ② 칸에서 <b>KB 보장분석 PDF</b> 를 올리세요.</div>';
  /* 아래 한 줄 — <b>모두 합친</b> 수. 위 칸의 수(고른 계약 하나)와 다를 수 있어 그렇게 적습니다 (0-1번) */
  var sb=0,sa=0,k;
  for(k in C.b)if(C.b[k]!=null&&(typeof UNIT==='undefined'||UNIT[k]==='L'||!UNIT[k]))sb+=C.b[k];
  for(k in C.a)if(C.a[k]!=null&&(typeof UNIT==='undefined'||UNIT[k]==='L'||!UNIT[k]))sa+=C.a[k];
  h+='<div class="bz-sum">모두 합쳐 — 지금 <b class="b">'+won(sb)+'</b> → 바꾸면 <b class="a">'+won(sa)+'</b>'+
     '<em class="'+(sa>sb?'up':(sa<sb?'dn':''))+'">'+(sa>sb?'+':'')+won(sa-sb)+'</em>'+
     '<small>목돈 담보만 더한 수입니다 — 하루 · 매달 · 한도는 묶음마다 따로 봅니다</small></div>';
  if(nMan)h+='<div class="bz-mnote">✋ 가 붙은 '+nMan+'줄은 <b>손으로 고친 값</b>이 합계에 쓰입니다 — 칸에 쳐도 합계가 안 움직입니다. '+
     '<button type="button" class="bz-mini" onclick="manClear()">손으로 고친 것 되돌리기</button></div>';
  if(nHid)h+='<div class="bz-hid">접어 둔 줄 '+nHid+'개'+
     (nOther?(' — 그중 <b>'+nOther+'개</b>는 <b>다른 계약</b>에 값이 있습니다'):'')+
     ' <button type="button" class="bz-mini" onclick="bzAll('+(s.all?0:1)+')">'+(s.all?'고른 계약만 ▴':'다른 계약 것도 보기 ▾')+'</button>'+
     '<button type="button" class="bz-mini" onclick="bzAllOpen(1)">빈 담보까지 전부 ▾</button></div>';
  return h;
}
function bzHtml(){
  if(typeof STD==='undefined'||typeof calc!=='function')return '';
  /* ⚠ 「📜 한 장으로 다 보기」(걸음 0 · 인쇄 · 옛 점검)에서는 <b>이 칸을 안 세웁니다.</b>
     그쪽은 「예전처럼 한 화면에 전부」 라서 ⑤ 표준표(전·후 나란히)와 ✏️ 담보 고치기가
     <b>다 펴져</b> 있습니다 — 거기에 이 칸을 또 세우면 같은 전·후가 세 번 서고, 재어 보니
     그 화면이 8,938 → <b>11,125px</b> 로 늘어 check-baeasy 의 선(9,000px)을 넘었습니다.
     이 칸은 걸음 ③ 을 짧게 하려고 만든 <b>지름길</b>입니다 (5번 · 1번). */
  if(typeof bsStep==='function'&&bsStep()===0)return '';
  bzCss();
  var LB=bzListB(), LA=bzListA(), xb=bzCur('b'), xa=bzCur('a');
  var sel=function(side,L,cur){
    if(!L.length)return '<span class="bz-no">없습니다 '+
      '<button type="button" class="bz-mini" onclick="addPol(\''+(side==='b'?'before':'after')+'\')">+ 손으로 적기</button></span>';
    return '<select class="bz-sel '+side+'" aria-label="'+(side==='b'?'지금 보험 고르기':'바꿀 제안 고르기')+'" '+
      'onchange="bzPick(\''+side+'\',this.value)">'+
      L.map(function(x){ return '<option value="'+esc(bzKey(x))+'"'+(bzKey(x)===bzKey(cur)?' selected':'')+'>'+esc(bzNm(x))+'</option>'; }).join('')+
      '</select>';
  };
  return '<div class="card" id="bzCard"><h2><span class="n">★</span>전 · 후 한 장에서 적기'+
    '<span class="r"><button class="mini" onclick="bzAll(1)">다른 계약 것도</button>'+
    '<button class="mini" onclick="bzAllOpen(1)">빈 담보까지 전부</button>'+
    '<button class="mini" onclick="bzAll(0);bzAllOpen(0)">고른 계약만</button></span></h2>'+
    '<p>담보 한 줄에서 <b>지금</b>과 <b>바꾸면</b>을 나란히 칩니다. 「3천」 · 「1억」 · 「3만원」 처럼 말하듯 쳐도 됩니다. '+
    '아래 칸의 수는 <b>고른 그 계약</b>의 값이고, 맨 아래 한 줄은 <b>모두 합친</b> 수입니다. '+
    '유지 계약에 치면 <b>PDF 에서 읽은 값을 고치는 것</b>입니다.</p>'+
    '<div class="bz-who">'+
      '<label class="bz-w b"><span>🔵 지금</span>'+sel('b',LB,xb)+'</label>'+
      '<label class="bz-w a"><span>🟢 바꾸면</span>'+sel('a',LA,xa)+'</label>'+
    '</div>'+
    '<div id="bzBox">'+bzBody()+'</div></div>';
}
function bzPaint(){
  var e=document.getElementById('bzBox');
  if(e)e.innerHTML=bzBody();
  /* 표준표 · 곁칸도 같은 수를 말해야 합니다 — 셈하는 자는 calc 하나입니다 (5번) */
  try{ if(typeof stOnly==='function')stOnly(); }catch(e2){}
  try{ if(typeof beGuidePut==='function')beGuidePut(); }catch(e3){}
}
function bzCss(){
  if(document.getElementById('bzCss'))return;
  var st=document.createElement('style');st.id='bzCss';
  st.textContent=
   /* 🎨 색으로 갈랐습니다 — 🔵 지금은 회색, 🟢 바꾸면은 파랑. 빛깔은 ba.html 토큰 그대로 */
   '#bzCard{--bz-b:#F2F4F6;--bz-bk:#4E5968;--bz-a:#EEF2FB;--bz-ak:#2A5BD7}'+
   '#bzCard .bz-who{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 4px}'+
   '#bzCard .bz-w{flex:1 1 220px;min-width:0;display:flex;align-items:center;gap:8px;'+
     'padding:9px 11px;border-radius:12px;border:1px solid var(--ln)}'+
   '#bzCard .bz-w.b{background:var(--bz-b)}#bzCard .bz-w.a{background:var(--bz-a)}'+
   '#bzCard .bz-w>span{flex:none;font-size:13px;font-weight:800}'+
   '#bzCard .bz-w.b>span{color:var(--bz-bk)}#bzCard .bz-w.a>span{color:var(--bz-ak)}'+
   '#bzCard .bz-sel{flex:1 1 auto;min-width:0;min-height:44px;font-family:inherit;font-size:14px;'+
     'border:1px solid var(--ln);border-radius:9px;background:#fff;padding:0 8px}'+
   '#bzCard .bz-no{font-size:13px;color:var(--gy);display:flex;align-items:center;gap:7px;flex-wrap:wrap}'+
   '#bzCard .bz-g{border-left:4px solid var(--ln);padding-left:10px;margin:12px 0}'+
   '#bzCard .bz-gh{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:800;padding:2px 0 6px;flex-wrap:wrap}'+
   '#bzCard .bz-gh .dot{width:9px;height:9px;border-radius:5px;flex:none}'+
   '#bzCard .bz-gn{font-size:13px;font-weight:700;color:var(--gy)}'+
   '#bzCard .bz-mini{min-height:44px;padding:0 11px;border:1px solid var(--ln);background:#fff;'+
     'border-radius:9px;font-family:inherit;font-size:13px;font-weight:700;color:var(--gyd);cursor:pointer}'+
   '#bzCard .bz-t{width:100%;border-collapse:collapse;table-layout:fixed}'+
   '#bzCard .bz-t th{font-size:13px;font-weight:800;text-align:left;padding:5px 6px;color:var(--gy);'+
     'border-bottom:1px solid var(--ln)}'+
   '#bzCard .bz-t th.b,#bzCard .bz-t td.b{background:var(--bz-b)}'+
   '#bzCard .bz-t th.a,#bzCard .bz-t td.a{background:var(--bz-a)}'+
   '#bzCard .bz-t th.b{color:var(--bz-bk)}#bzCard .bz-t th.a{color:var(--bz-ak)}'+
   '#bzCard .bz-t th.nm{width:42%}#bzCard .bz-t th.b,#bzCard .bz-t th.a{width:19%}'+
   '#bzCard .bz-t th.d{width:20%;text-align:right}'+
   '#bzCard .bz-t td{padding:3px 6px;border-bottom:1px solid var(--ln);font-size:13px;vertical-align:middle}'+
   '#bzCard .bz-t td.nm{font-weight:700;color:var(--nv);word-break:keep-all}'+
   '#bzCard .bz-t td.nm small{display:block;font-size:13px;font-weight:600;color:var(--gy)}'+
   '#bzCard .bz-t td.d{text-align:right;font-weight:800;font-variant-numeric:tabular-nums;color:var(--gy)}'+
   '#bzCard .bz-t td.d.up{color:var(--gr)}#bzCard .bz-t td.d.dn{color:var(--or)}'+
   /* 손가락이 닿게 40px — 폰에서 칸이 좁아도 숫자가 오른쪽에 붙습니다 */
   '#bzCard .bz-in{width:100%;min-height:44px;box-sizing:border-box;text-align:right;'+
     'font-family:inherit;font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;'+
     'border:1px solid var(--ln);border-radius:8px;background:#fff;padding:0 7px}'+
   '#bzCard .bz-in.b:focus{outline:2px solid var(--bz-bk);outline-offset:-1px}'+
   '#bzCard .bz-in.a:focus{outline:2px solid var(--bz-ak);outline-offset:-1px}'+
   '#bzCard .bz-man{margin-left:3px;font-size:13px}'+
   '#bzCard .bz-sum{margin-top:12px;padding:11px 12px;border-radius:12px;background:var(--bz-a);'+
     'font-size:14px;font-weight:700;color:var(--nv)}'+
   '#bzCard .bz-sum b.b{color:var(--bz-bk)}#bzCard .bz-sum b.a{color:var(--bz-ak)}'+
   '#bzCard .bz-sum em{font-style:normal;font-weight:800;margin-left:7px}'+
   '#bzCard .bz-sum em.up{color:var(--gr)}#bzCard .bz-sum em.dn{color:var(--or)}'+
   '#bzCard .bz-sum small{display:block;margin-top:5px;font-size:13px;font-weight:600;color:var(--gy)}'+
   '#bzCard .bz-mnote,#bzCard .bz-hid,#bzCard .bz-none{margin-top:10px;font-size:13px;line-height:1.7;color:var(--gyd);display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
   '#bzCard .bz-mnote{background:var(--or2);border-radius:10px;padding:9px 11px}'+
   /* ⚠ 폰에서 12px 로 줄이고 있었습니다 — 이 앱의 바닥은 <b>글씨 13px · 손가락 44px</b>
        입니다(판 X241 · check-bafit). 폭만 줄이고 <b>글씨는 안 줄입니다</b>. */
   '@media (max-width:520px){#bzCard .bz-t th.nm{width:33%}#bzCard .bz-t th.b,#bzCard .bz-t th.a{width:23%}'+
     '#bzCard .bz-t th.d{width:21%}#bzCard .bz-t td{padding:3px 4px}'+
     '#bzCard .bz-t td.nm{font-size:13px;line-height:1.35}#bzCard .bz-in{font-size:13px;padding:0 5px}}'+
   '@media print{#bzCard .bz-in{border:0;background:transparent;padding:0}#bzCard .bz-mini{display:none}}';
  document.head.appendChild(st);
}
