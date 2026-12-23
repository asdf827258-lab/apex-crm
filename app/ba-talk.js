/* ══ 💬 카톡 정리 — 보낼 글 + 한 장 그림 (판 X807) ══════════════════════════════
   사장님 말씀 (2026-12-09) —
     「카톡판 그림은, 너무 허접해 전체 보험이 어떻게 바뀌는지를 보내줘야지
       카톡 한장 -> 카톡 정리는, 보험이 어떻게 바뀌게 되는지 정리해서 카톡으로 보내줄수 있도록
       보험료 / 보험 뭐가 해지되고 유지인지 / 보험 전체적으로 어떻게 바뀌는지 / 설명글까지 작성하게해」

   한 창(#btkBox)에 둘을 같이 둡니다 —
     📝 보낼 글  : ① 보험료 ② 계약마다 유지 · 배서 · 해지 · 새로 ③ 해지로 빠지는 담보 ④ 전체가 이렇게 바뀜 ⑤ 설명글
                   (고칠 수 있는 칸 · 📋 복사 · 📤 보내기). 설명글은 사람처럼 — 조심스럽게, 묻는 말을 섞어서.
     🖼 한 장 그림: 세로로 긴 그림 <b>한 장</b>(1080px) — 보험료 지금 → 바꾸면 · 계약마다 · 늘어나는 보장 ·
                   줄어드는 보장 · 해지로 빠지는 것 · 한마디. 예전 「카톡판(여러 장)」 과 「카톡 한 장」 자리를 이것이 맡습니다.

   ★ 숫자는 이 화면 셈 그대로 — premCalc() · calc() · diff() · tally() · payCalc() · bctAll()(ba-cut.js). 새로 세지 않습니다 (5번).
   ★ 모르는 보험료는 「모름」 — 0 으로 적지 않습니다 (1번).
   ★ 이름은 기본 「고객님」 — 「이름 넣기」 를 한 번 더 눌러야 들어갑니다 (3번 · 나가는 자리는 가림이 기본).
   ★ 해지가 있으면 해지 불이익 ①② 를 심의 문구 그대로 · 「심사 결과에 따릅니다」 를 빼지 않습니다.
   ★ 그림은 이 기기에서 굽습니다(frH2c) — 고객 자료가 밖으로 안 나갑니다.
   이름은 전부 btk* · CSS 는 #btkBox · #btkHost 안에만. */
var BTK = { name: false, img: null };
var BTK_ACT = { keep: '유지', endo: '일부 변경(배서)', cancel: '해지', new: '새로 가입' };
var BTK_CXL = '기존 보험을 해지하고 새 보험에 가입하는 과정에서 ① 질병이력, 연령증가 등으로 가입이 거절되거나 보험료가 인상될 수 있습니다. ② 가입 상품에 따라 새로운 면책기간 적용 및 보장 제한 등 기타 불이익이 발생할 수 있습니다.';

