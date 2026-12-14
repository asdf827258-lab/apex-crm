/* 📈 변액 과정 — 신입 4주 다음 길 (판 X885)
   사장님 말씀 2026-12-14 「이걸 이어서 더욱 더 전문가로 성장하도록 변액교육 보험마스터아카데미에
   변액교육으로 이어지기로 해줘」.

   ◾ 신입 4주 교과서(앱 🌱 성장 → 🎓)를 마친 설계사가 <b>다음에 걷는 한 길</b>입니다. #VAR 한 화면.
   ◾ 걸음마다 볼 것은 <b>이미 있는 자료</b>만 가리킵니다 — 재무 마스터 덱(finbooks.js 의 FM_DECKS 키)과
     보험 마스터 6 · 7권의 쪽(#BM7-31 처럼). 덱 · 쪽을 베껴 적지 않습니다 (5번).
     ★ 쪽 번호와 장 번호는 check-varcourse 가 실제 파일의 제목과 대조합니다 — 덱을 고치면 빨간불.
   ◾ 합격은 「종이 없이 말로」 — 설계사가 스스로 누르고, 그날 날짜가 적힙니다(이 기기 · bohum_var_v1).
   ◾ 앱 🌱 성장 화면이 「변액 과정 몇 걸음째」 를 보여 주도록 짧은 요약(bohum_var_sum_v1)을 남깁니다.
     걸음 수 · 이름을 앱이 따로 들고 있지 않게 하려는 것입니다 (5번).
   ◾ 신입 4주 판정은 교과서가 남긴 요약(apex_sinip_sum_v1)을 <b>읽기만</b> 합니다. 막지는 않습니다 —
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

function vcEsc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function vcRd(k){ try{ return JSON.parse(localStorage.getItem(k) || 'null'); }catch(e){ return null; } }
function vcState(){ var v = vcRd(VC_KEY) || {}; v.done = v.done || {}; return v; }
function vcToday(){ var d = new Date(); function p(n){ return (n < 10 ? '0' : '') + n; } return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function vcNext(v){ for(var i = 0; i < VC_STEPS.length; i++) if(!v.done[VC_STEPS[i].k]) return VC_STEPS[i]; return null; }
function vcDoneN(v){ var n = 0; VC_STEPS.forEach(function(s){ if(v.done[s.k]) n++; }); return n; }
/* 앱 🌱 성장 화면이 읽는 요약 — 걸음 수 · 다음 걸음 이름을 여기 한 곳에서만 (5번) */
function vcSumWrite(v){
  var nx = vcNext(v);
  try{ localStorage.setItem(VC_SUM, JSON.stringify({ done: vcDoneN(v), of: VC_STEPS.length,
    next: nx ? { k: nx.k, t: nx.ico + ' ' + nx.t } : null, at: Date.now() })); }catch(e){}
}
function vcSave(v){ try{ localStorage.setItem(VC_KEY, JSON.stringify(v)); }catch(e){} vcSumWrite(v); }
function vcIsRoute(id){ return id === 'VAR'; }

