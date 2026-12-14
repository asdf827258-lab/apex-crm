/* 💼 돈의 전문가 상담 — 한 세트 합본 51장 (판 X677 · X688 · X699 · X721 · 사장님 말씀 2026-12-02 「자 이걸 이제 삽입해줘」)
   + 📄 화법 한 장 · 🎓 이해 교육 (판 X686 · 같은 날 「재무설계 상담화법자료도 아주 자세하게 한장 붙이고,
     이걸 자세하게 이해할수 있도록 설명하는 교육자료 만들어줘」)
   몸: app/재무설계/돈의전문가_한세트합본.html · 돈의전문가_상담화법_한장.html · 돈의전문가_이해교육.html
       — 원본은 바탕화면 코드\재무상담PPT (합본 = build.py, 화법·교육 = 화법교육\make.py 로 뽑음).
       여기서 고치지 말고 원본을 고쳐 다시 뽑아 이 파일들을 덮습니다.

   ★ 「재무&보장 상담자료」 칸의 맨 앞 단추가 합본을, 그 옆 두 단추가 화법 · 교육을 엽니다.
     덮개 아래 막대의 「덱 · 화법 · 교육」 으로 서로 오갑니다.
   ★ KB 보장분석 덱의 틀(#fpDeckFrame)을 <b>같이 쓰지 않습니다.</b> 그 틀은
     💾 고객 파일 저장(apex:snap) · 🧮 계산기 자동 전달(osAutoToFin) · 이어서(apex:put) 가
     물고 있어서, 주소만 바꾸면 그 셋이 「화면이 답하지 않습니다」 로 조용히 깨집니다.
     그래서 이 덱은 제 틀(#fpOneScreen) 하나를 따로 세웁니다 — KB 덱과 저장 기능은 그대로입니다.
   ★ 덮개 이름 fpone-mode 는 OS_FULL_MODES 에 적혀 있어야 다른 화면으로 옮길 때 벗겨집니다.
   check-fpone 이 봅니다. */
(function(){
  var URL='재무설계/돈의전문가_한세트합본.html';
  var DOCS={
    deck:{url:URL, name:'덱', title:'돈의 전문가 상담'},
    talk:{url:'재무설계/돈의전문가_상담화법_한장.html', name:'화법', title:'상담 화법 한 장'},
    edu:{url:'재무설계/돈의전문가_이해교육.html', name:'교육', title:'이해 교육'}
  };
  var cur='deck';
  window.FP_ONE_URL=URL;
  window.FP_ONE_DOCS=DOCS;

  function css(){
    if(document.getElementById('fpOneCss'))return;
    var s=document.createElement('style');s.id='fpOneCss';
    s.textContent=
      '#fpOneScreen{display:none;position:fixed;inset:0;z-index:300;background:#fff}'+
      'body.fpone-mode .app{display:none}'+
      'body.fpone-mode #fpOneScreen{display:block}'+
      '#fpOneScreen .fin-frame{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#fff}'+
      /* 덱은 화면 아래에 제 막대(이전 · 다음 · 목차 · 대본)가 있다 — 그 위로 올린다 (KB 덱과 같은 자리).
         화법 · 교육은 긴 문서라 그 막대가 없다 → 원래 자리(왼쪽 아래) */
      '#fpOneScreen.is-deck .fin-float{bottom:88px}'+
      '@media(max-width:880px){#fpOneScreen.is-deck .fin-float{bottom:96px}}'+
      '#fpOneScreen .ff-tab{background:rgba(255,255,255,.1);color:#fff;border:none;border-radius:999px;font-weight:800;font-size:13px;padding:7px 11px;cursor:pointer;min-height:32px;white-space:nowrap}'+
      '#fpOneScreen .ff-tab.on{background:#fff;color:#1c2434}'+
      '#fpOneScreen .ff-tab:hover{background:rgba(255,255,255,.22)}'+
      '#fpOneScreen .ff-tab.on:hover{background:#fff}'+
      '@media(max-width:520px){#fpOneScreen .ff-back{padding:8px 11px}#fpOneScreen .ff-tab{padding:7px 9px}}';
    document.head.appendChild(s);
  }
  function screen(){
    var d=document.getElementById('fpOneScreen');
    if(d)return d;
    css();
    d=document.createElement('div');d.id='fpOneScreen';
    d.innerHTML=
      '<iframe id="fpOneFrame" class="fin-frame" title="돈의 전문가 상담"></iframe>'+
      '<div class="fin-float">'+
        '<button class="ff-back" onclick="exitFpOne();go(\'home\')">← 워크스페이스</button>'+
        '<button class="ff-tab" data-k="deck" onclick="fpOneOpen(\'deck\')">덱</button>'+
        '<button class="ff-tab" data-k="talk" onclick="fpOneOpen(\'talk\')">화법</button>'+
        '<button class="ff-tab" data-k="edu" onclick="fpOneOpen(\'edu\')">교육</button>'+
        '<button class="ff-ico" onclick="fpOneReload()" title="새로고침">↺</button>'+
        '<button class="ff-ico" onclick="fpOneNewTab()" title="새 탭에서 열기">↗</button>'+
      '</div>';
    document.body.appendChild(d);
    return d;
  }
  function frame(){return screen().querySelector('iframe');}
  function mark(){
    var d=screen();
    d.classList.toggle('is-deck',cur==='deck');
    [].forEach.call(d.querySelectorAll('.ff-tab'),function(b){b.classList.toggle('on',b.getAttribute('data-k')===cur);});
    frame().title=DOCS[cur].title;
  }

  window.fpOneOpen=function(k){
    if(!DOCS[k])k='deck';
    var f=frame();
    if(f._k!==k){f.src=DOCS[k].url;f._k=k;}
    cur=k;mark();
    if(typeof osFullMode==='function')osFullMode('fpone-mode');
    else document.body.classList.add('fpone-mode');
  };
  window.exitFpOne=function(){document.body.classList.remove('fpone-mode');};
  window.fpOneReload=function(){
    var f=frame(),u=DOCS[cur].url;f._k=null;f.src='about:blank';
    setTimeout(function(){f.src=u;f._k=cur;},40);
    if(typeof toast==='function')toast(DOCS[cur].title+' 새로고침');
  };
  window.fpOneNewTab=function(k){
    var u=DOCS[k&&DOCS[k]?k:(document.body.classList.contains('fpone-mode')?cur:'deck')].url;
    var w=window.open(u,'_blank');   /* 'noopener' 를 주면 열려도 null 이 와서 「막혔다」 가 거짓으로 뜬다 */
    if(w){try{w.opener=null;}catch(e){}}
    else if(typeof toast==='function')toast('팝업이 막혔습니다. 허용 후 다시 시도하세요.',6000);
  };
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&document.body.classList.contains('fpone-mode'))exitFpOne();
  });
})();
