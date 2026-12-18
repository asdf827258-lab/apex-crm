/* 📈 변액 과정 — 정착 4주 다음 길 (판 X888 · 🗣 화법 X902)
   사장님 말씀 2026-12-14 「이걸 이어서 더욱 더 전문가로 성장하도록 변액교육 보험마스터아카데미에
   변액교육으로 이어지기로 해줘」.

   ◾ 정착 4주 교과서(앱 🌱 성장 → 🎓)를 마친 설계사가 <b>다음에 걷는 한 길</b>입니다. #VAR 한 화면.
   ◾ 걸음마다 볼 것은 <b>이미 있는 자료</b>만 가리킵니다 — 재무 마스터 덱(finbooks.js 의 FM_DECKS 키)과
     보험 마스터 6 · 7권의 쪽(#BM7-31 처럼). 덱 · 쪽을 베껴 적지 않습니다 (5번).
     ★ 쪽 번호와 장 번호는 check-varcourse 가 실제 파일의 제목과 대조합니다 — 덱을 고치면 빨간불.
   ◾ 합격은 「종이 없이 말로」 — 설계사가 스스로 누르고, 그날 날짜가 적힙니다(이 기기 · bohum_var_v1).
   ◾ 앱 🌱 성장 화면이 「변액 과정 몇 걸음째」 를 보여 주도록 짧은 요약(bohum_var_sum_v1)을 남깁니다.
     걸음 수 · 이름을 앱이 따로 들고 있지 않게 하려는 것입니다 (5번).
   ◾ 정착 4주 판정은 교과서가 남긴 요약(apex_sinip_sum_v1)을 <b>읽기만</b> 합니다. 막지는 않습니다 —
     경력자는 바로 여기서 시작해도 됩니다.
   ⚠ 세금은 「요건 충족 시」 · 판단은 세무 전문가 · 변액은 원금이 보장되지 않습니다 · 숫자(한도 · 나이 · 개월)는
     적지 않습니다 (2번). */