function btkWho() { var n = (S.who && S.who.name) ? String(S.who.name).trim() : ''; return (BTK.name && n) ? n + ' 님' : '고객님'; }
function btkJ(w, a, b) { var c = String(w).replace(/[^가-힣]+$/, ''); c = c.charCodeAt(c.length - 1); if (!(c >= 0xAC00 && c <= 0xD7A3)) return a; return ((c - 0xAC00) % 28) ? a : b; }
function btkNm(k) { return typeof bctNm === 'function' ? bctNm(k) : (SNAME[k] || k); }
function btkAmt(k, v) { return typeof bctAmt === 'function' ? bctAmt(k, v) : man(v) + '원'; }
function btkMid(k) { var m = ''; STD.forEach(function (g) { g.rows.forEach(function (r) { if (r.k === k) m = g.mid; }); }); return m; }
/* 담보들 → 묶음 이름. 실손 · 배상 · 운전자보다 <b>큰 병(암 · 뇌 · 심장)</b>을 먼저 — 고객이 먼저 묻는 순서 */
var BTK_FIRST = ['암', '암 치료비', '뇌', '심장', '순환계 (뇌+심장)'];
function btkMids(list, byCount) {
  var c = {}, ord = {}, n = 0; STD.forEach(function (g) { if (ord[g.mid] === undefined) ord[g.mid] = n++; });
  list.forEach(function (k) { var m = btkMid(k); if (m) c[m] = (c[m] || 0) + 1; });
  var pr = function (m) { var i = BTK_FIRST.indexOf(m); return i < 0 ? 100 + (ord[m] || 0) : i; };
  return Object.keys(c).sort(function (a, b) { return byCount ? (c[b] - c[a]) || (pr(a) - pr(b)) : pr(a) - pr(b); });   /* 지금 가진 것은 「많이 든 쪽」 · 채우는 것은 큰 병 먼저 */
}
/* 늘고 준 담보 — 금액 크기 순(diff)이 아니라 위와 같은 순서로. 한도(배상 2억)가 맨 위에 서던 자리 */
function btkSortD(L) {
  var o = {}, n = 0; STD.forEach(function (g) { g.rows.forEach(function (r) { var i = BTK_FIRST.indexOf(g.mid); o[r.k] = (i < 0 ? 1000 : i * 100) + n++; }); });
  return L.slice().sort(function (a, b) { return (o[a.k] === undefined ? 1e5 : o[a.k]) - (o[b.k] === undefined ? 1e5 : o[b.k]); });
}
function btkDiff(C) { var D = diff(C); return { gain: btkSortD(D.gain), loss: btkSortD(D.loss) }; }
function btkPols() {
  var L = [];
  S.before.forEach(function (p, i) {
    var a = p.act || 'keep', pc = payCalc(p, 'before'), pa = a === 'endo' ? payCalc(p, 'after') : null;
    L.push({ p: p, a: a, nm: p.nm || ('계약 ' + (i + 1)), co: p.co || '', prem: pc.prem, prem2: pa ? pa.prem : null, done: pc.done });
  });
  S.after.forEach(function (p, i) { var pc = payCalc(p, 'after'); L.push({ p: p, a: 'new', nm: p.nm || ('새 제안 ' + (i + 1)), co: p.co || '', prem: pc.prem, prem2: null, done: false }); });
  return L;
}
function btkPremTxt(x) {
  if (x.a === 'cancel') return x.done ? '납입 끝난 계약' : (x.prem === null ? '월 보험료 모름' : '월 ' + fee(x.prem) + ' 안 냄');
  if (x.done) return '납입 끝남';
  if (x.prem === null) return '월 보험료 모름';
  return '월 ' + fee(x.prem) + (x.a === 'endo' && x.prem2 !== null && x.prem2 !== x.prem ? ' → ' + fee(x.prem2) : '');
}

/* ── 설명글 — 단정하지 않고, 묻는 말을 섞어서 ── */
function btkExplain() {
  var C = calc(), D = btkDiff(C), P = premCalc(), X = (typeof bctAll === 'function') ? bctAll() : null, L = btkPols();
  var who = btkWho(), out = [];
  var haveB = btkMids(Object.keys(C.b).filter(function (k) { return C.b[k] > 0; }), true).slice(0, 2);
  var up = btkMids(D.gain.map(function (x) { return x.k; })).slice(0, 3);
  var cx = L.filter(function (x) { return x.a === 'cancel'; }), nw = L.filter(function (x) { return x.a === 'new'; });
  out.push(who + ', 오늘 같이 본 보험을 한 번에 정리해 드릴게요.');
  if (haveB.length) out.push('지금 보험은 ' + haveB.join(' · ') + ' 쪽 위주로 준비돼 있었어요.');
  var mv = [];
  if (cx.length) mv.push(cx.map(function (x) { return x.nm; }).join(' · ') + btkJ(cx[cx.length - 1].nm, '을', '를') + ' 정리하고');
  if (nw.length) { var ln = nw[nw.length - 1].nm, lc = String(ln).replace(/[^가-힣]+$/, ''), cc = lc.charCodeAt(lc.length - 1), jo = (cc >= 0xAC00 && cc <= 0xD7A3 && (cc - 0xAC00) % 28 && (cc - 0xAC00) % 28 !== 8) ? '으로' : '로';
    mv.push(nw.map(function (x) { return x.nm; }).join(' · ') + jo); }
  if (up.length) out.push('이번에는 ' + (mv.length ? mv.join(' ') + ' ' : '') + up.join(' · ') + ' 쪽을 채우는 방향으로 정리해 봤어요.');
  else if (mv.length) out.push('이번에는 ' + mv.join(' ') + ' 정리하는 방향이에요.');
  var d = P.monD;
  if (P.noneB && d !== null && d !== undefined) out.push('새로 드는 보험료는 매달 ' + fee(P.monA) + '이에요.');   /* 판 X1097 — 지금 보험 0건 */
  else if (d !== null && d !== undefined) out.push(d === 0 ? '매달 보험료는 지금과 같아요.' : '매달 보험료는 ' + fee(Math.abs(d)) + ' ' + (d > 0 ? '늘어요' : '줄어요') + '.');
  if (X && X.st.x) {
    var gone = X.ks.filter(function (k) { return bctState(k, X.C) === 'x'; }).slice(0, 3).map(btkNm);
    out.push('다만 ' + gone.join(' · ') + btkJ(gone[gone.length - 1], '은', '는') + ' 바꾼 뒤에 없어져요. 이 부분은 꼭 같이 확인하고 정하면 좋겠어요.');
  }
  var ask = up[0] ? up[0] + ' 쪽' : '보장';
  out.push('혹시 지금 가장 마음 쓰이시는 게 ' + ask + '일까요, 아니면 보험료 쪽일까요? 편하실 때 짧게 통화로 한 번 같이 봐요 🙂');
  return out;
}

