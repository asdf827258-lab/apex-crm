/* ══ 📄 고객용 한 장 — A4 한 장 + 카톡 세로 그림 (판 X951) ══════════════════════════════
   사장님 말씀 (2026-12-15) — 다음 할 일 1번 「전·후 결과를 고객용 한 장으로 뽑기」 에 「응 1번 부터해」.
     제안 그대로: 전·후 한눈에 판(빨강 지금 · 파랑 바꾸면) · 빠지는 담보 · 바뀌는 보장을 <b>토스 테마 한 장</b>으로 묶어
     ① A4 한 장(인쇄 · PDF) — 전체를 담습니다. 결론 먼저 → 보장 점검 → 묶음별 → 계약마다 → 바뀌는 것 → 한마디.
     ② 카톡 세로 그림 한 장 — 「왜 만나서 들어야 하는지」 핵심만 짧게(점수 · 보험료 · 8칸 · 빠지는 것 · 만나서 볼 것 셋).
        답을 다 주면 안 만나고 싶어진다 하셔서(2026-11) 표 · 금액 줄은 넣지 않습니다.

   들어가는 길은 <b>한 곳</b> — 「전 · 후 한눈에」 판 머리의 「📄 고객용 한 장」(ba-sig.js). 오른쪽 메뉴에는 세우지 않습니다(판 X827 「중복 삭제」).

   ★ <b>숫자를 새로 세지 않습니다</b> (5번) — 두 카드 · 한 줄 말 · 8칸 · 막대는 판(ba-sig.js)의 것을 그대로 부르고,
     계약마다는 btkPols · btkPremTxt, 한마디는 btkExplain(ba-talk.js), 빠지는 담보는 bctAll · bctState(ba-cut.js),
     늘고 주는 보장은 btkDiff 를 씁니다. 같은 물음에 두 답이 서지 않습니다.
   ★ <b>모르면 모른다고</b> (1번) — 보험료를 모르면 「모름」, 소득 · 생활비가 없으면 점수 원 없이 「있음 · 없음」 만(판과 같음).
   ★ 이름은 기본 「고객님」 — 「이름 넣기」 를 눌러야 들어갑니다(3번). 카톡 정리와 <b>같은 스위치</b>(BTK.name)를 씁니다.
   ★ 「보험료 · 보장은 심사 결과에 따릅니다」 · 해지 불이익 ①② 를 빼지 않습니다(2번).
   ★ 인쇄에 tnum 을 켜지 않습니다(4-1번) · 그림은 이 기기에서 굽습니다(frH2c — 고객 자료가 밖으로 안 나감).
   이름은 전부 brp* · CSS 는 #brp · #brpHost 안에만. */
