/* 🎓 재무 마스터 — 보험 마스터 아카데미 안의 탭 하나 (판 X809)
   사장님 말씀 2026-12-09 「앱 메뉴에 붙여줘 - 보험마스터아카데미 안에다가」.

   ◾ 교재 맨 위 탭 줄 끝에 [🎓 재무 마스터] 가 섭니다(탭은 books.js 의 bkTabsHtml 한 곳 · 5번).
     #FIN = 덱 선반, #FM-<키> = 그 덱을 교재 안 틀로 엽니다.
   ◾ 덱 목록은 아래 FM_DECKS <b>한 곳</b>입니다. 덱 파일은 app/재무설계/ 에 그대로 있고 여기서는 가리키기만 합니다
     (덱을 베끼지 않음 · 5번). 장 수(n)는 check-acfin 이 실제 파일의 장과 대조합니다 — 덱을 고치고 여기를 안 고치면 빨간불.
   ◾ 분(m)은 덱 표지 · 대본 합이 그렇게 적은 것만 적습니다. 모르는 것은 비웁니다(1번).
   ◾ 진도는 세지 않습니다 — 이 덱들은 진도를 알려 오지 않습니다. 「본 만큼」 을 지어 적지 않습니다(1번). */
var FM_GROUPS = [
  { k: 'lec',  t: '강의 — 처음 듣는 분께' },
  { k: 'deep', t: '깊이 — 하나씩 파고들기' },
  { k: 'talk', t: '상담 — 계산하고 마무리하기' },
  { k: 'old',  t: '처음 만든 판' }
];
var FM_DECKS = [
  { k: 'full',  g: 'lec',  f: '금리에서_큰계약까지_82장.html',   ico: '🎓', n: 82, m: 174,
    t: '은행 금리에서 큰 계약까지 — 1부 + 2부', d: '1부 금리 · 연금 · 인구 · 비과세 37장 → 2부 변액 · 비과세 · 큰 계약 45장, 한 덱으로 이어서 (판 X811)' },
  /* 판 X813 — 사장님 말씀 2026-12-09 「이 자료와 재무설계 계산기를 통해서 교육강의자료를 … 마지막에 한장으로 고객의 앞으로 금융로드맵」.
     장은 그 파일 안 SL 표 하나에서 그려 <section> 글자로는 못 셉니다 — 장 수(28)는 check-fpbasic 이 브라우저로 셉니다(n 은 비움 · 1번) */
  { k: 'basic', g: 'lec',  f: '재무설계기초_강의.html',          ico: '🧭', n: 0,  m: 0,
    t: '재무설계의 기초 — 한 장 금융로드맵까지', d: '인생 시계 · 일곱 가지 필수자금 · 주택 · 교육 · 노후 · 지키기 · 금리 → 마지막 장에서 고객 한 분의 로드맵' },
  { k: 'rate',  g: 'lec',  f: '금리에서_비과세까지_37장.html',   ico: '🏦', n: 37, m: 84,
    t: '은행 금리에서 비과세까지', d: '은행 금리 → 세계 경제 → 변액 → 국민연금 · 건강보험 → 저출산 · 베이비부머 → 비과세의 자리' },
  /* 판 X1080 — 사장님 말씀 2026-12-19 「더 자세히 준비해서 50분 교육 자료 만들어줘」 → 「금리 · 연금 · 비과세」 */
  { k: 'rfifty', g: 'lec',  f: '금리에서_비과세까지_50분.html',   ico: '⏱', n: 29, m: 50,
    t: '금리에서 비과세까지 — 50분 강의', d: '37장을 50분 · 29장으로 — 장마다 자세한 강사 대본 · 짝 연습 · 확인 다섯 문제' },
  /* 판 X1082 — 사장님 말씀 2026-12-19 「그리고 달러 기축통화의 매력 … 핫한 etf 내용까지」 · 50분 강의의 짝 */
  { k: 'usetf', g: 'lec',  f: '달러에서_ETF까지_40분.html',      ico: '💵', n: 23, m: 40,
    t: '달러에서 ETF까지 — 40분 강의', d: '기축통화 · 물가 · 미국 세금이 생기는 세 자리 · 채권과 금리 · 펀드 · ETF 종류 · 올해 많이 산 ETF와 금감원 경고' },
  /* 판 X1083 — 사장님 말씀 2026-12-19 「우리나라 경제에 대한 이해와 미국에 대한 비교와 이해 노후의 차이가 왜 다른지까지도」 */
  { k: 'krus',  g: 'lec',  f: '한국과_미국_경제와노후_30분.html', ico: '🌏', n: 18, m: 30,
    t: '한국과 미국 — 경제와 노후 30분 강의', d: '수출 · 반도체에 기대는 한국 경제 · 인구 · 집과 예금에 몰린 가계 재산 · 나라 연금 · 퇴직연금 · 노인 빈곤 — 노후가 다른 네 가지 이유' },
  /* 판 X1084 — 사장님 말씀 2026-12-19 「지금까지 말한걸 합쳐서 변액의 우위와, 압도적인 공부를 할수 있도록 그리고 비과세 포트폴리오 예시 까지 해봐」 */
  { k: 'vaedge', g: 'lec', f: '변액의_우위_85분.html',          ico: '⭐', n: 41, m: 85,
    t: '변액의 우위 — 깊이 공부와 비과세 포트폴리오', d: '1강 변액 이해(무엇 · 금리형과 차이 · 세 가족 · 한 계약의 일생) + 배운 것 모으기 → 변액이 앞서는 줄 · 지는 줄 → 속까지 공부(📚 깊이) → 돈에 이름 붙이기 · 포트폴리오 예시 셋' },
  /* 판 X1086 — 사장님 말씀 2026-12-20 「내가 자세히 설명할수 있는 강의자료도 이 자료 외에 띄울수 있도록 … 설명하는 내가 말해줄수 있도록」.
     덱이 아니라 강사만 보는 해설서라 장(section)이 없습니다 — n 은 비움. 장마다 해설이 있는지는 check-vaguide 가 덱과 대조합니다 */
  { k: 'vaguide', g: 'lec', f: '변액의_우위_강사해설.html',      ico: '📖', n: 0,  m: 0,
    t: '변액의 우위 — 강사 해설서', d: '⭐ 덱 옆에 따로 띄우는 강사만 보는 화면 — 41장마다 목적 · 풀어서 말하기 · 알고 들어가기 · 나올 질문 · 조심할 말 · 덱을 넘기면 따라와요' },
  /* 판 X1218 — 사장님 말씀 2026-12-25 「1월달에 내가 연금 니가 가진 매력이 뭔데? 로 … 결론은 연금 = 보험 노후를 지키는건 연금이 아닌 보험이다, 분배 에 대해서도」 · 2시간 교육 */
  { k: 'pawhy', g: 'lec', f: '연금의_매력_2시간.html',        ico: '💘', n: 50, m: 120,
    t: '연금, 니가 가진 매력이 뭔데? — 2시간 교육', d: '노후 소개팅 — 예금 · 주식 · 부동산 · 연금 씨 → 매력 다섯(평생 · 물가 · 국민연금의 빈칸 · 세금 · 나눠 담기) → 가면을 벗은 연금 씨의 본명은 「보험」' },
  { k: 'one',   g: 'lec',  f: '변액비과세_통합강의_45장.html',  ico: '🎤', n: 45, m: 90,
    t: '변액과 비과세, 그리고 큰 계약', d: '변액 확신과 비과세 · 고액계약을 하나로 묶은 90분 강의' },
  { k: 'var',   g: 'deep', f: '변액확신_40장.html',             ico: '📘', n: 40, m: 0,
    t: '변액, 파는 사람의 확신', d: '실제 데이터 · 상품 해부 · 현장 대본' },
  { k: 'tax',   g: 'deep', f: '비과세_고액계약_20장.html',      ico: '🧾', n: 20, m: 0,
    t: '비과세, 그리고 큰 계약', d: '요건 지도 · 세 문 · 고액계약 풀어 가기' },
  { k: 'book',  g: 'deep', f: '연금세금_아카데미.html',          ico: '🎓', n: 0,  m: 0,
    t: '재무 마스터 아카데미 교재', d: '연금 · 세금 · 건강보험료 · 비과세 — 읽고 따라 계산하는 교재' },
  { k: 'rich',  g: 'talk', f: '부자고민_계산덱.html',            ico: '💼', n: 25, m: 60,
    t: '부자들의 고민, 숫자로 푼다', d: '고객 숫자를 넣어 그 자리에서 계산하는 발표 덱' },
  /* 판 X1129 — 사장님 말씀 2026-12-22 「앱 매뉴에 붙이고 PR열고 합쳐줘」 · 고객용 덱 + 그 부록 25장 · X1167 「피부양자 탈락 · 건보료 상승의 무서움」 두 장 · 「세금 구조를 알아야 하는 이유 → 달러 · 변액으로 지키기」 세 장을 더해 16장 */
  { k: 'tfa',   g: 'talk', f: 'TFA_종합재무설계_고객용.html', ico: '🤝', n: 16, m: 0,
    t: 'TFA 종합재무설계 — 고객 앞 16장', d: '20년 영상 → 세금 계단 → 피부양자 절벽 · 오르는 건보료 → 세금 구조를 알면 · 이제 지키러(달러 · 변액) → 그릇 → 왜 ETF가 아니라 보험인가 → 고객님 숫자 네 개를 넣으면 세 연금 비교 · 원금 회수 · 생활비 빈칸이 그 자리에서' },
  { k: 'tfaplus', g: 'talk', f: 'TFA_달러와보험_은퇴_25장.html',     ico: '💵', n: 25, m: 0,
    t: 'TFA — 달러와 보험으로 은퇴를 지키는 법 (설계사용 25장)', d: '고객용 덱의 부록 — 달러 에버리지 · 달러 세금 · 세금 세 갈래 · 과세이연 · GMDB · GMAB · 40세 실제 예시 · 꺼내는 순서' },
  { k: 'close', g: 'talk', f: '연금변액_클로징덱.html',          ico: '🤝', n: 20, m: 45,
    t: '국민연금에서 변액까지 — 비교해서 클로징', d: '국민연금 → 개인연금 → 변액 · 한 걸음씩 계산' },
  { k: 'why',   g: 'old',  f: '변액비과세_강의.html',            ico: '🎓', n: 0,  m: 90,
    t: '왜 변액인가, 왜 비과세인가', d: '처음 만든 90분 강의' },
  { k: 'sell',  g: 'old',  f: '연금변액비과세_정석.html',        ico: '📗', n: 0,  m: 90,
    t: '연금 · 변액 · 비과세 — 파는 법의 정석', d: '처음 만든 90분 덱' }
];
var FM_DIR = '../재무설계/';

