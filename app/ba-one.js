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

   이름은 전부 bpr* · CSS 는 #bprCard 안에만.

   ⚠⚠ <b>처음에 bz* 로 지었다가 남의 집 이름을 덮었습니다.</b> app/ba-brainq.js
      (판 X630 · 🧠 두뇌 쉬운판)가 <b>이미 bz* 를 68곳</b> 쓰고 있었습니다 —
      제 <code>bzNm</code> · <code>bzSet</code> 이 그 집 것을 덮어 check-babrainq 가
      <b>「Cannot read properties of undefined (reading 'nm')」</b> 로 터졌습니다.
      옷도 <code>.bz-a</code> · <code>.bz-b</code> · <code>.bz-g</code> 가 겹쳤습니다.
      ★ <b>자가 잡아 주었습니다.</b> 그래서 접두사를 세어 보고(ba 78 · bz 68 · be 48 ·
        bk 18 · bs 11 · br 8 · bp 8 …) <b>함수도 옷도 CSS 변수도 0곳</b>인 bpr* 로 옮겼습니다.
      ★ <b>접두사는 짓기 전에 세어 봅니다</b>(CLAUDE.md 11 — 「새 함수는 자기 접두사로」).
        파일 이름도 같습니다 — 같은 날 check-baone.js 로 있던 점검을 덮었습니다 (8번).                                */

/* 담은 것 — 어느 계약/제안에 넣나 · 빈 담보를 펴 두나 */
function bprS(){
  if(!S.bz||typeof S.bz!=='object')S.bz={};
  if(!S.bz.open||typeof S.bz.open!=='object')S.bz.open={};
  return S.bz;
}
/* 🔵 지금 쪽에 쓸 수 있는 계약 — 기존 보험 전부. 해지도 둡니다(지금은 들고 계신 것이라) */
function bprListB(){
  var L=[];
  (S.before||[]).forEach(function(p,i){ L.push({sd:'before',i:i,field:'cov',p:p}); });
  return L;
}
/* 🟢 바꾸면 쪽 — 새 제안(cov) + <b>배서</b> 계약의 바꾼 뒤(cov2).
   배서는 한 계약이 전·후 양쪽에 서는 것이 맞습니다 — 같은 계약을 고쳐 쓰는 것이니까요. */
function bprListA(){
  var L=[];
  /* ★ <b>새 제안을 먼저</b> 둡니다 — 기본으로 잡히는 것이 「바꿀 것」 이어야 합니다.
     배서는 그 뒤에 둡니다(같은 계약을 고쳐 쓰는 경우라 전·후 양쪽에 섭니다). */
  (S.after||[]).forEach(function(p,i){ L.push({sd:'after',i:i,field:'cov',p:p}); });
  (S.before||[]).forEach(function(p,i){ if((p.act||'keep')==='endo')L.push({sd:'before',i:i,field:'cov2',p:p}); });
  return L;
}
function bprKey(x){ return x?(x.sd+':'+x.i+':'+x.field):''; }
function bprNm(x){
  if(!x)return '';
  var n=x.p.nm||(x.sd==='before'?('계약 '+(x.i+1)):('새 제안 '+(x.i+1)));
  var co=x.p.co?(x.p.co+' '):'';
  var act=(x.sd==='after')?'새로':({keep:'유지',endo:(x.field==='cov2'?'배서 후':'배서 전'),cancel:'해지'}[x.p.act||'keep']||'');
  return co+n+(act?(' ('+act+')'):'');
}
/* 고른 것 — 없으면 맨 앞. 담아 둔 것이 사라졌으면 맨 앞으로 되돌립니다 */
function bprCur(side){
  var L=(side==='b')?bprListB():bprListA(), s=bprS(), want=(side==='b')?s.b:s.a, j;
  for(j=0;j<L.length;j++)if(bprKey(L[j])===want)return L[j];
  return L[0]||null;
}
function bprPick(side,v){ var s=bprS(); if(side==='b')s.b=v; else s.a=v; save(); bprPaint(); }
/* 그 계약의 담보 가방 — 없으면 만들지 않고 빈 것을 돌려줍니다(읽기 전용으로 씁니다) */
function bprBag(x){ return (x&&x.p&&x.p[x.field])?x.p[x.field]:{}; }
function bprVal(side,k){ var x=bprCur(side); return x?(bprBag(x)[k]||''):''; }
/* ✋ 손으로 고친 값이 있나 — calc 가 계약보다 위에 두는 그 값입니다 */
function bprMan(side,k){
  var m=(S.man&&S.man[side==='b'?'b':'a'])||{};
  return m.hasOwnProperty(k)?m[k]:null;
}
/* 적기 — <b>쓰는 자는 setCov 하나</b>입니다 (5번) */
function bprSet(side,k,v){
  var x=bprCur(side);
  if(!x)return;
  setCov(x.sd,x.i,x.field,k,v);
  bprPaint();
}
function bprOpen(mid){ var s=bprS(); s.open[mid]=!s.open[mid]; save(); bprPaint(); }
/* 다른 계약에 값이 있는 줄까지 보기 — <b>접은 것을 펴는 단추</b>입니다 (6번) */
function bprAll(on){ var s=bprS(); s.all=!!on; save(); bprPaint(); }
function bprAllOpen(on){ var s=bprS(); STD.forEach(function(g){ s.open[g.mid]=!!on; }); save(); bprPaint(); }

