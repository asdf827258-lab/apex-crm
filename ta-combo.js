/* ══════════════════════════════════════════════════════════════════
   ta-combo.js — ☎️ TA 스크립트 「찾아줌 + 할인 8단계」 (판 X1006)

   사장님 말씀 (2026-12-17) — 「ta 스크립트 자료 하나로 만들건데」 · 「CRM 으로 해」
     · 「ta스크립트에 이관 db도 넣어주고」 · 「컴퓨터로 보면 … 한눈에 안들어와」
     · 「인쇄본은 너무 작아서 글씨 크기를 키워 누구나 보고 따라할수 있게」

   TA교육세트 「TA 통합 대본」(보험금 찾아줌 + 2022년 이후 무사고 할인 한 통화)을
   CRM ☎️ TA 스크립트 안으로 옮긴 것입니다. 한 파일입니다 (5번) — ta-script.html 은
   이 파일을 싣고 「대본 보기」 단추 하나 · 인쇄 고르기 한 줄만 둡니다.

   ★ 고객이 둘입니다 — 📋 보장분석 신청 DB / 🔁 이관 고객(담당이 바뀐 분).
     1단계 인사와 첫마디 반응이 고객에 따라 바뀝니다.
   ★ 지어내지 않습니다 (1번) — 숫자는 금감원 2026.10.5 발표(대상 657만 건 중 116만 건)와
     「2022년 7월 이후 가입」 뿐입니다. 금액·할인율은 말하지 않습니다.
   ★ 약 · 병명은 전화로 묻지 않습니다(건강 정보는 동의서 뒤). 시간 길이(「10분이면」)도
     말하지 않습니다. 주민번호는 전화로 묻지 않습니다.
   ★ 실효 직후 비슷한 새 보험을 권하지 않습니다 (보험업법 제97조).
   ══════════════════════════════════════════════════════════════════ */