function fmOf(k){ for(var i = 0; i < FM_DECKS.length; i++) if(FM_DECKS[i].k === k) return FM_DECKS[i]; return null; }
function fmSrc(x){ return FM_DIR + encodeURIComponent(x.f); }
function fmMeta(x){ var a = []; if(x.n) a.push(x.n + '장'); if(x.m) a.push(x.m + '분'); if(x.k === 'book') a.push('교재'); return a.join(' · '); }
function fmGroupName(g){ for(var i = 0; i < FM_GROUPS.length; i++) if(FM_GROUPS[i].k === g) return FM_GROUPS[i].t; return ''; }
function fmIsRoute(id){ return id === 'FIN' || /^FM-[a-z]+$/.test(id || ''); }

function fmShelf(){
  var rows = FM_GROUPS.map(function(gr){
    var list = FM_DECKS.filter(function(x){ return x.g === gr.k; });
    if(!list.length) return '';
    return '<h3 class="fm-gh">' + bkEsc(gr.t) + '</h3><div class="fm-grid">' + list.map(function(x){
      return '<div class="fm-card">' +
        '<a class="fm-open" href="#FM-' + x.k + '"><span class="fm-ico">' + x.ico + '</span>' +
          '<b>' + bkEsc(x.t) + '</b><em>' + bkEsc(fmMeta(x)) + '</em><span class="fm-d">' + bkEsc(x.d) + '</span></a>' +
        '<a class="fm-new" href="' + fmSrc(x) + '" target="_blank" rel="noopener">↗ 새 창</a>' +
      '</div>'; }).join('') + '</div>';
  }).join('');
  return '<div class="bk">' +
    '<div class="bk-hd"><div class="bk-k">재무 마스터 · 덱 ' + FM_DECKS.length + '개</div>' +
      '<h2>🎓 재무 마스터</h2><p class="bk-sub">금리 · 연금 · 변액 · 비과세 — 고객 앞 강의와 상담에 쓰는 덱</p>' +
      '<p class="bk-goal"><b>어디서부터</b> 처음이면 「은행 금리에서 비과세까지」 → 「변액과 비과세, 그리고 큰 계약」 순서로 보시면 됩니다</p></div>' +
    rows +
    '<div class="foot">본 자료는 내부 교육용입니다. 세금은 요건 충족 시의 이야기이며 판단은 세무 전문가와 같이 합니다. 보험료 · 보장은 심사 결과에 따르고, 변액은 원금이 보장되지 않습니다.</div>' +
  '</div>';
}