/* 한 줄을 세울까 — 기본은 <b>고른 두 계약에 값이 있는 줄</b>뿐입니다.
   ⚠ 처음에는 「합계에 값이 있으면」 으로 세웠는데, 계약이 넷이면 34줄이 서서 이 칸만
     PC 2,709px · 폰 3,380px 이 됐습니다 — <b>짧게 하려고 만든 칸이 길어졌습니다</b>.
     사장님이 하는 일은 <b>고른 그 계약에 적는 것</b>이라, 그 줄만 세우고 나머지는 단추로
     꺼냅니다 (6번 — 감추는 것이 아니라 접는 것).
   ⚠ 「채워야 할 빈 곳」 을 여기 세워 봤다가 걷었습니다 — 그 안내는 바로 아래
     <b>✏️ 담보 고치기</b> 의 「🕳 아직 비어 있는 곳」 이 이미 하는 일입니다. 두 곳이 같은 것을
     세우면 수가 갈리고, 재어 보니 줄이 34 → <b>36</b> 으로 <b>늘었습니다</b> (5번). */
function bprHas(k,C){
  if(bprVal('b',k)!==''||bprVal('a',k)!=='')return true;
  if(!bprS().all)return false;
  return (C.b[k]!==undefined&&C.b[k]!==null)||(C.a[k]!==undefined&&C.a[k]!==null);
}
function bprCell(side,k){
  var v=bprVal(side,k), mn=bprMan(side,k);
  return '<input class="bpr-in '+(side==='b'?'b':'a')+'" inputmode="decimal" '+
    'value="'+esc(String(v))+'" placeholder="—" '+
    'aria-label="'+esc(bprLab(k))+' '+(side==='b'?'지금':'바꾸면')+'" '+
    'onchange="bprSet(\''+side+'\',\''+k+'\',this.value)">'+
    (mn!==null&&mn!==''?'<span class="bpr-man" title="손으로 고친 값이 합계에 쓰입니다">✋</span>':'');
}
function bprLab(k){ return (typeof beNm==='function')?beNm(k):((typeof SNAME!=='undefined'&&SNAME[k])||k); }
function bprUnit(k){ return (typeof UNIT_LB!=='undefined')?(UNIT_LB[(typeof UNIT!=='undefined'&&UNIT[k])||'L']||''):''; }