var VC_KEY = 'bohum_var_v1', VC_SUM = 'bohum_var_sum_v1', VC_SINIP = 'apex_sinip_sum_v1';
var VC_STEPS = [
  { k: 'V1', ico: '🧭', t: '돈의 지도 — 쓸 날로 그릇을 나눈다',
    goal: '고객의 돈을 「상품」 이 아니라 「쓸 날」 로 먼저 나눠 말할 수 있다.',
    see: [ { bm: 'BM6', p: 9 }, { bm: 'BM7', p: 20 }, { bm: 'BM7', p: 26 }, { fm: 'basic' } ],
    pass: '종이 없이 1분 — 「돈은 쓸 날로 그릇을 나눠요」 를 우리 집 예로 말한다.' },
  { k: 'V2', ico: '🏦', t: '금리와 세계 경제 — 예금만으로 왜 모자라나',
    goal: '예금 이자에서 물가를 빼 보는 법, 금리가 오르면 채권이 왜 내리는지를 그림 한 장으로 설명한다.',
    see: [ { fm: 'rate', s: [4, 13, 21] } ],
    pass: '「금리 오른다는데 예금이 낫지 않아요?」(덱 21장)에 짝 앞에서 답한다.' },
  { k: 'V3', ico: '📘', t: '변액의 구조 — 보험 안에 든 투자 계좌',
    goal: '변액이 무엇인지 · 최저보증이 언제 작동하는지 · 언제 꺼내지 않는지를 안다.',
    see: [ { bm: 'BM7', p: 31 }, { bm: 'BM7', p: 32 }, { bm: 'BM7', p: 33 }, { bm: 'BM7', p: 39 }, { bm: 'BM6', p: 24 } ],
    pass: '「두 질문에 모두 네일 때만 변액을 꺼낸다」 의 두 질문과, 계약 전에 꼭 말할 다섯 줄을 말한다.' },
  { k: 'V4', ico: '💪', t: '파는 사람의 확신 — 손해 본 이유부터',
    goal: '변액으로 손해 본 사람들이 왜 손해였는지, 사업비가 무엇을 사는 돈인지, 제안서를 어디부터 읽는지 안다.',
    see: [ { fm: 'var', s: [8, 12, 15] } ],
    pass: '「왜 원금이 안 돼요?」(덱 12장)를 그림 한 장으로 고객에게 하듯 설명한다.' },
  { k: 'V5', ico: '🧾', t: '비과세는 조건 — 상품이 아니다',
    goal: '「비과세 상품」 이라고 말하지 않고, 「요건을 지키면 비과세」 와 세 문을 말한다. 판단은 세무 전문가에게.',
    see: [ { fm: 'tax', s: [3, 4, 8] }, { bm: 'BM6', p: 32 }, { bm: 'BM6', p: 39 } ],
    pass: '세 문의 이름을 숫자 없이, 「요건 충족 시」 를 빼지 않고 말한다.' },
  { k: 'V6', ico: '🤝', t: '비교해서 클로징 — 국민연금의 빈칸에서',
    goal: '국민연금 → 개인연금 → 변액을 한 걸음씩 견주고, 「하시겠어요?」 대신 「어느 쪽이 더 편하세요?」 로 묻는다.',
    see: [ { fm: 'close', s: [8, 11, 17, 18] }, { bm: 'BM7', p: 51 } ],
    pass: '짝과 롤플레이 — 덱 17장의 고객 말 셋을 받아 내고, 마지막을 질문으로 닫는다.' },
  { k: 'V7', ico: '💼', t: '큰 계약 — 부자 고객의 고민부터',
    goal: '큰 고객이 밤에 계산하는 것(세금 · 건강보험료 · 상속)을 먼저 묻고, 상품은 다섯째 걸음에 꺼낸다.',
    see: [ { fm: 'tax', s: [10, 14, 18] }, { fm: 'rich', s: [6, 21, 23] } ],
    pass: '큰 계약 여섯 걸음(부자고민 덱 23장)을 순서대로 말하고, 「딱 잘라 말하지 않는」 까닭을 댄다.' },
  { k: 'V8', ico: '🎤', t: '강의할 수 있는 사람 — 팀 앞에서 한 번',
    goal: '변액과 비과세, 그리고 큰 계약을 처음 듣는 사람에게 처음부터 끝까지 강의한다.',
    see: [ { fm: 'one' }, { fm: 'full' } ],
    pass: '관리자 앞에서 「변액과 비과세, 그리고 큰 계약」 강의를 끝까지 한다.' }
];

/* 🗣 걸음마다 「이렇게 말해요」 — 판 X902 (사장님 말씀 2026-12-14 「그 다음것 해」).
   ★ 새로 짓지 않습니다. 줄마다 <b>우리 덱 · 교재에 이미 있는 문장</b>을 그대로 옮깁니다 —
     src 에 적은 덱 장(fm · s) · 교재 쪽(bm · p)에서. check-varcourse [8] 이 빈칸을 지우고 글자 그대로 대조합니다.
   ★ 원문에 숫자(한도 · 금액 · 비율)가 있는 줄은 옮기지 않았습니다 — 6권 39쪽의 요건 숫자 줄이 그렇습니다 (2번).
   say 이렇게 말해요 · ask 물어볼 말 · obj 고객이 이렇게 말하면(c → a) · no 하지 않는 말(x → o) · tip 덱 노트 한 줄 */