function fmDeck(k){
  var x = fmOf(k); if(!x) return fmShelf();
  var i = FM_DECKS.indexOf(x), prev = FM_DECKS[i - 1], next = FM_DECKS[i + 1];
  var flow = FM_DECKS.map(function(y){
    return '<a href="#FM-' + y.k + '" class="' + (y === x ? 'on' : '') + '"><b>' + y.ico + ' ' + bkEsc(y.t) + '</b><span>' + bkEsc(fmMeta(y)) + '</span></a>'; }).join('');
  return '<div class="bk">' +
    '<div class="bk-hd"><div class="bk-k">재무 마스터 · ' + bkEsc(fmGroupName(x.g)) + (fmMeta(x) ? ' · ' + bkEsc(fmMeta(x)) : '') + '</div>' +
      '<h2>' + x.ico + ' ' + bkEsc(x.t) + '</h2><p class="bk-sub">' + bkEsc(x.d) + '</p>' +
      '<div class="bk-flow fm-flow">' + flow + '</div></div>' +
    '<div class="bm-prog"><a class="bk-chip" href="#FIN"><em>‹</em>덱 선반</a>' +
      '<button type="button" class="bk-chip bk-show" data-fmshow="1"><em>⛶</em>발표 모드</button>' +
      '<a class="bk-chip" href="' + fmSrc(x) + '" target="_blank" rel="noopener"><em>↗</em>새 창</a></div>' +
    '<div class="bm-fw"><iframe id="fmFrame" class="bm-frame" title="' + bkEsc(x.t) + '" src="' + fmSrc(x) + '" loading="eager" allow="fullscreen" allowfullscreen></iframe></div>' +
    '<div class="bk-tip"><b>⛶ 발표 모드</b> = 이 덱을 전체 화면으로(Esc 로 나옴) · 덱 안을 한 번 누른 뒤 <b>→ ←</b> 로 넘깁니다 · ' +
      '발표자 보기(다음 장 미리보기)는 <b>↗ 새 창</b>으로 연 뒤 덱 아래 띠에서 엽니다</div>' +
    '<div class="bk-nav">' +
      (prev ? '<a href="#FM-' + prev.k + '">‹ ' + bkEsc(prev.t) + '</a>' : '<a href="#FIN">‹ 덱 선반</a>') +
      (next ? '<a href="#FM-' + next.k + '">' + bkEsc(next.t) + ' ›</a>' : '<a href="#FIN">덱 선반 ›</a>') +
    '</div>' +
    '<div class="foot">본 자료는 내부 교육용입니다. 세금은 요건 충족 시의 이야기이며 판단은 세무 전문가와 같이 합니다. 보험료 · 보장은 심사 결과에 따르고, 변액은 원금이 보장되지 않습니다.</div>' +
  '</div>';
}

