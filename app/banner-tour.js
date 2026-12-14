/* ══════════════════════════════════════════════════════════════════
   banner-tour.js — 🧭 3W 축하 배너 <b>차례대로 도움말</b> (판 X845 · 새 양식 문구 판 X900)

   사장님 말씀 (2026-12-12) — 「사용설명서는 여기 들어가면, 차례대로 도움말로
   띄워서 뭐부터 해야하는지 알려주면돼 어렵지 않으니까」

   두 가지만 합니다.
   ① 말풍선 안내 — 처음 들어오면(탭마다 한 번) 칸을 하나씩 짚어 차례를 알려 줍니다.
      위 「❓ 사용법」 으로 언제든 다시 봅니다. 「그만 보기」 를 누르면 끝.
   ② 지금 할 일 — 지금 채워야 할 칸 <b>하나</b>에 금빛 테두리를 두르고, 위 한 줄에
      「👉 지금 할 일」 을 적습니다. 사진 → 주수 → 성함 → 만들기 → 저장 차례로 따라갑니다.

   · 서버를 부르지 않습니다 — 「봤다」 표시는 이 기기에만(apex_banner_tour_v1).
   · 차례를 아는 곳은 BNT_NEXT 한 곳입니다(5번) — 말풍선과 금빛 테두리가 같은 표를 봅니다.
   점검 : scripts/check-banner.js [19] [20]
   ══════════════════════════════════════════════════════════════════ */
'use strict';

var BNT_KEY = 'apex_banner_tour_v1';
/* 말풍선 차례 — 탭마다 */
var BNT_STEPS = {
  one: [
    {sel:'#drop',    t:'① 사진 고르기',   d:'배경이 단색인 프로필 사진이 가장 잘 됩니다. 사진은 서버로 가지 않습니다.'},
    {sel:'#weeks',   t:'② 주수',          d:'50 · 100 · 200 처럼 숫자만 적으세요.'},
    {sel:'#name',    t:'③ 성함',          d:'직함 · 소속(예: 온탑사업단 ○○지점)도 적으면 배너에 같이 나옵니다.'},
    {sel:'#themes',  t:'④ 색',            d:'네이비 · 와인 · 블랙골드 · 샴페인 중에서 고릅니다.'},
    {sel:'#layouts', t:'⑤ 3W 배치',       d:'A 는 한 줄, B 는 3W 를 크게 두 줄로.'},
    {sel:'#modes',   t:'⑥ 사진 종류',     d:'사진을 보고 저절로 골라집니다 — 얼굴만 크게 나온 사진은 「얼굴 위주」(팔짱 상반신으로), 이미 상반신 사진은 「이미 상반신」. 다르게 하고 싶을 때만 바꾸세요.'},
    {sel:'#make',    t:'⑦ 배너 만들기',   d:'다 됐으면 누르세요. 그다음 ⬇ 저장 또는 💬 카톡으로 보내기.'},
    {sel:'#adj',     t:'어색하면',        d:'목·어깨가 어긋나 보이면 여기서 크기 · 좌우 · 위아래를 맞춥니다.'}
  ],
  many: [
    {sel:'#bnbTpl',    t:'① 엑셀 양식 받기', d:'양식을 받아 한 줄에 한 분씩 적습니다. 꼭 적을 칸은 성함 · 주수. 사업단 · 지점 칸은 따로 적으면 「온탑사업단 ○○지점」 한 줄로 이어집니다.'},
    {sel:'#bnbXlDrop', t:'② 엑셀 넣기',      d:'채운 엑셀(또는 CSV)을 고르세요.'},
    {sel:'#bnbPhDrop', t:'③ 사진 여러 장',   d:'한꺼번에 고르세요. 파일 이름에 성함이 있으면(예: 홍길동.png) 저절로 짝지어집니다.'},
    {sel:'#bnbList',   t:'④ 짝 확인',        d:'표에서 ✓ 인지 보세요. ✗ 인 분은 맨 앞 「사진」 칸에서 그분 사진을 고르면 됩니다. 이미 상반신 사진은 몸을 저절로 안 붙입니다.'},
    {sel:'#bnbGo',     t:'⑤ 모두 만들기',    d:'빠진 줄은 만들지 않고 까닭을 적어 드립니다. 폰은 한 분에 10초 안팎.'},
    {sel:'#bnbZip',    t:'⑥ ZIP 받기',       d:'한 번에 받습니다. 어색한 분만 그 칸 ✏️ 고치기로 손보면 됩니다.'}
  ]
};

