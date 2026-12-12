/* ══ 🎬 간단 PPT — 핵심만 여섯 장 (판 X807) ═══════════════════════════════════════
   사장님 말씀 (2026-12-09) 「질문으로 보기는, PPT 간소화 버전 만들어서, 핵심만 나눠줘」
   (앞서 2026-11 「PPT 는 발표자 보기에서 다음 장이 미리 보여야 상담 · 강의가 매끄럽다 — 클릭 애니메이션으로 막히지 않게」)

   장마다 <b>위에 묻는 말 하나 · 아래 답 하나</b> — 한 장에 한 가지만.
     ① 지금 매달 얼마 내고 계세요?        ② 무엇을 남기고 무엇을 정리할까요?
     ③ 정리하면 무엇이 빠지나요? (해지가 있을 때만)   ④ 무엇이 늘어나나요?
     ⑤ 그래서 보험료는요?                  ⑥ 꼭 같이 확인할 것
   ★ 장 안에서 한 단계씩 나오는 움직임은 <b>없습니다</b> — 누르면 바로 다음 장. 그래서 발표자 보기의
     「다음 장」 이 늘 그 장 그대로 보입니다.
   ★ 🎤 발표자 보기 — 지금 장(크게) · 다음 장(작게) · 이 장에서 할 말(조심스럽게 · 묻는 말 섞어서).
   ★ 숫자는 이 화면 셈 그대로 (premCalc · calc · diff · tally · bctAll) · 모르면 「모름」 (1 · 5번).
   ★ 예전 「🙂 질문으로 보기」(ba-ask.js · baqOpen) 는 되돌림용으로 남겨 두고 단추만 이리로 옮겼습니다.
   이름은 전부 blt* · CSS 는 #bltBox 안에만. */
var BLT = { cur: 0, pres: false, sl: [] };

function bltNm(k) { return typeof bctNm === 'function' ? bctNm(k) : (SNAME[k] || k); }
function bltAmt(k, v) { return typeof bctAmt === 'function' ? bctAmt(k, v) : man(v) + '원'; }
function bltWho() { return (typeof btkWho === 'function') ? btkWho() : '고객님'; }
function bltPols() { return (typeof btkPols === 'function') ? btkPols() : []; }
function bltPrem(x) { return (typeof btkPremTxt === 'function') ? btkPremTxt(x) : ''; }