function bprBody(){
  var C=calc(), s=bprS(), xb=bprCur('b'), xa=bprCur('a'), h='';
  var nHid=0, nRow=0, nMan=0, nOther=0;
  STD.forEach(function(g){
    var all=g.rows, open=!!s.open[g.mid], rows=[], hid=0;
    all.forEach(function(r){
      if(open||bprHas(r.k,C))rows.push(r);
      else{ hid++;
        /* 다른 계약에는 값이 있는 줄 — 몇 줄인지 말해 줍니다 (1번: 없는 것이 아니라 접은 것) */
        if((C.b[r.k]!=null)||(C.a[r.k]!=null))nOther++; }
    });
    nHid+=hid;
    if(!rows.length)return;
    h+='<div class="bpr-g" style="border-left-color:'+g.c+'">'+
       '<div class="bpr-gh"><span class="dot" style="background:'+g.c+'"></span>'+
       g.ic+' '+esc(g.mid)+'<span class="bpr-gn">'+rows.length+'줄'+(hid?' · 빈 '+hid:'')+'</span>'+
       (hid?'<button type="button" class="bpr-mini" onclick="bprOpen(\''+esc(g.mid)+'\')">빈 담보 '+hid+'개도 ▾</button>':
            (open&&all.length>rows.length-hid?'':(open?'<button type="button" class="bpr-mini" onclick="bprOpen(\''+esc(g.mid)+'\')">접기 ▴</button>':'')))+
       '</div><table class="bpr-t"><tr><th class="nm">보장</th><th class="b">🔵 지금</th><th class="a">🟢 바꾸면</th><th class="d">차이</th></tr>';
    rows.forEach(function(r){
      nRow++;
      var vb=num(bprVal('b',r.k)), va=num(bprVal('a',r.k));
      var d=(vb===null&&va===null)?null:((va||0)-(vb||0));
      var cls=(d===null||d===0)?'':(d>0?'up':'dn');
      if(bprMan('b',r.k)!==null||bprMan('a',r.k)!==null)nMan++;
      h+='<tr><td class="nm">'+esc(bprLab(r.k))+'<small>'+esc(bprUnit(r.k))+'</small></td>'+
         '<td class="b">'+bprCell('b',r.k)+'</td>'+
         '<td class="a">'+bprCell('a',r.k)+'</td>'+
         '<td class="d '+cls+'">'+(d===null||d===0?'':(d>0?'+':'')+man(d))+'</td></tr>';
    });
    h+='</table></div>';
  });
  if(!nRow)h='<div class="bpr-none">적힌 담보가 없습니다 — <b>「빈 담보도 보기」</b> 를 누르거나, 위 ② 칸에서 <b>KB 보장분석 PDF</b> 를 올리세요.</div>';
  /* 아래 한 줄 — <b>모두 합친</b> 수. 위 칸의 수(고른 계약 하나)와 다를 수 있어 그렇게 적습니다 (0-1번) */
  var sb=0,sa=0,k;
  for(k in C.b)if(C.b[k]!=null&&(typeof UNIT==='undefined'||UNIT[k]==='L'||!UNIT[k]))sb+=C.b[k];
  for(k in C.a)if(C.a[k]!=null&&(typeof UNIT==='undefined'||UNIT[k]==='L'||!UNIT[k]))sa+=C.a[k];
  h+='<div class="bpr-sum">모두 합쳐 — 지금 <b class="b">'+won(sb)+'</b> → 바꾸면 <b class="a">'+won(sa)+'</b>'+
     '<em class="'+(sa>sb?'up':(sa<sb?'dn':''))+'">'+(sa>sb?'+':'')+won(sa-sb)+'</em>'+
     '<small>목돈 담보만 더한 수입니다 — 하루 · 매달 · 한도는 묶음마다 따로 봅니다</small></div>';
  if(nMan)h+='<div class="bpr-mnote">✋ 가 붙은 '+nMan+'줄은 <b>손으로 고친 값</b>이 합계에 쓰입니다 — 칸에 쳐도 합계가 안 움직입니다. '+
     '<button type="button" class="bpr-mini" onclick="manClear()">손으로 고친 것 되돌리기</button></div>';
  if(nHid)h+='<div class="bpr-hid">접어 둔 줄 '+nHid+'개'+
     (nOther?(' — 그중 <b>'+nOther+'개</b>는 <b>다른 계약</b>에 값이 있습니다'):'')+
     ' <button type="button" class="bpr-mini" onclick="bprAll('+(s.all?0:1)+')">'+(s.all?'고른 계약만 ▴':'다른 계약 것도 보기 ▾')+'</button>'+
     '<button type="button" class="bpr-mini" onclick="bprAllOpen(1)">빈 담보까지 전부 ▾</button></div>';
  return h;
}
function bprHtml(){
  if(typeof STD==='undefined'||typeof calc!=='function')return '';
  /* ⚠ 「📜 한 장으로 다 보기」(걸음 0 · 인쇄 · 옛 점검)에서는 <b>이 칸을 안 세웁니다.</b>
     그쪽은 「예전처럼 한 화면에 전부」 라서 ⑤ 표준표(전·후 나란히)와 ✏️ 담보 고치기가
     <b>다 펴져</b> 있습니다 — 거기에 이 칸을 또 세우면 같은 전·후가 세 번 서고, 재어 보니
     그 화면이 8,938 → <b>11,125px</b> 로 늘어 check-baeasy 의 선(9,000px)을 넘었습니다.
     이 칸은 걸음 ③ 을 짧게 하려고 만든 <b>지름길</b>입니다 (5번 · 1번). */
  if(typeof bsStep==='function'&&bsStep()===0)return '';
  bprCss();
  var LB=bprListB(), LA=bprListA(), xb=bprCur('b'), xa=bprCur('a');
  var sel=function(side,L,cur){
    if(!L.length)return '<span class="bpr-no">없습니다 '+
      '<button type="button" class="bpr-mini" onclick="addPol(\''+(side==='b'?'before':'after')+'\')">+ 손으로 적기</button></span>';
    return '<select class="bpr-sel '+side+'" aria-label="'+(side==='b'?'지금 보험 고르기':'바꿀 제안 고르기')+'" '+
      'onchange="bprPick(\''+side+'\',this.value)">'+
      L.map(function(x){ return '<option value="'+esc(bprKey(x))+'"'+(bprKey(x)===bprKey(cur)?' selected':'')+'>'+esc(bprNm(x))+'</option>'; }).join('')+
      '</select>';
  };
  return '<div class="card jb-do" id="bprCard"><h2><span class="n">★</span>전 · 후 한 장에서 적기'+
    '<span class="r"><button class="mini" onclick="bprAll(1)">다른 계약 것도</button>'+
    '<button class="mini" onclick="bprAllOpen(1)">빈 담보까지 전부</button>'+
    '<button class="mini" onclick="bprAll(0);bprAllOpen(0)">고른 계약만</button></span></h2>'+
    '<p>담보 한 줄에서 <b>지금</b>과 <b>바꾸면</b>을 나란히 칩니다. 「3천」 · 「1억」 · 「3만원」 처럼 말하듯 쳐도 됩니다. '+
    '아래 칸의 수는 <b>고른 그 계약</b>의 값이고, 맨 아래 한 줄은 <b>모두 합친</b> 수입니다. '+
    '유지 계약에 치면 <b>PDF 에서 읽은 값을 고치는 것</b>입니다.</p>'+
    '<div class="bpr-who">'+
      '<label class="bpr-w b"><span>🔵 지금</span>'+sel('b',LB,xb)+'</label>'+
      '<label class="bpr-w a"><span>🟢 바꾸면</span>'+sel('a',LA,xa)+'</label>'+
    '</div>'+
    '<div id="bprBox">'+bprBody()+'</div></div>';
}
function bprPaint(){
  var e=document.getElementById('bprBox');
  if(e)e.innerHTML=bprBody();
  /* 표준표 · 곁칸도 같은 수를 말해야 합니다 — 셈하는 자는 calc 하나입니다 (5번) */
  try{ if(typeof stOnly==='function')stOnly(); }catch(e2){}
  try{ if(typeof beGuidePut==='function')beGuidePut(); }catch(e3){}
}
function bprCss(){
  if(document.getElementById('bprCss'))return;
  var st=document.createElement('style');st.id='bprCss';
  st.textContent=
   /* 🎨 색으로 갈랐습니다 — 🔵 지금은 회색, 🟢 바꾸면은 파랑. 빛깔은 ba.html 토큰 그대로 */
   /* ── 판 X713 · ⚠ <b>쓸어 담다가 둘을 한 색으로 뭉개는 바람에 넣었습니다</b> ──────
      테마를 갈아입히면서 날색 534개를 밝기로 재 사다리에 앞혔는데,
      전(#FFFBEB)과 후(#F0FDF4)가 밝기가 거의 같아 <b>둘 다 #FFF4EC</b> 가 됐습니다.
      사장님께서 「색 구분 선으로 칸을 제대로 구분해서」 라고 하신 바로 그 자리입니다.
      check-bapair 가 잡았습니다 — <b>자를 먼저 쓴 덕에 화면에 안 남았습니다</b> (8번).
   ★ 편집판에서는 <b>지금 = 조용한 회색 · 바꾸면 = 주황</b> 입니다 —
     손대는 쪽만 밝습니다. 두 짝 다 시안에 있는 값이고 대비는 13.3 · 5.02 입니다. */
   '#bprCard{--bz-b:#E6E6E6;--bz-bk:#292929;--bz-a:#FFEFE2;--bz-ak:#A54F09}'+
   '#bprCard .bpr-who{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 4px}'+
   '#bprCard .bpr-w{flex:1 1 220px;min-width:0;display:flex;align-items:center;gap:8px;'+
     'padding:9px 11px;border-radius:var(--r3,7px);border:1px solid var(--ln)}'+
   '#bprCard .bpr-w.b{background:var(--bz-b)}#bprCard .bpr-w.a{background:var(--bz-a)}'+
   '#bprCard .bpr-w>span{flex:none;font-size:13px;font-weight:800}'+
   '#bprCard .bpr-w.b>span{color:var(--bz-bk)}#bprCard .bpr-w.a>span{color:var(--bz-ak)}'+
   '#bprCard .bpr-sel{flex:1 1 auto;min-width:0;min-height:44px;font-family:inherit;font-size:14px;'+
     'border:1px solid var(--ln);border-radius:var(--r3,7px);background:#fff;padding:0 8px}'+
   '#bprCard .bpr-no{font-size:13px;color:var(--gy);display:flex;align-items:center;gap:7px;flex-wrap:wrap}'+
   '#bprCard .bpr-g{border-left:4px solid var(--ln);padding-left:10px;margin:12px 0}'+
   '#bprCard .bpr-gh{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:800;padding:2px 0 6px;flex-wrap:wrap}'+
   '#bprCard .bpr-gh .dot{width:9px;height:9px;border-radius:var(--r3,7px);flex:none}'+
   '#bprCard .bpr-gn{font-size:13px;font-weight:700;color:var(--gy)}'+
   '#bprCard .bpr-mini{min-height:44px;padding:0 11px;border:1px solid var(--ln);background:#fff;'+
     'border-radius:var(--r3,7px);font-family:inherit;font-size:13px;font-weight:700;color:var(--gyd);cursor:pointer}'+
   '#bprCard .bpr-t{width:100%;border-collapse:collapse;table-layout:fixed}'+
   '#bprCard .bpr-t th{font-size:13px;font-weight:800;text-align:left;padding:5px 6px;color:var(--gy);'+
     'border-bottom:1px solid var(--ln)}'+
   '#bprCard .bpr-t th.b,#bprCard .bpr-t td.b{background:var(--bz-b)}'+
   '#bprCard .bpr-t th.a,#bprCard .bpr-t td.a{background:var(--bz-a)}'+
   '#bprCard .bpr-t th.b{color:var(--bz-bk)}#bprCard .bpr-t th.a{color:var(--bz-ak)}'+
   '#bprCard .bpr-t th.nm{width:42%}#bprCard .bpr-t th.b,#bprCard .bpr-t th.a{width:19%}'+
   '#bprCard .bpr-t th.d{width:20%;text-align:right}'+
   '#bprCard .bpr-t td{padding:3px 6px;border-bottom:1px solid var(--ln);font-size:13px;vertical-align:middle}'+
   '#bprCard .bpr-t td.nm{font-weight:700;color:var(--nv);word-break:keep-all}'+
   '#bprCard .bpr-t td.nm small{display:block;font-size:13px;font-weight:600;color:var(--gy)}'+
   '#bprCard .bpr-t td.d{text-align:right;font-weight:800;font-variant-numeric:tabular-nums;color:var(--gy)}'+
   '#bprCard .bpr-t td.d.up{color:var(--gr)}#bprCard .bpr-t td.d.dn{color:var(--or)}'+
   /* 손가락이 닿게 40px — 폰에서 칸이 좁아도 숫자가 오른쪽에 붙습니다 */
   '#bprCard .bpr-in{width:100%;min-height:44px;box-sizing:border-box;text-align:right;'+
     'font-family:inherit;font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;'+
     'border:1px solid var(--ln);border-radius:var(--r3,7px);background:#fff;padding:0 7px}'+
   '#bprCard .bpr-in.b:focus{outline:2px solid var(--bz-bk);outline-offset:-1px}'+
   '#bprCard .bpr-in.a:focus{outline:2px solid var(--bz-ak);outline-offset:-1px}'+
   '#bprCard .bpr-man{margin-left:3px;font-size:13px}'+
   '#bprCard .bpr-sum{margin-top:12px;padding:11px 12px;border-radius:var(--r3,7px);background:var(--bz-a);'+
     'font-size:14px;font-weight:700;color:var(--nv)}'+
   '#bprCard .bpr-sum b.b{color:var(--bz-bk)}#bprCard .bpr-sum b.a{color:var(--bz-ak)}'+
   '#bprCard .bpr-sum em{font-style:normal;font-weight:800;margin-left:7px}'+
   '#bprCard .bpr-sum em.up{color:var(--gr)}#bprCard .bpr-sum em.dn{color:var(--or)}'+
   '#bprCard .bpr-sum small{display:block;margin-top:5px;font-size:13px;font-weight:600;color:var(--gy)}'+
   '#bprCard .bpr-mnote,#bprCard .bpr-hid,#bprCard .bpr-none{margin-top:10px;font-size:13px;line-height:1.7;color:var(--gyd);display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
   '#bprCard .bpr-mnote{background:var(--or2);border-radius:var(--r3,7px);padding:9px 11px}'+
   /* ⚠ 폰에서 12px 로 줄이고 있었습니다 — 이 앱의 바닥은 <b>글씨 13px · 손가락 44px</b>
        입니다(판 X241 · check-bafit). 폭만 줄이고 <b>글씨는 안 줄입니다</b>. */
   '@media (max-width:520px){#bprCard .bpr-t th.nm{width:33%}#bprCard .bpr-t th.b,#bprCard .bpr-t th.a{width:23%}'+
     '#bprCard .bpr-t th.d{width:21%}#bprCard .bpr-t td{padding:3px 4px}'+
     '#bprCard .bpr-t td.nm{font-size:13px;line-height:1.35}#bprCard .bpr-in{font-size:13px;padding:0 5px}}'+
   '@media print{#bprCard .bpr-in{border:0;background:transparent;padding:0}#bprCard .bpr-mini{display:none}}';
  document.head.appendChild(st);
}