/* ── 📝 보낼 글 ── */
function btkText() {
  var C = calc(), D = btkDiff(C), P = premCalc(), X = (typeof bctAll === 'function') ? bctAll() : null, L = btkPols(), T = [];
  var td = new Date();
  T.push('📋 ' + btkWho() + ' 보험, 이렇게 바뀝니다 (' + td.getFullYear() + '.' + (td.getMonth() + 1) + '.' + td.getDate() + ')');
  T.push('', '💰 보험료');
  if (P.noneB && P.monA !== null) T.push('· 지금 넣은 보험 없음 → 새로 드는 보험료 월 ' + fee(P.monA));   /* 판 X1097 */
  else T.push('· 지금 월 ' + fee(P.monB) + ' → 바꾸면 월 ' + fee(P.monA));
  if (!P.noneB && P.monD !== null && P.monD !== undefined) T.push('· ' + (P.monD === 0 ? '매달 그대로' : '매달 ' + fee(Math.abs(P.monD)) + ' ' + (P.monD > 0 ? '더' : '덜')));
  if (P.noPremB || P.noPremA) T.push('· 보험료를 모르는 계약은 합계에서 뺐어요');
  T.push('', '📂 계약마다');
  ['keep', 'endo', 'cancel', 'new'].forEach(function (a) {
    L.filter(function (x) { return x.a === a; }).forEach(function (x) { T.push('· [' + BTK_ACT[a] + '] ' + x.nm + (x.co ? ' (' + x.co + ')' : '') + ' — ' + btkPremTxt(x)); });
  });
  if (X && X.ks.length) {
    T.push('', '✂️ 해지 · 변경으로 빠지는 담보 ' + X.ks.length + '가지');
    X.ks.forEach(function (k) {
      var s = bctState(k, X.C), after = X.C.a[k] || 0;
      T.push('· ' + btkNm(k) + ' ' + btkAmt(k, X.keys[k]) + ' → ' + (s === 'x' ? '바꾼 뒤 없음' : (s === 'h' ? '바꾼 뒤 ' + btkAmt(k, after) + '(줄어듦)' : '새 보험으로 채워짐')));
    });
  }
  T.push('', '📈 전체적으로 이렇게 바뀌어요');
  T.push('· 늘어나는 보장 ' + D.gain.length + '가지 · 줄어드는 보장 ' + D.loss.length + '가지');
  D.gain.slice(0, 6).forEach(function (x) { T.push('  ⬆ ' + btkNm(x.k) + ' ' + (x.b ? btkAmt(x.k, x.b) : '없음') + ' → ' + btkAmt(x.k, x.a)); });
  D.loss.slice(0, 6).forEach(function (x) { T.push('  ⬇ ' + btkNm(x.k) + ' ' + btkAmt(x.k, x.b) + ' → ' + (x.a ? btkAmt(x.k, x.a) : '없음')); });
  if (D.gain.length > 6 || D.loss.length > 6) T.push('  (나머지는 만나서 표로 보여 드릴게요)');
  T.push('', '💬 정리하면');
  btkExplain().forEach(function (s) { T.push(s); });
  T.push('', '※ 보험료 · 보장은 심사 결과에 따릅니다. 보험사 · 상품별로 다를 수 있으니 세부사항은 약관을 함께 봐 주세요.');
  if (L.some(function (x) { return x.a === 'cancel'; })) T.push('※ ' + BTK_CXL);
  var ag = (typeof frAgent === 'function') ? frAgent() : { nm: '', tel: '' };
  if (ag.nm || ag.tel) T.push('', '담당 ' + (ag.nm || '') + (ag.tel ? ' · ' + ag.tel : ''));
  return T.join('\n');
}