function bntTab(){ return document.getElementById('batch').hidden ? 'one' : 'many'; }
function bntSeen(){ try { return JSON.parse(localStorage.getItem(BNT_KEY) || '{}') || {}; } catch (e) { return {}; } }
function bntMark(tab){ try { var s = bntSeen(); s[tab] = 1; localStorage.setItem(BNT_KEY, JSON.stringify(s)); } catch (e) {} }

/* ---------------- ② 지금 할 일 — 차례를 아는 곳은 여기 하나 ---------------- */
function bntNext(){
  if (bntTab() === 'one'){
    var o = typeof bnOpts === 'function' ? bnOpts() : {};
    if (!bnState.src)        return {sel:'#drop',  t:'사진부터 골라 주세요'};
    if (!o.weeks)            return {sel:'#weeks', t:'주수를 적어 주세요'};
    if (!o.name)             return {sel:'#name',  t:'성함을 적어 주세요'};
    if (!bnState.lastFull)   return {sel:'#make',  t:'「배너 만들기」 를 누르세요'};
    return {sel:'#share', t:'다 됐습니다 — 저장하거나 카톡으로 보내세요'};
  }
  if (!bnb.rows)             return {sel:'#bnbXlDrop', t:'명단 엑셀을 넣어 주세요 (양식이 없으면 위 📄 양식 받기)'};
  if (!bnb.files.length)     return {sel:'#bnbPhDrop', t:'사진을 한꺼번에 골라 주세요'};
  var ok = bnb.items.filter(function(it){ return !it.why.length; }).length,
      made = bnb.items.filter(function(it){ return it.blob; }).length;
  if (bnb.busy)              return {sel:'#bnbGo', t:'만드는 중입니다 — 화면을 켜 두세요'};
  if (!ok)                   return {sel:'#bnbList', t:'만들 수 있는 줄이 없습니다 — 표의 ✗ 까닭을 고쳐 다시 넣어 주세요'};
  var nopic = bnb.items.filter(function(it){ return !it.file && it.name && it.weeks; }).length;
  if (!made && nopic)        return {sel:'#bnbList', t:'사진 짝이 안 된 분 ' + nopic + '명 — 표 맨 앞 「사진」 칸에서 고르거나, 그대로 「모두 만들기」'};
  if (!made)                 return {sel:'#bnbGo', t:'「모두 만들기」 를 누르세요'};
  return {sel:'#bnbZip', t:'다 됐습니다 — 📦 ZIP 으로 받으세요'};
}
var bntLast = null;
function bntPaintNext(){
  var n = bntNext(), line = document.getElementById('bntNow');
  if (line) line.innerHTML = '👉 <b>지금 할 일</b> — ' + n.t;
  if (bntLast && bntLast !== n.sel){ var p = document.querySelector(bntLast); if (p) p.classList.remove('bnt-next'); }
  var el = document.querySelector(n.sel); if (el) el.classList.add('bnt-next');
  bntLast = n.sel;
}

/* ---------------- ① 말풍선 안내 ---------------- */
var bntRun = null;   /* {tab, i} */
function bntClose(){
  ['bntMask', 'bntTip'].forEach(function(id){ var e = document.getElementById(id); if (e) e.remove(); });
  if (bntRun) bntMark(bntRun.tab);
  bntRun = null;
}
function bntShow(){
  var st = BNT_STEPS[bntRun.tab], s = st[bntRun.i], el = document.querySelector(s.sel);
  if (!el || !el.offsetHeight){ bntRun.i++; if (bntRun.i < st.length) return bntShow(); return bntClose(); }
  if (el.tagName === 'DETAILS') el.open = false;
  el.scrollIntoView({block:'center', behavior:'auto'});
  var mask = document.getElementById('bntMask'), tip = document.getElementById('bntTip');
  if (!mask){ mask = document.createElement('div'); mask.id = 'bntMask'; mask.className = 'bnt-mask'; document.body.appendChild(mask); }
  if (!tip){
    tip = document.createElement('div'); tip.id = 'bntTip'; tip.className = 'bnt-tip'; tip.setAttribute('role', 'dialog');
    document.body.appendChild(tip);
    tip.addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'next'){ bntRun.i++; if (bntRun.i >= BNT_STEPS[bntRun.tab].length) bntClose(); else bntShow(); }
      else if (a === 'prev'){ bntRun.i = Math.max(0, bntRun.i - 1); bntShow(); }
      else bntClose();
    });
  }
  var last = bntRun.i === st.length - 1;
  tip.innerHTML = '<div class="bnt-n">' + (bntRun.i + 1) + ' / ' + st.length + '</div><b>' + s.t + '</b><p>' + s.d + '</p>' +
    '<div class="bnt-b">' + (bntRun.i ? '<button type="button" data-a="prev">이전</button>' : '') +
    '<button type="button" data-a="stop">그만 보기</button><button type="button" data-a="next" class="go">' + (last ? '시작하기' : '다음 ›') + '</button></div>';
  requestAnimationFrame(function(){
    var r = el.getBoundingClientRect(), pad = 6, vw = window.innerWidth, vh = window.innerHeight;
    mask.style.left = (r.left - pad) + 'px'; mask.style.top = (r.top - pad) + 'px';
    mask.style.width = (r.width + pad*2) + 'px'; mask.style.height = (r.height + pad*2) + 'px';
    var tw = Math.min(340, vw - 24); tip.style.width = tw + 'px';
    var th = tip.offsetHeight, left = Math.max(12, Math.min(vw - tw - 12, r.left + r.width/2 - tw/2));
    var below = r.bottom + pad + 12, above = r.top - pad - 12 - th;
    tip.style.left = left + 'px';
    tip.style.top = (below + th < vh || above < 0 ? Math.min(below, vh - th - 12) : above) + 'px';
  });
}
function bntStart(tab){
  bntClose();
  bntRun = {tab: tab || bntTab(), i: 0};
  bntShow();
}