var VC_TALK = {
  V1: { src: [ { bm: 'BM7', p: 26 }, { fm: 'close', s: 8 }, { fm: 'close', s: 17 }, { fm: 'rate', s: 21 } ],
    say: [ '3년 안에 쓰실 돈은 은행에 두세요. 10년 넘게 안 쓸 돈만 같이 보면 돼요.' ],
    ask: [ '은퇴하시면 한 달에 얼마 있으면 편하실까요?', '10년 넘게 안 쓰실 돈이 얼마쯤인지 먼저 같이 나눠 볼까요?' ],
    obj: [ { c: '국민연금 있잖아요.', a: '제일 좋은 1층이죠. 예상액이 필요하신 돈의 몇 %쯤인지 지금 같이 조회해 볼까요?' } ],
    tip: '예금을 깎아내리면 고객이 문을 닫아요.' },
  V2: { src: [ { fm: 'rate', s: 4 }, { fm: 'rate', s: 13 }, { fm: 'rate', s: 21 } ],
    say: [ '통장 이자에서 물가를 빼야 진짜 남는 돈이에요', '금리와 채권 값은 시소처럼 반대로 움직여요' ],
    ask: [ '혹시 세금이랑 물가를 빼고 남는 걸 계산해 보신 적 있으세요?' ],
    obj: [ { c: '요즘 예금 금리가 다시 올랐다던데, 그냥 예금이 낫지 않아요?', a: '맞아요, 올해 다시 올랐어요. 곧 쓰실 돈은 예금이 좋아요.' },
           { c: '금리가 또 바뀌면요?', a: '그게 제일 중요해요. 금리가 바뀌면 보험 안에서 펀드 비율을 다시 맞출 수 있어요.' } ],
    tip: '세 말풍선의 공통점 — 고객 말에 먼저 「맞아요」.' },
  V3: { src: [ { bm: 'BM7', p: 32 }, { bm: 'BM7', p: 33 }, { bm: 'BM7', p: 39 }, { fm: 'close', s: 17 } ],
    say: [ '변액은 보험 안에 든 투자 계좌예요. 그래서 손실이 날 수 있다는 것부터 말씀드릴게요.',
           '보증은 안전벨트예요. 원금 보장은 아니고, 정해진 때에만 작동해요.' ],
    ask: [ '10년 넘게 안 쓸 돈인가요? 분기마다 같이 봐도 괜찮으세요?' ],
    obj: [ { c: '원금 손실 나잖아요.', a: '날 수 있어요. 그래서 깰 일 없는 돈, 오래 두실 돈만 여쭤봐요. 짧은 돈은 예금이 맞아요.' } ],
    no: [ { x: '최저보증 = 원금보장', o: '보증은 안전벨트예요. 원금 보장은 아니고, 정해진 때에만 작동해요.' } ] },
  V4: { src: [ { fm: 'var', s: 12 }, { fm: 'var', s: 15 }, { fm: 'var', s: 35 } ],
    say: [ '고객님이 내신 돈이 어디로 가는지 같이 따라가 볼까요?', '제일 안 좋은 경우부터 같이 볼게요.',
           '이때 깨시면 이만큼이에요. 원금이 되는 해는 여기쯤이에요.' ],
    obj: [ { c: '기사 보니까 10년 넣어도 원금 수준이라던데요?', a: '맞아요, 저도 그 기사 봤어요. 평균은 그랬어요. 혹시 왜 그랬는지도 나와 있던데, 보셨어요?' },
           { c: '그래도 손해 볼 수 있잖아요.', a: '네, 손실이 날 수 있어요. 그래서 10년 넘게 안 쓰실 돈만 여쭤보는 거예요. 그런 돈이 얼마쯤 되세요?' } ],
    tip: '높은 칸부터 읽으면 계약은 쉽고 3년 뒤가 어려워요.' },
  V5: { src: [ { bm: 'BM6', p: 39 }, { fm: 'tax', s: 3 }, { fm: 'tax', s: 8 }, { fm: 'tax', s: 18 } ],
    say: [ '금액은 제가 단언하면 안 돼요. 세금은 세무사님과 같이 확인해 드릴게요.' ],
    obj: [ { c: '그래서 세금은 얼마나 아껴요? 무조건 비과세죠?', a: '세금 혜택은 있어요. 다만 요건을 지킬 때만이에요.' } ],
    no: [ { x: '한도 안이면 무조건 비과세예요', o: '한도에 더해 오래 두기 · 받는 방법 · 누구 이름인지까지 지켜야 해요. 처음부터 끝까지요.' },
          { x: '건보료 안 나와요 · 상속세 안 내요', o: '비과세소득은 건보료 매기는 소득에서 빠져요(요건 충족 시). 상속세는 누구 이름 · 누구 돈인지 같이 봐요.' },
          { x: '나중에 계약자 바꾸면 돼요', o: '바꾸는 날부터 다시 세요. 그래서 처음 이름이 중요해요.' } ],
    tip: '비과세는 「상품에 붙은 이름표」 가 아니라 「조건을 끝까지 지킨 사람이 받는 상」 이에요.' },
  V6: { src: [ { fm: 'close', s: 11 }, { fm: 'close', s: 17 }, { fm: 'close', s: 18 }, { bm: 'BM7', p: 51 } ],
    say: [ '대신 두 가지는 꼭 말씀드릴게요 — 손실이 날 수 있고, 사업비가 있어요.' ],
    ask: [ '지키는 쪽 하나로 채우실래요, 지키는 쪽과 키우는 쪽 둘로 나누실래요?',
           '사업비와 유지보너스는 제안서로 같이 보셨는데, 더 궁금하신 곳 있으세요?',
           '이 금액, 10년 동안 정말 괜찮으세요? 빠듯하시면 줄여서 시작하셔도 돼요.' ],
    obj: [ { c: '사업비가 아까워요.', a: '맞아요, 있어요. 제안서에서 얼마인지 같이 볼게요.' },
           { c: '저는 B가 끌리는데, 아내랑 얘기해 봐야 할 것 같아요.', a: '그게 맞아요. 다음에는 두 분 같이 뵐까요?' } ],
    tip: '마지막에 금액을 낮춰 주는 설계사를 고객은 믿습니다.' },
  V7: { src: [ { fm: 'tax', s: 14 }, { fm: 'tax', s: 18 }, { fm: 'rich', s: 6 }, { fm: 'rich', s: 21 } ],
    say: [ '재산을 한 장에 같이 정리해 볼까요?', '제가 아는 건 여기까지고, 세금은 세무 전문가와 같이 확인해 드릴게요' ],
    ask: [ '이 중에 요즘 제일 마음에 걸리는 게 뭐세요?', '은퇴하시면 매달 들어오는 돈이 어디어디서 나오세요?',
           '건강보험 고지서, 한 달에 얼마쯤 나오세요?', '혹시 세무사님께 예상 상속세 뽑아 보신 적 있으세요?' ],
    no: [ { x: '종신형은 한도 없으니 다 넣으세요', o: '종신형은 금액 한도 대신 평생 연금으로만 받아요. 그래도 되는 몫만 넣어요.' },
          { x: '자녀 이름으로 하면 세금 없어요', o: '실제로 누가 내느냐에 따라 증여 · 상속이 달라져요. 세무 전문가와 같이 볼게요.' } ],
    tip: '「얼마 넣으세요?」 로 시작하면 지고, 「재산을 한 장에 같이 정리해 볼까요?」 로 시작하면 이겨요.' },
  V8: { src: [ { fm: 'var', s: 38 }, { fm: 'var', s: 30 } ],
    ask: [ '고객님 돈 중에 10년 넘게 안 쓰셔도 되는 돈이 얼마쯤일까요?', '지키는 쪽과 키우는 쪽, 어느 쪽이 더 마음 편하세요? 둘로 나눠 보실래요?',
           '1년 뒤 이맘때 제가 먼저 연락드려도 될까요?', '그동안 어떻게 지내셨어요? 수입이나 쓰는 돈에 달라진 게 있으세요?',
           '지금 바구니, 마음에 맞으세요? 너무 오르내려서 불편하진 않으셨어요?' ],
    tip: '넷째 질문이 이 교재 전체의 결론이에요 — 계약서보다 다음 약속을 먼저 받아요.' }
};
/* ── 과정 표 — 변액(VAR) · 리스크 매니저(RM, rmcourse.js) 가 같은 그리기 한 벌을 씁니다 (5번 · 판 X963) ──
   걸음 · 화법 · 열쇠 · 머리글만 과정마다 다르고, 칸을 그리는 법 · 합격 누르기 · 요약 남기기는 여기 한 곳입니다.
   인자 없이 부르면 변액 과정입니다 — 원래 부르던 자리(check-varcourse · 성장 화면)가 그대로 돕니다. */