/* 볼 것 한 줄 — 덱은 #FM-키, 교재는 #BMn-쪽. 이름은 그 자리(FM_DECKS · 덱 제목)에서 꺼냅니다 */
function vcSee(x){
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
  if(!s) return '<div class="vc-gate"><b>🎓 신입 4주 교과서</b> — 아직 이 기기에서 연 적이 없습니다. 신입이면 앱 🌱 성장에서 먼저 시작하세요. 경력자는 바로 여기서 걸어도 됩니다.</div>';
  return '<div class="vc-gate' + (s.pass ? ' ok' : '') + '"><b>🎓 신입 4주 교과서</b> — ' + vcEsc(s.name || '') + ' · 과제 ' + (+s.done || 0) + ' / ' + (+s.of || 0) +
    ' · <b>' + vcEsc(s.text || '') + '</b>' + (s.pass ? ' — 이제 이 길입니다.' : ' — 교과서와 같이 걸어도 됩니다.') + '</div>';
}
function vcView(){
  var v = vcState(), nx = vcNext(v), n = vcDoneN(v), N = VC_STEPS.length;
  vcSumWrite(v);
  var rows = VC_STEPS.map(function(s, i){
    var d = v.done[s.k], here = nx && nx.k === s.k;
    return '<div class="vc-st' + (d ? ' done' : '') + (here ? ' here' : '') + '" id="vc-' + s.k + '">' +
      '<div class="vc-h"><span class="vc-no">' + (d ? '✓' : (i + 1)) + '</span><span class="vc-tt"><b>' + s.ico + ' ' + vcEsc(s.t) + '</b>' +
        (d ? '<i>합격 · ' + vcEsc(d) + '</i>' : (here ? '<i>지금 여기</i>' : '')) + '</span></div>' +
      '<div class="vc-goal"><b>목표</b> ' + vcEsc(s.goal) + '</div>' +
      '<div class="vc-sees">' + s.see.map(vcSee).join('') + '</div>' +
      '<div class="vc-pass"><b>합격</b> ' + vcEsc(s.pass) + '</div>' +
      '<button type="button" class="vc-btn' + (d ? ' on' : '') + '" data-vcpass="' + s.k + '">' + (d ? '✓ 합격 — 다시 누르면 지움' : '합격했어요') + '</button>' +
    '</div>';
  }).join('');
  return '<div class="bk vc">' +
    '<div class="bk-hd"><div class="bk-k">신입 4주 다음 · 여덟 걸음</div>' +
      '<h2>📈 변액 과정</h2><p class="bk-sub">돈의 지도 → 금리 → 변액의 구조 → 확신 → 비과세 → 클로징 → 큰 계약 → 강의</p>' +
      '<p class="bk-goal"><b>' + n + ' / ' + N + ' 합격</b> ' + (nx ? '· 다음은 ' + nx.ico + ' ' + vcEsc(nx.t) : '· 여덟 걸음을 다 걸었습니다 — 이제 팀 앞에서 가르치는 사람입니다') + '</p>' +
      '<div class="vc-bar"><i style="width:' + Math.round(n / N * 100) + '%"></i></div></div>' +
    vcSinipLine() + rows +
    '<div class="foot">합격은 스스로 누르고 이 기기에만 남습니다. 세금은 요건 충족 시의 이야기이며 판단은 세무 전문가와 같이 합니다. ' +
      '보험료 · 보장은 심사 결과에 따릅니다. 변액은 원금이 보장되지 않습니다.</div>' +
  '</div>';
}
function vcPass(k){
  var v = vcState();
  if(v.done[k]) delete v.done[k]; else v.done[k] = vcToday();
  vcSave(v);
  var host = document.querySelector('.bk.vc'); if(host && host.parentNode) host.outerHTML = vcView();
}
document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-vcpass]') : null;
  if(!t) return;
  e.preventDefault(); vcPass(t.dataset.vcpass);
});
/* 왼쪽 메뉴 — 보험 마스터 묶음 끝, 심화3 재무 마스터 앞에 한 줄 */
function vcNavHtml(){
  var v = vcState();
  return '<a href="#VAR" data-id="VAR" title="신입 4주 다음 · 변액 과정 여덟 걸음"><span class="lv">변액</span>' +
    '<span class="tx">변액 과정<br><span style="font-size:11.5px;color:var(--ink3)">신입 4주 다음 · ' + vcDoneN(v) + ' / ' + VC_STEPS.length + ' 합격</span></span></a>';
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
  '.vc-btn{margin-top:12px;min-height:44px;padding:0 16px;border-radius:12px;border:0;background:#1747d6;color:#fff;font-size:15px;font-weight:800;cursor:pointer}' +
  '.vc-btn.on{background:#e8f3ff;color:#1747d6}';
  var s = document.createElement('style'); s.id = 'vcCss'; s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
})();