function bntInit(){
  var css = document.createElement('style');
  css.textContent =
    '.bnt-now{max-width:1100px;margin:12px auto 0;padding:10px 16px;border-radius:12px;background:#fff;border:1px solid var(--line);font-size:15px;color:var(--txt)}' +
    '.bnt-now b{color:var(--gold2)}' +
    '.bnt-next{outline:3px solid #d8a94e!important;outline-offset:3px;border-radius:12px;box-shadow:0 0 0 6px #f3dfb066;transition:outline-color .2s}' +
    '.bnt-mask{position:fixed;z-index:9998;border-radius:14px;box-shadow:0 0 0 9999px rgba(20,16,10,.55);pointer-events:none;transition:all .2s}' +
    '.bnt-tip{position:fixed;z-index:9999;background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 12px 40px #0005;font-size:15px;line-height:1.55;color:#1d1a16}' +
    '.bnt-tip b{font-size:17px;color:#8a6424}.bnt-tip p{margin:6px 0 10px}' +
    '.bnt-n{font-size:12px;color:#8a7e6c;margin-bottom:2px}' +
    '.bnt-b{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}' +
    '.bnt-b button{min-height:44px;padding:0 14px;border-radius:10px;border:1px solid #e4dccb;background:#fbf9f4;font:inherit;font-size:15px;cursor:pointer}' +
    '.bnt-b .go{background:#8a6424;border-color:#8a6424;color:#fff;font-weight:700}' +
    '.bnt-help{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:#fff;font:inherit;font-size:15px;cursor:pointer;margin-top:10px}';
  document.head.appendChild(css);
  /* 「❓ 사용법」 단추 · 「👉 지금 할 일」 한 줄 */
  var hb = document.createElement('button'); hb.type = 'button'; hb.id = 'bntHelp'; hb.className = 'bnt-help'; hb.textContent = '❓ 사용법 — 차례대로 보기';
  hb.addEventListener('click', function(){ bntStart(); });
  document.querySelector('header').appendChild(hb);
  var now = document.createElement('div'); now.id = 'bntNow'; now.className = 'bnt-now'; now.setAttribute('aria-live', 'polite');
  var main = document.querySelector('main'); main.parentNode.insertBefore(now, main);
  /* 무엇이 바뀌면 「지금 할 일」 을 다시 — 누르고 적을 때 · 안내 글이 바뀔 때 (서버 안 부름) */
  ['input', 'change', 'click'].forEach(function(ev){ document.addEventListener(ev, function(){ setTimeout(bntPaintNext, 30); }, true); });
  ['msg', 'bnbMsg', 'bnbList'].forEach(function(id){
    var e = document.getElementById(id); if (e) new MutationObserver(function(){ bntPaintNext(); }).observe(e, {childList:true, characterData:true, subtree:true});
  });
  window.addEventListener('resize', function(){ if (bntRun) bntShow(); });
  /* 여러 명 탭을 처음 열면 그 탭 안내 */
  document.getElementById('tabs').addEventListener('click', function(){
    setTimeout(function(){ var t = bntTab(); if (!bntSeen()[t] && !bntRun) bntStart(t); bntPaintNext(); }, 60);
  });
  bntPaintNext();
  if (!bntSeen().one) setTimeout(function(){ bntStart('one'); }, 400);
}
bntInit();