var VC_COURSES = {
  VAR: { id: 'VAR', key: VC_KEY, sum: VC_SUM, steps: VC_STEPS, talk: VC_TALK,
    kick: '전문가 2주 7일차를 더 깊게 · 여덟 걸음', h: '📈 변액 과정', ico: '📈', lv: '변액', nav: '변액 과정', navSub: '전문가 2주 7일차 · 더 깊게',
    sub: '돈의 지도 → 금리 → 변액의 구조 → 확신 → 비과세 → 클로징 → 큰 계약 → 강의',
    end: '여덟 걸음을 다 걸었습니다 — 이제 팀 앞에서 가르치는 사람입니다', gate: function(){ return vcSinipLine(); }, next: 'EX', nextLab: '전문가 2주로 돌아가기' }
};
function vcC(C){ return (C && C.steps) ? C : (VC_COURSES[C] || VC_COURSES.VAR); }
function vcSrcName(x){
  if(x.fm){ var d = (typeof window.fmOf === 'function') ? fmOf(x.fm) : null; return d ? '「' + d.t + '」 ' + x.s + '장' : ''; }
  var b = window.BOOKS && BOOKS[x.bm]; return b ? b.no + ' ' + x.p + '쪽' : '';
}
function vcTalkHtml(s, open, C){
  var T = vcC(C).talk[s.k]; if(!T) return '';
  function li(a){ return (a || []).map(function(x){ return '<li>' + vcEsc(x) + '</li>'; }).join(''); }
  var n = (T.say || []).length + (T.ask || []).length + (T.obj || []).length + (T.no || []).length;
  var h = '<details class="vc-talk"' + (open ? ' open' : '') + '><summary>🗣 이렇게 말해요 <i>' + n + '줄 · 우리 자료 그대로</i></summary>';
  if(T.say && T.say.length) h += '<div class="vc-tk"><b>이렇게 말해요</b><ul>' + li(T.say) + '</ul></div>';
  if(T.ask && T.ask.length) h += '<div class="vc-tk"><b>물어볼 말</b><ul>' + li(T.ask) + '</ul></div>';
  if(T.obj && T.obj.length) h += '<div class="vc-tk"><b>고객이 이렇게 말하면</b>' + T.obj.map(function(o){
    return '<p class="vc-c">고객 「' + vcEsc(o.c) + '」</p><p class="vc-a">→ ' + vcEsc(o.a) + '</p>'; }).join('') + '</div>';
  if(T.no && T.no.length) h += '<div class="vc-tk"><b>⛔ 하지 않는 말</b>' + T.no.map(function(o){
    return '<p class="vc-x">✕ ' + vcEsc(o.x) + '</p><p class="vc-o">✓ ' + vcEsc(o.o) + '</p>'; }).join('') + '</div>';
  if(T.tip) h += '<p class="vc-tip">💡 ' + vcEsc(T.tip) + '</p>';
  h += '<p class="vc-src">어디서 왔나 — ' + vcEsc(T.src.map(vcSrcName).filter(Boolean).join(' · ')) + '</p>';
  return h + '</details>';
}
function vcEsc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function vcRd(k){ try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } }
function vcState(C){ C = vcC(C); if(C.state) return C.state(); var v = vcRd(C.key) || {}; v.done = v.done || {}; return v; }   /* 판 X1037 — 전문가 2주는 점수를 정착 4주 교과서 한 곳에서 읽음 */
function vcToday(){ var d = new Date(); function p(n){ return (n < 10 ? '0' : '') + n; } return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function vcNext(v, C){ var S = vcC(C).steps; for(var i = 0; i < S.length; i++) if(!v.done[S[i].k]) return S[i]; return null; }
function vcDoneN(v, C){ var n = 0; vcC(C).steps.forEach(function(s){ if(v.done[s.k]) n++; }); return n; }
/* 앱 🌱 성장 화면이 읽는 요약 — 걸음 수 · 다음 걸음 이름을 여기 한 곳에서만 (5번) */
function vcSumWrite(v, C){
  C = vcC(C); if(!C.sum) return; var nx = vcNext(v, C);
  try{ localStorage.setItem(C.sum, JSON.stringify({ done: vcDoneN(v, C), of: C.steps.length,
    next: nx ? { k: nx.k, t: nx.ico + ' ' + nx.t } : null, at: Date.now() })); }catch(e){}
}
function vcSave(v, C){ try{ localStorage.setItem(vcC(C).key, JSON.stringify(v)); }catch(e){} vcSumWrite(v, C); }
function vcIsRoute(id){ return !!(id && VC_COURSES.hasOwnProperty(id)); }

/* 볼 것 한 줄 — 덱은 #FM-키, 교재는 #BMn-쪽. 이름은 그 자리(FM_DECKS · 덱 제목)에서 꺼냅니다 */
function vcSee(x){
  if(x.go){   /* 판 X1037 — 전문가 2주의 그날을 더 깊게 하는 과정(#VAR · #RM) */
    var G = VC_COURSES[x.go]; if(!G) return '';
    return '<a class="vc-see" href="#' + G.id + '"><b>' + vcEsc(G.h) + ' — 더 깊게</b><span>' + G.steps.length + '걸음 · ' + vcEsc(G.nav) + '</span></a>';
  }
  if(x.fm){
    var d = (typeof window.fmOf === 'function') ? fmOf(x.fm) : null; if(!d) return '';
    return '<a class="vc-see" href="#FM-' + x.fm + '"><b>' + d.ico + ' ' + vcEsc(d.t) + '</b>' +
      '<span>' + (x.s ? '특히 ' + x.s.join(' · ') + '장' : vcEsc((typeof fmMeta === 'function') ? fmMeta(d) : '')) + '</span></a>';
  }
  if(x.bm){
    var b = window.BOOKS && BOOKS[x.bm]; if(!b) return '';
    var pg = b.s && b.s[x.p - 1], nm = pg ? String(pg[1] || '').replace(/\s+/g, ' ') : '';   /* 쪽 제목은 books.js 의 BOOKS 그대로 */
    return '<a class="vc-see" href="#' + x.bm + '-' + x.p + '"><b>📕 ' + (nm ? vcEsc(nm) : vcEsc(b.role)) + '</b><span>' + vcEsc(b.no) + ' · ' + x.p + '쪽</span></a>';
  }
  return '';
}
function vcSinipLine(){
  var s = vcRd(VC_SINIP);
  if(!s) return '<div class="vc-gate"><b>🎓 정착 4주 교과서</b> — 아직 이 기기에서 연 적이 없습니다. 신입이면 앱 🌱 성장에서 먼저 시작하세요. 경력자는 바로 여기서 걸어도 됩니다.</div>';
  return '<div class="vc-gate' + (s.pass ? ' ok' : '') + '"><b>🎓 정착 4주 교과서</b> — ' + vcEsc(s.name || '') + ' · 과제 ' + (+s.done || 0) + ' / ' + (+s.of || 0) +
    ' · <b>' + vcEsc(s.text || '') + '</b>' + (s.pass ? ' — 이제 이 길입니다.' : ' — 교과서와 같이 걸어도 됩니다.') + '</div>';
}
/* 앞 과정이 남긴 요약을 읽기만 — 막지 않습니다. 다음 과정 칸은 그 과정 표의 머리글에서 꺼냅니다 */
function vcPrevLine(id){
  var P = VC_COURSES[id]; if(!P) return '';
  var s = vcRd(P.sum), all = s && s.of && s.done >= s.of;
  return '<div class="vc-gate' + (all ? ' ok' : '') + '"><b>' + vcEsc(P.h) + '</b> — ' +
    (s ? (+s.done || 0) + ' / ' + (+s.of || 0) + ' 합격' + (all ? ' — 이제 이 길입니다.' : ' — 같이 걸어도 됩니다.') : '아직 이 기기에서 연 적이 없습니다. 경력자는 바로 여기서 걸어도 됩니다.') + '</div>';
}
function vcNextCard(C){
  var N = C.next && VC_COURSES[C.next]; if(!N) return '';
  return '<a class="vc-next" href="#' + N.id + '"><b>' + vcEsc(C.nextLab || '다음 과정') + ' — ' + vcEsc(N.h) + '</b><span>' + vcEsc(N.sub) + '</span></a>';
}
function vcView(C){
  C = vcC(C);
  var v = vcState(C), nx = vcNext(v, C), n = vcDoneN(v, C), N = C.steps.length, RO = !!C.ro, OK = RO ? '완료' : '합격';
  vcSumWrite(v, C);
  var rows = C.steps.map(function(s, i){
    var d = v.done[s.k], here = nx && nx.k === s.k;
    return '<div class="vc-st' + (d ? ' done' : '') + (here ? ' here' : '') + '" id="vc-' + s.k + '">' +
      '<div class="vc-h"><span class="vc-no">' + (d ? '✓' : (i + 1)) + '</span><span class="vc-tt"><b>' + s.ico + ' ' + vcEsc(s.t) + '</b>' +
        (d ? '<i>' + OK + ' · ' + vcEsc(d) + (RO && v.score && v.score[s.k] ? ' · ' + v.score[s.k] + '점' : '') + '</i>' : (here ? '<i>지금 여기</i>' : (RO && v.score && v.score[s.k] ? '<i>' + v.score[s.k] + '점 · 다시 실습</i>' : ''))) + '</span></div>' +
      '<div class="vc-goal"><b>목표</b> ' + vcEsc(s.goal) + '</div>' +
      '<div class="vc-sees">' + s.see.map(vcSee).join('') + '</div>' +
      vcTalkHtml(s, here, C) +
      '<div class="vc-pass"><b>' + (RO ? '3점 기준' : '합격') + '</b> ' + vcEsc(s.pass) + '</div>' +
      (RO ? '<a class="vc-btn' + (d ? ' on' : '') + '" href="' + vcEsc(C.scoreHref) + '">' + (d ? '✓ 완료 — 점수 보기' : '📋 관리자와 점수 매기기') + '</a>' :
      '<button type="button" class="vc-btn' + (d ? ' on' : '') + '" data-vcpass="' + s.k + '" data-vcc="' + C.id + '">' + (d ? '✓ 합격 — 다시 누르면 지움' : '합격했어요') + '</button>') +
    '</div>';
  }).join('');
  return '<div class="bk vc" data-vcc="' + C.id + '">' +
    '<div class="bk-hd"><div class="bk-k">' + vcEsc(C.kick) + '</div>' +
      '<h2>' + vcEsc(C.h) + '</h2><p class="bk-sub">' + vcEsc(C.sub) + '</p>' +
      '<p class="bk-goal"><b>' + n + ' / ' + N + (C.unit || '') + ' ' + OK + '</b> ' + (nx ? '· 다음은 ' + nx.ico + ' ' + vcEsc(nx.t) : '· ' + vcEsc(C.end)) + '</p>' +
      '<div class="vc-bar"><i style="width:' + Math.round(n / N * 100) + '%"></i></div></div>' +
    C.gate() + rows + vcNextCard(C) +
    '<div class="foot">' + (RO ? '점수는 정착 4주 교과서의 「🎓 전문가 2주」 칸에서 관리자와 같이 매깁니다(3점 이상이면 그날 완료). ' : '합격은 스스로 누르고 이 기기에만 남습니다. ') + '세금은 요건 충족 시의 이야기이며 판단은 세무 전문가와 같이 합니다. ' +
      '보험료 · 보장은 심사 결과에 따릅니다. 변액은 원금이 보장되지 않습니다.</div>' +
  '</div>';
}
function vcPass(k, id){
  var C = vcC(id), v = vcState(C);
  if(v.done[k]) delete v.done[k]; else v.done[k] = vcToday();
  vcSave(v, C);
  var host = document.querySelector('.bk.vc[data-vcc="' + C.id + '"]'); if(host && host.parentNode) host.outerHTML = vcView(C);
}
document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-vcpass]') : null;
  if(!t) return;
  e.preventDefault(); vcPass(t.dataset.vcpass, t.dataset.vcc);
});
/* 왼쪽 메뉴 — 과정마다 한 줄 */
function vcNavHtml(id){
  var C = vcC(id), v = vcState(C);
  return '<a href="#' + C.id + '" data-id="' + C.id + '" title="' + vcEsc(C.navSub + ' · ' + C.nav) + '"><span class="lv">' + vcEsc(C.lv) + '</span>' +
    '<span class="tx">' + vcEsc(C.nav) + '<br><span style="font-size:11.5px;color:var(--ink3)">' + vcEsc(C.navSub) + ' · ' + vcDoneN(v, C) + ' / ' + C.steps.length + (C.unit || '') + ' ' + (C.ro ? '완료' : '합격') + '</span></span></a>';
}