function bltSlides() {
  var C = calc(), D = (typeof btkDiff === 'function') ? btkDiff(C) : diff(C), P = premCalc(), X = (typeof bctAll === 'function') ? bctAll() : null, L = bltPols(), sl = [];
  var nowL = L.filter(function (x) { return x.a !== 'new'; });
  var td = new Date();
  /* 표지 */
  sl.push({ t: '표지', q: '', h: '<div class="bl-cv"><p>보장 점검 · ' + td.getFullYear() + '.' + (td.getMonth() + 1) + '.' + td.getDate() + '</p><h1>' + esc(bltWho()) + '<br>보험, 핵심만 보겠습니다</h1>' +
    '<div class="bl-k3"><div><span>지금 보험</span><b>' + S.before.length + '건</b></div><div><span>새로 드는 보험</span><b>' + S.after.length + '건</b></div><div><span>월 보험료</span><b>' + fee(P.monB) + ' → ' + fee(P.monA) + '</b></div></div></div>',
    say: '오늘은 길게 말씀드리지 않고 핵심만 여섯 장으로 보여 드릴게요. 보시다가 궁금한 곳 있으시면 언제든 멈추셔도 돼요. 괜찮으실까요?' });
  /* ① 지금 */
  sl.push({ t: '지금 보험', q: '지금 매달 얼마 내고 계세요?', h: '<div class="bl-big"><span>지금 · 월</span><b>' + fee(P.monB) + '</b><small>' + nowL.length + '건 · 납입이 끝난 계약은 빼고 셈</small></div>' +
    '<ul class="bl-ls">' + nowL.map(function (x) { return '<li><b>' + esc(x.nm) + '</b><small>' + esc(x.co) + '</small><i>' + (x.done ? '납입 끝남' : (x.prem === null ? '모름' : '월 ' + fee(x.prem))) + '</i></li>'; }).join('') + '</ul>',
    say: '먼저 지금 내고 계신 걸 같이 볼게요. 혹시 이 중에 「이건 뭐였더라」 싶은 보험이 있으세요? 생각보다 많은 분들이 그러세요.' });
  /* ② 남기고 정리 */
  var col = function (a, t) { var R = L.filter(function (x) { return x.a === a; }); return '<div class="bl-c ' + 'bl-' + a + '"><h3>' + t + ' <em>' + R.length + '</em></h3>' + (R.length ? R.map(function (x) { return '<p><b>' + esc(x.nm) + '</b><small>' + bltPrem(x) + '</small></p>'; }).join('') : '<p class="bl-no">없음</p>') + '</div>'; };
  sl.push({ t: '남기고 · 정리', q: '무엇을 남기고, 무엇을 정리할까요?', h: '<div class="bl-cols">' + col('keep', '그대로 유지') + col('endo', '일부 변경') + col('cancel', '정리(해지)') + col('new', '새로 가입') + '</div>',
    say: '남길 것과 정리할 것을 나눠 봤어요. 정리하는 쪽은 아까워 보일 수 있어서, 하나씩 왜 그런지 말씀드려도 될까요?' });
  /* ③ 빠지는 것 */
  if (X && X.ks.length) {
    var ch = function (st, t) { var ks = X.ks.filter(function (k) { return bctState(k, X.C) === st; }); return ks.length ? '<div class="bl-ch ' + 'bl-' + st + '"><h3>' + t + ' <em>' + ks.length + '</em></h3>' + ks.slice(0, 8).map(function (k) { return '<span>' + esc(bltNm(k)) + ' <i>' + bltAmt(k, X.keys[k]) + '</i></span>'; }).join('') + (ks.length > 8 ? '<span class="bl-m">외 ' + (ks.length - 8) + '가지</span>' : '') + '</div>' : ''; };
    sl.push({ t: '빠지는 것', q: '정리하면 무엇이 빠지나요?', h: '<div class="bl-chs">' + ch('x', '🔴 없어져요') + ch('h', '🟠 줄어들어요') + ch('o', '🟢 새 보험으로 채워져요') + '</div>' +
      '<p class="bl-nt">매달 아끼는 보험료 <b>' + (X.save === null ? '모름' : fee(X.save)) + '</b></p>',
      say: X.st.x ? '정리하면 빠지는 것도 솔직하게 먼저 보여 드릴게요. 빨간 것들은 바꾼 뒤에 없어지는 거예요. 이 중에 꼭 남기고 싶으신 게 있으실까요?' : '정리해도 빠지는 보장은 새 보험으로 다 채워지게 맞춰 봤어요. 그래도 한 번 같이 확인해 보실래요?' });
  }
  /* ④ 늘어나는 것 */
  var bar = function (b, a) { var m = Math.max(b || 0, a || 0) || 1; return '<span class="bl-br"><i class="bl-b" style="width:' + Math.round((b || 0) / m * 100) + '%"></i><i class="bl-a" style="width:' + Math.round((a || 0) / m * 100) + '%"></i></span>'; };
  sl.push({ t: '늘어나는 것', q: '바꾸면 무엇이 늘어나나요?', h: D.gain.length ? '<ul class="bl-gl">' + D.gain.slice(0, 6).map(function (x) { return '<li><b>' + esc(bltNm(x.k)) + '</b><span>' + (x.b ? bltAmt(x.k, x.b) : '없음') + ' → <em>' + bltAmt(x.k, x.a) + '</em></span>' + bar(x.b, x.a) + '</li>'; }).join('') + '</ul>' +
    (D.gain.length > 6 ? '<p class="bl-nt">그 밖에 ' + (D.gain.length - 6) + '가지 — 표로 따로 보여 드립니다</p>' : '') : '<p class="bl-nt">늘어나는 보장은 없습니다.</p>',
    say: '바꾸면 이런 보장들이 새로 생기거나 커져요. 혹시 이 중에 가족분들 중에 겪으신 병이 있으세요? 있으시면 그 이야기부터 같이 해 볼게요.' });
  /* ⑤ 보험료 */
  var d = P.monD;
  sl.push({ t: '보험료', q: '그래서 보험료는요?', h: '<div class="bl-pm"><div><span>지금</span><b>' + fee(P.monB) + '</b></div><i>→</i><div class="bl-a"><span>바꾸면</span><b>' + fee(P.monA) + '</b></div></div>' +
    (d !== null && d !== undefined ? '<p class="bl-pd ' + 'bl-' + (d > 0 ? 'up' : (d < 0 ? 'dn' : '')) + '">' + (d === 0 ? '매달 그대로' : '매달 <b>' + fee(Math.abs(d)) + '</b> ' + (d > 0 ? '더' : '덜')) + '</p>' : '<p class="bl-nt">보험료를 다 알지 못해 견주지 않습니다.</p>') +
    ((P.noPremB || P.noPremA) ? '<p class="bl-nt">보험료를 안 적은 계약은 합계에서 뺐습니다.</p>' : ''),
    say: d > 0 ? '매달 조금 더 드는 건 맞아요. 이 정도면 생활에 부담이 되실까요? 부담되시면 줄일 수 있는 곳도 같이 찾아볼게요.' : '보험료는 이렇게 돼요. 이 금액이면 오래 유지하시기에 편하실까요?' });
  /* ⑥ 꼭 확인할 것 */
  var cx = L.some(function (x) { return x.a === 'cancel'; }), chk = [];
  if (D.loss.length) chk.push('줄어드는 보장 <b>' + D.loss.length + '가지</b> — ' + D.loss.slice(0, 3).map(function (x) { return esc(bltNm(x.k)); }).join(' · ') + (D.loss.length > 3 ? ' …' : ''));
  if (cx) chk.push('기존 보험을 해지하고 새로 가입하면 ① 질병이력, 연령증가 등으로 가입이 거절되거나 보험료가 인상될 수 있고 ② 새로운 면책기간 적용 및 보장 제한 등 불이익이 생길 수 있습니다 — <b>새 보험이 확정된 뒤에</b> 정리합니다');
  chk.push('보험료 · 보장은 <b>심사 결과에 따릅니다</b> · 세부사항은 약관을 함께 봅니다');
  sl.push({ t: '꼭 확인', q: '마지막으로, 꼭 같이 확인할 것', h: '<ol class="bl-ck">' + chk.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>',
    say: '마지막으로 꼭 확인하실 것만 말씀드릴게요. 특히 새 보험은 심사가 끝나고 확정된 다음에 기존 걸 정리하는 순서로 갈게요. 오늘 보신 것 중에 한 번 더 보고 싶으신 장 있으세요?' });
  return sl;
}