/* 왼쪽 메뉴 「보험 마스터」 묶음 맨 끝, 심화 · 심화2 다음에 「심화3 재무 마스터」 한 줄 (판 X809 · 사장님 말씀
   「왼쪽 심화 메뉴에 넣어야 하는거 아니야?」). 덱마다 줄을 세우면 메뉴가 길어져 선반(#FIN) 하나로 들어갑니다 */
function fmNavHtml(){
  return '<a href="#FIN" data-id="FIN" title="심화 3 · 재무 마스터 — 금리 · 연금 · 변액 · 비과세 덱 ' + FM_DECKS.length + '개">' +
    '<span class="lv">심화3</span><span class="tx">재무 마스터<br><span style="font-size:11.5px;color:var(--ink3)">금리 · 연금 · 변액 · 비과세 · 덱 ' + FM_DECKS.length + '</span></span></a>';
}
/* 메뉴에서 켤 이름 — 선반이든 덱이든 「FIN」 하나 (지금 어느 화면인가는 한 곳만 · 5번) */
function fmNavId(id){ return fmIsRoute(id) ? 'FIN' : id; }

function fmView(id){ return id === 'FIN' ? fmShelf() : fmDeck(String(id).slice(3)); }

/* ⛶ 발표 모드 — 틀을 전체 화면으로. 전체 화면을 못 쓰는 곳(아이폰 · 앱 안 틀)은 새 창으로 엽니다 */
function fmShow(){
  var fr = document.getElementById('fmFrame'); if(!fr) return;
  var rq = fr.requestFullscreen || fr.webkitRequestFullscreen;
  var out = function(){ window.open(fr.src, '_blank', 'noopener'); };
  if(!rq || document.fullscreenEnabled === false){ out(); return; }
  try{ var pr = rq.call(fr); if(pr && pr.then) pr.then(function(){ try{ fr.focus(); }catch(e){} }, out); }catch(e){ out(); }
}
document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-fmshow]') : null;
  if(!t) return;
  e.preventDefault(); fmShow();
});