(function(){
  'use strict';
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  /* 나이대 — 3단계(받을 돈) 질문 q1 · 4단계(덜 낼 돈) 질문 q2. 열쇠는 TA5.AGES 와 같습니다 */
  var AGEQ={
    '20':{q1:'요즘 병원 다녀오시거나 약 처방받으신 것 중에 청구 안 하고 넘기신 게 있으십니까? 감기나 장염으로 다녀오신 것도 챙겨 볼 만합니다.',q2:'사회생활 하시고 직접 드신 건강보험이 있으십니까?'},
    '30':{q1:'아이 병원비나 두 분 병원비 중에 청구 안 하고 넘기신 게 있으십니까?',q2:'결혼하시거나 아이 생기고 새로 드신 보험이 있으십니까?'},
    '40':{q1:'최근 3년 사이 병원 다녀오시고 청구 안 하고 넘기신 게 있으십니까?',q2:'혹시 2022년 이후에 드신 건강보험이 있으십니까?'},
    '50':{q1:'최근 3년 사이 병원 다녀오시고 청구 안 하고 넘기신 게 있으십니까?',q2:'건강보험 드시고 입원 없이 잘 지내셨지요? 2022년 이후에 드신 것도 있으십니까?'},
    '60':{q1:'다니시는 병원 있으시지요? 다녀오시고 청구 안 하고 넘기신 것도 있으실 겁니다.',q2:'보험료 부담 많이 되시지요? 그걸 줄이는 겁니다. 2022년 이후에 드신 건강보험이 있으십니까?'},
    '70':{q1:'어르신, 병원 다녀오시고 보험금 못 받으신 게 있는지 봐 드리려고 합니다.',q2:'근래에 새로 드신 보험이 있으십니까? 자제분이 들어 주신 것도요.'}
  };

  /* c 고객 · me 내 이름 · src 신청 경로 · when 신청일 · age 나이대 열쇠 · m 'db'|'ig' */
  function steps(x){
    var ig=x.m==='ig', A=AGEQ[x.age]||AGEQ['40'], c=esc(x.c||'○○○'), me=esc(x.me||'○○○');
    var who='에이플러스에셋 <b>'+me+'</b>';
    return [
      ig ? {t:'인사 · 첫 10초',sec:'15초',say:[c+' 고객님 되시지요? 에이플러스에셋 '+me+'입니다. 어제 카톡 드린 사람입니다.'],wait:'「네」 한마디만 기다립니다',cust:'아, 네…',then:['이제부터 고객님 보험을 제가 이어서 맡게 됐습니다. 인사만 드리려는 게 아니라, 담당이 바뀌면 <b>제일 먼저 챙겨 드리는 게 두 가지</b> 있어서 연락드렸습니다.'],tip:'첫 10초는 「제가 누구인지」보다 <b>「고객님께 무엇이」</b>가 먼저입니다. 「두 가지」로 궁금하게 만들고, 쉬지 말고 바로 2단계 질문으로. 전 담당자 사정은 짐작하지 않습니다.'}
         : {t:'인사 · 첫 10초',sec:'15초',say:[c+' 고객님 되시지요? 에이플러스에셋 '+me+'입니다.'],wait:'「네」 한마디만 기다립니다',cust:'네, 누구시라고요?',then:[esc(x.when||'얼마 전')+' <b>'+esc(x.src||'보장분석 접수센터에')+'</b> 보장분석 남겨 주신 건으로 연락드렸습니다.','고객님 보험에 <b>그냥 두면 놓치는 돈이 두 가지</b> 있을 수 있어서, 그것부터 짚어 드리려고요.'],tip:'첫 10초는 「제가 누구인지」보다 <b>「고객님께 무엇이」</b>가 먼저입니다. 신청 경로는 한 줄로 끝내고 「두 가지」로 궁금하게 만든 뒤, 쉬지 말고 바로 2단계 질문으로. 「신청하셨지요?」로 확인받지 않습니다.'},
      {t:'뉴스 한 줄 · 쉬운 질문',sec:'20초',say:['혹시 지난 10월에 나온 <u>건강보험 무사고 할인</u> 뉴스 보셨습니까? 입원이나 수술 없이 지내신 분은 보험료가 낮아질 수 있다는 금융감독원 발표였습니다.'],wait:'답을 기다립니다 — 「아니요」여도 좋습니다',cust:'아니요, 못 봤는데요.',then:['대부분 모르십니다. 그래서 대상 <b>657만 건</b> 중에 실제로 할인받은 건 <b>116만 건</b>뿐이었습니다.','오늘은 그 할인, 그리고 <b>못 받으신 보험금</b> — 이 두 가지만 확인해 드리겠습니다. '+(ig?'지금 보험 그대로 두고 챙겨 드리는 겁니다.':'보험 바꾸시라는 전화 아닙니다. 지금 보험 그대로 두고 확인만 합니다.')],tip:'질문은 「예 / 아니요」로 쉽게 — 모른다고 하셔도 이기는 질문입니다. 「대부분 모르십니다」로 받으면 고객이 무안하지 않습니다. 남이 받은 숫자(657만 중 116만)가 「나도?」를 만듭니다. 「바꾸라는 전화 아님」은 한 줄로만 — 고객이 먼저 걱정을 꺼내시면 그때 받아 줍니다.',warn:'금감원은 발표만, 할인은 보험사가 합니다. 「금감원이 할인해 줍니다」는 하지 않습니다.'},
      {t:'① 받을 돈 — 보험금 찾아줌',sec:'30초',say:['먼저 받으실 돈부터 보겠습니다.','병원 다녀오시고 금액이 작아서 그냥 넘기시는 경우가 꽤 많습니다. 보험금은 <b>3년이 지나면 청구가 어려워질 수 있고요.</b>',esc(A.q1)],wait:'답을 기다립니다',cust:'작년에 무릎 때문에 병원 좀 다녔는데, 청구는 안 했어요.',then:['그럼 그건 꼭 같이 보시지요. 받으실 수 있는지는 보험사가 정하지만, 챙겨 볼 만합니다.'],tip:'금액은 장담하지 않습니다 — 「있을 수도 있으니 같이 보시지요」까지만. 병원을 안 가셨다고 하시면 4단계에서 「그게 할인 근거입니다」로 이어집니다.'},
      {t:'② 덜 낼 돈 — 무사고 할인',sec:'30초',say:['두 번째는 덜 내실 돈, 아까 말씀드린 <u>무사고 할인</u>입니다. 건강보험 가입하시고 <b>입원이나 수술 없이 지내신 분</b>이 보험사에 신청하면 보험료가 낮아질 수 있습니다.','회사마다 시작한 날이 달라서, 대체로 <b>2022년 7월 이후에 드신 건강보험</b>이 해당됩니다.',esc(A.q2)],wait:'답을 기다립니다',cust:'23년쯤 하나 들었어요.',then:['그럼 확인해 볼 만합니다. 그 뒤로 입원이나 수술은 없으셨습니까? 있다, 없다만 말씀해 주시면 됩니다.'],tip:'병원을 안 가셨다고 하신 분은 여기서 「건강하게 지내신 게 바로 할인 근거입니다」. 병명은 묻지 않습니다.',warn:'「금감원이 할인해 줍니다」 · 「대상이십니다」 · 「몇 % 깎입니다」는 하지 않습니다.'},
      {t:'공통점 — 직접 해야 생기는 돈',sec:'20초',say:['이 두 가지에는 공통점이 하나 있습니다. 둘 다 <u>직접 하셔야 생기는 돈</u>입니다.','보험금은 청구하셔야 나오고, 할인은 신청하셔야 붙습니다. 할인은 <b>신청한 날부터</b>라서, 늦으면 그만큼 그냥 내시는 겁니다.'],tip:'늘 「대상이시면」으로 말합니다. 몇 %, 얼마는 보험사 확인 뒤에만. 숫자(657만 · 116만)는 2단계에서 한 번만.'},
      {t:'그래서 오히려 저를',star:1,sec:'40초',say:['그래서 <u>오히려 저를 한 번 만나 보셔야 합니다.</u> 혼자 하시면 어느 보험이 대상인지, 어느 병원비가 남았는지부터 찾기 어렵습니다.','<u>제가 이 부분은 전문입니다</u> — (내 경력 한 줄 — 사실만). 가지신 보험을 <b>한 장으로 정리</b>해서, 받으실 것과 할인 대상부터 찾아 드리겠습니다.',(ig?'담당이 비어 있던 사이 멈춘 계약은 없는지도 같이 보겠습니다. ':'')+'지금 보험이 괜찮으면 청구랑 할인 신청만 도와드리면 되고, 비는 데가 있으면 그것만 말씀드리겠습니다. <u>판단은 고객님이 하십시오.</u>'],tip:'「오히려 저를」은 한 번만. 경력은 사실만. 「새 보험 설계서는 들고 가지 않겠습니다」를 붙여도 좋습니다.'},
      {t:'점검 약속 · 둘 중 하나',sec:'40초',say:['만나 뵈면 지금 보험료를 <b>덜 내실 방법</b>이 있는지, <b>멈춰 있는 보험</b>은 없는지 같이 점검해서 <b>나란히 비교</b>해 드리겠습니다. 고르시는 건 고객님이십니다.','이번 주 목요일 오후랑 토요일 오전 중에는 <b>어느 쪽이 조금 더 편하십니까?</b>'],wait:'답을 기다립니다',cust:'토요일 오전이 낫겠네요.',then:['댁 근처 편하신 카페로 제가 가겠습니다.'],tip:'「더 싸게 갈아타기」가 아닙니다 — 덜 낼 돈은 지금 보험의 할인, 멈춘 보험은 되살리기 · 새로 들기 · 그대로 두기를 나란히 보는 것입니다. 약 · 병명은 전화로 묻지 않습니다(건강 정보는 동의서 뒤). 시간 길이는 말하지 않습니다.',warn:'실효 직후 비슷한 새 보험을 권하지 않습니다(보험업법 제97조).'},
      {t:'확정 · 본인 확인',sec:'40초',say:['그럼 ○요일 ○시에 ○○카페에서 뵙겠습니다.','증권은 따로 찾지 않으셔도 됩니다. <b>휴대폰만 챙겨 나오시면</b>, 진료 기록과 가입 보험은 고객님 폰으로 직접 여시는 걸 옆에서 같이 보겠습니다.','보험 정보를 보려면 회사 공식 동의서를 한 번 받습니다. 선택 칸은 안 하셔도 됩니다. <b>주민번호는 전화로 여쭙지 않습니다.</b>','끊고 제 이름이랑 연락처를 문자로 보내 드리겠습니다. 바뀌시면 미리만 말씀 주십시오.'],cust:'네, 그때 봬요.',tip:'날짜·요일·시간·장소를 한 번 더 또박또박. 60대 이상은 두 번. 끊고 바로 「만남 승낙」 문자.'}
    ];
  }

  /* 첫마디 반응 — 고객에 따라 다릅니다 */
  function first(x){
    var me=esc(x.me||'○○○'), src=esc(x.src||'보장분석 접수센터에'), when=esc(x.when||'얼마 전');
    return x.m==='ig' ? [
      {r:'「아, 카톡 봤어요.」',say:['아, 보셨군요. 다행입니다. 갑자기 연락받으셔서 놀라셨을까 걱정했습니다.'],next:'② 걱정 먼저로'},
      {r:'「누구시라고요?」 (카톡 못 보심)',say:['에이플러스에셋 '+me+'입니다. 고객님 보험 담당이 바뀌어서, 이제부터 제가 이어서 챙겨 드리게 됐습니다.','나쁜 일로 연락드린 건 아닙니다. 오히려 드릴 게 있어서 연락드렸습니다.'],next:'② 걱정 먼저로'},
      {r:'「지금 바빠요.」',say:['아이고, 죄송합니다. 딱 한마디만 드리겠습니다. 못 받으신 보험금이랑 보험료 할인, 두 가지를 확인해 드리려고 연락드렸습니다.','오늘 저녁이랑 내일 오전 중에 언제 다시 전화드리면 편하시겠습니까?'],next:'다시 걸 시간만 받고 끊기'},
      {r:'「보험 바꾸라는 거면 됐어요.」',say:['아닙니다, 반대입니다. 바꾸시라는 게 아니라 지금 가지신 보험으로 받으실 것, 덜 내실 것을 찾아 드리려는 겁니다.'],next:'③ 받을 돈으로 바로'}
    ] : [
      {r:'「어디라고요? 근데요?」',say:['에이플러스에셋입니다, 고객님.',when+' '+src+' 보장분석 상담 남겨 주셔서 이어서 연락드렸습니다. 고객님 보험에 그냥 두면 놓치는 돈이 두 가지 있을 수 있어서, 그것부터 짚어 드리려고요.'],next:'② 걱정 먼저로'},
      {r:'「제가 신청했어요?」',say:['네, '+src+' 남겨 주셨고 그때 상담사분과 보험료 이야기를 잠깐 나누셨습니다. 기억 안 나셔도 괜찮습니다.'],next:'② 걱정 먼저로',warn:'「신청하셨잖아요」 — 기억을 다투면 끝납니다.'},
      {r:'「지금 바빠요.」',say:['아이고, 죄송합니다. 딱 한마디만 드리겠습니다. 못 받으신 보험금이랑 보험료 할인, 두 가지를 확인해 드리려고 연락드렸습니다.','오늘 저녁이랑 내일 오전 중에 언제 다시 전화드리면 편하시겠습니까?'],next:'다시 걸 시간만 받고 끊기'},
      {r:'「변경할 거 없어요.」',say:['네, 바꾸실 건 없으셔도 됩니다. 지금 보험 <b>그대로 두고 확인만</b> 하는 겁니다.','혹시 최근 3년 안에 병원 다니신 적 있으십니까?'],next:'③ 받을 돈으로 바로'}
    ];
  }

  /* 3·4단계 답 네 칸 */
  var MX=[
    {h:'병원 다님 + 2022년 이후 가입',say:'두 가지 다 볼 게 있으시네요. 받으실 것과 할인을 한 번에 보시지요.',note:'입원·수술이 있었다면 그 건강보험은 무사고 기준에 안 맞을 수 있습니다 — 단정하지 말고 「보험사 기준으로 같이 확인」.'},
    {h:'병원 다님 + 2022년 이후 없음',say:'할인은 해당이 적으셔도, 받으실 것부터 챙기시지요. 3년 지나기 전에 보는 게 좋습니다.',note:'할인 이야기는 짧게 접고 받을 돈과 한 장 정리로 갑니다.'},
    {h:'병원 안 감 + 2022년 이후 가입',say:'병원 안 가셨다는 건 할인 쪽에 가장 좋은 소식입니다. 건강하게 지내신 게 바로 할인 근거입니다.',note:'「받을 돈 없다」는 거절이 할인으로 넘어가는 문이 됩니다.'},
    {h:'병원 안 감 + 2022년 이후 없음',say:'그럼 가장 좋은 소식입니다. 없으면 없는 대로, 가지신 보험이 모두 살아 있는지 한 장으로 정리만 해 드리겠습니다.',note:'만날 이유 = 한 장 정리. 새 보험 이야기는 고객이 먼저 물으실 때만.'}
  ];

  /* 단계마다 자주 나오는 거절 — 글은 apex-stage.js 공통 거절 스물여덟 그대로, 여기는 열쇠만 (5번).
     누르면 ☎️ TA 스크립트의 거절 쪽지가 열립니다(속마음 · 첫 한마디 · 이어서 · 멈출 때) */
  var STEP_OB={db:[['where','forgot','busy'],['scam','switch'],['real','claimonly'],['nope'],['think'],['mustmeet','phone','nojoin'],['meet','family','money'],['idnum','addr']],
               ig:[['busy','agent'],['scam','switch'],['real','claimonly'],['nope'],['think'],['mustmeet','phone','nojoin'],['meet','family','money'],['idnum','addr']]};

  /* ⚡ 바로 본론 — 「그래서 뭔데요?」 · 「본론만요」 하실 때 세 줄로 바로 약속까지 */
  function direct(x){
    var ig=x.m==='ig', me=esc(x.me||'○○○');
    return [ig ? '에이플러스에셋 '+me+'입니다. 이제부터 고객님 보험을 제가 이어서 맡게 됐습니다.'
               : esc(x.src||'보장분석 접수센터에')+' 보장분석 남겨 주신 건으로 연락드린 에이플러스에셋 '+me+'입니다.',
      '본론만 말씀드리면, <b>못 받으신 보험금</b>, 그리고 10월 금감원 발표로 알려진 <b>무사고 할인</b> — 그냥 두면 놓치는 돈 두 가지를 찾아 드리려는 겁니다.',
      (ig?'지금 보험 그대로 두고 챙겨 드립니다. ':'보험 바꾸시라는 게 아니라 지금 보험 그대로 두고 확인만 합니다. ')+'이번 주 목요일 오후랑 토요일 오전 중에 <b>어느 쪽이 편하십니까?</b>'];
  }

  /* 이관 고객에게만 나오는 말 — 공통 거절 스물여덟(apex-stage.js)에 없는 것만 둡니다 (5번) */
  var IG_OBJ=[
    {q:'「전 담당자는 왜 바뀌었어요?」',one:'궁금하셨을 겁니다.',say:'자세한 사정은 제가 말씀드리기 조심스럽습니다. 그래도 고객님 보험은 그대로 이어지고, 이제 제가 책임지고 챙겨 드리겠습니다.',warn:'전 담당자 사정을 짐작하거나 험담하지 않습니다.'},
    {q:'「왜 마음대로 담당을 바꿔요?」',one:'갑자기 연락받으셔서 당황스러우셨을 겁니다. 미리 말씀 못 드린 건 정말 죄송합니다.',say:'그래서 더 제대로 챙겨 드리고 싶습니다. 못 받으신 보험금은 없는지, 덜 내실 수 있는 건 없는지부터 봐 드리겠습니다.',warn:'화가 계속되시면 카톡만 남기고 정중히 끊습니다.'},
    {q:'「전 담당자가 좋았는데…」',one:'그만큼 잘 챙겨 주셨던 모양입니다.',say:'그분이 챙기시던 것, 제가 이어서 잘 챙기겠습니다. 우선 그사이 놓친 보험금이 없는지, 할인 붙을 보험은 없는지부터 봐 드리겠습니다.',warn:'전 담당자 사정을 짐작하지 않습니다.'},
    {q:'「실효된 거 그냥 놔둘래요. 돈이 없어요.」',one:'그럴 수 있습니다. 요즘 다들 빠듯하시잖아요.',say:'꼭 되살리시라는 게 아닙니다. 되살리면 얼마가 드는지, 그대로 두면 무엇이 비는지만 나란히 보여 드리겠습니다. 살아 있는 다른 보험은 할인으로 줄일 수 있는지도 같이 보시지요.',warn:'실효 직후 비슷한 새 보험을 바로 권하지 않습니다(보험업법 제97조).'}
  ];

  var RULES=[
    ['금감원은 발표, 할인은 보험사','「금감원이 할인해 줍니다」, 기관에서 나온 것처럼 말하지 않습니다'],
    ['금액·할인율 장담 금지','늘 「대상이시면」 · 숫자는 보험사 확인 뒤에만'],
    ['입원·병력 숨기라고 하지 않음','안 알리면 할인 전환이 무효가 되고 할인분을 돌려줘야 할 수 있습니다'],
    ['할인 때문에 청구를 포기하라고 하지 않음','둘을 나란히 보여 드리고 판단은 고객께'],
    ['주민번호 · 약 · 병명은 전화로 묻지 않음','회사 공식 동의서·절차로만, 고객 정보는 제 폰·수첩에 적지 않습니다']
  ];

  /* ── 화면: 여덟 단계를 한눈에 (컴퓨터 두 칸 · 폰 한 칸) ── */
  function ln(who, arr, cl){ return (arr||[]).map(function(s){ return '<p class="cb-l'+(cl?' '+cl:'')+'"><b>'+who+'</b><span>'+s+'</span></p>'; }).join(''); }
  function obChips(keys){ var have=window.TA_COMBO&&window.TA_COMBO.obTitle; return keys.map(function(k){ var t=have?window.TA_COMBO.obTitle('k_'+k):''; return t?'<button type="button" class="cb-ob" data-ob="k_'+k+'">🛡 '+esc(t)+'</button>':''; }).join(''); }
  function stepHtml(s, i, m){
    var ch=obChips((STEP_OB[m]||STEP_OB.db)[i]||[]);
    return '<section class="cb-s'+(s.star?' star':'')+'" id="cb-s'+(i+1)+'"><div class="cb-h"><i>'+(i+1)+'</i><b>'+(s.star?'⭐ ':'')+s.t+'</b><small>'+s.sec+'</small></div>'
      + ln('나', s.say) + (s.wait?'<p class="cb-w">⏸ '+s.wait+'</p>':'') + (s.cust?ln('고객',[esc(s.cust)],'c'):'') + ln('나', s.then)
      + (s.tip?'<p class="cb-t">'+s.tip+'</p>':'') + (s.warn?'<p class="cb-x">⚠ '+s.warn+'</p>':'') + (ch?'<div class="cb-obs"><span>이 단계 거절</span>'+ch+'</div>':'') + '</section>';
  }
  function build(x){
    var ig=x.m==='ig';
    var h='<div class="cb">'
      + '<div class="cb-top"><div class="seg cb-mode"><button type="button" data-cbm="db" class="'+(ig?'':'on')+'">📋 보장분석 신청 DB</button><button type="button" data-cbm="ig" class="'+(ig?'on':'')+'">🔁 이관 고객</button></div>'
      + '<div class="cb-jump"><button type="button" class="cb-objbtn" data-cbo="1">🛡 거절 나왔어요</button><button type="button" class="cb-go" data-cbj="0">⚡ 바로 본론</button>'
      + steps(x).map(function(s,i){ return '<button type="button" data-cbj="'+(i+1)+'">'+(i+1)+' '+esc(String(s.t).replace(/<[^>]+>/g,'').split(/ — | · /)[0].replace(/^[①②] /,''))+'</button>'; }).join('')+'</div>'
      + '<p class="cb-lead"><b>받을 돈은 찾아 드리고, 낼 돈은 줄여 드립니다.</b> 목표는 만날 날짜 하나. 굵은 글씨가 꼭 할 말, ⏸ 는 멈추는 곳입니다.</p></div>'
      + '<section class="cb-d" id="cb-s0"><div class="cb-h"><i>⚡</i><b>바로 본론 — 「그래서 뭔데요?」 · 「본론만요」 하실 때</b></div>'+ln('나', direct(x))+'<p class="cb-t">이 세 줄 뒤 날짜를 받으면 바로 ⑧ 확정으로. 「바빠요」면 다시 걸 시간만 받습니다.</p></section>'
      + '<div class="cb-g">'+steps(x).map(function(s,i){ return stepHtml(s,i,x.m); }).join('')+'</div>'
      + '<details class="cb-more" open><summary>첫마디 반응이 다르면 — '+(ig?'🔁 이관 고객':'📋 보장분석 신청 DB')+'</summary><div class="cb-g2">'
      + first(x).map(function(f){ return '<div class="cb-c"><b>'+f.r+'</b>'+ln('나', f.say)+'<p class="cb-n">→ '+f.next+'</p>'+(f.warn?'<p class="cb-x">⚠ '+f.warn+'</p>':'')+'</div>'; }).join('')+'</div></details>'
      + '<details class="cb-more"><summary>3·4단계 답에 따라 — 병원 × 2022년 이후 가입</summary><div class="cb-g2">'
      + MX.map(function(m){ return '<div class="cb-c"><b>'+m.h+'</b>'+ln('나',[m.say])+'<p class="cb-t">'+m.note+'</p></div>'; }).join('')+'</div></details>'
      + (ig ? '<details class="cb-more" open><summary>이관 고객에게만 나오는 말</summary><div class="cb-g2">'
          + IG_OBJ.map(function(o){ return '<div class="cb-c"><b>'+o.q+'</b>'+ln('나',[o.one, o.say])+'<p class="cb-x">⚠ '+o.warn+'</p></div>'; }).join('')+'</div></details>' : '')
      + '<div class="cb-r"><b>꼭 지킵니다</b>'+RULES.map(function(r){ return '<p><b>'+r[0]+'</b> — '+r[1]+'</p>'; }).join('')+'</div>'
      + '<p class="cb-src">출처: 금융감독원 보도자료(2026.10.5) 건강보험 무사고 할인 · 보험금 청구 소멸시효 3년(상법 제662조). 인쇄는 위 🖨 → 「찾아줌 + 할인 8단계 — 큰 글씨」.</p>'
      + '</div>';
    return h;
  }

  /* ── 인쇄: 이관 · DB 두 벌을 큰 글씨로 ── */
  function pl(who, arr){ return (arr||[]).map(function(s){ return '<p class="cp-l'+(who==='고객'?' c':'')+'"><b>'+who+'</b><span>'+s+'</span></p>'; }).join(''); }
  function printOne(x, m){
    var y={c:x.c,me:x.me,src:x.src,when:x.when,age:x.age,m:m};
    return '<div class="cp"><h2>'+(m==='ig'?'🔁 이관 고객':'📋 보장분석 신청 DB')+' — 찾아줌 + 할인 8단계</h2>'
      + '<p class="cp-m">목표는 만날 날짜 하나 · 금감원=발표, 보험사=할인 · 금액·할인율 장담 ✕ · 약·병명·주민번호 전화로 ✕ · 시간 길이 말하지 않기</p>'
      + steps(y).map(function(s,i){ return '<div class="cp-s"><p class="cp-h"><em>'+(i+1)+'</em>'+(s.star?'⭐ ':'')+s.t+'<small>'+s.sec+'</small></p>'
          + pl('나',s.say)+(s.wait?'<p class="cp-w">⏸ '+s.wait+'</p>':'')+(s.cust?pl('고객',[esc(s.cust)]):'')+pl('나',s.then)+(s.warn?'<p class="cp-x">⚠ '+s.warn+'</p>':'')+'</div>'; }).join('')
      + '<div class="cp-q"><p class="cp-qh">첫마디 반응이 다르면</p>'+first(y).map(function(f){ return '<p><b>'+f.r+'</b> '+f.say[0]+' → '+f.next+'</p>'; }).join('')
      + (m==='ig' ? '<p class="cp-qh">이관 고객에게만 나오는 말</p>'+IG_OBJ.map(function(o){ return '<p><b>'+o.q+'</b> '+o.one+'</p>'; }).join('') : '')
      + '</div></div>';
  }
  function print(x){ return '<div class="cpw">'+printOne(x,'ig')+printOne(x,'db')+'</div>'; }

  var CSS=''
   + '.cb-top{margin:4px 0 12px}.cb-mode{margin-bottom:8px}.cb-lead{margin:0;font-size:14px;color:var(--g700)}'
   + '.cb-g{display:grid;grid-template-columns:1fr;gap:12px}'
   + '.cb-s{background:var(--g50);border:1px solid var(--g200);border-radius:14px;padding:12px 14px}'
   + '.cb-s.star{background:#fffaf0;border-color:#f5d48a}'
   + '.cb-h{display:flex;align-items:center;gap:8px;margin:0 0 8px}.cb-h i{flex:none;width:28px;height:28px;border-radius:9px;background:var(--blue);color:#fff;font-style:normal;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center}'
   + '.cb-h b{font-size:16px;color:var(--g900)}.cb-h small{margin-left:auto;font-size:13px;color:var(--g500);font-weight:700}'
   + '.cb-l{display:flex;gap:8px;margin:0 0 5px;font-size:15px;line-height:1.6;letter-spacing:-.02em;color:var(--g900)}'
   + '.cb-l>b{flex:0 0 36px;height:22px;line-height:22px;margin-top:1px;text-align:center;border-radius:6px;background:var(--blue);color:#fff;font-size:13px;font-weight:800}'
   + '.cb-l.c>b{background:var(--g200);color:var(--g700)}.cb-l.c span{color:var(--g700)}'
   + '.cb-l span b{font-weight:800}.cb-l span u{text-decoration:none;font-weight:800;color:var(--blue-d)}'
   + '.cb-w{margin:2px 0 6px 44px;font-size:13px;font-weight:800;color:var(--s2)}'
   + '.cb-t{margin:6px 0 0;font-size:13px;line-height:1.55;color:var(--g600)}'
   + '.cb-x{margin:6px 0 0;font-size:13px;font-weight:700;color:#8a4d00}'
   + '.cb-n{margin:4px 0 0;font-size:13px;font-weight:700;color:var(--green-d)}'
   + '.cb-more{margin-top:14px;border:1px solid var(--g200);border-radius:14px;padding:10px 14px;background:#fff}'
   + '.cb-more summary{cursor:pointer;font-weight:800;font-size:15px;color:var(--g900)}'
   + '.cb-g2{display:grid;grid-template-columns:1fr;gap:10px;margin-top:10px}'
   + '.cb-c{border:1px solid var(--g100);border-radius:12px;padding:10px 12px;background:var(--g50)}.cb-c>b{display:block;font-size:15px;margin-bottom:6px;color:var(--g900)}'
   + '.cb-r{margin-top:14px;background:var(--blue-ll);border-radius:14px;padding:12px 14px}.cb-r>b{display:block;color:var(--blue-d);margin-bottom:4px;font-size:15px}.cb-r p{margin:2px 0;font-size:13px;color:var(--g800)}'
   + '.cb-jump{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.cb-jump button{border:1px solid var(--g200);background:#fff;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;color:var(--g700);cursor:pointer}'
   + '.cb-jump .cb-objbtn{background:var(--red);border-color:var(--red);color:#fff;font-size:14px}.cb-jump .cb-go{background:var(--blue);border-color:var(--blue);color:#fff;font-size:14px}'
   + '.cb-s,.cb-d{scroll-margin-top:150px}.cb-d{background:var(--blue-ll);border:2px solid var(--blue);border-radius:14px;padding:12px 14px;margin:0 0 12px}.cb-d .cb-h i{background:var(--blue-d)}'
   + '.cb-obs{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:8px;padding-top:8px;border-top:1px dashed var(--g200)}.cb-obs span{font-size:13px;font-weight:800;color:var(--g500);margin-right:2px}'
   + '.cb-ob{border:0;background:var(--red-l);color:#c0242f;border-radius:999px;padding:5px 10px;font-size:13px;font-weight:700;cursor:pointer}'
   + '.cb-src{margin:10px 0 0;font-size:13px;color:var(--g500)}'
   + '@media screen and (min-width:1100px){.cb-g{grid-template-columns:1fr 1fr;align-items:start}.cb-g2{grid-template-columns:1fr 1fr}.cb-l{font-size:14.5px;line-height:1.5}}'
   + '#printSheet .cpw{font-size:13px}'
   + '@media print{'
   +  '#printSheet .cp+.cp{break-before:page}'
   +  '#printSheet .cp h2{font-size:21px;margin:0 0 4px;letter-spacing:-.03em}'
   +  '#printSheet .cp-m{font-size:11.5px;color:#4e5968;margin:0 0 10px;padding-bottom:6px;border-bottom:2px solid #191f28}'
   +  '#printSheet .cp-s{break-inside:avoid;margin:0 0 7px;padding-bottom:6px;border-bottom:1px dashed #d1d6db}'
   +  '#printSheet .cp-h{display:flex;align-items:center;gap:8px;font-size:16.5px;font-weight:800;margin:0 0 5px}'
   +  '#printSheet .cp-h em{font-style:normal;width:25px;height:25px;border-radius:8px;background:#1b64da;color:#fff;font-size:13.5px;display:inline-flex;align-items:center;justify-content:center}'
   +  '#printSheet .cp-h small{margin-left:auto;font-size:11px;color:#8b95a1}'
   +  '#printSheet .cp-l{display:flex;gap:10px;font-size:13.6px;line-height:1.5;margin:0 0 3px;letter-spacing:-.02em}'
   +  '#printSheet .cp-l>b{flex:0 0 40px;text-align:center;font-size:11px;color:#fff;background:#1b64da;border-radius:6px;height:20px;line-height:20px;margin-top:2px}'
   +  '#printSheet .cp-l.c>b{background:#e5e8eb;color:#4e5968}#printSheet .cp-l.c span{color:#4e5968}'
   +  '#printSheet .cp-l u{text-decoration:none;font-weight:800}'
   +  '#printSheet .cp-w{margin:2px 0 5px 50px;font-size:12px;font-weight:800;color:#7c5cf2}'
   +  '#printSheet .cp-x{margin:3px 0 0 50px;font-size:12px;font-weight:700;color:#b76e00}'
   +  '#printSheet .cp-q{column-count:2;column-gap:18px;margin-top:4px}'
   +  '#printSheet .cp-q p{break-inside:avoid;font-size:11.5px;line-height:1.45;margin:0 0 3px}'
   +  '#printSheet .cp-qh{font-size:14px;font-weight:800;color:#1b64da;margin:4px 0 3px!important}'
   + '}';
  function css(){ if(document.getElementById('cbCss')) return; var st=document.createElement('style'); st.id='cbCss'; st.textContent=CSS; document.head.appendChild(st); }

  /* 고객 칩(DB · 이관)을 누르면 ta-script.html 이 걸어 둔 hook 이 다시 그립니다 */
  if(typeof document!=='undefined' && document.addEventListener){
    document.addEventListener('click', function(e){
      var t=e.target && e.target.closest ? e.target : null; if(!t) return;
      var b=t.closest('[data-cbm]'); if(b && window.TA_COMBO.hook){ window.TA_COMBO.hook(b.getAttribute('data-cbm')); return; }
      b=t.closest('[data-cbj]'); if(b){ var el=document.getElementById('cb-s'+b.getAttribute('data-cbj')); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); return; }
      b=t.closest('[data-cbo]'); if(b && window.TA_COMBO.objOpen){ window.TA_COMBO.objOpen(); }
    });
  }

  window.TA_COMBO={ steps:steps, first:first, MX:MX, IG_OBJ:IG_OBJ, RULES:RULES, build:build, print:print, css:css, direct:direct, STEP_OB:STEP_OB, hook:null, objOpen:null, obTitle:null };
})();