function bltSlide(s, i, n) {
  return '<div class="bl-sl" data-i="' + i + '"><div class="bl-top"><span>' + esc(bltWho()) + ' · 보장 점검</span><span>' + (i + 1) + ' / ' + n + '</span></div>' +
    (s.q ? '<h2 class="bl-q">' + esc(s.q) + '</h2>' : '') + '<div class="bl-bd">' + s.h + '</div>' +
    '<div class="bl-fn">보험료 · 보장은 심사 결과에 따릅니다</div></div>';
}
function bltOpen() {
  if (!S.before.length && !S.after.length) { toast('지금 보험부터 넣어 주세요', 4000); return; }
  BLT.sl = bltSlides(); BLT.cur = Math.min(BLT.cur, BLT.sl.length - 1);
  var box = document.getElementById('bltBox');
  if (!box) { box = document.createElement('div'); box.id = 'bltBox'; box.className = 'noprint-no'; document.body.appendChild(box); }
  box.style.display = 'flex'; document.body.classList.add('blt-on');
  bltPaint();
}
function bltPaint() {
  var box = document.getElementById('bltBox'); if (!box) return;
  var n = BLT.sl.length, i = BLT.cur, s = BLT.sl[i], nx = BLT.sl[i + 1];
  box.className = BLT.pres ? 'bl-pres' : '';
  box.innerHTML = '<div class="bl-bar"><b>🎬 간단 PPT</b><span>' + (i + 1) + ' / ' + n + ' · ' + esc(s.t) + '</span>' +
    '<button onclick="bltPres()">' + (BLT.pres ? '🖥 화면만' : '🎤 발표자 보기') + '</button><button onclick="bltPrint()">🖨 PDF</button><button onclick="bltClose()">✕ 닫기</button></div>' +
    '<div class="bl-stage"><div class="bl-main"><div class="bl-fit">' + bltSlide(s, i, n) + '</div></div>' +
    (BLT.pres ? '<aside><div class="bl-nx"><p>다음 장</p>' + (nx ? '<div class="bl-mini"><div class="bl-fit">' + bltSlide(nx, i + 1, n) + '</div></div>' : '<div class="bl-end">마지막 장입니다</div>') + '</div>' +
      '<div class="bl-say"><p>🗣 이 장에서 할 말</p><div>' + esc(s.say || '') + '</div></div></aside>' : '') + '</div>' +
    '<div class="bl-nav"><button onclick="bltGo(-1)" ' + (i ? '' : 'disabled') + '>← 앞 장</button><div class="bl-dots">' + BLT.sl.map(function (x, k) { return '<button class="' + 'bl-' + (k === i ? 'on' : '') + '" onclick="bltTo(' + k + ')" aria-label="' + (k + 1) + '장">' + (k + 1) + '</button>'; }).join('') + '</div><button onclick="bltGo(1)" ' + (i < n - 1 ? '' : 'disabled') + '>다음 장 →</button></div>' +
    '<div class="bl-prt">' + BLT.sl.map(function (x, k) { return bltSlide(x, k, n); }).join('') + '</div>';
  bltFit();
}
function bltFit() {
  var box = document.getElementById('bltBox'); if (!box) return;
  [].forEach.call(box.querySelectorAll('.bl-main,.bl-mini'), function (w) {
    var f = w.querySelector('.bl-fit'); if (!f) return;
    var sc = Math.min(w.clientWidth / 1280, w.clientHeight / 720); if (!(sc > 0)) sc = 0.5;
    f.style.transform = 'scale(' + sc + ')'; f.style.left = Math.max(0, (w.clientWidth - 1280 * sc) / 2) + 'px'; f.style.top = Math.max(0, (w.clientHeight - 720 * sc) / 2) + 'px';
  });
}
function bltGo(d) { BLT.cur = Math.max(0, Math.min(BLT.sl.length - 1, BLT.cur + d)); bltPaint(); }
function bltTo(k) { BLT.cur = k; bltPaint(); }
function bltPres() { BLT.pres = !BLT.pres; bltPaint(); }
function bltClose() { var b = document.getElementById('bltBox'); if (b) b.style.display = 'none'; document.body.classList.remove('blt-on'); }
/* 쪽 크기는 <b>이 인쇄 때만</b> 1280×720 — 늘 걸어 두면 A4 보고서 인쇄까지 바뀝니다 */
function bltPrint() {
  var pg = document.createElement('style'); pg.id = 'bltPage'; pg.textContent = '@page{size:1280px 720px;margin:0}'; document.head.appendChild(pg);
  document.body.classList.add('blt-print');
  setTimeout(function () { window.print(); setTimeout(function () { document.body.classList.remove('blt-print'); pg.remove(); }, 400); }, 60);
}
document.addEventListener('keydown', function (e) {
  if (!document.body.classList.contains('blt-on')) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); bltGo(1); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); bltGo(-1); }
  else if (e.key === 'Escape') bltClose();
});
window.addEventListener('resize', function () { if (document.body.classList.contains('blt-on')) bltFit(); });