(function(){
  var css =
  '.fm-gh{font-size:16px;font-weight:800;color:#191f28;margin:22px 0 10px}' +
  '.fm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}' +
  '.fm-card{display:flex;flex-direction:column;background:#fff;border:1px solid #e5e8eb;border-radius:16px;overflow:hidden}' +
  '.fm-open{flex:1;display:flex;flex-direction:column;gap:4px;padding:16px 18px;text-decoration:none;min-height:44px}' +
  '.fm-open:hover{background:#f7f9fc}' +
  '.fm-ico{font-size:26px;line-height:1}' +
  '.fm-open b{font-size:17px;font-weight:800;color:#191f28;letter-spacing:-.01em}' +
  '.fm-open em{font-style:normal;font-size:13px;font-weight:700;color:#1747d6}' +
  '.fm-d{font-size:14px;color:#4e5968;line-height:1.5}' +
  '.fm-new{display:flex;align-items:center;justify-content:flex-end;min-height:44px;padding:0 18px;border-top:1px solid #f2f4f6;font-size:14px;font-weight:700;color:#1747d6;text-decoration:none}' +
  '.fm-flow{margin-top:12px;gap:4px}.fm-flow a{padding:5px 10px}.fm-flow a b{font-size:13px;font-weight:700}.fm-flow a span{display:none}' +
  '.bm-frame#fmFrame:fullscreen{width:100vw!important;height:100vh!important;max-height:none!important;aspect-ratio:auto!important}';
  var s = document.createElement('style'); s.id = 'fmCss'; s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
})();