/* ── 🖼 한 장 그림 ── */
function btkBar(b, a) {
  var m = Math.max(b || 0, a || 0) || 1;
  return '<div class="tk-bars"><i class="tk-b" style="width:' + Math.round((b || 0) / m * 100) + '%"></i><i class="tk-a" style="width:' + Math.round((a || 0) / m * 100) + '%"></i></div>';
}
function btkImgHtml() {
  var C = calc(), D = btkDiff(C), P = premCalc(), X = (typeof bctAll === 'function') ? bctAll() : null, L = btkPols(), td = new Date();
  var d = P.monD, h = '';
  h += '<div class="tk-hd"><p>보장 점검 · ' + td.getFullYear() + '.' + (td.getMonth() + 1) + '.' + td.getDate() + '</p><h1>' + esc(btkWho()) + ' 보험,<br>이렇게 바뀝니다</h1></div>';
  h += '<div class="tk-pm"><div><span>지금 · 월</span><b>' + fee(P.monB) + '</b></div><i>→</i><div class="tk-a"><span>바꾸면 · 월</span><b>' + fee(P.monA) + '</b></div></div>' +
    (d !== null && d !== undefined ? '<p class="tk-pd ' + 'tk-' + (d > 0 ? 'up' : (d < 0 ? 'dn' : '')) + '">' + (d === 0 ? '매달 그대로' : '매달 <b>' + fee(Math.abs(d)) + '</b> ' + (d > 0 ? '더 내요' : '덜 내요')) + '</p>' : '');
  h += '<h2>📂 계약마다</h2><ul class="tk-pl">' + L.map(function (x) {
    return '<li class="' + 'tk-' + x.a + '"><em>' + BTK_ACT[x.a].replace('(배서)', '') + '</em><span><b>' + esc(x.nm) + '</b>' + (x.co ? '<small>' + esc(x.co) + '</small>' : '') + '</span><i>' + btkPremTxt(x) + '</i></li>';
  }).join('') + '</ul>';
  var row = function (x) { return '<li><span>' + esc(btkNm(x.k)) + '</span><b>' + (x.b ? btkAmt(x.k, x.b) : '없음') + ' → ' + (x.a ? btkAmt(x.k, x.a) : '없음') + '</b>' + btkBar(x.b, x.a) + '</li>'; };
  h += '<h2>📈 전체가 이렇게 바뀌어요</h2><div class="tk-sum"><div class="tk-g"><b>' + D.gain.length + '</b><span>늘어나는 보장</span></div><div class="tk-r"><b>' + D.loss.length + '</b><span>줄어드는 보장</span></div></div>';
  if (D.gain.length) h += '<div class="tk-box tk-g"><h3>⬆ 늘어나요</h3><ul class="tk-cv">' + D.gain.slice(0, 8).map(row).join('') + '</ul>' + (D.gain.length > 8 ? '<p class="tk-more">그 밖에 ' + (D.gain.length - 8) + '가지</p>' : '') + '</div>';
  if (D.loss.length) h += '<div class="tk-box tk-r"><h3>⬇ 줄어들어요</h3><ul class="tk-cv">' + D.loss.slice(0, 8).map(row).join('') + '</ul>' + (D.loss.length > 8 ? '<p class="tk-more">그 밖에 ' + (D.loss.length - 8) + '가지</p>' : '') + '</div>';
  if (X && X.ks.length) {
    var gone = X.ks.filter(function (k) { return bctState(k, X.C) === 'x'; });
    h += '<div class="tk-box tk-x"><h3>✂️ 해지 · 변경으로 빠지는 것 ' + X.ks.length + '가지</h3><p>없어짐 <b>' + X.st.x + '</b> · 줄어듦 <b>' + X.st.h + '</b> · 새 보험으로 채워짐 <b>' + X.st.o + '</b></p>' +
      (gone.length ? '<div class="tk-chips">' + gone.map(function (k) { return '<span>' + esc(btkNm(k)) + '</span>'; }).join('') + '</div>' : '') + '</div>';
  }
  h += '<div class="tk-say"><h3>💬 한마디</h3>' + btkExplain().map(function (s) { return '<p>' + esc(s) + '</p>'; }).join('') + '</div>';
  var ag = (typeof frAgent === 'function') ? frAgent() : { nm: '', tel: '' };
  h += '<div class="tk-ft"><p>※ 보험료 · 보장은 <b>심사 결과에 따릅니다</b>. 보험사 · 상품별로 다를 수 있으니 세부사항은 약관을 함께 봐 주세요.</p>' +
    (L.some(function (x) { return x.a === 'cancel'; }) ? '<p>※ ' + BTK_CXL + '</p>' : '') +
    ((ag.nm || ag.tel) ? '<p class="tk-ag">담당 <b>' + esc(ag.nm || '') + '</b>' + (ag.tel ? ' · ' + esc(ag.tel) : '') + '</p>' : '') + '</div>';
  return h;
}
function btkBake() {
  if (typeof frH2c !== 'function') return Promise.reject(new Error('그림 만드는 기능을 못 찾았습니다'));
  return frH2c().then(function (h2c) {
    var host = document.createElement('div'); host.id = 'btkHost'; host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:absolute;left:-12000px;top:0;width:720px'; host.innerHTML = btkImgHtml();
    document.body.appendChild(host);
    return ((document.fonts && document.fonts.ready) || Promise.resolve()).then(function () { return new Promise(function (r) { setTimeout(r, 60); }); })
      .then(function () { return h2c(host, { scale: 1.5, backgroundColor: '#ffffff', useCORS: true, logging: false, scrollX: 0, scrollY: 0, windowWidth: 1280 }); })
      .then(function (cv) { host.remove(); return new Promise(function (r) { cv.toBlob(function (b) { r({ blob: b, w: cv.width, h: cv.height }); }, 'image/png'); }); },
        function (e) { host.remove(); throw e; });
  });
}
function btkFile() {
  var n = (BTK.name && S.who && S.who.name) ? String(S.who.name).trim().replace(/[\\/:*?"<>|\s]/g, '') : '고객';
  var d = new Date(), p = function (x) { return (x < 10 ? '0' : '') + x; };
  return n + '_보험정리_' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '.png';
}

/* ── 창 ── */
function btkOpen() {
  if (!S.before.length && !S.after.length) { toast('지금 보험부터 넣어 주세요', 4000); return; }
  var box = document.getElementById('btkBox');
  if (!box) { box = document.createElement('div'); box.id = 'btkBox'; box.className = 'noprint'; document.body.appendChild(box); box.onclick = function (e) { if (e.target === box) btkClose(); }; }
  var ag = (typeof frAgent === 'function') ? frAgent() : { nm: '', tel: '' }, hasNm = !!(S.who && S.who.name);
  box.innerHTML = '<div class="btk"><div class="tk-hh"><b>💬 카톡 정리</b><span>보낼 글 + 한 장 그림 · 보험이 어떻게 바뀌는지</span><button class="tk-x" onclick="btkClose()" aria-label="닫기">✕ 닫기</button></div>' +
    '<div class="tk-op">' + (hasNm ? '<label><input type="checkbox" ' + (BTK.name ? 'checked' : '') + ' onchange="BTK.name=this.checked;btkFill()"> 이름 넣기 <small>(기본은 「고객님」)</small></label>' : '') +
    '<input value="' + esc(ag.nm) + '" placeholder="담당 이름" oninput="frAgentSet(\'nm\',this.value)" onchange="btkFill()" aria-label="담당 이름">' +
    '<input value="' + esc(ag.tel) + '" placeholder="연락처" inputmode="tel" oninput="frAgentSet(\'tel\',this.value)" onchange="btkFill()" aria-label="담당 연락처"></div>' +
    '<div class="tk-cols"><section><h3>📝 보낼 글 <small>고쳐서 보내셔도 됩니다</small></h3><textarea id="btkTx" spellcheck="false"></textarea>' +
    '<div class="tk-bt"><button class="tk-pri" onclick="btkCopy()">📋 글 복사</button><button onclick="btkShareTx()">📤 보내기</button></div></section>' +
    '<section><h3>🖼 한 장 그림 <small>세로 한 장 · 폰에서 넘기지 않고 봅니다</small></h3><div id="btkIm" class="tk-im"><p class="tk-ld">그림을 만드는 중…</p></div>' +
    '<div class="tk-bt"><button class="tk-pri" onclick="btkShareImg()">📤 그림 보내기</button><button onclick="btkCopyImg()">📋 이미지 복사</button><button onclick="btkSaveImg()">💾 저장</button><button onclick="btkMake()">↻ 다시</button></div></section></div>' +
    '<p class="tk-fin">고객 자료는 이 기기 안에서만 글 · 그림으로 만들었습니다 — 보내실 분이 맞는지 한 번 더 확인하고 보내 주세요.</p></div>';
  box.style.display = 'flex';
  btkFill();
}
function btkFill() { var t = document.getElementById('btkTx'); if (t) t.value = btkText(); btkMake(); }
function btkMake() {
  var im = document.getElementById('btkIm'); if (!im) return;
  im.innerHTML = '<p class="tk-ld">그림을 만드는 중…</p>';
  btkBake().then(function (x) {
    if (BTK.img && BTK.img.url) URL.revokeObjectURL(BTK.img.url);
    x.url = URL.createObjectURL(x.blob); BTK.img = x;
    im.innerHTML = '<img src="' + x.url + '" alt="보험이 이렇게 바뀝니다 — 한 장 그림">';
  }).catch(function (e) { im.innerHTML = '<p class="tk-ld">그림을 만들지 못했습니다 — ' + esc((e && e.message) || e) + ' · 글은 그대로 보내실 수 있습니다</p>'; });
}
function btkClose() { var b = document.getElementById('btkBox'); if (b) b.style.display = 'none'; }
function btkCopy() {
  var t = document.getElementById('btkTx'), v = t ? t.value : btkText();
  var ok = function () { toast('📋 복사했습니다 — 카톡 창에 붙여 넣으세요', 3000); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(ok, function () { t.select(); document.execCommand('copy'); ok(); });
  else { t.select(); document.execCommand('copy'); ok(); }
}
function btkShareTx() {
  var t = document.getElementById('btkTx'), v = t ? t.value : btkText();
  if (navigator.share) navigator.share({ text: v }).catch(function (e) { if (e && e.name !== 'AbortError') btkCopy(); });
  else btkCopy();
}
/* 판 X1097 — 그림 한 장을 보내는 세 길(📤 보내기 · 📋 이미지 복사 · 💾 저장)은 <b>여기 한 곳</b>에만 둡니다.
   카톡 정리 · 카톡 한 장 그림(ba-rep.js) · 💬 카카오톡용 요약(ba-pd.js, 바깥 창)이 모두 이것을 부릅니다 — 세 벌 두면 한 곳만 고쳐집니다 (5번).
   win 은 <b>누른 창</b>입니다. 복사·보내기는 누른 그 창의 navigator 로 해야 브라우저가 받아 줍니다(바깥 창에서 누르면 바깥 창). */
function btkImgSay(win) { return (win && typeof win.toast === 'function') ? win.toast : toast; }   /* 알림도 누른 창에 띄웁니다 */
function btkImgSave(blob, name, win) {
  win = win || window; var say = btkImgSay(win);
  if (!blob) { say('그림이 아직 안 만들어졌습니다', 3000); return; }
  var d = win.document, u = win.URL.createObjectURL(blob), a = d.createElement('a');
  a.href = u; a.download = name; d.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { win.URL.revokeObjectURL(u); }, 4000);
}
function btkImgShare(blob, name, title, win) {
  win = win || window; var say = btkImgSay(win);
  if (!blob) { say('그림이 아직 안 만들어졌습니다', 3000); return; }
  var n = win.navigator, f = null; try { f = new win.File([blob], name, { type: 'image/png' }); } catch (e) {}
  if (f && n.canShare && n.canShare({ files: [f] })) n.share({ files: [f], title: title || '보험 정리' }).catch(function (e) { if (e && e.name !== 'AbortError') btkImgSave(blob, name, win); });
  else btkImgSave(blob, name, win);
}
/* 📋 이미지 복사 — 카톡 PC 창 · 대화방에 Ctrl+V(폰은 길게 눌러 붙여넣기)로 바로 보냅니다.
   복사를 못 받는 브라우저(아이폰 일부 · 옛 판)는 <b>모른다고 하고</b> 저장으로 넘깁니다 — 「복사했습니다」 라고 거짓말하지 않습니다. */
function btkImgCopy(blob, name, win) {
  win = win || window; var say = btkImgSay(win);
  if (!blob) { say('그림이 아직 안 만들어졌습니다', 3000); return Promise.resolve(false); }
  var n = win.navigator, CI = win.ClipboardItem;
  var no = function () { say('이 브라우저는 그림 복사를 못 해서 저장했습니다 — 카톡에서 사진으로 붙여 주세요', 4500); btkImgSave(blob, name, win); return false; };
  if (!CI || !n.clipboard || !n.clipboard.write) return Promise.resolve(no());
  var it; try { it = new CI({ 'image/png': blob }); } catch (e) { return Promise.resolve(no()); }
  return n.clipboard.write([it]).then(function () { say('📋 그림을 복사했습니다 — 카톡 대화창에 붙여 넣으면 바로 갑니다', 3500); return true; }, function () { return no(); });
}
function btkSaveImg() { btkImgSave(BTK.img && BTK.img.blob, btkFile()); }
function btkShareImg() { btkImgShare(BTK.img && BTK.img.blob, btkFile(), '보험 정리'); }
function btkCopyImg() { return btkImgCopy(BTK.img && BTK.img.blob, btkFile()); }

(function () {
  var st = document.createElement('style'); st.id = 'btkCss'; st.textContent = [
    /* 굽는 그림 — 폰에서 읽히게 큼직하게 (720 → ×1.5 = 1080px) */
    '#btkHost{font-family:inherit;color:#191F28;background:#fff;padding:0 0 28px;box-sizing:border-box;letter-spacing:-.3px}',
    '#btkHost .tk-hd{background:#1B64DA;color:#fff;padding:30px 34px 28px}#btkHost .tk-hd p{margin:0 0 6px;font-size:16px;font-weight:700;opacity:.85}',
    '#btkHost .tk-hd h1{margin:0;font-size:40px;line-height:1.3}',
    '#btkHost .tk-pm{display:flex;align-items:center;gap:14px;margin:24px 30px 6px}#btkHost .tk-pm div{flex:1;background:#F2F4F6;border-radius:16px;padding:16px;text-align:center}',
    '#btkHost .tk-pm .tk-a{background:#E8F1FF}#btkHost .tk-pm span{display:block;font-size:16px;color:#6B7684;font-weight:700}#btkHost .tk-pm b{font-size:32px}#btkHost .tk-pm .tk-a b{color:#1B64DA}#btkHost .tk-pm i{font-style:normal;font-size:28px;color:#8B95A1}',
    '#btkHost .tk-pd{text-align:center;font-size:21px;margin:8px 0 4px}#btkHost .tk-pd.tk-up b{color:#E03131}#btkHost .tk-pd.tk-dn b{color:#2F9E44}',
    '#btkHost h2{font-size:26px;margin:28px 30px 10px}#btkHost h3{font-size:21px;margin:0 0 8px}',
    '#btkHost .tk-pl{list-style:none;margin:0 30px;padding:0}#btkHost .tk-pl li{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #E5E8EB}',
    '#btkHost .tk-pl em{font-style:normal;font-size:15px;font-weight:800;border-radius:8px;padding:6px 10px;white-space:nowrap;min-width:64px;text-align:center}',
    '#btkHost .tk-pl .tk-keep em{background:#E6F6EA;color:#2F9E44}#btkHost .tk-pl .tk-endo em{background:#FFF1E0;color:#E8590C}#btkHost .tk-pl .tk-cancel em{background:#FFE9E9;color:#E03131}#btkHost .tk-pl .tk-new em{background:#E8F1FF;color:#1B64DA}',
    '#btkHost .tk-pl span{flex:1;font-size:20px;line-height:1.3}#btkHost .tk-pl span small{display:block;font-size:15px;color:#8B95A1}#btkHost .tk-pl .tk-cancel b{text-decoration:line-through;color:#6B7684}',
    '#btkHost .tk-pl i{font-style:normal;font-size:17px;font-weight:700;color:#4E5968;text-align:right;white-space:nowrap}',
    '#btkHost .tk-sum{display:flex;gap:12px;margin:0 30px 12px}#btkHost .tk-sum div{flex:1;border-radius:14px;padding:12px;text-align:center}#btkHost .tk-sum b{display:block;font-size:34px}#btkHost .tk-sum span{font-size:16px;color:#4E5968;font-weight:700}',
    '#btkHost .tk-sum .tk-g{background:#E6F6EA}#btkHost .tk-sum .tk-g b{color:#2F9E44}#btkHost .tk-sum .tk-r{background:#FFF1E0}#btkHost .tk-sum .tk-r b{color:#E8590C}',
    '#btkHost .tk-box{margin:12px 30px;border-radius:16px;padding:18px 20px}#btkHost .tk-box.tk-g{background:#F3FBF5}#btkHost .tk-box.tk-r{background:#FFF8F0}#btkHost .tk-box.tk-x{background:#FFF5F5}',
    '#btkHost .tk-box p{font-size:18px;margin:0 0 8px}#btkHost .tk-cv{list-style:none;margin:0;padding:0}',
    '#btkHost .tk-cv li{padding:9px 0;border-top:1px solid rgba(0,0,0,.06);display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:baseline}',
    '#btkHost .tk-cv span{font-size:18px;font-weight:700}#btkHost .tk-cv b{font-size:17px;white-space:nowrap}',
    '#btkHost .tk-bars{grid-column:1/-1;display:grid;gap:3px}#btkHost .tk-bars i{display:block;height:8px;border-radius:4px;min-width:2px}#btkHost .tk-bars .tk-b{background:#C9CDD2}#btkHost .tk-bars .tk-a{background:#1B64DA}',
    '#btkHost .tk-box.tk-r .tk-bars .tk-a{background:#E8590C}#btkHost .tk-more{font-size:15px;color:#6B7684;margin:6px 0 0}',
    '#btkHost .tk-chips{display:flex;flex-wrap:wrap;gap:8px}#btkHost .tk-chips span{background:#fff;border:1.5px solid #F5B5B5;color:#C92A2A;border-radius:10px;padding:6px 10px;font-size:17px;font-weight:700}',
    '#btkHost .tk-say{margin:16px 30px;background:#F2F4F6;border-radius:16px;padding:18px 20px}#btkHost .tk-say p{font-size:19px;line-height:1.65;margin:0 0 6px}',
    '#btkHost .tk-ft{margin:12px 30px 0;font-size:14px;color:#6B7684;line-height:1.6}#btkHost .tk-ft p{margin:0 0 6px}#btkHost .tk-ft .tk-ag{font-size:18px;color:#191F28;margin-top:10px}',
    /* 화면 — 창 */
    '#btkBox{position:fixed;inset:0;z-index:2147482000;background:rgba(15,23,42,.55);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:24px 12px}',
    '#btkBox .btk{background:#fff;border-radius:14px;max-width:1080px;width:100%;padding:18px}',
    '#btkBox .tk-hh{display:flex;gap:10px;align-items:center;flex-wrap:wrap}#btkBox .tk-hh b{font-size:19px}#btkBox .tk-hh span{font-size:14px;color:#6B7684}',
    '#btkBox .tk-x{margin-left:auto;min-height:44px;border:1px solid #D1D6DB;background:#fff;border-radius:10px;padding:0 14px;cursor:pointer}',
    '#btkBox .tk-op{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0;font-size:14px}#btkBox .tk-op label{display:flex;gap:6px;align-items:center;min-height:44px}#btkBox .tk-op small{color:#8B95A1}',
    '#btkBox .tk-op input:not([type]){flex:1;min-width:140px;min-height:44px;border:1px solid #D1D6DB;border-radius:10px;padding:0 10px}',
    '#btkBox .tk-cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}#btkBox h3{font-size:16px;margin:0 0 8px}#btkBox h3 small{font-weight:500;color:#8B95A1;font-size:13px}',
    '#btkBox textarea{width:100%;box-sizing:border-box;min-height:520px;border:1px solid #D1D6DB;border-radius:10px;padding:12px;font:14px/1.6 inherit;resize:vertical}',
    '#btkBox .tk-im{max-height:560px;overflow:auto;border:1px solid #E5E8EB;border-radius:10px;background:#F9FAFB}#btkBox .tk-im img{width:100%;display:block}#btkBox .tk-ld{padding:30px;text-align:center;color:#6B7684}',
    '#btkBox .tk-bt{display:flex;gap:8px;margin-top:8px}#btkBox .tk-bt button{flex:1;min-height:48px;border-radius:10px;border:1px solid #D1D6DB;background:#fff;font-weight:700;font-size:15px;cursor:pointer}',
    '#btkBox .tk-bt .tk-pri{background:#FEE500;border-color:#FEE500;color:#191F28}',
    '#btkBox .tk-fin{font-size:13px;color:#6B7684;margin:10px 0 0}',
    '@media(max-width:760px){#btkBox .tk-cols{grid-template-columns:1fr}#btkBox textarea{min-height:360px}}'
  ].join('\n'); document.head.appendChild(st);
})();