(function () {
  var st = document.createElement('style'); st.id = 'bltCss'; st.textContent = [
    '#bltBox{position:fixed;inset:0;z-index:2147482000;background:#0F172A;display:none;flex-direction:column;color:#fff}',
    '#bltBox .bl-bar{display:flex;gap:8px;align-items:center;padding:8px 12px}#bltBox .bl-bar b{font-size:16px}#bltBox .bl-bar span{flex:1;font-size:14px;opacity:.8}',
    '#bltBox button{min-height:44px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;padding:0 14px;font-weight:700;cursor:pointer}',
    '#bltBox button[disabled]{opacity:.35;cursor:default}',
    '#bltBox .bl-stage{flex:1;display:flex;gap:12px;padding:0 12px;min-height:0}',
    '#bltBox .bl-main{flex:1;position:relative;min-height:0;overflow:hidden}',
    '#bltBox .bl-fit{position:absolute;width:1280px;height:720px;transform-origin:0 0}',
    '#bltBox aside{width:340px;display:flex;flex-direction:column;gap:10px}#bltBox aside p{margin:0 0 6px;font-size:13px;opacity:.75;font-weight:700}',
    '#bltBox .bl-mini{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:8px;outline:2px solid #3B82F6}',
    '#bltBox .bl-end{aspect-ratio:16/9;display:grid;place-items:center;border:1px dashed rgba(255,255,255,.3);border-radius:8px;font-size:14px;opacity:.7}',
    '#bltBox .bl-say{flex:1;background:rgba(255,255,255,.06);border-radius:10px;padding:12px;overflow:auto}#bltBox .bl-say div{font-size:17px;line-height:1.7}',
    '#bltBox .bl-nav{display:flex;gap:8px;align-items:center;justify-content:center;padding:10px}#bltBox .bl-dots{display:flex;gap:4px}#bltBox .bl-dots button{min-width:44px;padding:0}#bltBox .bl-dots .bl-on{background:#3B82F6;border-color:#3B82F6}',
    '#bltBox .bl-prt{display:none}',
    /* 장 — 1280×720 */
    '#bltBox .bl-sl{width:1280px;height:720px;box-sizing:border-box;background:#fff;color:#191F28;padding:44px 64px 36px;display:flex;flex-direction:column;letter-spacing:-.5px;border-radius:6px}',
    '#bltBox .bl-sl .bl-top{display:flex;justify-content:space-between;font-size:18px;color:#8B95A1;font-weight:700}',
    '#bltBox .bl-sl .bl-q{font-size:50px;line-height:1.25;margin:22px 0 26px;color:#1B64DA}',
    '#bltBox .bl-sl .bl-bd{flex:1;min-height:0}#bltBox .bl-sl .bl-fn{font-size:15px;color:#8B95A1;text-align:right}',
    '#bltBox .bl-cv{display:flex;flex-direction:column;justify-content:center;height:100%}#bltBox .bl-cv p{font-size:24px;color:#6B7684;margin:0 0 10px;font-weight:700}#bltBox .bl-cv h1{font-size:66px;line-height:1.2;margin:0 0 40px}',
    '#bltBox .bl-k3{display:grid;grid-template-columns:1fr 1fr 2fr;gap:16px}#bltBox .bl-k3 div,#bltBox .bl-big{background:#F2F4F6;border-radius:18px;padding:20px 24px}',
    '#bltBox .bl-k3 span,#bltBox .bl-big span{display:block;font-size:22px;color:#6B7684;font-weight:700}#bltBox .bl-k3 b{font-size:38px}',
    '#bltBox .bl-big{display:inline-block;margin-bottom:18px}#bltBox .bl-big b{font-size:60px;color:#1B64DA}#bltBox .bl-big small{display:block;font-size:18px;color:#8B95A1}',
    '#bltBox .bl-ls{list-style:none;margin:0;padding:0;columns:2;column-gap:30px}#bltBox .bl-ls li{display:flex;gap:10px;align-items:baseline;padding:10px 0;border-bottom:1px solid #E5E8EB;font-size:24px;break-inside:avoid}',
    '#bltBox .bl-ls small{color:#8B95A1;font-size:17px;flex:1}#bltBox .bl-ls i{font-style:normal;font-weight:800}',
    '#bltBox .bl-cols{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;height:100%}#bltBox .bl-cols .bl-c{border-radius:18px;padding:18px;overflow:hidden}',
    '#bltBox .bl-c h3{margin:0 0 10px;font-size:26px}#bltBox .bl-c h3 em{font-style:normal;opacity:.7}#bltBox .bl-c p{margin:0 0 10px;font-size:21px;line-height:1.3}#bltBox .bl-c p small{display:block;font-size:16px;color:#6B7684}#bltBox .bl-c .bl-no{color:#8B95A1}',
    '#bltBox .bl-c.bl-keep{background:#E6F6EA}#bltBox .bl-c.bl-endo{background:#FFF1E0}#bltBox .bl-c.bl-cancel{background:#FFE9E9}#bltBox .bl-c.bl-new{background:#E8F1FF}',
    '#bltBox .bl-chs{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}#bltBox .bl-ch{border-radius:18px;padding:16px;background:#F9FAFB}#bltBox .bl-ch h3{margin:0 0 10px;font-size:24px}',
    '#bltBox .bl-ch span{display:block;font-size:19px;font-weight:700;padding:6px 0;border-top:1px solid #E5E8EB}#bltBox .bl-ch span i{font-style:normal;color:#6B7684;font-weight:600}#bltBox .bl-ch .bl-m{color:#6B7684}',
    '#bltBox .bl-ch.bl-x{background:#FFF5F5}#bltBox .bl-ch.bl-h{background:#FFF8F0}#bltBox .bl-ch.bl-o{background:#F3FBF5}',
    '#bltBox .bl-nt{font-size:22px;color:#4E5968;margin:16px 0 0}',
    '#bltBox .bl-gl{list-style:none;margin:0;padding:0}#bltBox .bl-gl li{display:grid;grid-template-columns:1fr auto;gap:4px 16px;padding:10px 0;border-bottom:1px solid #E5E8EB}',
    '#bltBox .bl-gl b{font-size:25px}#bltBox .bl-gl span{font-size:22px}#bltBox .bl-gl em{font-style:normal;color:#1B64DA;font-weight:800}',
    '#bltBox .bl-br{grid-column:1/-1;display:grid;gap:3px}#bltBox .bl-br i{display:block;height:9px;border-radius:5px;min-width:2px}#bltBox .bl-br .bl-b{background:#C9CDD2}#bltBox .bl-br .bl-a{background:#1B64DA}',
    '#bltBox .bl-pm{display:flex;align-items:center;gap:30px;margin-top:40px}#bltBox .bl-pm div{flex:1;background:#F2F4F6;border-radius:22px;padding:30px;text-align:center}#bltBox .bl-pm .bl-a{background:#E8F1FF}',
    '#bltBox .bl-pm span{display:block;font-size:26px;color:#6B7684;font-weight:700}#bltBox .bl-pm b{font-size:68px}#bltBox .bl-pm .bl-a b{color:#1B64DA}#bltBox .bl-pm i{font-style:normal;font-size:50px;color:#8B95A1}',
    '#bltBox .bl-pd{text-align:center;font-size:34px;margin-top:26px}#bltBox .bl-pd.bl-up b{color:#E03131}#bltBox .bl-pd.bl-dn b{color:#2F9E44}',
    '#bltBox .bl-ck{margin:0;padding-left:34px}#bltBox .bl-ck li{font-size:26px;line-height:1.55;margin-bottom:18px}',
    '#bltBox.bl-pres .bl-stage aside{display:flex}',
    '@media(max-width:900px){#bltBox aside{display:none!important}}',
    '@media print{body.blt-print>*:not(#bltBox){display:none!important}body.blt-print #bltBox{position:static;display:block!important;background:#fff}',
    ' body.blt-print #bltBox .bl-bar,body.blt-print #bltBox .bl-stage,body.blt-print #bltBox .bl-nav{display:none!important}',
    ' body.blt-print #bltBox .bl-prt{display:block!important}body.blt-print #bltBox .bl-prt .bl-sl{page-break-after:always;break-after:page;border-radius:0}}'
  ].join('\n'); document.head.appendChild(st);
})();