(function () {
  'use strict';
  var g = window;
  var BRP = { on: false, tab: 'a4', img: null, seq: 0 };

  function E(s) { return typeof g.esc === 'function' ? g.esc(s) : String(s == null ? '' : s); }
  function who() { return typeof g.btkWho === 'function' ? g.btkWho() : '고객님'; }
  function day() { var d = new Date(); return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.'; }
  function agent() { return typeof g.frAgent === 'function' ? g.frAgent() : { nm: '', tel: '' }; }
  function nm(k) { return typeof g.btkNm === 'function' ? g.btkNm(k) : k; }
  var ACT = { keep: '유지', endo: '배서', cancel: '해지', new: '새로' };

  /* 한 번 셈해 두 그림이 같이 씁니다 */
  function data() {
    var F = g.fitCalc(), P = g.premCalc(), D = g.bmkData(), L = g.btkPols(), V = g.btkDiff(D.C);
    var X = typeof g.bctAll === 'function' ? g.bctAll() : null;
    var gone = [], half = [];
    if (X && X.ks.length) X.ks.forEach(function (k) { var s = g.bctState(k, X.C); if (s === 'x') gone.push(k); else if (s === 'h') half.push(k); });
    return { F: F, P: P, D: D, L: L, V: V, X: X, gone: gone, half: half, cx: L.some(function (x) { return x.a === 'cancel'; }) };
  }
  function pair(Q) {
    return '<div class="bsg-pair">' + g.bsgCard('now', '지금', Q.D.nB, Q.P.monB, Q.F.score, Q.F.grade) +
      '<div class="bsg-mid" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>' +
      g.bsgCard('aft', '바꾸면', Q.D.nA, Q.P.monA, Q.F.scoreA, Q.F.gradeA) + '</div>' + g.bsgSay(Q.P, Q.F);
  }
  function foot(Q, short) {
    var ag = agent();
    return '<footer class="brp-ft"><p>※ 보험료 · 보장은 <b>심사 결과에 따릅니다</b>. 보험사 · 상품별로 다를 수 있으니 세부사항은 약관을 함께 봐 주세요.</p>' +
      (Q.cx && !short ? '<p>※ ' + E(g.BTK_CXL || '') + '</p>' : '') +
      (Q.cx && short ? '<p>※ 기존 보험을 해지하고 새로 가입하면 가입 거절 · 보험료 인상 · 새 면책기간 같은 불이익이 생길 수 있어요 — 만나서 꼭 같이 확인해요.</p>' : '') +
      '<p>※ 상담을 돕기 위해 적어 주신 계약 · 담보로 셈한 예시입니다.</p>' +
      ((ag.nm || ag.tel) ? '<p class="ag">담당 <b>' + E(ag.nm || '') + '</b>' + (ag.tel ? ' · ' + E(ag.tel) : '') + '</p>' : '') + '</footer>';
  }

  /* ── ① A4 한 장 — 전체 ── */
  function a4Html() {
    var Q = data(), h = '', n = 0;
    var sec = function (t, sub, body, pb) { n++; return '<section class="brp-s' + (pb ? ' pb' : '') + '"><h2><i>' + n + '</i>' + t + (sub ? '<small>' + sub + '</small>' : '') + '</h2>' + body + '</section>'; };
    var ag = agent();
    h += '<header class="brp-hd"><div><p>보장 점검 리포트 · ' + day() + '</p><h1>' + E(who()) + ' 보장,<br>이렇게 바뀝니다</h1></div>' +
      ((ag.nm || ag.tel) ? '<div class="ag"><span>담당</span><b>' + E(ag.nm || '') + '</b>' + (ag.tel ? '<small>' + E(ag.tel) + '</small>' : '') + '</div>' : '') + '</header>';
    h += sec('결론부터', '지금 보험과 바꾼 뒤를 나란히', pair(Q) +
      (Q.F.score === null ? '<p class="brp-fine">월 소득 · 생활비를 적으시면 보장 점수와 필요한 만큼이 섭니다 — 그 전에는 「있음 · 없음」 만 말합니다.</p>' : ''));
    h += sec('보장 점검', '○ 충분 · △ 부족 · ✕ 없음 — 파란 테는 좋아지는 칸', g.bsgTiles(Q.F, Q.D, true));
    var B = g.bsgBars(Q.F, true);
    if (B) h += sec('묶음별 — 지금 · 바꾸면', '', B);
    h += sec('계약마다', '유지 · 배서 · 해지 · 새로', '<ul class="brp-pl">' + Q.L.map(function (x) {
      return '<li class="' + x.a + '"><em>' + ACT[x.a] + '</em><span><b>' + E(x.nm) + '</b>' + (x.co ? '<small>' + E(x.co) + '</small>' : '') + '</span><i>' + E(g.btkPremTxt(x)) + '</i></li>';
    }).join('') + '</ul>', true);   /* 종이에서는 여기서 둘째 쪽 — 쪽 중간에서 안 갈리게 */
    var row = function (x) { return '<li><span>' + E(nm(x.k)) + '</span><b>' + (x.b ? g.btkAmt(x.k, x.b) : '없음') + '<i class="ta" aria-hidden="true"></i>' + (x.a ? g.btkAmt(x.k, x.a) : '없음') + '</b></li>'; };
    var up = Q.V.gain.slice(0, 6), dn = Q.V.loss.slice(0, 6);
    var left = '<div class="brp-bx up"><h3>늘어나는 보장 ' + Q.V.gain.length + '가지</h3>' + (up.length ? '<ul class="brp-cv">' + up.map(row).join('') + '</ul>' : '<p class="brp-fine">늘어나는 보장이 없어요</p>') +
      (Q.V.gain.length > 6 ? '<p class="brp-fine">그 밖에 ' + (Q.V.gain.length - 6) + '가지 — 만나서 표로 보여 드릴게요</p>' : '') + '</div>';
    var right = '<div class="brp-bx dn"><h3>줄거나 빠지는 보장 ' + Q.V.loss.length + '가지</h3>' + (dn.length ? '<ul class="brp-cv">' + dn.map(row).join('') + '</ul>' : '<p class="brp-fine">줄어드는 보장이 없어요</p>') +
      (Q.gone.length ? '<p class="brp-gone">✂️ 해지 · 변경으로 <b>없어지는 것</b> ' + Q.gone.map(function (k) { return '<span>' + E(nm(k)) + '</span>'; }).join('') + '</p>' : '') + '</div>';
    h += sec('바꾸면 달라지는 것', '', '<div class="brp-two">' + left + right + '</div>');
    h += sec('정리하면', '', '<div class="brp-say">' + g.btkExplain().map(function (s) { return '<p>' + E(s) + '</p>'; }).join('') + '</div>');
    return '<div class="brp-a4 bsg" id="brpA4">' + h + foot(Q, false) + '</div>';
  }

  /* ── ② 카톡 세로 그림 — 핵심만 · 「만나서 같이 볼 것」 으로 끝냅니다 ── */
  function asks(Q) {
    var A = [], R = {}, T = [];
    Q.F.rows.forEach(function (r) { R[r.k] = r; });
    [['cancer', '암'], ['brain', '뇌혈관'], ['heart', '심장'], ['care', '간병'], ['death', '사망'], ['disab', '장해']].forEach(function (x) {
      var r = R[x[0]]; if (!r) return; var s = g.bsgRs(r.rateA, r.aft); if (s === 'h' || s === 'x') T.push({ t: x[1], s: s });
    });
    if (Q.gone.length) A.push('바꾸면 <b>' + E(Q.gone.slice(0, 2).map(nm).join(' · ')) + '</b>' + (Q.gone.length > 2 ? ' 등 ' + Q.gone.length + '가지' : '') + '가 빠져요 — 정말 정리해도 괜찮으실지 같이 봐요');
    if (T.length) A.push('<b>' + T.slice(0, 2).map(function (x) { return x.t; }).join(' · ') + '</b> 쪽은 바꾼 뒤에도 ' + (T[0].s === 'x' ? '비어 있어요' : '조금 모자라요') + ' — 어디까지 채울지 여쭤보고 싶어요');
    var d = Q.P.monD;
    if (d === null || d === undefined) A.push('보험료를 다 알지 못하는 계약이 있어요 — 만나서 증권으로 같이 확인해요');
    else if (d > 0) A.push('매달 <b>' + g.fee(d) + '</b> 더 내시는 게 괜찮으실지 — 편하게 말씀해 주세요');
    else if (d < 0) A.push('매달 <b>' + g.fee(-d) + '</b> 아끼는 돈, 어디에 두면 좋을지도 같이 생각해 봐요');
    else A.push('보험료는 그대로예요 — 그 안에서 무엇을 바꾸는지 보여 드릴게요');
    return A.slice(0, 3);
  }
  function kkHtml() {
    var Q = data(), h = '';
    h += '<header class="brp-kh"><p>보장 점검 · ' + day() + '</p><h1>' + E(who()) + ' 보험,<br>이렇게 바뀌어요</h1></header>';
    h += '<div class="brp-kb">' + pair(Q) + '<h4>보장 점검 결과</h4>' + g.bsgTiles(Q.F, Q.D, true);
    if (Q.gone.length) h += '<div class="brp-kx"><h3>✂️ 바꾸면 빠지는 것</h3><div class="ch">' + Q.gone.slice(0, 4).map(function (k) { return '<span>' + E(nm(k)) + '</span>'; }).join('') +
      (Q.gone.length > 4 ? '<span class="more">그 밖에 ' + (Q.gone.length - 4) + '가지</span>' : '') + '</div></div>';
    h += '<div class="brp-ka"><h3>🤝 만나서 같이 볼 것</h3>' + asks(Q).map(function (s, i) { return '<div class="q"><i>' + (i + 1) + '</i><span>' + s + '</span></div>'; }).join('') +
      '<p>자세한 표와 금액은 만나서 하나씩 보여 드릴게요 🙂</p></div></div>';
    return h + foot(Q, true);
  }

  /* ── 그림 굽기 — 이 기기 안에서 ── */
  function bake() {
    if (typeof g.frH2c !== 'function') return Promise.reject(new Error('그림 만드는 기능을 못 찾았습니다'));
    return g.frH2c().then(function (h2c) {
      var host = document.createElement('div'); host.id = 'brpHost'; host.className = 'bsg'; host.setAttribute('aria-hidden', 'true');
      host.style.cssText = 'position:absolute;left:-12000px;top:0;width:720px'; host.innerHTML = kkHtml();
      document.body.appendChild(host);
      return ((document.fonts && document.fonts.ready) || Promise.resolve()).then(function () { return new Promise(function (r) { setTimeout(r, 60); }); })
        .then(function () { return h2c(host, { scale: 1.5, backgroundColor: '#F2F4F6', useCORS: true, logging: false, scrollX: 0, scrollY: 0, windowWidth: 1280 }); })
        .then(function (cv) { host.remove(); return new Promise(function (r) { cv.toBlob(function (b) { r({ blob: b, w: cv.width, h: cv.height }); }, 'image/png'); }); },
          function (e) { host.remove(); throw e; });
    });
  }
  function file() {
    var n = (g.BTK && g.BTK.name && g.S.who && g.S.who.name) ? String(g.S.who.name).trim().replace(/[\\/:*?"<>|\s]/g, '') : '고객';
    var d = new Date(), p = function (x) { return (x < 10 ? '0' : '') + x; };
    return n + '_보장한장_' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '.png';
  }

  /* ── 창 ── */
  function bar() {
    var ag = agent(), hasNm = !!(g.S.who && g.S.who.name), a4 = BRP.tab === 'a4';
    return '<div class="brp-bar"><div class="brp-tabs" role="tablist">' +
      '<button role="tab" aria-selected="' + a4 + '" class="' + (a4 ? 'on' : '') + '" onclick="brpTab(\'a4\')">📄 A4 보고서</button>' +
      '<button role="tab" aria-selected="' + !a4 + '" class="' + (!a4 ? 'on' : '') + '" onclick="brpTab(\'kk\')">📱 카톡 그림</button></div>' +
      '<button class="brp-x" onclick="brpClose()" aria-label="닫기">✕ 닫기</button>' +
      '<p class="brp-why">' + (a4 ? '전체를 A4 두 쪽에 — 1쪽 결론 · 점검 · 묶음별 / 2쪽 계약 · 바뀌는 것 · 정리' : '핵심만 짧게 — 「왜 만나서 들어야 하는지」 까지만 담았어요') + '</p>' +
      '<div class="brp-op">' + (hasNm ? '<label><input type="checkbox" ' + (g.BTK && g.BTK.name ? 'checked' : '') + ' onchange="brpName(this.checked)"> 이름 넣기 <small>(기본은 「고객님」)</small></label>' : '') +
      '<input value="' + E(ag.nm) + '" placeholder="담당 이름" oninput="frAgentSet(\'nm\',this.value)" onchange="brpPaint()" aria-label="담당 이름">' +
      '<input value="' + E(ag.tel) + '" placeholder="연락처" inputmode="tel" oninput="frAgentSet(\'tel\',this.value)" onchange="brpPaint()" aria-label="담당 연락처"></div>' +
      (a4 ? '<div class="brp-bt"><button class="brp-go" onclick="brpPrint()">🖨 인쇄 · PDF로 저장</button></div>' :
        '<div class="brp-bt"><button class="brp-kk" onclick="brpShare()">📤 그림 보내기</button><button onclick="brpSave()">💾 저장</button><button onclick="brpPaint()">↻ 다시</button></div>') + '</div>';
  }
  function brpPaint() {
    var box = document.getElementById('brp'); if (!box || !BRP.on) return;
    var top = box.scrollTop;
    box.innerHTML = '<div class="brp-pg">' + bar() + (BRP.tab === 'a4' ? a4Html() : '<div class="brp-im" id="brpIm"><p class="brp-ld">그림을 만드는 중…</p></div>') + '</div>';
    box.scrollTop = top;
    if (BRP.tab === 'kk') {
      var my = ++BRP.seq;
      bake().then(function (x) {
        if (my !== BRP.seq) return;
        var im = document.getElementById('brpIm'); if (!im) return;
        if (BRP.img && BRP.img.url) URL.revokeObjectURL(BRP.img.url);
        x.url = URL.createObjectURL(x.blob); BRP.img = x;
        im.innerHTML = '<img src="' + x.url + '" alt="보험이 이렇게 바뀌어요 — 카톡 그림 한 장">';
      }).catch(function (e) {
        var im = document.getElementById('brpIm');
        if (im) im.innerHTML = '<p class="brp-ld">그림을 만들지 못했습니다 — ' + E((e && e.message) || e) + ' · A4 한 장은 그대로 뽑으실 수 있습니다</p>';
      });
    }
  }
  function brpOpen() {
    var S = g.S;
    if (!S || (!S.before.length && !S.after.length)) { if (g.toast) g.toast('지금 보험부터 넣어 주세요', 4000); return; }
    var box = document.getElementById('brp');
    if (!box) { box = document.createElement('div'); box.id = 'brp'; box.onclick = function (e) { if (e.target === box) brpClose(); }; document.body.appendChild(box); }
    BRP.on = true; box.style.display = 'flex'; document.body.classList.add('brp-on');
    brpPaint();
  }
  function brpClose() { var b = document.getElementById('brp'); if (b) b.style.display = 'none'; BRP.on = false; document.body.classList.remove('brp-on'); }
  function brpTab(t) { BRP.tab = t === 'kk' ? 'kk' : 'a4'; brpPaint(); }
  function brpName(v) { if (g.BTK) g.BTK.name = !!v; brpPaint(); }
  function brpPrint() {
    if (BRP.tab !== 'a4') brpTab('a4');
    /* 쪽 크기는 최종 보고서와 같은 자리(baPageCss) 하나에 — 둘이 따로 적지 않습니다 (5번) */
    var st = document.getElementById('baPageCss');
    if (!st) { st = document.createElement('style'); st.id = 'baPageCss'; document.head.appendChild(st); }
    st.textContent = '@page{size:A4 portrait;margin:10mm 11mm}';
    setTimeout(function () { try { window.print(); } catch (e) {} }, 60);
  }
  function brpSave() {
    if (!BRP.img) { if (g.toast) g.toast('그림이 아직 안 만들어졌습니다', 3000); return; }
    var a = document.createElement('a'); a.href = BRP.img.url; a.download = file(); document.body.appendChild(a); a.click(); a.remove();
  }
  function brpShare() {
    if (!BRP.img) { if (g.toast) g.toast('그림이 아직 안 만들어졌습니다', 3000); return; }
    var f = null; try { f = new File([BRP.img.blob], file(), { type: 'image/png' }); } catch (e) {}
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], title: '보장 한 장' }).catch(function (e) { if (e && e.name !== 'AbortError') brpSave(); });
    else brpSave();
  }
  document.addEventListener('keydown', function (e) { if (BRP.on && (e.key === 'Escape' || e.key === 'Esc')) brpClose(); });

  /* ── 옷 — 토스 테마(밝은 바탕 · 흰 카드 · 파랑) · 지금 빨강 / 바꾸면 파랑은 판 그대로 ── */
  var CSS = [
    '#brp{position:fixed;inset:0;z-index:9600;background:rgba(17,24,39,.55);display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:16px}',
    'body.brp-on{overflow:hidden}',
    '.brp-pg{width:min(820px,100%);font-family:"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#191F28;letter-spacing:-.02em}',
    '.brp-bar{position:sticky;top:0;z-index:3;display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;padding:10px;border-radius:18px;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,.12)}',
    '.brp-tabs{display:flex;gap:4px;background:#F2F4F6;border-radius:12px;padding:4px}',
    '.brp-tabs button{appearance:none;border:0;background:none;min-height:42px;padding:0 14px;border-radius:9px;font:inherit;font-size:15px;font-weight:700;color:#6B7684;cursor:pointer}',
    '.brp-tabs button.on{background:#fff;color:#191F28;font-weight:800;box-shadow:0 1px 3px rgba(0,0,0,.1)}',
    '.brp-x{margin-left:auto;min-height:44px;border:1px solid #D1D6DB;background:#fff;border-radius:12px;padding:0 14px;font:inherit;font-weight:700;cursor:pointer}',
    '.brp-why{flex:1 1 100%;margin:0;font-size:13.5px;color:#4E5968;font-weight:600}',
    '.brp-op{flex:1 1 100%;display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:14px}.brp-op label{display:flex;gap:6px;align-items:center;min-height:44px}.brp-op small{color:#8B95A1}',
    '.brp-op input:not([type]){flex:1;min-width:130px;min-height:44px;border:1px solid #D1D6DB;border-radius:10px;padding:0 10px;font:inherit}',
    '.brp-bt{flex:1 1 100%;display:flex;gap:8px}.brp-bt button{flex:1;min-height:48px;border-radius:12px;border:1px solid #D1D6DB;background:#fff;font:inherit;font-weight:800;font-size:15px;cursor:pointer}',
    '.brp-bt .brp-go{background:#3182F6;border-color:#3182F6;color:#fff}.brp-bt .brp-kk{background:#FEE500;border-color:#FEE500;color:#191F28}',
    '.brp-im{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.14);max-width:540px;margin:0 auto}.brp-im img{display:block;width:100%}',
    '.brp-ld{padding:40px 20px;text-align:center;color:#6B7684;font-weight:600}',
    /* A4 종이 */
    '.brp-a4.bsg{background:#fff;border-radius:22px;padding:26px 28px;margin:0;box-shadow:0 10px 30px rgba(0,0,0,.14);color:#191F28}',
    '.brp-hd{display:flex;gap:16px;align-items:flex-end;justify-content:space-between;background:#3182F6;color:#fff;border-radius:18px;padding:22px 24px}',
    '.brp-hd p{margin:0 0 6px;font-size:13.5px;font-weight:700;opacity:.88}.brp-hd h1{margin:0;font-size:28px;line-height:1.3;font-weight:800;letter-spacing:-.04em}',
    '.brp-hd .ag{text-align:right;font-size:13px;line-height:1.45}.brp-hd .ag span{display:block;opacity:.85}.brp-hd .ag b{display:block;font-size:17px}.brp-hd .ag small{display:block;font-size:13px;opacity:.9}',
    '.brp-s{margin-top:20px;break-inside:avoid;page-break-inside:avoid}',
    '.brp-s h2{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 10px;font-size:18px;font-weight:800;letter-spacing:-.03em}',
    '.brp-s h2 i{font-style:normal;display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#3182F6;color:#fff;font-size:13px}',
    '.brp-s h2 small{font-size:12.5px;font-weight:600;color:#8B95A1}',
    '.brp-a4 .bsg-say{margin-top:10px}.brp-a4 .bsg-bars{margin-top:0}',
    '.brp-pl{list-style:none;margin:0;padding:0}.brp-pl li{display:flex;gap:10px;align-items:center;padding:10px 4px;border-bottom:1px solid #F2F4F6}',
    '.brp-pl em{font-style:normal;flex:none;min-width:48px;text-align:center;font-size:13px;font-weight:800;border-radius:8px;padding:4px 8px}',
    '.brp-pl .keep em{background:#E8F3FF;color:#1B64DA}.brp-pl .endo em{background:#F2F4F6;color:#4E5968}.brp-pl .cancel em{background:#FFEDEC;color:#D92D20}.brp-pl .new em{background:#3182F6;color:#fff}',
    '.brp-pl span{flex:1;min-width:0;font-size:15px;line-height:1.35}.brp-pl span small{display:block;font-size:12.5px;color:#8B95A1}.brp-pl .cancel b{text-decoration:line-through;color:#8B95A1}',
    '.brp-pl i{font-style:normal;font-size:14px;font-weight:700;color:#4E5968;white-space:nowrap}',
    '.brp-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.brp-bx{border-radius:16px;padding:14px 16px}.brp-bx.up{background:#EAF3FF}.brp-bx.dn{background:#FFF1F0}',
    '.brp-bx h3{margin:0 0 6px;font-size:15px;font-weight:800}.brp-bx.up h3{color:#1B64DA}.brp-bx.dn h3{color:#D92D20}',
    '.brp-cv{list-style:none;margin:0;padding:0}.brp-cv li{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid rgba(0,0,0,.06);font-size:13.5px}',
    '.brp-cv li span{font-weight:700;min-width:0}.brp-cv li b{white-space:nowrap;font-weight:800}',
    '.brp-gone{margin:10px 0 0;font-size:13px;font-weight:700;color:#D92D20;line-height:1.9}.brp-gone span{display:inline-block;background:#fff;border:1.5px solid #FFB4AE;border-radius:8px;padding:0 8px;margin:0 0 0 4px}',
    '.brp-say{background:#F2F4F6;border-radius:16px;padding:14px 18px}.brp-say p{margin:0 0 4px;font-size:15px;line-height:1.65}',
    '.brp-fine{margin:8px 0 0;font-size:12.5px;color:#8B95A1}',
    '.brp-ft{margin-top:18px;font-size:12px;color:#6B7684;line-height:1.6}.brp-ft p{margin:0 0 4px}.brp-ft .ag{margin-top:8px;font-size:14px;color:#191F28}',
    '@media (max-width:640px){.brp-a4.bsg{padding:16px 14px;border-radius:18px}.brp-hd{flex-direction:column;align-items:flex-start;padding:18px}.brp-hd h1{font-size:22px}.brp-hd .ag{text-align:left}.brp-two{grid-template-columns:1fr}.brp-tabs{flex:1}.brp-tabs button{flex:1;padding:0 8px}}',
    /* 카톡 그림 — 720 × 1.5 = 1080px · 폰에서 읽히게 큼직하게 */
    '#brpHost.bsg{background:#F2F4F6;border-radius:0;padding:0 0 26px;margin:0;box-shadow:none;color:#191F28;letter-spacing:-.03em;font-family:"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif}',
    '#brpHost .brp-kh{background:#3182F6;color:#fff;padding:32px 34px 30px}#brpHost .brp-kh p{margin:0 0 8px;font-size:18px;font-weight:700;opacity:.88}#brpHost .brp-kh h1{margin:0;font-size:40px;line-height:1.3;font-weight:800}',
    '#brpHost .brp-kb{background:#fff;border-radius:28px;margin:-14px 20px 0;padding:24px 22px;position:relative}',
    '#brpHost .bsg-c{padding:18px}#brpHost .bsg-c .ct{font-size:18px}#brpHost .bsg-c .cv span{font-size:17px}#brpHost .bsg-c .cv b{font-size:25px}#brpHost .bsg-c .cv em{font-size:15px}',
    '#brpHost .bsg-ring,#brpHost .bsg-ring svg{width:76px;height:76px}#brpHost .bsg-ring b{font-size:22px}',
    '#brpHost .bsg-say{font-size:20px;line-height:1.5}#brpHost h4{font-size:22px;margin:22px 0 12px}',
    '#brpHost .bsg-tiles{gap:10px}#brpHost .bsg-t{padding:14px}#brpHost .bsg-t .tn{font-size:19px}#brpHost .bsg-t .sy i:not(.to),#brpHost .bsg-t .sy i svg{width:28px;height:28px}#brpHost .bsg-t .sy i.to{width:18px}#brpHost .bsg-t small{font-size:15px}',
    '#brpHost .brp-kx{margin-top:20px;background:#FFF1F0;border-radius:20px;padding:18px 20px}#brpHost .brp-kx h3{margin:0 0 10px;font-size:21px;color:#D92D20}',
    '#brpHost .brp-kx .ch{display:flex;flex-wrap:wrap;gap:8px}#brpHost .brp-kx .ch span{background:#fff;border:2px solid #FFB4AE;color:#D92D20;border-radius:12px;padding:6px 12px;font-size:18px;font-weight:800}#brpHost .brp-kx .ch .more{border-color:transparent;color:#8B95A1}',
    '#brpHost .brp-ka{margin-top:16px;background:#EAF3FF;border-radius:20px;padding:18px 20px}#brpHost .brp-ka h3{margin:0 0 8px;font-size:21px;color:#1B64DA}',
    '#brpHost .brp-ka .q{display:flex;gap:12px;align-items:flex-start;margin:0 0 10px;font-size:19px;line-height:1.55}#brpHost .brp-ka .q b{color:#1B64DA}',
    '#brpHost .brp-ka .q i{font-style:normal;flex:none;display:inline-grid;place-items:center;width:30px;height:30px;margin-top:1px;border-radius:50%;background:#3182F6;color:#fff;font-size:16px;font-weight:800}',
    '#brpHost .brp-ka p{margin:8px 0 0;font-size:18px;font-weight:700}',
    '#brpHost .brp-ft{margin:18px 30px 0;font-size:15px}#brpHost .brp-ft .ag{font-size:19px}',
    /* 인쇄 — A4 한 장만 · tnum 없음(4-1번) */
    '@media print{body.brp-on>*:not(#brp){display:none!important}body.brp-on #brp{position:static;display:block!important;background:none;padding:0;overflow:visible}',
    '  body.brp-on{overflow:visible}.brp-bar,.brp-im{display:none!important}.brp-pg{width:auto}',
    '  .brp-a4.bsg{box-shadow:none;border-radius:0;padding:0}.brp-a4 *{-webkit-print-color-adjust:exact;print-color-adjust:exact}.brp-hd{padding:16px 20px}.brp-hd h1{font-size:22px}',
    /* 종이 폭(190mm ≈ 718px)이 판의 폰 기준(760px) 밑이라 판이 폰 모양으로 접혀 3쪽이 됐습니다 — 종이에서는 PC 모양 그대로 */
    '  .brp-a4 .bsg-pair{grid-template-columns:minmax(0,1fr) 30px minmax(0,1fr)!important;gap:6px!important}.brp-a4 .bsg-mid{display:grid!important}',
    '  .brp-a4 .bsg-c{padding:12px 14px!important}.brp-a4 .bsg-c .cv b{font-size:20px!important}.brp-a4 .bsg-ring{position:relative!important;top:auto!important;right:auto!important}',
    '  .brp-a4 .bsg-ring,.brp-a4 .bsg-ring svg{width:58px!important;height:58px!important}.brp-a4 .bsg-ring b{font-size:16px!important}.brp-a4 .bsg-ring b small{display:inline!important}',
    '  .brp-a4 .bsg-say{margin-top:8px;padding:10px 14px;font-size:14px}.brp-a4 .bsg-tiles{grid-template-columns:repeat(4,1fr)!important;gap:6px}.brp-a4 .bsg-t{padding:8px 10px}',
    '  .brp-a4 .bsg-bh,.brp-a4 .bsg-bar{grid-template-columns:64px 1fr 1fr!important}.brp-a4 .bsg-bar{padding:3px 0}.brp-a4 .bsg-bar .l,.brp-a4 .bsg-bar .r{height:22px}.brp-a4 .bsg-bar .l b,.brp-a4 .bsg-bar .r b{font-size:11.5px}.brp-a4 .bsg-bar small{font-size:10.5px}',
    '  body.brp-on,html{background:#fff!important}.brp-pl li{padding:6px 4px}.brp-pl span{font-size:13.5px}.brp-pl i{font-size:12.5px}.brp-bx{padding:10px 12px}.brp-cv li{padding:4px 0;font-size:12px}',
    '  .brp-say{padding:10px 14px}.brp-say p{font-size:12.5px;line-height:1.55;margin:0 0 2px}.brp-ft{margin-top:10px;font-size:10px;line-height:1.5}.brp-gone{font-size:11.5px;line-height:1.8}',
    '  .brp-s{margin-top:14px}.brp-s h2{font-size:16px;margin-bottom:8px}.brp-s.pb{break-before:page;page-break-before:always;margin-top:0}.brp-two{grid-template-columns:1fr 1fr!important}}'
  ].join('\n');
  function css() {
    if (document.getElementById('brpCss')) return;
    var st = document.createElement('style'); st.id = 'brpCss'; st.textContent = CSS; document.head.appendChild(st);
  }
  if (document.head) css(); else document.addEventListener('DOMContentLoaded', css);

  g.brpOpen = brpOpen; g.brpClose = brpClose; g.brpTab = brpTab; g.brpName = brpName; g.brpPaint = brpPaint;
  g.brpPrint = brpPrint; g.brpSave = brpSave; g.brpShare = brpShare;
  g.brpA4Html = a4Html; g.brpKkHtml = kkHtml;
})();