(function(){
  var css =
  '.vc-bar{height:8px;border-radius:8px;background:#e5e8eb;overflow:hidden;margin-top:10px}.vc-bar i{display:block;height:100%;background:#1747d6;border-radius:8px}' +
  '.vc-gate{margin:14px 0;padding:12px 14px;border-radius:14px;background:#f2f4f6;color:#333d4b;font-size:14px;line-height:1.55}.vc-gate.ok{background:#e8f3ff}' +
  '.vc-st{background:#fff;border:1px solid #e5e8eb;border-radius:16px;padding:16px 16px 14px;margin:12px 0}' +
  '.vc-st.here{border-color:#1747d6;box-shadow:0 0 0 2px rgba(23,71,214,.12)}.vc-st.done{background:#f9fafb}' +
  '.vc-h{display:flex;gap:10px;align-items:flex-start}' +
  '.vc-no{flex:0 0 30px;height:30px;border-radius:50%;background:#e8f3ff;color:#1747d6;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}' +
  '.vc-st.done .vc-no{background:#1747d6;color:#fff}' +
  '.vc-tt b{display:block;font-size:17px;font-weight:800;color:#191f28;line-height:1.35}.vc-tt i{font-style:normal;font-size:13px;font-weight:700;color:#1747d6}' +
  '.vc-goal,.vc-pass{font-size:14.5px;color:#4e5968;line-height:1.6;margin-top:10px}.vc-goal b,.vc-pass b{color:#191f28;margin-right:4px}' +
  '.vc-sees{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}' +
  '.vc-see{display:flex;flex-direction:column;justify-content:center;min-height:44px;padding:7px 12px;border-radius:12px;border:1px solid #d1d6db;text-decoration:none;max-width:100%}' +
  '.vc-see b{font-size:13.5px;font-weight:700;color:#191f28;overflow-wrap:anywhere}.vc-see span{font-size:12.5px;color:#1747d6;font-weight:700}' +
  '.vc-btn{display:inline-flex;align-items:center;text-decoration:none;margin-top:12px;min-height:44px;padding:0 16px;border-radius:12px;border:0;background:#1747d6;color:#fff;font-size:15px;font-weight:800;cursor:pointer}' +
  '.vc-btn.on{background:#e8f3ff;color:#1747d6}' +
  '.vc-talk{margin-top:12px;border-radius:14px;background:#f9fafb;border:1px solid #e5e8eb}' +
  '.vc-talk>summary{list-style:none;display:flex;align-items:center;gap:8px;min-height:48px;padding:0 14px;cursor:pointer;font-size:15px;font-weight:800;color:#191f28}' +
  '.vc-talk>summary::-webkit-details-marker{display:none}.vc-talk>summary i{font-style:normal;font-size:13px;font-weight:700;color:#4e5968}' +
  '.vc-talk>summary::after{content:"▾";margin-left:auto;color:#4e5968}.vc-talk[open]>summary::after{content:"▴"}' +
  '.vc-tk{padding:4px 14px 8px}.vc-tk>b{display:block;font-size:13.5px;font-weight:800;color:#1747d6;margin:6px 0 4px}' +
  '.vc-tk ul{margin:0;padding-left:18px}.vc-tk li{font-size:15px;color:#191f28;line-height:1.6;margin:3px 0;word-break:keep-all}' +
  '.vc-c,.vc-x{margin:8px 0 2px;font-size:14.5px;color:#4e5968;line-height:1.55;word-break:keep-all}' +
  '.vc-a,.vc-o{margin:0 0 4px;font-size:15px;color:#191f28;line-height:1.6;word-break:keep-all}' +
  '.vc-x{color:#b42318}.vc-o{color:#0b6b3f;font-weight:600}' +
  '.vc-tip{margin:4px 14px 6px;font-size:14px;color:#4e5968;line-height:1.55;word-break:keep-all}' +
  '.vc-src{margin:0 14px 12px;font-size:13px;color:#4e5968;line-height:1.5}' +
  '.vc-next{display:flex;flex-direction:column;gap:4px;margin:14px 0;padding:14px 16px;border-radius:16px;background:#e8f3ff;text-decoration:none;min-height:44px}' +
  '.vc-next b{font-size:16px;font-weight:800;color:#1747d6}.vc-next span{font-size:13.5px;color:#333d4b;line-height:1.5;word-break:keep-all}';
  var s = document.createElement('style'); s.id = 'vcCss'; s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
})();
