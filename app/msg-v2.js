/* ═══════════════════════════════════════════════════════════════════
   msg-v2.js — 💬 <b>안부 · TA 카톡 · 문자 「보내기 화면」 — 고객 폰에 보일 모습 그대로</b> (판 X512)

   사장님 말씀 (2026-11-21)
     「안부 카톡이나 문자도 디자인 짜라니까 하나도 안되어 있고」
     → 고르신 것: 「보내는 화면을 카톡처럼」 · 「고객 화면에도 안부 보내기」

   ── 무엇을 하나 ──────────────────────────────────────────────────
   ★ 아래에서 올라오는 시트 하나 — 카톡 · 문자 고르기 → 보낼 글 고르기(칩) → <b>고객 폰에 보일 말풍선</b>
     (카톡은 노란 말풍선 · 문자는 파란 말풍선) → ✏️ 고쳐 쓰기 → 카톡은 복사 · 문자는 문자 앱 → ✅ 보냈어요.
   ★ 글은 <b>부르는 쪽이 라이브 원본에서</b> 넘깁니다 — 이 파일은 글을 짓지 않습니다:
       오늘 화면 카드  — HM_TAMSG.list · text (계약 고객 안부 MST_TOUCH · TA 스크립트 문자·카톡 TA_MSG)
       고객 화면       — ccMsgText(이분께 맞춘 글) · MST_TOUCH · TA_MSG
   ★ 저장하지 않습니다 — 「보냈어요」 는 부르는 쪽이 준 onSent 를 부르기만 합니다(홈 hmQfin · 고객 cmTouchAdd).
   ★ 서버를 부르지 않습니다. 옷은 #mv2Sheet · #mv2Dim 아래로만.

   부르는 법  MSG_V2.open({ who:'이름', tel:'010…', items:[{ lb:'💳 보험료 잘 빠지는지', note:'왜', text:function(ch){…} }],
                            ch:'kakao'|'sms', onSent:function(item, ch, text){…} })
   점검: scripts/check-cusv2.js [11]
   ═══════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var ST = null;   /* 지금 열린 것 — { o, i, ch, edit, txt:{} } */

  function el(id) { return g.document.getElementById(id); }
  function E(s) {
    if (typeof g.osEsc === 'function') return g.osEsc(s == null ? '' : String(s));
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function T(fn, def) { try { var v = fn(); return (v === undefined || v === null) ? def : v; } catch (e) { return def; } }
  function strip(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, ''); }
  function hhmm() {
    var d = new Date(), h = d.getHours(), m = ('0' + d.getMinutes()).slice(-2);
    return (h < 12 ? '오전 ' : '오후 ') + (h % 12 || 12) + ':' + m;
  }

  function css() {
    var d = g.document;
    if (el('msgV2Css')) return;
    var C = [
      '#mv2Dim{position:fixed;inset:0;background:rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity .2s;z-index:9992}',
      '#mv2Dim.on{opacity:1;pointer-events:auto}',
      '#mv2Sheet{--ink:#191F28;--sub:#4E5968;--sub2:#6B7684;--sub3:#8B95A1;--line2:#F2F4F6;--blue:#1A56DB;--blue-l:#EAF1FF;' +
        'position:fixed;left:0;right:0;bottom:0;margin:0 auto;max-width:560px;background:#F2F4F6;border-radius:24px 24px 0 0;max-height:92vh;overflow-y:auto;' +
        'transform:translateY(102%);transition:transform .28s cubic-bezier(.2,.8,.2,1);z-index:9993;padding:10px 20px calc(24px + env(safe-area-inset-bottom,0px));' +
        'scrollbar-width:none;color:var(--ink);font-size:15px;line-height:1.45;word-break:keep-all;-webkit-font-smoothing:antialiased}',
      '#mv2Sheet.on{transform:none}',
      /* 📐 그분 칸 위에 붙었을 때 — 자리만 바뀝니다(색 · 글씨 그대로) */
      '#mv2Sheet.side{margin:0;border-radius:20px 20px 0 0;max-height:86vh;box-shadow:0 -8px 28px rgba(0,0,0,.14)}',
      '#mv2Sheet *{box-sizing:border-box}',
      '#mv2Sheet button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;margin:0}',
      '#mv2Sheet .grab{width:40px;height:5px;border-radius:3px;background:#D1D6DB;margin:0 auto 12px}',
      '#mv2Sheet .who2{font-size:14px;color:var(--sub2);font-weight:600}',
      '#mv2Sheet h1{font-size:24px;font-weight:800;letter-spacing:-.4px;line-height:1.3;margin:4px 0 12px}',
      /* 카톡 · 문자 */
      '#mv2Sheet .seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#E5E8EB;border-radius:14px;padding:4px}',
      '#mv2Sheet .seg button{height:44px;border-radius:11px;font-size:15px;font-weight:700;color:var(--sub);text-align:center}',
      '#mv2Sheet .seg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.08)}',
      /* 글 고르기 */
      '#mv2Sheet .chips{display:flex;flex-wrap:nowrap;gap:6px;overflow-x:auto;scrollbar-width:none;margin:12px -20px 0;padding:0 20px 2px}',
      '#mv2Sheet .chips::-webkit-scrollbar{display:none}',
      '#mv2Sheet .chips button{flex:none;white-space:nowrap;height:40px;padding:0 13px;border-radius:20px;background:#fff;font-size:14px;font-weight:600;color:var(--sub)}',
      '#mv2Sheet .chips button.on{background:var(--ink);color:#fff}',
      '#mv2Sheet .note{font-size:13px;color:var(--blue);background:var(--blue-l);border-radius:10px;padding:8px 10px;margin-top:10px}',
      /* 고객 폰 — 카톡 */
      '#mv2Sheet .ph{margin-top:12px;border-radius:22px;overflow:hidden;border:1px solid #D9DEE3;background:#fff}',
      '#mv2Sheet .ph-top{display:flex;align-items:center;gap:10px;height:48px;padding:0 14px;font-size:15px;font-weight:700}',
      '#mv2Sheet .ph-top .bk{font-size:22px;color:var(--sub);font-weight:400}',
      '#mv2Sheet .ph-top .av{width:30px;height:30px;border-radius:11px;display:grid;place-items:center;font-size:13px;font-weight:800;background:#E5E8EB;color:var(--sub)}',
      '#mv2Sheet .ph-top small{display:block;font-size:12px;font-weight:500;color:var(--sub3)}',
      '#mv2Sheet .ph-body{padding:16px 12px 18px;min-height:150px}',
      '#mv2Sheet .ph.kk .ph-top{background:#BACEE0}',
      '#mv2Sheet .ph.kk .ph-body{background:#BACEE0}',
      '#mv2Sheet .ph .day{text-align:center;margin:0 0 12px}',
      '#mv2Sheet .ph .day span{display:inline-block;font-size:12px;padding:3px 10px;border-radius:10px;background:rgba(0,0,0,.12);color:#fff}',
      '#mv2Sheet .ph.sm .day span{background:none;color:var(--sub3)}',
      '#mv2Sheet .row{display:flex;justify-content:flex-end;align-items:flex-end;gap:5px}',
      '#mv2Sheet .meta{display:flex;flex-direction:column;align-items:flex-end;font-size:11px;color:#556677;line-height:1.3;flex:none}',
      '#mv2Sheet .meta b{color:#F5C400;font-weight:800}',
      '#mv2Sheet .bub{max-width:78%;padding:9px 12px;font-size:15px;line-height:1.5;white-space:pre-wrap;word-break:break-all;text-align:left}',
      '#mv2Sheet .ph.kk .bub{background:#FEE500;color:#191919;border-radius:14px 4px 14px 14px}',
      /* 고객 폰 — 문자 */
      '#mv2Sheet .ph.sm .ph-top{justify-content:center;flex-direction:column;gap:2px;height:auto;padding:10px 14px;border-bottom:1px solid var(--line2);text-align:center}',
      '#mv2Sheet .ph.sm .ph-top .av{width:40px;height:40px;border-radius:50%;font-size:16px}',
      '#mv2Sheet .ph.sm .bub{background:#1A73E8;color:#fff;border-radius:18px 18px 4px 18px}',
      '#mv2Sheet .ph.sm .meta{color:var(--sub3)}',
      /* 고쳐 쓰기 */
      '#mv2Sheet .edt{width:100%;min-height:170px;margin-top:12px;border:1.5px solid var(--blue);border-radius:16px;padding:12px 14px;font:inherit;font-size:15px;line-height:1.55;background:#fff;color:var(--ink);resize:vertical}',
      '#mv2Sheet .tools{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:13px;color:var(--sub3)}',
      '#mv2Sheet .tools button{height:40px;padding:0 10px;font-size:14px;font-weight:700;color:var(--blue)}',
      '#mv2Sheet .btn{display:flex;align-items:center;justify-content:center;gap:6px;height:52px;border-radius:14px;font-size:16px;font-weight:700;width:100%;text-align:center;margin-top:10px;text-decoration:none}',
      '#mv2Sheet .btn.kk{background:#FEE500;color:#191919}',
      '#mv2Sheet .btn.sm{background:#1A73E8;color:#fff}',
      '#mv2Sheet .btn.g{background:#fff;color:var(--ink)}',
      '#mv2Sheet .btn.ok{background:var(--ink);color:#fff}',
      /* 💬 판 X1166 — 큰 단추 안 꼬리글(「글 + 그림」). 글씨 15px 바닥 (판 X1071). */
      '#mv2Sheet .btn.kk .sub2{margin-left:8px;font-size:15px;font-weight:700;font-style:normal;opacity:.72}',
      /* 📞 판 X1165 — 전화는 <a href="tel:"> 라 단추와 같은 꼴을 입혀 줍니다 (글씨 15px · 판 X1071) */
      '#mv2Sheet .btn.tel{display:flex;align-items:center;justify-content:center;text-decoration:none;background:#fff;color:var(--blue, #1A56DB);border-color:var(--blue, #1A56DB);font-weight:800}',
      '#mv2Sheet .empty{background:#fff;border-radius:16px;padding:18px;margin-top:12px;color:var(--sub2);text-align:center}',
      /* 🖼 판 X1117 — 그림 한 장 미리 보기. 속(.pic)은 720px 그대로 두고 겉(.picw)이 줄여 보입니다 —
         굽을 때는 화면 밖 720px 제 크기로 다시 세워 굽습니다(ba-kakao 와 같은 길). */
      '#mv2Sheet .picw{margin-top:12px;border-radius:16px;overflow:hidden;background:#fff;border:1px solid #D9DEE3}',
      '#mv2Sheet .picb{display:flex;gap:8px;margin-top:8px}',
      '#mv2Sheet .picb button{flex:1;height:46px;border-radius:12px;background:#fff;font-size:15px;font-weight:700;color:var(--sub);border:1px solid #D9DEE3}',
      '#mv2Sheet .picb button.on{background:var(--ink);color:#fff;border-color:var(--ink)}'
    ];
    var s = d.createElement('style'); s.id = 'msgV2Css'; s.textContent = C.join('\n');
    (d.head || d.documentElement).appendChild(s);
  }

  function cur() { return ST && ST.o.items[ST.i] ? ST.o.items[ST.i] : null; }
  /* ══ 🖼 그림 한 장 — <b>보낼 말과 같이 가는 카드</b> (판 X1117) ════════════════════
     사장님 말씀 (2026-12-21) 「내용을 조금 더 길게 유입되고 관심갖게끔 <b>멘트와 이미지를 제작해</b>」.

     ★ 카드에 적는 말은 <b>그 글이 이미 지고 있는 것</b>입니다 — hd(큰 글씨 한 줄) · pt(가운데 두세 줄).
       여기서 말을 새로 짓지 않습니다 (1번 · 5번). hd 가 없는 글은 <b>단추도 안 세웁니다</b>.
     ★ 색은 <b>글자 그대로 적습니다</b> — html2canvas 는 var() 를 못 읽습니다(index.html 의 그 자리와 같은 까닭).
     ★ 굽고 · 복사하고 · 내려받는 길은 본체 osImgCopy · osImgSave 한 곳입니다 (5번).
     ★ 고객 이름은 <b>안 적습니다</b> — 그림은 기기 밖으로 나가는 것입니다 (3번). 담당 설계사 이름만 답니다. */
  var PIC_W = 720;
  function picMe() {
    return T(function () { return String((g.OS.profile && g.OS.profile.name) || '').trim(); }, '') || '';
  }
  function picHtml(it) {
    if (!it || !it.hd) return '';
    var hd = String(it.hd).split('\n'), pt = (it.pt && it.pt.length) ? it.pt : [], me = picMe(), i;
    var h = '<div class="pic" style="width:' + PIC_W + 'px;box-sizing:border-box;background:#FFFFFF;padding:64px 56px 48px;font-family:' +
      '-apple-system,BlinkMacSystemFont,\'Apple SD Gothic Neo\',\'Malgun Gothic\',sans-serif;color:#191F28;word-break:keep-all">' +
      '<div style="font-size:80px;line-height:1">' + E(it.ic || '💬') + '</div>' +
      '<div style="margin-top:28px;font-size:52px;font-weight:800;line-height:1.35;letter-spacing:-1px">';
    for (i = 0; i < hd.length; i++) h += (i ? '<br>' : '') + E(hd[i]);
    h += '</div>';
    if (pt.length) {
      h += '<div style="margin-top:36px;border-top:2px solid #F2F4F6;padding-top:28px">';
      for (i = 0; i < pt.length; i++)
        h += '<div style="display:flex;gap:14px;margin-top:' + (i ? '16px' : '0') + ';font-size:30px;line-height:1.5;color:#4E5968">' +
          '<span style="color:#1A56DB;font-weight:800">·</span><span>' + E(pt[i]) + '</span></div>';
      h += '</div>';
    }
    h += '<div style="margin-top:44px;border-top:2px solid #F2F4F6;padding-top:22px;font-size:26px;color:#8B95A1">' +
      (me ? E(me) + ' 설계사' : '담당 설계사') + ' · APEX</div></div>';
    return h;
  }
  function picName(it) {
    var t = String((it && it.lb) || '보낼말').replace(/^⭐ 추천 · /, '').replace(/[\\/:*?"<>|·\s()]/g, '');
    return 'APEX_' + t + '.png';
  }
  /* 미리 보기는 겉의 넓이에 맞춰 줄입니다 — 글씨 크기는 그대로(판 X1071 15px 바닥과 안 부딪힙니다) */
  function picFit() {
    var w = el('mv2PicW'); if (!w || !w.firstChild) return;
    var inner = w.firstChild, avail = w.clientWidth || 320, k = Math.min(1, avail / PIC_W);
    inner.style.transformOrigin = 'top left';
    inner.style.transform = 'scale(' + k + ')';
    w.style.height = Math.round(inner.offsetHeight * k) + 'px';
  }
  /* 화면 밖 720px 에 그대로 세워 굽고, 끝나면 거둡니다 */
  /* ══ 💬 한 번에 카톡으로 — 글 + 그림 (판 X1166) ══════════════
     사장님 말씀 (2026-12-24) 「카카오톡 자동화」 · (2026-12-21) 「기존 프로그램을 통해서
     연동시켜서 카톡 메시지를 클릭하면 예쁘게 짜서 보낼수 있도록하고,, 수정할수 있도록해」

     무엇을 하나 — 폰의 「나눠 보내기」 로 글과 그림을 <b>한 번에</b> 카톡에 넣습니다.
     받는 분을 고르는 것만 사람이 합니다 — 그것까지 기계가 하려면 카카오 비즈메시지
     (알림톡·친구톡)가 필요하고, 그건 사업자등록·카카오톡 채널·발신프로필·템플릿 심사·
     대행사 계약·건당 비용이 들고 광고성은 보험협회 광고심의까지 필요합니다 — 대장에 적어 둡니다 (1번).

     ★ 그림은 <b>미리 굽습니다.</b> 누른 뒤에 구으면 iOS 에서 「사람이 누른 것」 이 끊기어
       나눠 보내기가 거절됩니다(NotAllowedError). 그래서 그림이 보일 때 미리 굽고 들고 있습니다.
     ★ 굽는 길은 본체 osImgBake 한 곩 — picGo 와 같은 자입니다 (5번).
     ★ 그림에 고객 이름은 안 들어갑니다(picHtml) — 기기 밖으로 나가는 것입니다 (3번).
     ★ 안 되면 <b>예전 길로 돌려놓고 그렇다고 말합니다</b> — 조용히 실패하지 않습니다 (1번). */
  var PIC_F = {};            /* 미리 굽은 그림 — { 칸번호: File } */
  function canShareFiles() {
    try {
      if (!g.navigator || typeof g.navigator.share !== 'function') return false;
      if (typeof g.File !== 'function' || typeof g.navigator.canShare !== 'function') return false;
      return g.navigator.canShare({ files: [new g.File([new Blob([''], { type: 'image/png' })], 'a.png', { type: 'image/png' })] });
    } catch (e) { return false; }
  }
  function picBake(it, cb) {       /* 그림 한 장을 File 로 — 없거나 못 굽으면 null */
    if (!it || !it.hd || typeof g.osImgBake !== 'function') { cb(null); return; }
    var host = g.document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:-12000px;top:0;width:' + PIC_W + 'px;z-index:-1';
    host.innerHTML = picHtml(it);
    g.document.body.appendChild(host);
    var done = function (f) { try { host.remove(); } catch (e) {} cb(f); };
    try {
      g.osImgBake(host.firstChild, '#FFFFFF').then(function (cv) {
        if (!cv || !cv.toBlob) { done(null); return; }
        cv.toBlob(function (b) {
          if (!b) { done(null); return; }
          /* picName 은 이미 .png 를 붙입니다 — 두 번 붙이지 않습니다 (5번) */
          try { done(new g.File([b], picName(it), { type: 'image/png' })); } catch (e) { done(null); }
        }, 'image/png');
      }, function () { done(null); });
    } catch (e) { done(null); }
  }
  function picWarm() {             /* 그림이 보일 때 미리 굽기 */
    if (!ST || !canShareFiles()) return;
    var it = cur(), k = ST.i;
    if (!it || !it.hd || PIC_F[k] !== undefined) return;
    PIC_F[k] = null;               /* 두 번 굽지 않게 */
    picBake(it, function (f) { PIC_F[k] = f; });
  }
  function send1() {
    if (!ST) return;
    var t = textNow(), it = cur(), f = PIC_F[ST.i];
    var give = function (files) {
      var o = { text: t };
      if (files && files.length) o.files = files;
      try {
        g.navigator.share(o).then(function () {}, function (e) {
          /* 사람이 닫은 것은 잘못이 아닙니다 — 아무 말도 안 합니다. */
          if (e && (e.name === 'AbortError' || /abort|cancel/i.test(String(e && e.message || '')))) return;
          copy(t);
          toast('카톡으로 바로 못 보내 글만 복사했어요 — 카톡에 붙여 넣으세요');
        });
      } catch (e) { copy(t); toast('카톡으로 바로 못 보내 글만 복사했어요 — 카톡에 붙여 넣으세요'); }
    };
    if (!it || !it.hd) { give(null); return; }
    if (f) { give([f]); return; }
    /* 아직 안 굽혔으면 — 굽고 보냅니다. 안 되면 글만이라고 말합니다. */
    toast('그림을 만드는 중입니다…');
    picBake(it, function (f2) {
      PIC_F[ST.i] = f2;
      if (!f2) { toast('그림을 못 만들어 글만 보냅니다'); give(null); return; }
      give([f2]);
    });
  }
  function picGo(how) {
    var it = cur(); if (!it || !it.hd) return;
    var host = g.document.createElement('div');
    host.id = 'mv2PicBake'; host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:-12000px;top:0;width:' + PIC_W + 'px;z-index:-1';
    host.innerHTML = picHtml(it);
    g.document.body.appendChild(host);
    var el0 = host.firstChild, nm = picName(it), done = function () { try { host.remove(); } catch (e) {} };
    var fn = (how === 'save') ? g.osImgSave : g.osImgCopy;
    if (typeof fn !== 'function') { done(); toast('이미지 기능을 못 불러왔습니다'); return; }
    try { fn(el0, nm, '#FFFFFF').then(done, done); } catch (e) { done(); }
  }
  /* 지금 보일 글 — 고쳐 쓴 것이 있으면 그것, 없으면 부르는 쪽이 준 글(채널별) */
  function textNow() {
    var it = cur(); if (!it) return '';
    var key = ST.i + ':' + ST.ch;
    if (ST.txt[key] != null) return ST.txt[key];
    var t = T(function () { return typeof it.text === 'function' ? it.text(ST.ch) : it.text; }, '') || '';
    return String(t);
  }
  function telOf() { return String((ST && ST.o.tel) || '').replace(/[^0-9+]/g, ''); }

  function html() {
    var o = ST.o, it = cur(), who = o.who || '고객', ch = ST.ch, tx = textNow();
    var h = '<div class="grab"></div><div class="who2">' + E(who) + '님께</div><h1>' + E(o.title || '💬 보내기') + '</h1>' +
      '<div class="seg"><button type="button" class="' + (ch === 'kakao' ? 'on' : '') + '" onclick="MSG_V2.ch(\'kakao\')">💬 카톡</button>' +
      '<button type="button" class="' + (ch === 'sms' ? 'on' : '') + '" onclick="MSG_V2.ch(\'sms\')">✉️ 문자</button></div>';
    if (!o.items.length) return h + '<div class="empty">보낼 글이 아직 없어요</div>';
    if (o.items.length > 1) h += '<div class="chips">' + o.items.map(function (x, i) {
      return '<button type="button" class="' + (i === ST.i ? 'on' : '') + '" onclick="MSG_V2.pick(' + i + ')">' + E(x.lb) + '</button>';
    }).join('') + '</div>';
    if (it && it.note) h += '<div class="note">' + E(strip(it.note)) + '</div>';
    if (ST.edit) {
      h += '<textarea class="edt" id="mv2Edit" oninput="MSG_V2.typed(this.value)">' + E(tx) + '</textarea>' +
        '<div class="tools"><span>' + tx.length + '자</span><button type="button" onclick="MSG_V2.edit(false)">✓ 다 고쳤어요</button></div>';
    } else {
      var av = E(String(who).charAt(0));
      h += ch === 'kakao'
        ? '<div class="ph kk"><div class="ph-top"><span class="bk">‹</span><span class="av">' + av + '</span><span>' + E(who) + '</span></div>' +
          '<div class="ph-body"><div class="day"><span>오늘</span></div><div class="row"><div class="meta"><b>1</b>' + hhmm() + '</div><div class="bub">' + E(tx) + '</div></div></div></div>'
        : '<div class="ph sm"><div class="ph-top"><span class="av">' + av + '</span><span>' + E(who) + '<small>' + E(o.tel || '번호 없음') + '</small></span></div>' +
          '<div class="ph-body"><div class="day"><span>문자 메시지 · 오늘 ' + hhmm() + '</span></div><div class="row"><div class="bub">' + E(tx) + '</div></div></div></div>';
      h += '<div class="tools"><span>' + tx.length + '자' + (ch === 'sms' && tx.length > 90 ? ' · 장문(LMS)' : '') + '</span><button type="button" onclick="MSG_V2.edit(true)">✏️ 고쳐 쓰기</button></div>';
    }
    /* 🖼 판 X1117 — 그 글이 그림 카드를 지고 있을 때만. 고쳐 쓰는 중에는 안 세우는데,
       그림은 hd · pt 를 읽어 굽기 때문에 고쳐 쓴 글과 다를 수 있어 같은 물음에 두 답이 됩니다 (1번). */
    if (it && it.hd && !ST.edit) {
      h += '<div class="picw" id="mv2PicW">' + picHtml(it) + '</div>' +
        '<div class="picb"><button type="button" onclick="MSG_V2.pic(\'copy\')">📷 그림 복사</button>' +
        '<button type="button" onclick="MSG_V2.pic(\'save\')">⬇️ 그림 저장</button></div>';
    }
    /* 💬 판 X1166 — 사장님 말씀 (2026-12-24) 「카카오톡 자동화」.
       지금은 두 앱을 <b>네 번</b> 오갑니다 — 글 복사 → 카톡 열기 → 붙여넣기 →
       돌아와 그림 복사 → 다시 붙여넣기. 폰이 파일 나눠 보내기를 할 줄 알면
       <b>글과 그림을 한 번에</b> 카톡으로 보냅니다 — 받는 분을 고르는 것만 사람이 합니다.
       ★ 서버를 안 부릅니다 · 카카오 열쇠도 안 씁니다 · 심사도 필요 없습니다.
       ★ 예전 길(복사)은 <b>지우지 않고</b> 아래에 그대로 둡니다 — PC 는 나눠 보내기가 없습니다 (6번).
       ★ 할 수 있는지 묻는 곧은 canShareFiles() 한 곩입니다 (5번). */
    if (ch === 'kakao' && canShareFiles()) {
      h += '<button type="button" class="btn kk" onclick="MSG_V2.send1()">💬 카톡으로 한 번에 보내기' +
        (it && it.hd ? '<i class="sub2">글 + 그림</i>' : '') + '</button>' +
        '<button type="button" class="btn g" onclick="MSG_V2.go()">📋 글만 복사하기</button>';
    } else h += ch === 'kakao'
      ? '<button type="button" class="btn kk" onclick="MSG_V2.go()">💬 복사하고 카톡에 붙여 넣기</button>'
      : '<button type="button" class="btn sm" onclick="MSG_V2.go()">✉️ 문자 앱으로 보내기</button>';
    /* 📞 판 X1165 — 사장님 말씀 (2026-12-24) 「여기서 사용하는 화면을 바로 보거나
       이미지 띄우고 <b>바로 연락</b>할수 있도록」. 글과 그림은 위에 다 있는데 여기서
       전화를 못 걸었습니다 — 번호를 <b>이미 들고서도</b> 문자에만 쏰습니다(sms:).
       ★ 번호가 없으면 단추를 안 세웁니다 — 눌렀는데 아무 일도 안 일어나면 안 됩니다 (1번).
       ★ 번호를 아는 곤 telOf() 한 곣입니다 — 여기서 다시 찾지 않습니다 (5번). */
    var tel0 = telOf();
    if (tel0) h += '<a class="btn tel" href="tel:' + E(tel0) + '">📞 ' + E(String((ST.o && ST.o.who) || '')) + '님께 전화</a>';
    h += '<button type="button" class="btn ok" onclick="MSG_V2.sent()">✅ 보냈어요</button>' +
      '<button type="button" class="btn g" onclick="MSG_V2.close()">닫기</button>';
    return h;
  }
  function paint() { var sh = el('mv2Sheet'); if (sh && ST) { sh.innerHTML = html(); picFit(); picWarm(); } }

  /* ── 📐 넓은 화면에서는 <b>그분 칸 위에</b> 섭니다 ──────────────────

     사장님 말씀 (2026-12-21) 「<b>좌우로 활용하기 쉽도록</b>」 · 「오른쪽엔 그 고객과 연관된 정보를 띄우라구」.

     전에는 보내기 창이 <b>화면 가운데</b> 섬니다. 1600px 에서 재 보니 520~1080 —
     따라가던 <b>왼쪽 카드를 통째로 덮었습니다.</b> 무엇을 보고 쓰는 중인지가 안 보였습니다.
     이제 그분 칸이 <b>옆에 서 있을 때만</b> 그 기둥 위로 붙입니다 — 왼쪽은 따라가기, 오른쪽은 그분.

     ★ 붙을 자리를 아는 곣은 <b>여기 한 곳</b>입니다 (5번 · 8번) — DOCK_SEL.
     ★ 칸이 없거나 좁으면 <b>예전 그대로</b> 가운데입니다 — 폰은 한 글자도 안 바뀝니다.
     ★ 여는 마다 재서 붙입니다 — 창 크기가 바뀜면 떠짐니다(아래 rewrap). */
  var DOCK_SEL = '#cusOver', DOCK_MIN = 1200, DOCK_PAD = 12, dockOn = 0;
  function dockBox() {
    try {
      if (!g.innerWidth || g.innerWidth < DOCK_MIN) return null;
      var e = g.document.querySelector(DOCK_SEL);
      if (!e) return null;
      var st = g.getComputedStyle(e);
      if (st.display === 'none' || st.visibility === 'hidden') return null;
      var b = e.getBoundingClientRect();
      /* 옆에 <b>나란히</b> 서 있을 때만 — 화면을 덮고 있으면 가운데가 맞습니다 */
      if (b.width < 320 || b.width > g.innerWidth * 0.7 || b.left < g.innerWidth * 0.4) return null;
      return b;
    } catch (e2) { return null; }
  }
  function dock() {
    var sh = el('mv2Sheet'); if (!sh) return;
    var b = dockBox();
    if (!b) { sh.classList.remove('side'); sh.style.left = ''; sh.style.right = ''; sh.style.maxWidth = '';
      var d0 = el('mv2Dim'); if (d0) { d0.style.left = ''; d0.style.right = ''; }
      dockOn = 0; picFit(); return; }
    sh.classList.add('side');
    sh.style.left = Math.round(b.left + DOCK_PAD) + 'px';
    sh.style.right = Math.round(g.innerWidth - b.right + DOCK_PAD) + 'px';
    sh.style.maxWidth = 'none';
    /* 어둡게도 <b>그분 칸만</b> — 왼쪽 따라가기는 밝게 두고 그대로 누를 수 있게 둡니다.
       전체를 덮으면 「왼쪽을 보며 오른쪽에 쓴다」 가 안 됩니다 — 사장님이 하시려는 것이 그겁니다. */
    var dm = el('mv2Dim');
    if (dm) { dm.style.left = Math.round(b.left) + 'px'; dm.style.right = '0'; }
    dockOn = 1;
    picFit();
  }
  /* 🖼 판 X1117 — 붙고 나서 다시 재야 합니다. dock() 이 시트 넓이를 바꾸므로,
     그전에 재면 그림이 칸을 넘어 <b>오른쪽이 잘립니다</b> — 실제로 그랬습니다(미리 보기 글이 잘렸습니다). */
  function rewrap() { if (el('mv2Sheet') && el('mv2Sheet').classList.contains('on')) dock(); picFit(); }
  try { g.addEventListener('resize', rewrap); } catch (e3) {}

  function open(o) {
    try {
      o = o || {}; o.items = (o.items || []).filter(function (x) { return x && x.lb; });
      PIC_F = {};   /* 💬 판 X1166 — 새로 여는 분·글이니 미리 굽은 그림을 비웁니다 */
      css();
      /* 🎯 판 X1117 — 부르는 쪽이 start 를 주면 <b>그 글부터</b> 엽니다(이름표에 그 글자가 든 첫 글).
         못 찾으면 예전처럼 맨 앞입니다 — 없는 글을 지어서 세우지 않습니다 (1번). */
      var i0 = 0;
      if (o.start) { for (var si = 0; si < o.items.length; si++) if (String(o.items[si].lb).indexOf(o.start) >= 0) { i0 = si; break; } }
      ST = { o: o, i: i0, ch: o.ch === 'sms' ? 'sms' : 'kakao', edit: false, txt: {} };
      var d = g.document, dim = el('mv2Dim'), sh = el('mv2Sheet');
      if (!dim) { dim = d.createElement('div'); dim.id = 'mv2Dim'; dim.setAttribute('onclick', 'MSG_V2.close()'); d.body.appendChild(dim); }
      if (!sh) { sh = d.createElement('div'); sh.id = 'mv2Sheet'; d.body.appendChild(sh); }
      paint(); sh.scrollTop = 0; dock(); picFit();
      g.setTimeout(function () { dim.classList.add('on'); sh.classList.add('on'); }, 10);
    } catch (e) {}
  }
  function close() { var a = el('mv2Dim'), b = el('mv2Sheet'); if (a) a.classList.remove('on'); if (b) b.classList.remove('on'); }
  function copy(t) {
    try { if (typeof g.copyText === 'function') { g.copyText(t); return; } } catch (e) {}
    try { g.navigator.clipboard.writeText(t); } catch (e2) {}
  }
  function toast(m) { try { if (typeof g.toast === 'function') g.toast(m); } catch (e) {} }

  g.MSG_V2 = {
    open: open, close: close,
    ch: function (c) { if (!ST) return; ST.ch = c === 'sms' ? 'sms' : 'kakao'; paint(); },
    pick: function (i) { if (!ST) return; ST.i = i; ST.edit = false; paint(); },
    edit: function (v) { if (!ST) return; ST.edit = !!v; paint(); var t = el('mv2Edit'); if (t) try { t.focus(); } catch (e) {} },
    typed: function (v) { if (!ST) return; ST.txt[ST.i + ':' + ST.ch] = String(v); },
    go: function () {
      if (!ST) return;
      var t = textNow(), tel = telOf();
      if (ST.ch === 'sms' && tel) {
        try { g.location.href = 'sms:' + tel + '?&body=' + encodeURIComponent(t); } catch (e) {}
        return;
      }
      copy(t);
      toast(ST.ch === 'sms' ? '번호가 없어 글만 복사했어요 — 문자 앱에 붙여 넣으세요' : '복사했어요 — 카톡 대화방에 붙여 넣으세요');
    },
    sent: function () {
      if (!ST) return;
      var it = cur(), t = textNow(), ch = ST.ch;
      try { if (typeof ST.o.onSent === 'function') ST.o.onSent(it, ch, t); } catch (e) {}
      close();
    },
    pic: function (how) { picGo(how); },
    /* 💬 판 X1166 — 글 + 그림을 한 번에 카톡으로 */
    send1: send1, canShareFiles: canShareFiles,
    state: function () { return ST; }
  };
})(window);
