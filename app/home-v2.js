/* ═══════════════════════════════════════════════════════════════════
   home-v2.js — ✨ <b>새 「오늘」 화면 — 9차 시안 디자인 그대로</b> (판 X502)

   사장님 말씀 (2026-11-20)
     「목각으로 만든 부분이랑 많이 다른데? 기존에 있었던 내용하고 너무 비슷한데」
     「새 홈을 만들어서 … 부작용이나 파일이 깨지는 경우를 예측하고 시행해줘
       그리고, 언제든 빽업할수 있도록 준비해줘」
     「가장 중요한건 목각 그대로 따라가서, 목각 디자인에서, 맞는 기능들을 채우는게 먼저」

   ── 무엇을 하나 ──────────────────────────────────────────────────
   ★ 디자인은 <b>시안(Desktop\코드\메뉴정리_1단계\9차_시안.html) 그대로</b>입니다 —
     색·글자 크기·둥글기·간격을 시안 CSS 에서 옮겼고(.hv2 아래로만 · 앱 옷과 안 섞임),
     칸 차례도 시안 rHome 그대로입니다:
       인사 → 이번 달 목표 → 다섯 걸음 → 🛰 챙기는 중 → 지금 이분(옆으로 넘김)
       → 🧭 이번 달 상품전략 → 이번 주 → 영업 한 바퀴 → 🌙 오늘 돌아보기 → ☰ 다른 메뉴
   ★ 칸 속은 <b>라이브 기능 그대로</b> 채웁니다 — 새로 세거나 지어내지 않습니다(1번·5번):
       남은 분 hmLeft · 카드 줄 hmSteps/hmWhy · TA 카톡 HM_TAMSG · TA 대본 HM_TAMSG.openTa
       상품 HM_DOOR.pick/hmDoorGo · 목표 PF(monthly_perf, pfLoad) · 예상 pexSum
       다섯 걸음 hmWayCall/Meet/Tidy/Rec/Care · 약속 지난 분 arApptPast · 소개 hmReferRows
       마디 mstDueList · 이번 주 mcalItems/mcalDay · 동선 hmRtNear/hmRtOpen
       단계 arStageN · 돌아보기 hmNightSub/hmNightHtml · 메뉴 TABS · 이름 가리기 hmNmToggle
       이분 끝 hmQfin · 오늘은 뒤로 hmSkip · 이분 한 장 hmOpen
   ★ <b>저장 코드를 새로 짜지 않습니다</b> — 누르면 위의 기존 함수를 부르기만 합니다.

   ── 깨지지 않게 ─────────────────────────────────────────────────
     · ★ 판 X505 — 사장님 말씀 (2026-11-20) 「우선 배포하고 <b>새화면을 먼저 기준</b>으로 하고, 구화면을 누르면
       전 버전으로 할수 있도록 우선 만들어, 새버전 전부 마무리 될때까지는」.
       → <b>기본이 새 화면</b>입니다. 「↩ 예전 화면」 을 누른 기기만 예전 화면(localStorage apex_home_v2 = 'old'),
         옛 홈 인사 줄 「✨ 새 화면」 을 누르면 다시 새 화면('1').
       ⚠ <b>자동 점검 브라우저(navigator.webdriver)는 예전 화면</b>을 봅니다 — 예전 화면은 「↩ 예전 화면」 으로
         계속 쓰는 화면이라 그쪽 점검 수십 개가 계속 지켜야 합니다. 새 화면은 check-homev2 가 봅니다.
     · 옛 홈은 <b>지우지 않고 그 아래에 숨겨 둔 채 그대로 돕니다</b> — 옛 칸을 칠하는
       함수가 하나도 안 끊깁니다. 「☰ 다른 메뉴」 맨 위 「예전 오늘 칸 펼치기」 로 다 보입니다.
     · 새 화면을 그리다 오류가 나면 그 자리에서 예전 화면으로 돌아갑니다.

   ── 되돌리는 길 ─────────────────────────────────────────────────
     ① 「↩ 예전 화면」 한 번 · ② 주소 ?home=old · ③ 아래 ALLOWED=false 한 줄(모두)
     ④ 태그 backup/home-before-v2 · ⑤ PC 사본 Desktop\코드\메뉴정리_1단계\백업_새홈전_20261120
   ═══════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var ALLOWED = true;                 /* ③ 모두에게 끄기 — false 한 줄이면 전원이 예전 화면 */
  var DEFAULT_NEW = true;             /* 판 X505 — 고른 적 없는 기기는 새 화면 (사장님 말씀 「새화면을 먼저 기준으로」) */
  var KEY = 'apex_home_v2';           /* 이 기기에만 · 서버로 안 갑니다 */
  var OLD = false;                    /* 예전 오늘 칸을 아래에 펼쳐 보나 */
  var CH = 'kakao';                   /* 카톡 · 문자 */
  var SEL = null;                     /* 이번 주 — 고른 날(0=월) */
  var MOPEN = false, MG = {};         /* ☰ 다른 메뉴 */
  var RT_PICK = null;                 /* 🗺 오늘 어디로? — 고른 동네(이 화면이 떠 있는 동안만 · 판 X658) */
  var RT_F = false;                   /* 🗺 그 동네 분들만 차례로 — 「지금 이분」 을 그 동네로만 좁힙니다 (판 X1113) */
  /* 🗺📋 판 X1119 — 사장님 말씀 (2026-12-22) 「<b>지도와 단계별 활용</b>」.
     여태 단계(STM_F)와 동네(RT_F)는 <b>서로를 끄는 사이</b>였습니다 — rtGo 가 STM_F 를 지우고,
     레일도 「!fm && RT_F」 일 때만 동네로 걸렀습니다. 그래서 「<b>TA 3명 중 수지구 2분</b>」 을 묶을 길이
     아예 없었습니다. 단계별 팝업 명단은 「홍길동님 미접촉 · <b>수지구</b>」 라고 <b>동네를 이미 적고 있는데</b>
     그것으로 묶지를 못했습니다. RG_F 는 <b>단계와 같이 쓰는 동네</b>입니다 — 단계 ∩ 동네.
     ★ RT_F(지도에서 켠 동네 좁히기)와 <b>다른 자</b>입니다. RT_F 는 단계를 풀고 동선 차례로 섭니다.
       RG_F 는 단계를 <b>그대로 두고</b> 그 안에서 동네만 더 좁힙니다. 둘을 같이 켜지 않습니다. */
  var RG_F = '';                      /* 📋 단계 안에서 고른 동네 — STM_F 가 있을 때만 뜻이 있습니다 (판 X1119) */
  var GOAL_TRY = 0;

  function el(id) { return g.document.getElementById(id); }
  function E(s) {
    if (typeof g.osEsc === 'function') return g.osEsc(s == null ? '' : String(s));
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function T(fn, def) { try { var v = fn(); return (v === undefined || v === null) ? def : v; } catch (e) { return def; } }
  function Q(s) { return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }   /* onclick 안 글 */
  function strip(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, ''); }

  function robot() { try { return !!(g.navigator && g.navigator.webdriver); } catch (e) { return false; } }
  function on() {
    if (!ALLOWED) return false;
    var v = null;
    try { v = g.localStorage.getItem(KEY); } catch (e) { v = null; }
    if (v === '1') return true;
    if (v === 'old') return false;
    return DEFAULT_NEW && !robot();   /* 고른 적 없으면 새 화면 · 자동 점검은 예전 화면 */
  }
  /* 고르면 이 기기에 남깁니다 — 새 화면 '1' · 예전 화면 'old' */
  function set(v) {
    try { g.localStorage.setItem(KEY, v ? '1' : 'old'); } catch (e) {}
  }
  function fromUrl() {
    try {
      var m = String(g.location.search || '').match(/[?&]home=(v2|old)\b/);
      if (m) set(m[1] === 'v2');
    } catch (e) {}
  }

  /* ── 옷 — 시안 9차 CSS 를 .hv2 아래로만 옮긴 것 ─────────────────────── */
  function css() {
    var d = g.document;
    if (d.getElementById('hmV2Css')) return;
    var C = [
      /* 옛 홈은 숨긴 채 그대로 돕니다 — 「예전 오늘 칸 펼치기」 면 아래에 섭니다 */
      '.tab-pane.hm-toss.hm-v2:not(.hm-v2-old)>*:not(#hv2){display:none!important}',
      '.tab-pane.hm-toss.hm-v2.hm-v2-old>#hv2{margin-bottom:24px;padding-bottom:16px;border-bottom:2px dashed #D1D6DB}',
      '.hv2{--bg:#F2F4F6;--card:#fff;--ink:#191F28;--sub:#4E5968;--sub2:#6B7684;--sub3:#8B95A1;--line:#E5E8EB;--line2:#F2F4F6;' +
        '--blue:#1A56DB;--blue-l:#EAF1FF;--green:#0B8A4E;--green-l:#E7F6EE;--warn:#C2410C;--warn-l:#FFF1E6;--r:20px;' +
        'color:var(--ink);font-size:15px;line-height:1.45;word-break:keep-all;max-width:560px;margin:0 auto;-webkit-font-smoothing:antialiased}',
      '.hv2 *{box-sizing:border-box}',
      '.hv2 button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;text-align:left;margin:0}',
      '.hv2 a{color:inherit;text-decoration:none}',
      /* 맨 위 — 날짜 · 이름 가리기 · 예전 화면 */
      '.hv2 .top{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 2px 6px}',
      '.hv2 .top .day{font-size:15px;font-weight:700;color:var(--sub)}',
      '.hv2 .top .r{display:flex;gap:6px}',
      '.hv2 .nmbtn{height:44px;padding:0 14px;border-radius:22px;background:#fff;font-size:14px;font-weight:700;color:var(--sub);text-align:center}',
      '.hv2 .nmbtn.bk{color:var(--blue)}',
      '.hv2 .hello{font-size:23px;font-weight:800;letter-spacing:-.5px;line-height:1.3;margin:4px 2px 12px}',
      '.hv2 .hello b{color:var(--blue)}',
      '.hv2 .hello{display:flex;align-items:center;justify-content:space-between;gap:10px}',
      '.hv2 .mebtn{flex:none;width:44px;height:44px;border-radius:50%;background:#fff;font-size:21px;text-align:center}',
      '.hv2 .hello .hb{flex:none;display:flex;gap:6px}',
      '.hv2 .tmall{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:44px;margin:-4px 0 12px;padding:0 14px;border-radius:14px;background:#fff;font-size:14px;font-weight:700;color:var(--ink)}',
      '.hv2 .tmall span{color:#B0B8C1;font-size:18px}',
      /* 👥 판 X1073 — 팀 칸 요약 한 줄(어제 돌아보기 · AM_V2.sumHtml) */
      '.hv2 .tmsum{display:block;width:100%;margin:-4px 0 12px;padding:12px 14px;border:0;border-radius:14px;background:#191F28;color:#fff;font:inherit;text-align:left;cursor:pointer}',
      '.hv2 .tmsum>b{display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:800}.hv2 .tmsum>b span{color:#8B95A1;font-size:18px}',
      '.hv2 .tmsum .l{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.hv2 .tmsum .l span{padding:4px 10px;border-radius:99px;background:rgba(255,255,255,.12);font-size:15px;font-weight:700;color:#E5E8EB}',
      '.hv2 .tmsum .l span.g{color:#7EE2A8}.hv2 .tmsum .l span.y{color:#FFD37A}',
      '.hv2 .whowrap{margin:0 0 12px}',
      /* 🗜 판 X1063 A — 고를 분 없는 팀 칸은 한 줄(까닭 · ↻ 단추는 그대로) */
      '.hv2 .whowrap .hwho.slim{margin:0;padding:4px 6px 4px 12px}.hv2 .whowrap .hwho.slim .hwho-none{display:flex;align-items:center;gap:8px;font-size:15px;line-height:1.4}',
      '.hv2 .whowrap .hwho.slim .hwho-tx{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hv2 .whowrap .hwho.slim .hwho-more{flex:none;margin:0;min-height:44px;font-size:15px}',
      '.hv2 .who-strip{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 0 12px;padding:2px 2px 0}',
      '.hv2 .who-strip::-webkit-scrollbar{display:none}',
      '.hv2 .who-strip button{flex:none;display:flex;flex-direction:column;align-items:center;gap:3px;width:56px;min-height:64px;text-align:center;font-size:13px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .who-strip button small{font-size:13px;color:var(--sub3);font-weight:600}',
      '.hv2 .who-strip .ring{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:15px;background:#fff;position:relative;flex:none}',
      '.hv2 .who-strip .ring svg{position:absolute;inset:0;width:44px;height:44px}',
      '.hv2 .who-strip .ring span{position:relative}',
      '.hv2 .who-strip button.on{color:var(--ink);font-weight:800}',
      '.hv2 .who-strip button.on .ring{background:var(--ink);color:#fff}',
      /* 🏷 판 X778 — 팀 칩 · 이름 찾기 */
      '.hv2 .whotop{display:flex;gap:6px;align-items:center;overflow-x:auto;scrollbar-width:none;margin:0 0 8px;padding:0 2px}',
      '.hv2 .whotop::-webkit-scrollbar{display:none}',
      '.hv2 .whotop button{flex:none;display:flex;align-items:center;gap:4px;height:36px;padding:0 12px;border-radius:18px;background:#fff;font-size:14px;font-weight:700;color:var(--sub);white-space:nowrap}',
      '.hv2 .whotop button small{font-size:12.5px;color:var(--sub3);font-weight:700}',
      '.hv2 .whotop button.on{background:var(--ink);color:#fff}',
      '.hv2 .whotop button.on small{color:#C9CED6}',
      '.hv2 .whotop button.rd{color:var(--blue)}',
      '.hv2 .whoq{flex:none;width:142px;height:36px;border:0;border-radius:18px;background:#fff;padding:0 12px;font-size:16px;color:var(--ink);box-sizing:border-box;-webkit-appearance:none;appearance:none}',
      '.hv2 .who-strip [hidden]{display:none!important}',
      '.hv2 .who-strip .who-tl{flex:none;align-self:center;padding:3px 8px;margin:0 0 14px 4px;border-radius:8px;background:#EEF1F4;font-size:12px;font-weight:800;color:var(--sub2);white-space:nowrap}',
      '.hv2 .who-strip .who-0{flex:none;align-self:center;padding:0 8px 14px;font-size:13.5px;color:var(--sub3);white-space:nowrap}',
      '.hv2 .c6r-i.more{background:#F5F8FF}',
      '.hv2 .whonote{display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--warn-l);color:var(--warn);border-radius:12px;padding:6px 6px 6px 12px;font-size:14px;font-weight:700;margin:-4px 0 12px}',
      '.hv2 .whonote button{height:40px;padding:0 12px;border-radius:10px;background:#fff;color:var(--ink);font-size:14px;font-weight:700;flex:none}',
      /* 이번 달 한 줄 */
      '.hv2 .mon{display:flex;align-items:center;gap:12px;width:100%;background:#fff;border-radius:18px;padding:12px 16px;min-height:60px}',
      '.hv2 .mon .mt{font-size:13px;color:var(--sub2);font-weight:600;white-space:nowrap}',
      '.hv2 .mon .mb{flex:1;min-width:0}',
      '.hv2 .mon .mn{font-size:15px;font-weight:800;margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .mon .mn em{font-style:normal;color:var(--warn)}',
      '.hv2 .mon .mn em.ok{color:var(--green)}',
      '.hv2 .mon .mn em.n{color:var(--sub2);font-weight:700}',
      '.hv2 .mon .mbar{position:relative;height:6px;border-radius:4px;background:var(--line2);display:flex}',
      '.hv2 .mon .mbar i.act{background:var(--blue);border-radius:4px 0 0 4px}',
      '.hv2 .mon .mbar i.exp{background:#B9CDF6}',
      '.hv2 .mon .mbar .gl{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--ink)}',
      '.hv2 .ar{color:#B0B8C1;font-size:18px}',
      /* 다섯 걸음 */
      '.hv2 .mis{background:#fff;border-radius:var(--r);padding:16px 14px 8px;margin-top:10px}',
      '.hv2 .mis.all{background:var(--green-l)}',
      '.hv2 .mis-h{display:flex;align-items:baseline;justify-content:space-between;padding:0 4px}',
      '.hv2 .mis-h b{font-size:18px;font-weight:800}.hv2 .mis-h span{font-size:15px;font-weight:800;color:var(--blue)}',
      '.hv2 .mis-bar{height:6px;border-radius:3px;background:var(--line2);margin:10px 4px 6px;overflow:hidden}.hv2 .mis-bar i{display:block;height:100%;background:var(--blue);border-radius:3px}',
      '.hv2 .mis.all .mis-bar i{background:var(--green)}',
      '.hv2 .mis-ok{font-size:15px;font-weight:800;color:var(--green);padding:4px 4px 6px}',
      /* 🧭 판 X998 — 지금 할 일 한 줄 (하루 세 번 여는 법) */
      '.hv2 .now1{display:flex;align-items:center;gap:10px;width:100%;margin:4px 0 6px;padding:8px 14px;border:0;border-radius:14px;background:#EEF4FF;text-align:left;font:inherit;color:var(--ink,#191F28);cursor:pointer}',
      '.hv2 .now1 .now1-t{flex:1;min-width:0}.hv2 .now1 .now1-s{display:inline;font-size:15px;font-weight:800;color:var(--blue)}.hv2 .now1 .now1-t b{display:inline;font-size:16px;font-weight:800;margin-left:6px}',
      '.hv2 .now1 .now1-t small{display:block;font-size:15px;color:var(--sub2,#6B7684);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hv2 .now1 .ar{flex:none;font-size:18px;color:var(--blue)}',
      /* 🤖 판 X1007 — 어제 돌아보기 (자비스 · 맨 위) */
      '.hv2 .yrv{background:#fff;border:2px solid var(--blue);border-radius:var(--r);padding:10px 10px 4px 12px;margin-top:10px}',
      '.hv2 .yrv.min{padding:8px 12px 6px}',
      '.hv2 .yrv-h{display:flex;align-items:center;gap:10px}.hv2 .yrv-a{flex:none;width:34px;height:34px;border-radius:50%;background:#E8F3FF;display:grid;place-items:center;font-size:19px}',
      '.hv2 .yrv-t{flex:1;min-width:0}.hv2 .yrv-t b{display:block;font-size:17px;font-weight:800}.hv2 .yrv-t small{display:block;font-size:15px;color:var(--sub2,#6B7684)}',
      '.hv2 .yrv-o{flex:none;border:0;background:#E8F3FF;color:var(--blue);font:inherit;font-size:15px;font-weight:800;border-radius:12px;padding:8px 12px;min-height:44px}',
      '.hv2 .yrv-e{font-size:15px;color:var(--sub2,#6B7684);padding:10px 2px 4px}',
      '.hv2 .yrv-l{margin-top:8px}.hv2 .yrv-l>div{display:flex;justify-content:space-between;gap:10px;padding:7px 2px;border-top:1px solid var(--line2);font-size:15px}',
      '.hv2 .yrv-l>div>span{flex:none;white-space:nowrap}',
      '.hv2 .yrv-l>div:first-child{border-top:0}.hv2 .yrv-l b{font-weight:800;text-align:right}.hv2 .yrv-l b.ok{color:var(--green)}.hv2 .yrv-l b.no{color:var(--red,#F04452)}',
      '.hv2 .yrv-l em{font-style:normal;font-weight:600;color:var(--sub2,#6B7684)}.hv2 .yrv-l .yrv-s{display:block;border-top:0;padding-top:0;color:var(--sub2,#6B7684)}',
      '.hv2 .yrv-f{position:relative;background:#FFF8E6;border-radius:12px;padding:10px 74px 10px 12px;margin-top:8px;font-size:15px;line-height:1.5}',
      '.hv2 .yrv-f b{display:block;color:#B45309;font-weight:800}.hv2 .yrv-f.ok{background:var(--green-l);padding-right:12px}.hv2 .yrv-f.ok b{color:var(--green)}',
      '.hv2 .yrv-f button{position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:#fff;color:#B45309;font:inherit;font-size:15px;font-weight:800;border-radius:10px;padding:8px 10px;min-height:44px}',
      '.hv2 .yrv-d{display:flex;align-items:center;gap:5px;margin-top:8px;font-size:15px;color:var(--sub2,#6B7684)}.hv2 .yrv-d span{margin-right:4px}.hv2 .yrv-d small{margin-left:auto;font-size:15px}',
      '.hv2 .yrv-d i{width:14px;height:14px;border-radius:50%;background:var(--line2);display:inline-block}.hv2 .yrv-d i.f{background:var(--blue)}.hv2 .yrv-d i.h{background:linear-gradient(90deg,var(--blue) 50%,var(--line2) 50%)}',
      '.hv2 .yrv-ok{flex:none;margin:0;border:0;border-radius:12px;background:var(--blue);color:#fff;font:inherit;font-size:15px;font-weight:800;min-height:44px;padding:0 12px;white-space:nowrap}',   /* 🗜 판 X1063 A — 머리 오른쪽 작은 단추 */
      '.hv2 .qsend{display:grid;grid-template-columns:1.3fr 1fr;gap:8px;margin-top:10px}.hv2 .qsend .btn{margin:0!important;min-height:48px;padding:0 8px;font-size:15px}',
      '.hv2 .qchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.hv2 .qchips .qsit{flex:1 1 0;min-width:0;margin:0;padding:4px 4px 4px 10px;min-height:44px}.hv2 .qchips .qsit .k{font-size:0}.hv2 .qchips .qsit .k:before{content:"📍";font-size:15px}.hv2 .qchips .qsit b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .qc .qneed .tc{grid-template-columns:repeat(4,minmax(0,1fr))}.hv2 .qc .qneed .tc button{min-width:0;min-height:56px;padding:4px 2px}.hv2 .qc .qneed .tc button i{font-size:17px}',
      '.hv2 .qc .qneed .tc .tmore{margin:0;background:#F2F4F6;color:var(--ink)}.hv2 .qc .qneed .nother{color:var(--blue);font-size:15px;font-weight:800;min-height:40px}',
      '.hv2 .qsend .btn{white-space:nowrap}',
      '.hv2 .qc .qneed .nst{flex-wrap:nowrap}.hv2 .qc .qneed .nst>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hv2 .qc .qneed .nst .nback{flex:none}',
      '.hv2 .qc .qmsg:not(.open) .more{position:absolute;right:6px;bottom:4px;height:32px;margin:0;padding:0 8px;background:var(--bg)}.hv2 .qc .qmsg:not(.open) .tx{padding-right:2px}',
      '.hv2 .qc .qmsg .more{height:32px}.hv2 .qsend .btn.sm{font-size:15px;white-space:nowrap}',
      '.hv2 .qchips .rc{flex:none;min-height:44px;padding:0 12px;border-radius:12px;background:var(--bg);font-size:15px;font-weight:800;color:var(--blue)}',
      '.hv2 .c6x .c6x-t small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hv2 .c6x .c6x-l{font-style:normal;font-weight:800;color:var(--blue)}',
      /* 🗜 판 X1012 — 「지금 이분」 카드 마저 줄이기(목각 docs/mokgak/오늘_카드줄이기.html) — 한 화면에 한 분.
         글씨 15px · 누르는 자리 44px 은 안 내림(check-phonefit · check-tap44) · 빼는 단추 없음 */
      '.hv2 .qc{padding:14px 14px 12px}.hv2 .qc .qwhy{margin-top:8px}.hv2 .qc .qwhy small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .qc .qtop{gap:8px}.hv2 .qc .qtop .nm{flex:0 1 auto;min-width:4em}',
      '.hv2 .qc .qamt.two{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:stretch}.hv2 .qc .qamt.two .amt{display:flex;align-items:center;justify-content:center;margin:0;height:44px;min-height:44px;line-height:1.2;padding:0 8px;max-width:100%;overflow:hidden;white-space:normal;word-break:keep-all;text-align:center;font-size:15px;letter-spacing:-.3px}.hv2 .qc .qamt.two .btn.ok{margin:0!important;height:44px;min-height:44px;padding:0 12px;font-size:15px;white-space:nowrap}',
      '.hv2 .qc .qhelp{display:flex;align-items:center;gap:4px;width:100%;min-height:44px;margin-top:2px;padding:0 2px;font-size:15px;font-weight:600;color:var(--sub);text-align:left}.hv2 .qc .qhelp b{font-weight:800;color:var(--ink)}.hv2 .qc .qhelp span{margin-left:auto;flex:none;color:var(--blue);font-weight:800}',
      '.hv2 .qc .qsit{margin-top:2px;padding:0 0 0 2px;background:none;min-height:44px}.hv2 .qc .qsit .k{position:relative;flex:none;width:22px;overflow:hidden;white-space:nowrap;text-indent:-999px;font-size:15px}.hv2 .qc .qsit .k:before{content:"📍";position:absolute;left:0;top:50%;transform:translateY(-50%);text-indent:0}.hv2 .qc .qsit button{height:44px}',
      '.hv2 .qc .c6x{flex-wrap:nowrap;margin-top:8px;padding:4px 4px 4px 12px}.hv2 .qc .c6x-e{display:none}.hv2 .qc .c6x-t{flex-direction:row;align-items:baseline;gap:6px;overflow:hidden}.hv2 .qc .c6x-t b{flex:none;font-size:15px}.hv2 .qc .c6x-t small{flex:1;min-width:0}',
      '.hv2 .qc .qmsg.one:not(.open){display:flex;align-items:center;gap:0;margin-top:8px;padding:4px 2px 4px 12px;min-height:52px}',
      /* 폰 폭에선 갈래 이름은 그림(💬)만 — 글을 한 자라도 더 보이게 · 누르면(전체 보기) 갈래 이름까지 다 섬 */
      '.hv2 .qc .qmsg.one .le{display:none;font-style:normal}.hv2 .qc .qmsg.one:not(.open) .le{display:block;flex:none;margin-right:6px;font-size:16px}.hv2 .qc .qmsg.one:not(.open) .lb{display:none}',
      '.hv2 .qc .qmsg.one:not(.open) .tx{flex:1;min-width:0;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0}',
      '.hv2 .qc .qmsg.one:not(.open) .more{width:30px!important}',
      '.hv2 .qc .qmsg.one:not(.open) .more,.hv2 .qc .qmsg.one:not(.open) .ed,.hv2 .qc .qmsg.one:not(.open) .cp{position:relative;inset:auto;flex:none;width:40px;height:44px;margin:0;padding:0;font-size:15px;overflow:hidden;white-space:nowrap;text-indent:-999px;background:none}',
      '.hv2 .qc .qmsg.one:not(.open) .more:after,.hv2 .qc .qmsg.one:not(.open) .ed:after,.hv2 .qc .qmsg.one:not(.open) .cp:after{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-indent:0}.hv2 .qc .qmsg.one:not(.open) .more:after{content:"▾";font-size:18px;font-weight:800;color:var(--sub)}.hv2 .qc .qmsg.one:not(.open) .ed:after{content:"✏️";font-size:16px}.hv2 .qc .qmsg.one:not(.open) .cp:after{content:"📋";font-size:16px}',
      '.hv2 .qc .qmsg.one.v2 .cp,.hv2 .qc .qmsg.one.v2:not(.open) .cp{display:none}.hv2 .qc .qmsg.one.open .lb{padding-right:150px}',
      '.hv2 .qc .qsend{margin-top:8px}',
      '.hv2 .qc .qneed{margin-top:10px}.hv2 .qc .qneed .nst{min-height:0}',
      '.hv2 .qc .qneed .tc{display:flex;gap:6px;margin-top:6px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.hv2 .qc .qneed .tc::-webkit-scrollbar{display:none}',
      '.hv2 .qc .qneed .tc button{flex:none;flex-direction:row;gap:4px;min-height:44px;min-width:0;padding:0 12px;border-radius:999px;font-size:15px;white-space:nowrap}.hv2 .qc .qneed .tc button i{font-size:15px}.hv2 .qc .qneed .tc button span{display:inline;-webkit-line-clamp:unset}',
      '.hv2 .qc .qneed .tc .tpre{background:var(--ink);color:#fff}.hv2 .qc .qneed .tc .nback{margin:0;font-size:15px;font-weight:800;color:var(--blue);background:none;padding:0 8px}',
      '.hv2 .qc .fl{margin:8px 2px 4px}.hv2 .qc .qres{grid-template-columns:repeat(4,minmax(0,1fr))}.hv2 .qc .qres button{min-height:52px;padding:2px 2px;font-size:15px;line-height:1.25;word-break:keep-all}',
      '.hv2 .qc .btn.ok{margin-top:8px!important}',
      '.hv2 .qc .qbtns{grid-template-columns:1.1fr .8fr 1.15fr}.hv2 .qc .qbtns.n4{grid-template-columns:repeat(4,minmax(0,1fr))}.hv2 .qc .qbtns button{min-width:0;padding:0 2px;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hv2 .qc .qbtns .rc{color:var(--blue);font-weight:800}',
      /* 네 단추 줄 — 폰 폭(카드 안 ≈ 274px)에 맞게 보이는 글만 짧게(읽는 글 · 단추 이름은 그대로 「이분 자세히」 · 「오늘은 뒤로」) */
      '.hv2 .qc .qbtns.n4{grid-template-columns:1.35fr 1.05fr 1fr .8fr;gap:5px}.hv2 .qc .qbtns.n4 button{padding:0 2px;text-overflow:clip}.hv2 .qc .qbtns .rc:not(.dt),.hv2 .qc .qbtns.n4 .dt,.hv2 .qc .qbtns.n4 .sk{position:relative;overflow:hidden;white-space:nowrap;text-indent:-999px}',
      '.hv2 .qc .qbtns .rc:not(.dt):after,.hv2 .qc .qbtns.n4 .dt:after,.hv2 .qc .qbtns.n4 .sk:after{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-indent:0;font-size:15px}.hv2 .qc .qbtns .rc:not(.dt):after{content:"🧭 권할 것"}.hv2 .qc .qbtns.n4 .dt:after{content:"자세히";font-size:15px}.hv2 .qc .qbtns.n4 .sk:after{content:"뒤로";font-size:15px}',
      '.hv2 .qc .qres{grid-template-columns:1fr 1.3fr 1fr .9fr}',
      /* 판 X1007 — 점수 알약은 사람 수 딱지(.mis-n)와 <b>다른 이름</b>: 같은 옷 이름이면 「몇 건」 을 세는 자리가 30P 를 30건으로 읽음 (5번) */
      '.hv2 .c6f-p{flex:none;margin-left:auto;padding:3px 9px;border-radius:999px;background:var(--blue-l);color:var(--blue);font-size:13px;font-weight:800;white-space:nowrap}.hv2 .c6f-p.ok{color:var(--green)}',
      '.hv2 .yrv-tl{display:block;width:100%;text-align:left;border:0;background:#FFF8E6;color:#B45309;font:inherit;font-size:15px;border-radius:10px;padding:8px 10px;margin-top:6px;min-height:44px}',
      '.hv2 .yrv .jv{margin:6px -2px 0;border:0;border-top:1px solid var(--line2);border-radius:0;background:none;padding:6px 2px;min-height:48px}.hv2 .yrv .jv .jv-i{width:auto;height:auto;background:none;font-size:18px}',   /* 🗜 판 X1063 A — 챙기는 중은 같은 칸 맨 아래 한 줄 */
      '.hv2 .now1.ok{background:#E8F7EF}.hv2 .now1.ok .now1-s,.hv2 .now1.ok .ar{color:var(--green)}',
      '.hv2 .mis-r{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:8px 4px;text-align:left}',
      '.hv2 .mis-r+.mis-r{border-top:1px solid var(--line2)}',
      '.hv2 .mis-c{flex:none;width:36px;height:36px;border-radius:18px;background:var(--line2);display:flex;align-items:center;justify-content:center;font-size:18px}',
      '.hv2 .mis-r.done .mis-c{background:var(--green);color:#fff;font-weight:800}',
      '.hv2 .mis-t small.mis-gp{color:#F04452;font-weight:700}',   /* 판 X685 */
      '.hv2 .mis-t{flex:1;min-width:0;display:flex;flex-direction:column}.hv2 .mis-t b{font-size:16px;font-weight:700}',
      '.hv2 .mis-t small{font-size:13px;color:var(--sub2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .mis-r.done .mis-t b{color:var(--sub2);text-decoration:line-through}',
      '#hv2Sheet .mis-s{padding:14px 16px}#hv2Sheet .mis-s+.mis-s{border-top:1px solid var(--line2)}',
      '#hv2Sheet .mis-s1{display:flex;gap:10px;align-items:flex-start}#hv2Sheet .mis-s1 .e{font-size:20px;line-height:1.3}',
      '#hv2Sheet .mis-s1 b{display:block;font-size:16px;font-weight:700}#hv2Sheet .mis-s1 small{display:block;font-size:13px;color:var(--sub2);margin-top:2px}',
      '#hv2Sheet .mis-s2{display:flex;gap:8px;align-items:center;margin:10px 0 0 30px}',
      '#hv2Sheet .mis-b{flex:none;height:40px;padding:0 14px;border-radius:10px;background:var(--blue);color:#fff;font-size:14px;font-weight:700}',
      '#hv2Sheet .mis-b.g{background:var(--line2);color:var(--ink)}',
      '.hv2 .mis-t small.mis-j{color:var(--blue);font-weight:600;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.4;margin-top:2px}',
      '#hv2Sheet .mis-jv{background:#EAF1FF;border-radius:14px;padding:12px 14px;margin-top:12px}#hv2Sheet .mis-jv>small{display:block;font-size:13px;font-weight:700;color:#1A56DB}',
      '#hv2Sheet .mis-jv>b{display:block;font-size:16px;font-weight:700;margin-top:4px;line-height:1.45}',
      '#hv2Sheet .mis-jp{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}#hv2Sheet .mis-jp>*{display:flex;flex-direction:column;align-items:flex-start;min-height:44px;justify-content:center;padding:6px 12px;border-radius:12px;background:#fff;text-align:left}',
      '#hv2Sheet .mis-jp b{font-size:14px;font-weight:700}#hv2Sheet .mis-jp small{font-size:13px;color:#6B7684}',
      '#hv2Sheet .mis-go{flex:none;height:40px;padding:0 10px;font-size:14px;font-weight:700;color:var(--blue)}',
      /* 판 X591 — 🤖 자비스가 짠 오늘 순서(misPlan): 오늘 화면은 지금 할 미션 밑에 세 가지 · 시트는 전부 */
      '.hv2 .mis-pl,#hv2Sheet .mis-pl{display:flex;flex-direction:column;gap:6px}',
      '.hv2 .mis>.mis-pl{margin:0 4px 12px 52px}#hv2Sheet .mis-pl{margin:8px 0 0}',
      '.hv2 .mis-pl>*,#hv2Sheet .mis-pl>*{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:8px 12px;border-radius:12px;background:#F7F9FC;text-align:left}',
      '#hv2Sheet .mis-pl>*{background:#fff}',
      '.hv2 .mis-pl .no,#hv2Sheet .mis-pl .no{flex:none;width:24px;height:24px;border-radius:12px;background:#1A56DB;color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center}',
      '.hv2 .mis-pl .tx,#hv2Sheet .mis-pl .tx{flex:1;min-width:0;display:flex;flex-direction:column}',
      '.hv2 .mis-pl .tx b,#hv2Sheet .mis-pl .tx b{font-size:15px;font-weight:700;color:#191F28}',
      '.hv2 .mis-pl .tx small,#hv2Sheet .mis-pl .tx small{font-size:13px;color:#6B7684;line-height:1.4}',
      '.hv2 .mis-pl .ar,#hv2Sheet .mis-pl .ar{flex:none;color:#8B95A1;font-size:18px}',
      '.hv2 .mis-pl .more,#hv2Sheet .mis-pl .more{justify-content:center;font-size:14px;font-weight:700;color:#1A56DB;background:none}',
      '.hv2 .mis-pl+.mis-r{border-top:1px solid var(--line2)}',
      '#hv2Sheet .mis-plh{display:block;font-size:13px;font-weight:700;color:#1A56DB;margin-top:12px}',
      /* 판 X592 — 📊 이번 달 영업활동(TA · AP · PC · CS) 네 칸 · 미션 카드 안 「지금 이분」 띠 */
      '.hv2 .act{margin:4px 0 6px;padding:12px 4px 4px;border-top:1px solid var(--line2)}',
      '.hv2 .act-h{display:flex;justify-content:space-between;align-items:baseline;padding:0 2px 8px}.hv2 .act-h b{font-size:16px;font-weight:800}.hv2 .act-h span{font-size:13px;color:var(--sub2)}',
      '.hv2 .act-r{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}',
      '.hv2 .act-r button{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:76px;padding:8px 2px;border-radius:14px;background:#F7F9FC;text-align:center}',
      '.hv2 .act-r em{font-style:normal;font-size:13px;font-weight:800;color:var(--blue)}.hv2 .act-r b{font-size:22px;font-weight:800;line-height:1.2}',
      '.hv2 .act-r small{font-size:13px;color:var(--sub2);line-height:1.25}',
      '.hv2 .act-r button.on{background:var(--blue-l);box-shadow:inset 0 0 0 1.5px var(--blue)}',
      /* 📋 단계별 미션 다섯 칸 (판 X665) — 옷은 바로 위 .act-r 과 같은 꼴, 칸만 넷 → 다섯 */
      '.hv2 .stm{margin:4px 0 2px;padding:11px 4px 2px;border-top:1px solid var(--line2)}',
      /* 📋 판 X1063 — 맨 위 단계별 카드 · 머리 🎯 목표 칩 */
      '.hv2 .hv2-stm{background:#fff;border-radius:var(--r);padding:6px 10px 4px;margin-top:10px}.hv2 .hv2-stm .stm{margin:0;border-top:0;padding-top:8px}',
      /* 📋 판 X1090 — <b>따라가는 중에는 단계별이 몸을 줄입니다.</b> 재어 보니 단계별이 291~298px 를 먹어
         노트북(720) · 폰에서 「✅ 했어요」 가 <b>화면 밖</b>이었습니다 — 따라갈 수가 없습니다.
         사장님 두 말씀이 부딪힌 자리입니다(2026-12-19 「단계별 맨위로 하고」 · 2026-12-20 「따라만 가면」).
         ★ 접는 것은 <b>아랫단(목표 · 오늘 N분 · N월)</b> 뿐이고 <b>단계 이름과 사람 수는 그대로</b> 섭니다 —
           누르면 그 단계로 좁혀지는 길도 그대로입니다 (6번). 「그냥 볼게요」 로 끄면 바로 다 돌아옵니다. */
      '.hv2 .hv2-stm.hfw-slim .stm-r button small{display:none}' +
      '.hv2 .hv2-stm.hfw-slim .stm-r button{padding:8px 10px;gap:2px}' +
      '.hv2 .hv2-stm.hfw-slim .stm-r button b{font-size:19px}' +
      '.hv2 .hv2-stm.hfw-slim .stm-h span{display:none}' +
      '.hv2 .hv2-stm.hfw-slim .pcbar{display:none}' +
      /* 📊 판 X1105 — 따라가는 중에는 <b>12월 줄도 같이 접습니다</b>. 그 줄이 서 있으면 390×667 작은
         폰에서 「했어요 · 못 했어요」 가 <b>y697 — 화면 밖</b>으로 밀려 나갑니다(check-gone ④e 가 그 자리에서
         울었습니다). 「따라만 가면」 이려면 누를 것이 늘 눈에 있어야 합니다.
         ★ 지우는 게 아니라 <b>따라가는 동안만</b> 접힙니다 — 「그냥 볼게요」 로 끄면 바로 돌아옵니다 (6번). */
      '.hv2 .hv2-stm.hfw-slim .act.stmmon{display:none}',
      '.hv2 .stm-h{flex-wrap:wrap;align-items:center;padding-bottom:6px}.hv2 .hv2-stm .stm-h span{order:3;flex:1 1 100%;text-align:left}'+
      '.hv2 .stm-goal{flex:none;margin-left:auto;min-height:44px;padding:0 12px;border:0;border-radius:999px;background:var(--blue-l);color:var(--blue);font:inherit;font-size:15px;font-weight:800;white-space:nowrap}',
      '.hv2 .stm-goal.ok{background:var(--green-l);color:var(--green)}.hv2 .stm-goal.no{background:#FFF4E6;color:#B45309}',
      '.hv2 .stm-h{display:flex;justify-content:space-between;align-items:baseline;padding:0 2px 8px;gap:8px}',
      '.hv2 .stm-h b{font-size:16px;font-weight:800;white-space:nowrap}.hv2 .stm-h span{font-size:13px;color:var(--sub2);text-align:right}',
      '.hv2 .stm-r{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}',
      '.hv2 .stm-r button{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:78px;padding:7px 2px;border-radius:14px;background:#F7F9FC;text-align:center}',
      '.hv2 .stm-r em{font-style:normal;font-size:12px;font-weight:800;color:var(--blue);line-height:1.25}',
      '.hv2 .stm-r b{font-size:21px;font-weight:800;line-height:1.15}',
      '.hv2 .stm-r b i{font-style:normal;font-size:12px;font-weight:700;color:var(--sub2)}',
      '.hv2 .stm-r.stm1 em{font-size:13px}.hv2 .stm-r.stm1 b i{font-size:13px}.hv2 .stm-r.stm1 small.mo{margin-top:3px;padding-top:3px;border-top:1px dashed #D1D6DB;color:var(--sub,#4E5968);font-weight:700}.hv2 .stm-r.stm1 small.mo b{font-size:14px}',
      '.hv2 .stm-r small{font-size:11px;color:var(--sub2);line-height:1.3}',
      '.hv2 .stm-r button.on{background:var(--blue-l);box-shadow:inset 0 0 0 1.5px var(--blue)}',
      '.hv2 .stm-r button.ok{background:var(--green-l)}.hv2 .stm-r button.ok em{color:var(--green)}',
      '.hv2 .stm-r button.late em{color:var(--warn)}',
      '.hv2 .stm-aim{font-size:13px;line-height:1.65;color:var(--sub);padding:9px 4px 2px}',
      /* 📊 판 X1015 — 단계 다섯 칸 밑 12월 줄(같은 차례) */
      '.hv2 .stm .act{margin:6px 0 2px;padding-top:10px}.hv2 .act-r.act5{grid-template-columns:repeat(5,1fr);gap:5px}.hv2 .act-r.act5 button{min-height:70px;padding:6px 1px}.hv2 .act-r.act5 small{font-size:12.5px;word-break:keep-all}',
      '.hv2 .stm-aim b{color:var(--ink);font-weight:800}',
      /* 🧭 판 X1002 — 단계 칸 → 도구 흐름 */
      '.hv2 .stm-fl{display:flex;align-items:center;gap:6px;width:100%;min-height:44px;margin-top:8px;padding:0 12px;border:1px dashed var(--line);border-radius:12px;background:none;font-family:inherit;font-size:13px;font-weight:800;color:var(--blue,#3182F6);text-align:left;cursor:pointer}',
      '.hv2 .stm-fl i{margin-left:auto;font-style:normal}',
      /* 📋 판 X1039 — B′ 단계별 · 12월 한 판 (목각 docs/mokgak/단계월별_PC컨셉.html · 사장님 「우선 B인데 조금 더 다듬고」).
         칸 모양 · 칸 이름은 그대로(.stm-r 오늘 · .act-r.act5 12월 — 점검들이 보는 자리) · 줄머리 「오늘」 「12월」 을 한 번만 왼쪽에, 숫자를 키움 */
      /* 🔢 판 X1138 — 사장님 말씀 (2026-12-23) 「숫자 타일 정리」.
         판 X1039 가 줄머리 「오늘」 「12월」 을 왼쪽에 한 번 두려고 <b>40px 칸</b>을 잡아 두었는데,
         그 줄머리를 <b>짓는 자리가 없습니다</b> — stmHtml 도 stmMonRow 도 단추 다섯만 그립니다.
         그래서 다섯 칸이 여섯 칸 자리에 밀려 들어가 <b>맨 앞 칸(TA)이 40px 로 찌그러지고</b>,
         맨 끝 한 칸은 빈 채로 남았습니다. 판 X1103 이 윗줄만 고치고(아래 .stm1) 아랫줄을
         안 고쳐, 두 줄이 <b>세로로 어긋났습니다</b> — 폰에서 맨 끝 칸이 50px 엇갈립니다.
         ★ 줄머리는 머리글(📊 12월 한 일)이 이미 말하므로 <b>죽은 칸을 걷습니다</b> (5번 · 8번).
         두 줄을 하나로 합치지는 <b>않습니다</b> — 사장님 말씀 (2026-12-22) 「총 현재현황 /
         이번달현황 그냥 분리해」 그대로이고 check-stmsplit 이 지킵니다. */
      '.hv2 .stm .stm-r,.hv2 .stm .act-r.act5{grid-template-columns:repeat(5,minmax(0,1fr))}',
      '.hv2 .stm .lgd{display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:var(--sub2);writing-mode:horizontal-tb;word-break:keep-all;text-align:center;line-height:1.2}',
      '.hv2 .stm .stm-r button{min-height:86px;background:var(--card,#fff);box-shadow:inset 0 0 0 1px var(--line2)}',
      '.hv2 .stm .stm-r em{font-size:13px}.hv2 .stm .stm-r b{font-size:28px;line-height:1.1}.hv2 .stm .stm-r small{font-size:12.5px;word-break:keep-all}',
      '.hv2 .stm .stm-r button.ok{background:var(--green-l);box-shadow:inset 0 0 0 1.5px var(--green)}.hv2 .stm .stm-r button.ok b{color:var(--green)}',
      '.hv2 .stm .stm-r button.late{box-shadow:inset 0 0 0 1.5px var(--warn)}',
      '.hv2 .stm .stm-r.stm1{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}.hv2 .stm .stm-r.stm1 button{min-height:96px;padding:8px 2px}.hv2 .stm .stm-r.stm1 small{font-size:13px}',
      /* 🔢 판 X1138 — 칸 안을 <b>세 칸 격자</b>로 둡니다 (이름 · 수 · 밑글).
         여태는 세로로 흘려 두어, 이름이 두 줄인 칸(📜 증권전달)만 <b>수가 한 줄 아래로</b>
         내려가 옆 칸들과 눈높이가 어긋났습니다. 첫 칸을 두 줄 높이로 잡아 두면 이름이
         한 줄이든 두 줄이든 <b>수는 같은 자리</b>에 섭니다. */
      '.hv2 .stm .stm-r.stm1 button{display:grid;grid-template-rows:2.6em auto auto;align-content:start;gap:1px}',
      '.hv2 .stm .stm-r.stm1 em{display:flex;align-items:center;justify-content:center}',
      /* 🔢 판 X1138 — 「명」 을 수 <b>옆</b>에 둡니다. 제 줄을 차지해 칸마다 한 줄씩 더 길었고,
         폰에서 아랫줄(📊 12월 한 일)이 통째로 첫 화면 밖으로 밀려났습니다. */
      '.hv2 .stm .stm-r.stm1 b i{font-size:13px;line-height:1.3;margin-left:1px}',
      '.hv2 .stm .act{margin-top:5px;padding-top:0;border-top:0}.hv2 .stm .act .act-h{display:none}',
      /* 📊 판 X1105 — 아랫줄은 <b>머리글로</b> 가릅니다. 줄머리(.lgd)로 갈랐더니 40px 가 칸 너비를
         빼앗아 글씨가 12~13px 로 쪼그라들고 단추가 터졌습니다(check-bigtext 가 그 자리에서 울었습니다).
         칸은 다섯 칸 그대로 두고, 「지금」 은 칸 머리글이 · 「12월」 은 이 줄 머리글이 말합니다 (8번). */
      '.hv2 .stm .act.stmmon{margin-top:12px}.hv2 .stm .act.stmmon .act-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:0 2px 6px}',
      '.hv2 .stm .act.stmmon .act-h b{font-size:16px;font-weight:800;color:var(--ink)}.hv2 .stm .act.stmmon .act-h span{font-size:15px;font-weight:600;color:var(--sub)}',
      '.hv2 .stm .act.stmmon .act-r.act5 button{min-height:80px;justify-content:flex-start;padding-top:9px}',
      /* ✂ 판 X1105 — 「목표 10」 이 세 줄로 접혀 칸마다 숫자 높이가 어긋났습니다. 한 줄로 못 박고 위로 붙입니다. */
      '.hv2 .stm .act.stmmon small.gl{color:var(--sub2);font-weight:700;white-space:nowrap;letter-spacing:-.4px}',
      '.hv2 .stm .act-r.act5 button{min-height:64px;background:#F7F9FC}.hv2 .stm .act-r.act5 em{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}',
      '.hv2 .stm .act-r.act5 button{position:relative}.hv2 .stm .act-r.act5 b{font-size:21px}.hv2 .stm .act-r.act5 small{font-size:12px}',
      /* 📝 PC 띠 — 표 바로 밑 한 줄(누르면 PC 한 판) */
      '.hv2 .pcbar{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin-top:8px;padding:8px 14px;border-radius:14px;background:var(--blue-l);text-align:left;font-family:inherit;cursor:pointer;border:0}',
      '.hv2 .pcbar b{font-size:16px;font-weight:800;color:var(--blue)}.hv2 .pcbar span{flex:1;font-size:14.5px;color:var(--ink);line-height:1.45;word-break:keep-all}.hv2 .pcbar span i{font-style:normal;color:var(--warn);font-weight:800}.hv2 .pcbar .ar{flex:none;font-size:18px;color:var(--blue)}',
      /* PC 한 판 시트 */
      '#hv2Sheet .pcq{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:12px}#hv2Sheet .pcq div{padding:10px 6px;border-radius:12px;background:#F7F9FC;text-align:center}#hv2Sheet .pcq b{display:block;font-size:20px;font-weight:800}#hv2Sheet .pcq small{font-size:13px;color:var(--sub2)}',
      '#hv2Sheet .pctab{display:flex;gap:6px;margin-top:12px}#hv2Sheet .pctab button{flex:1;min-height:44px;border-radius:12px;background:#F7F9FC;font-family:inherit;font-size:15px;font-weight:800;color:var(--sub)}#hv2Sheet .pctab button.on{background:var(--blue);color:#fff}',
      '#hv2Sheet .pcrow{padding:12px 2px;border-bottom:1px solid var(--line2)}#hv2Sheet .pcrow .nm{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;text-align:left;font-family:inherit;font-size:17px;font-weight:800;background:none;border:0;cursor:pointer}#hv2Sheet .pcrow .nm small{font-size:13.5px;font-weight:600;color:var(--sub2)}#hv2Sheet .pcrow .nm i{margin-left:auto;font-style:normal;color:var(--blue)}',
      '#hv2Sheet .pcrow .fx{display:flex;flex-wrap:wrap;gap:6px}#hv2Sheet .pcrow .fx button{min-height:44px;padding:0 13px;border-radius:22px;border:1px solid var(--line);background:#fff;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}#hv2Sheet .pcrow .fx button.miss{border-style:dashed;color:var(--warn)}',
      '#hv2Sheet .cfchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#hv2Sheet .cfchips button{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:#fff;font-family:inherit;font-size:15px;font-weight:700}#hv2Sheet .cfchips button.on{background:var(--blue);border-color:var(--blue);color:#fff}',
      '#hv2Sheet .cfin{display:block;width:100%;box-sizing:border-box;min-height:48px;margin-top:8px;padding:0 14px;border:1px solid var(--line);border-radius:12px;font-family:inherit;font-size:16px}',
      '.hv2 .sfl-r{display:flex;flex-direction:column;gap:6px}',
      '.hv2 .sfl-r button{display:flex;align-items:center;gap:9px;width:100%;min-height:48px;padding:6px 12px;border:1px solid var(--line);border-radius:12px;background:var(--card,#fff);font-family:inherit;text-align:left;cursor:pointer}',
      '.hv2 .sfl-r .k{flex:0 0 22px;height:22px;border-radius:50%;background:var(--blue,#3182F6);color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}',
      '.hv2 .sfl-r .n{flex:1;min-width:0;font-size:15px;font-weight:700;color:var(--ink)}',
      '.hv2 .sfl-all{display:flex;align-items:center;width:100%;min-height:44px;margin-top:6px;padding:0 12px;border:0;border-radius:12px;background:var(--bg);font-family:inherit;font-size:14px;font-weight:800;color:var(--blue,#3182F6);cursor:pointer}',
      '.hv2 .sfl-all i{margin-left:auto;font-style:normal}',
      /* 밀려 있던 분 · 그 동네에서 더 만날 분 — 같은 꼴, 빛깔만 다름 */
      '.hv2 .stm-x{display:inline-block;margin-left:7px;padding:3px 8px;border-radius:10px;background:var(--blue-l);font-size:12px;font-weight:800;color:var(--blue)}',
      /* 🗺📋 판 X1119 — 단계별 한 판의 <b>동네 칩</b> · 레일 띠의 <b>🗺 동네</b> (사장님 「지도와 단계별 활용」).
         빛깔은 동선과 같은 파랑 한 벌(--blue-l · --blue) — 새 빛깔을 만들지 않습니다. 글씨 15px 바닥(판 X1071). */
      '.hv2 .srg-r{display:flex;flex-wrap:wrap;gap:6px;padding-top:3px}',
      '.hv2 .srg-c{border:0;background:var(--blue-l);color:var(--blue);border-radius:11px;padding:8px 12px;font-family:inherit;font-size:15px;font-weight:800;cursor:pointer;min-height:40px}',
      '.hv2 .srg-c i{font-style:normal;opacity:.75;margin-left:3px}',
      '.hv2 .srg-c.on{background:var(--blue);color:#fff}',
      '.hv2 .srg-c.on i{opacity:.9}',
      '.hv2 .stm-rg{display:inline-block;margin-left:6px;padding:2px 4px 2px 8px;border-radius:10px;background:var(--blue-l);color:var(--blue);font-weight:800}',
      '.hv2 .stm-rg .stm-x{margin-left:4px;padding:2px 7px}',
      '.hv2 .stmL{margin-top:11px;border-radius:12px;padding:10px 12px;background:var(--warn-l)}',
      '.hv2 .stmL.near{background:var(--blue-l)}',
      '.hv2 .stmL .lb{font-size:13px;font-weight:800;color:var(--warn);line-height:1.5;padding-bottom:5px}',
      '.hv2 .stmL.near .lb{color:var(--blue)}',
      '.hv2 .stmL button{display:flex;align-items:baseline;gap:8px;width:100%;min-height:42px;text-align:left;font-size:14px;flex-wrap:wrap}',
      '.hv2 .stmL button+button{border-top:1px solid rgba(0,0,0,.06)}',
      '.hv2 .stmL b{font-weight:800}.hv2 .stmL small{color:var(--sub2);font-size:12px}',
      '.hv2 .stmL .mo{font-size:12px;color:var(--sub2);padding-top:6px}',
      /* 판 X683 — 단계별 고객 정보 빈칸 */
      '.hv2 .stmL.gp{background:#FFF0F1}.hv2 .stmL.gp .lb{color:#D22030}',
      '.hv2 .stm-r s.gp{text-decoration:none;font-size:11px;font-weight:800;color:#F04452;line-height:1.3;margin-top:1px}',
      '.hv2 .stm-r button.gap:not(.on){box-shadow:inset 0 0 0 1.5px rgba(240,68,82,.45)}',
      '.hv2 .mis-now{margin:10px -14px -8px;padding:2px 14px 14px;background:#EAF0F9;border-radius:0 0 var(--r) var(--r)}',
      '.hv2 .qneed .nchip{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0 6px}',
      '.hv2 .qneed .nchip button{min-height:48px;border-radius:12px;background:#F2F4F6;display:flex;flex-direction:column;align-items:center;justify-content:center}',
      '.hv2 .qneed .nchip button b{font-size:15px;font-weight:800;color:var(--ink)}.hv2 .qneed .nchip button small{font-size:12px;color:var(--sub2);font-weight:600}',
      '.hv2 .qneed .nchip button.on{background:var(--blue)}.hv2 .qneed .nchip button.on b,.hv2 .qneed .nchip button.on small{color:#fff}',
      '.hv2 .qneed .nst{display:flex;align-items:center;flex-wrap:wrap;gap:4px 6px;color:var(--blue)}',
      '.hv2 .qneed .nback{margin-left:auto;font-size:13px;font-weight:700;color:var(--sub);min-height:32px;padding:0 4px}',
      '.hv2 .qneed .nfoot{display:grid;grid-template-columns:1fr auto;gap:6px}',
      '.hv2 .qneed .nfoot .nother{color:var(--blue);white-space:nowrap;padding:0 12px}',
      '.hv2 .qneed .naim{font-size:14px;color:var(--sub);font-weight:600;margin:2px 2px 8px;line-height:1.4}',
      '.hv2 .qpsay{margin-top:10px;background:#FFF8E6;border-radius:14px;padding:12px 14px}',
      '.hv2 .qpsay .lb{font-size:13px;font-weight:700;color:#8A6A2F}.hv2 .qpsay .pp{font-size:15px;font-weight:700;margin-top:4px}',
      '.hv2 .qpsay .tx{font-size:15px;line-height:1.5;margin-top:6px;color:var(--ink)}',
      '.hv2 .qpsay .cp{display:block;width:100%;margin-top:10px;min-height:44px;border-radius:12px;background:#fff;color:#8A6A2F;font-size:15px;font-weight:700;border:1px solid #F0DDB0}',
      '.hv2 .cms{margin:6px -6px;border-radius:16px;background:#EAF2FF}.hv2 .cms .mis-r.cms-b{padding:10px 10px;min-height:64px}',
      '.hv2 .cms .cms-b .mis-c{background:var(--blue);color:#fff;font-weight:800}.hv2 .cms.done .cms-b .mis-c{background:var(--green)}',
      '.hv2 .cms .cms-b .mis-t b{font-size:17px;color:var(--blue)}.hv2 .cms.done .cms-b .mis-t b{color:var(--sub2);text-decoration:line-through}',
      '.hv2 .cms .mis-now{margin:0;border-radius:0 0 16px 16px;padding:2px 10px 12px}.hv2 .cms+.mis-r{border-top:0}',
      /* 🏆 판 X733 — 600클럽 맞춤 오늘 걸 분(.c6p) · 이번 달 600클럽(.c6m) */
      '.hv2 .c6p{margin-top:10px;background:#fff;border-radius:14px;padding:12px 14px}',
      '.hv2 .c6p-h{font-size:15px;font-weight:700;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}.hv2 .c6p-h b{color:var(--blue);font-size:17px}.hv2 .c6p-h span{margin-left:auto;font-size:13px;color:var(--sub2);font-weight:600}',
      '.hv2 .c6p-sub{font-size:13px;color:var(--sub2);margin-top:2px}',
      '.hv2 .c6p-c{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.hv2 .c6p-c span{font-size:13px;font-weight:700;background:#F2F4F6;border-radius:999px;padding:5px 10px}.hv2 .c6p-c b{color:var(--blue)}',
      '.hv2 .c6p-l{margin-top:10px;border-top:1px solid var(--line2);padding-top:8px}.hv2 .c6p-l>small{display:block;font-size:13px;color:var(--sub2);margin-bottom:4px}',
      '.hv2 .c6p-g{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:4px 0}.hv2 .c6p-g em{font-style:normal;font-size:13px;font-weight:800;min-width:64px}',
      '.hv2 .c6p-g button{min-height:36px;font-size:14px;font-weight:700;background:#EAF2FF;color:var(--ink);border-radius:10px;padding:4px 10px}.hv2 .c6p-g button i{font-style:normal;font-size:12px;color:var(--sub2);margin-left:4px}.hv2 .c6p-g span{font-size:13px;color:var(--sub2)}',
      '.hv2 .c6p-s{margin:8px 0 0;font-size:13px;font-weight:700;color:#F04452}',
      '.hv2 .c6m{margin:10px 0 6px;border-top:1px solid var(--line2);padding:12px 4px 6px;cursor:pointer}',
      /* 🌱 판 X1092 — 어느 클럽으로 세나 · 위촉일 한 줄 */
      '.hv2 .c6club{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;justify-content:space-between;margin:8px 0;padding:10px 12px;border-radius:12px;background:var(--bg2,#f4f6f8);font-size:15px;line-height:1.45}.hv2 .c6club.new{background:#eef8ef}.hv2 .c6club span{flex:1 1 200px;min-width:0}.hv2 .c6club label{display:flex;align-items:center;gap:6px;font-size:15px;color:var(--sub)}.hv2 .c6club input{font-size:16px;padding:6px 8px;border:1px solid var(--line2);border-radius:8px;max-width:100%}',
      '.hv2 .c6m-h{display:flex;justify-content:space-between;align-items:baseline}.hv2 .c6m-h b{font-size:16px;font-weight:800}.hv2 .c6m-h span{font-size:16px;font-weight:800;color:var(--blue)}.hv2 .c6m-h span.ok{color:var(--green)}',
      '.hv2 .c6m-bar{position:relative;height:8px;border-radius:4px;background:var(--line2);margin:8px 0}.hv2 .c6m-bar i{display:block;height:100%;border-radius:4px;background:var(--blue)}.hv2 .c6m-bar s{position:absolute;top:-3px;width:2px;height:14px;background:#191F28;border-radius:1px}',
      '.hv2 .c6m-s{font-size:13px;color:var(--sub)}.hv2 .c6m-s em{font-style:normal;font-weight:800;color:#F04452}.hv2 .c6m-s em.ok{color:var(--green)}',
      '.hv2 .c6m-g{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;margin-top:10px}.hv2 .c6m-g div{background:#F7F9FC;border-radius:10px;padding:8px 4px;text-align:center;display:flex;flex-direction:column;gap:2px}',
      '.hv2 .c6m-g span{font-size:12px;color:var(--sub2);font-weight:700}.hv2 .c6m-g b{font-size:15px;font-weight:800}.hv2 .c6m-g small{font-size:12px;color:var(--blue);font-weight:700}',
      '.hv2 .c6m-f{margin-top:8px;font-size:14px;color:var(--ink)}.hv2 .c6m-f b{color:var(--blue)}',
      '.hv2 .c6m-n{display:block;margin-top:6px;font-size:12px;color:var(--sub2);line-height:1.45}',
      /* 🎯 판 X768 — 오늘 권유(.c6r) · 지금 이분 600클럽 줄(.c6x) · 권유 밖 ＋ −(.c6e) */
      /* 🏆 판 X772 — 「고객관리 [600클럽]」 머리 줄 + 펴면 오늘 권유(한 틀: 그림 36 · 글 15/12.5 · 단추 폭 76 · 줄 높이 60) */
      '.hv2 .cms.c6f .cms-b .mis-c{background:#fff;font-size:19px}.hv2 .cms.c6f.done .cms-b .mis-c{background:var(--green);color:#fff}',
      '.hv2 .cms.c6f .mis-t b{font-size:16.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hv2 .cms .c6f-s{color:var(--blue);font-weight:700;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.4;margin-top:2px}',
      '.hv2 .c6f-ar{flex:none;width:34px;height:34px;display:grid;place-items:center;font-size:16px;font-weight:800;color:var(--blue);background:#fff;border-radius:50%}.hv2 .cms.open .c6f-ar{background:var(--blue);color:#fff}',
      '.hv2 .c6r{margin:0 10px 10px;background:#fff;border-radius:14px;padding:0 12px 12px}',
      '.hv2 .c6r-q{display:flex;align-items:center;gap:8px;min-height:40px;font-size:13px;font-weight:600;color:var(--sub);border-bottom:1px solid var(--line2)}.hv2 .c6r-q b{color:var(--ink);font-weight:800}.hv2 .c6r-q i{margin-left:auto;font-style:normal;font-size:12.5px;color:var(--sub3);white-space:nowrap}',
      '.hv2 .c6r-i{display:flex;align-items:center;gap:10px;min-height:60px;border-top:1px solid var(--line2)}.hv2 .c6r-q+.c6r-i{border-top:0}',
      '.hv2 .c6r-n{flex:1;min-width:0;display:flex;align-items:center;gap:10px;text-align:left;background:none;padding:0;min-height:44px;color:inherit}',
      '.hv2 .c6r-n .ic{flex:none;width:36px;height:36px;border-radius:11px;background:#F2F4F6;display:grid;place-items:center;font-size:18px}',
      '.hv2 .c6r-n .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
      '.hv2 .c6r-n b{display:flex;gap:5px;min-width:0;font-size:15px;font-weight:800;color:var(--ink);line-height:1.3}.hv2 .c6r-n b span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hv2 .c6r-n b em{flex:none;font-style:normal;color:var(--blue)}',
      '.hv2 .c6r-n small{font-size:12.5px;line-height:1.3;color:var(--sub2);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .c6r-i.done .ic{background:var(--blue);color:#fff}.hv2 .c6r-i.done .c6r-n b{color:var(--sub3)}.hv2 .c6r-i.carry .ic{background:#FFF0F0}.hv2 .c6r-i.carry small{color:#E42939}',
      '.hv2 .c6r-i.opt .ic{background:#F3EEFF}.hv2 .c6r-i.opt .c6r-n b em{color:#6B3FD4}',
      '.hv2 .c6r-b{flex:none;width:76px;min-height:40px;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:10px;padding:0;font-size:14px;font-weight:800;background:var(--blue-l);color:var(--blue);white-space:nowrap}.hv2 .c6r-b.on{background:var(--blue);color:#fff}',
      '.hv2 .c6r-ok{flex:none;width:76px;min-height:40px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#fff;background:#191F28;border-radius:10px;white-space:nowrap}',
      '.hv2 .c6r-i{flex-wrap:wrap}',   /* 🔀 판 X780 — 단계 칩은 줄 밑 한 줄 */
      '.hv2 .c6r-st{flex-basis:100%;display:flex;align-items:center;gap:6px;padding:0 0 10px 46px;margin-top:-4px}.hv2 .c6r-st i{font-style:normal;font-size:12px;font-weight:700;color:var(--sub3);margin-right:2px}',
      '.hv2 .c6r-st button{flex:1;max-width:64px;min-height:34px;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:9px;background:#F2F4F6;font-size:13.5px;font-weight:800;color:var(--sub);padding:0}.hv2 .c6r-st button.on{background:#191F28;color:#fff}',
      '.hv2 .c6r-more{display:block;width:100%;min-height:42px;border-top:1px solid var(--line2);background:none;font-size:14px;font-weight:800;color:var(--blue)}',
      '.hv2 .c6r-x{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:44px;margin-top:4px;background:#F5F1FF;border-radius:12px;padding:0 12px;font-size:14px;font-weight:800;color:#6B3FD4}',
      '.hv2 .c6x{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:10px 0 0;background:#F4F8FF;border-radius:14px;padding:8px 10px}.hv2 .c6x.done{background:#F2F4F6}',
      '.hv2 .c6x-e{flex:none;width:32px;height:32px;border-radius:10px;background:#fff;display:grid;place-items:center;font-size:18px}.hv2 .c6x-t{flex:1;min-width:0;display:flex;flex-direction:column}',
      '.hv2 .c6x-t b{font-size:16px;font-weight:800}.hv2 .c6x-t b em{font-style:normal;color:var(--blue)}.hv2 .c6x-t small{font-size:13px;color:var(--sub2);font-weight:600;line-height:1.35}.hv2 .c6x-l{flex-basis:100%;font-style:normal;font-size:12.5px;font-weight:700;color:var(--blue);margin-bottom:-2px}',
      '.hv2 .c6x-b{flex:none;min-height:44px;border-radius:12px;min-width:76px;padding:0 12px;display:flex;align-items:center;justify-content:center;font-size:14px;white-space:nowrap;font-weight:800;background:var(--blue);color:#fff}.hv2 .c6x-b.on{background:#191F28}',
      '.hv2 .c6x-ok{flex:none;font-size:13px;font-weight:800;color:#fff;background:#191F28;border-radius:10px;padding:8px 10px}',
      '#hv2Sheet .c6e{margin-top:10px}#hv2Sheet .c6e-r{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid #F2F4F6}#hv2Sheet .c6e-r>span{flex:1;font-size:16px;font-weight:800}#hv2Sheet .c6e-r small{font-size:13px;color:#8B95A1;margin-left:4px}',
      '#hv2Sheet .c6e-r button{width:44px;height:44px;border-radius:12px;font-size:22px;font-weight:800;background:#F2F4F6;color:#6B7684}#hv2Sheet .c6e-r button.p{background:#EAF1FF;color:#1A56DB}#hv2Sheet .c6e-r b{width:28px;text-align:center;font-size:18px}',
      '#hv2Sheet .c6e-r.on b{color:#6B3FD4}#hv2Sheet .c6e-t{margin:10px 0;background:#191F28;color:#fff;border-radius:12px;padding:12px 14px;font-size:15px;display:flex;justify-content:space-between}#hv2Sheet .c6e-t b{color:#B39DFF}',
      '.hv2 .cms-more{display:block;width:100%;margin-top:10px;min-height:44px;border-radius:12px;background:#fff;color:var(--blue);font-size:14px;font-weight:700}',
      '#hv2Sheet .c6s,.hv2.c6pg .c6s{background:#fff;border-radius:16px;padding:14px 16px}',
      /* 📅 판 X893 — 600클럽 화면의 시간표 · 빈 시간 · 💬 카톡 (색은 이 화면 토큰만 — 새 색 없음 · check-mokgak) */
      '.hv2 .c6tl,.hv2 .c6kk{background:#fff;border-radius:16px;padding:12px 14px}',
      '.hv2 .c6tl-i{display:grid;grid-template-columns:52px 1fr;column-gap:10px;padding:9px 0;border-top:1px solid var(--line2)}.hv2 .c6tl-i:first-child{border-top:0}',
      '.hv2 .c6tl-i .hm{grid-row:span 2;font-size:15px;font-weight:800;color:var(--blue)}.hv2 .c6tl-i.k-nv .hm{color:var(--green)}.hv2 .c6tl-i.k-my .hm{color:var(--sub)}',
      '.hv2 .c6tl-i b{font-size:15px;font-weight:700}.hv2 .c6tl-i .s{font-size:13px;color:var(--sub2)}.hv2 .c6tl-i[role=button]{cursor:pointer}',
      '.hv2 .c6gap{margin:6px 0;padding:10px 12px;border-radius:14px;background:var(--blue-l);border:1.5px dashed var(--blue)}',
      '.hv2 .c6gap b{display:block;font-size:14px;color:var(--blue);font-weight:800}.hv2 .c6gap span{display:block;font-size:13px;color:var(--sub);margin-top:2px}',
      '.hv2 .c6gap .who{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
      '.hv2 .c6tl .mini,.hv2 .c6kk .mini{min-height:44px;padding:0 14px;border-radius:12px;background:var(--line2);font-size:14px;font-weight:800;color:var(--sub);white-space:nowrap;text-align:center}',
      '.hv2 .c6tl .mini.b{background:var(--blue);color:#fff}.hv2 .c6kk .mini.k{background:var(--ink);color:#fff}.hv2 .c6kk .mini.ok{background:var(--green-l);color:var(--green)}',
      '.hv2 .c6tl-un{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-top:8px;font-size:13px;color:var(--sub)}.hv2 .c6tl-un b{color:var(--ink)}',
      '.hv2 .c6tl-ft,.hv2 .c6kk-ft{margin-top:8px;font-size:13px;color:var(--sub2)}.hv2 .c6tl-ft .lnk{color:var(--blue);font-weight:800;font-size:13px}',
      '.hv2 .c6tl-none{font-size:14px;color:var(--sub);padding:6px 0}',
      '.hv2 .c6kk-al{background:var(--line2);border-radius:12px;padding:10px 12px;margin-bottom:10px}.hv2 .c6kk-al>b{display:block;font-size:14px}.hv2 .c6kk-al>span{display:block;font-size:13px;color:var(--sub);margin-top:3px}',
      '.hv2 .c6kk-hd{font-size:14px;color:var(--sub);margin:2px 0 4px}.hv2 .c6kk-hd b{color:var(--ink)}',
      '.hv2 .c6kk-r{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--line2)}.hv2 .c6kk-r .tx{flex:1;min-width:0}',
      '.hv2 .c6kk-r .tx b{display:block;font-size:15px}.hv2 .c6kk-r .tx span{display:block;font-size:13px;color:var(--sub2)}.hv2 .c6kk-r.done .tx b{color:var(--sub2)}',
      '#hv2Sheet #c6kkTx{display:block;width:100%;min-height:280px;height:auto;padding:12px;border-radius:14px;border:1px solid var(--line);background:#fff;font:inherit;font-size:15px;line-height:1.55;resize:vertical}',
      '.hv2 .btn.k,#hv2Sheet .btn.k{background:var(--ink);color:#fff}.hv2 .c6kk-all{margin-top:10px;font-size:15px;height:48px}',
      /* 🤖 판 X898 — 알림톡 칸 · 모자란 것 · 켜기 스위치 · 줄마다 빼기/되돌리기 (색은 이 화면 토큰만) */
      '.hv2 .c6al-miss{margin:8px 0 0;padding-left:18px;font-size:13px;color:var(--ink)}.hv2 .c6al-miss li{margin:3px 0}',
      '.hv2 .c6al-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}.hv2 .c6al-row>span{font-size:13px;color:var(--sub);flex:1}',
      '.hv2 .c6al-sw.on{background:var(--blue-l);color:var(--blue)}.hv2 .c6kk-r.auto .tx span{color:var(--blue)}.hv2 .c6al-back{display:block;min-height:44px;padding:0;border:0;background:none;color:var(--blue);font-size:13px;text-align:left;cursor:pointer}',
      /* 🎓 판 X979 — 600클럽 맨 위 교육 칸 (색은 이 화면 토큰만) */
      '.hv2 .c6ed{background:#fff;border-radius:16px;padding:12px 14px}.hv2 .c6ed-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:4px}.hv2 .c6ed-h b{font-size:16px;font-weight:800}.hv2 .c6ed-h span{font-size:14px;font-weight:800;color:var(--blue)}',
      '.hv2 .c6ed-r{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--line2)}.hv2 .c6ed-r .hm{min-width:52px;font-size:14px;font-weight:800;color:var(--blue)}.hv2 .c6ed-r b{flex:1;min-width:0;font-size:15px;font-weight:700}.hv2 .c6ed-r.done b{color:var(--sub2)}',
      '.hv2 .c6ed .mini{min-height:44px;padding:0 12px;border-radius:12px;background:var(--line2);font-size:14px;font-weight:800;color:var(--sub);white-space:nowrap}.hv2 .c6ed .mini.b{background:var(--blue);color:#fff}.hv2 .c6ed .mini.ok{background:var(--green-l);color:var(--green)}.hv2 .c6ed .mini.x{min-width:44px;padding:0;background:none}',
      '.hv2 .c6ed-none{font-size:14px;color:var(--sub);padding:6px 0}.hv2 .c6ed-up{margin-top:8px}.hv2 .c6ed-up small{display:block;font-size:13px;color:var(--sub);font-weight:700}.hv2 .c6ed-up .c6ed-r .hm{min-width:96px;color:var(--sub)}',
      '.hv2 .c6ed-add{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.hv2 .c6ed-add input{min-height:44px;padding:0 10px;border-radius:12px;border:1px solid var(--line);background:#fff;font:inherit;font-size:15px;min-width:0}.hv2 .c6ed-add #c6edN{grid-column:1/-1}.hv2 .c6ed-add select{grid-column:1/-1;min-height:44px;padding:0 10px;border-radius:12px;border:1px solid var(--line);background:#fff;font:inherit;font-size:15px}.hv2 .c6ed-k{display:block;font-size:13px;font-weight:700;color:var(--sub);margin-top:2px;white-space:nowrap}.hv2 .c6ed-add .mini{grid-column:1/-1}',
      '.hv2 .c6pg-ed{margin-top:0;margin-bottom:12px}',
      /* 🏆 판 X884 — 메뉴의 600클럽 화면(c6PageHtml) · 칸은 홈 것 그대로, 둘레만 */
      '.hv2.c6pg{background:var(--bg);border-radius:20px;padding:14px 12px 20px;margin:8px auto 24px}.hv2 .c6pg-hd h2{font-size:22px;font-weight:800;margin:2px 2px 4px}.hv2 .c6pg-sub{font-size:14px;color:var(--sub);margin:0 2px 12px}',
      '.hv2 .c6pg-q{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}.hv2 .c6pg-q span{background:var(--blue-l);color:var(--blue);border-radius:999px;padding:6px 14px;font-size:15px}.hv2 .c6pg-q b{font-weight:800}',
      '.hv2 .c6pg-btn{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 0}.hv2 .c6pg-btn .btn{font-size:15px;height:48px}.hv2 .c6pg-btn.one{grid-template-columns:1fr}.hv2 .c6pg-sec{margin-top:16px}.hv2 .c6pg-sec h3{font-size:16px;font-weight:800;margin:0 2px 8px}',
      '.hv2.c6pg .c6r-q i,.hv2.c6pg .c6r-st i,.hv2.c6pg .c6r-i.done .c6r-n b{color:var(--sub2)}.hv2.c6pg .c6p-s,.hv2.c6pg .c6m-s em{color:var(--t-neg)}.hv2.c6pg .c6r-x{background:var(--blue-l);color:var(--blue)}',   /* 크게 보는 화면은 흐린 글씨도 대비 4.5 위로(check-read) — 홈에서는 접혀 있던 칸 */
      '.hv2.c6pg .c6p-g button i,.hv2.c6pg .c6m-g span,.hv2.c6pg .c6m-g small,.hv2.c6pg .c6m-n,.hv2.c6pg .c6r-q i,.hv2.c6pg .c6r-n small,.hv2.c6pg .c6r-st i,.hv2.c6pg .c6x-l{font-size:13px}',   /* 크게 보는 화면 — 홈에서 접혀 있던 12px 대 글자를 13px 로 */
      '.hv2.c6pg .c6r{margin:0}.hv2.c6pg .c6p{margin-top:0}.hv2.c6pg .c6m{background:#fff;border-radius:14px;padding:12px 14px;margin:0;border-top:0}.hv2 .c6pg-wait{background:#fff;border-radius:14px;padding:16px;font-size:15px;color:var(--sub);margin-bottom:10px}.hv2 .c6pg-home{margin-top:16px;width:100%}',
      '#hv2Sheet .c6s-h,.hv2.c6pg .c6s-h{display:flex;justify-content:space-between;align-items:baseline}#hv2Sheet .c6s-h b,.hv2.c6pg .c6s-h b{font-size:16px}#hv2Sheet .c6s-h span,.hv2.c6pg .c6s-h span{font-size:16px;font-weight:800;color:var(--blue)}#hv2Sheet .c6s-h span.ok,.hv2.c6pg .c6s-h span.ok{color:var(--green)}',
      '#hv2Sheet .c6s-bar,.hv2.c6pg .c6s-bar{height:8px;border-radius:4px;background:#E5E8EB;margin:8px 0 12px;overflow:hidden}#hv2Sheet .c6s-bar i,.hv2.c6pg .c6s-bar i{display:block;height:100%;background:var(--blue);border-radius:4px}',
      '#hv2Sheet .c6s-g div,.hv2.c6pg .c6s-g div{display:flex;justify-content:space-between;font-size:15px;padding:6px 0;border-top:1px solid #F2F4F6}#hv2Sheet .c6s-g b,.hv2.c6pg .c6s-g b{font-size:15px}',
      '#hv2Sheet .c6s-r,.hv2.c6pg .c6s-r{margin-top:12px;background:#EAF2FF;border-radius:12px;padding:10px 12px}#hv2Sheet .c6s-r small,.hv2.c6pg .c6s-r small{display:block;font-size:15px;font-weight:700;color:var(--blue);margin-bottom:4px}',
      '#hv2Sheet .c6s-r div,.hv2.c6pg .c6s-r div{display:flex;justify-content:space-between;font-size:15px;font-weight:700;padding:4px 0}#hv2Sheet .c6s-r div b,.hv2.c6pg .c6s-r div b{color:var(--blue)}',
      '#hv2Sheet .c6s-ok,.hv2.c6pg .c6s-ok{margin-top:12px;font-size:15px;font-weight:700;color:var(--green)}#hv2Sheet .c6s-f,.hv2.c6pg .c6s-f{margin-top:10px;font-size:15px;color:var(--sub2);line-height:1.5}',
      '.hv2 .mis-now .qhd{margin-top:14px}',
      '.hv2 .hv2-b:empty{display:none}',
      '.hv2 .steps5{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;background:#fff;border-radius:18px;padding:8px 6px;margin-top:8px}',
      '.hv2 .steps5 button{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:62px;justify-content:center;border-radius:12px;text-align:center}',
      '.hv2 .steps5 .si{font-size:18px;line-height:1}',
      '.hv2 .steps5 .sl{font-size:13px;color:var(--sub2);font-weight:600}',
      '.hv2 .steps5 .sn{font-size:13px;font-weight:800;color:var(--ink);white-space:nowrap}',
      '.hv2 .steps5 button.cur{background:var(--blue-l)}',
      '.hv2 .steps5 button.cur .sl{color:var(--blue)}',
      '.hv2 .steps5 button.done .sn{color:var(--green)}',
      '.hv2 .steps5 button.pr .sn{color:#6D4AE8}',
      '.hv2 .steps5 button.pr.done .sn{color:var(--green)}',
      '.hv2 .streak{font-size:13px;color:var(--sub2);text-align:right;margin:6px 4px 0}',
      '.hv2 .streak b{color:var(--ink)}',
      '.hv2 .dock{position:fixed;left:12px;right:70px;bottom:calc(66px + env(safe-area-inset-bottom,0px));z-index:140;display:grid;gap:4px;' +
        'background:rgba(255,255,255,.96);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:16px;padding:4px;box-shadow:0 6px 24px rgba(25,31,40,.14)}',
      /* 🗜 판 X597 — 짧게 보는 중 안내 줄. <b>무엇을 접었는지</b>를 적는 자리라
         접힘 규칙이 이 줄까지 먹으면 안 됩니다(옛 홈이 그 실수를 했습니다). */
      '.hv2-sn{margin:0 0 12px;padding:12px 14px;border-radius:12px;background:var(--blue-l);' +
        'color:var(--ink);font-size:15px;line-height:1.6;border:1px solid var(--line2)}',
      '.hv2-sn b{font-weight:800}',
      /* 🔎 판 X597 — <b>큰 글씨</b>. 사장님 말씀 「50대가 봐도 할 수 있을 정도로」.
         재어 보니 이 화면 글자 250덩이 가운데 <b>144덩이</b>가 15px 아래였습니다.
         ★ <b>칸마다 크기를 적지 않습니다.</b> 처음에는 이름을 열두 개 적어 쫓았는데
           재어 보니 144 가운데 <b>37만</b> 커졌습니다 — 안 적은 칸은 그대로였고,
           칸이 늘면 그 명단이 또 낡습니다. <code>zoom</code> 한 줄이면 글자·단추·틈이
           <b>같은 비율로</b> 같이 커져 칸이 늘어도 따라옵니다 (144 → 5 · 작은 단추 5 → 0).
         ⚠ <b>고정 띠 둘은 뺍니다.</b> <code>position:fixed</code> 인 것이 zoom 안에 들면
           <code>bottom</code>·<code>right</code> 까지 1.25배가 되어 <b>자리가 밀립니다</b> —
           재어 보니 자비스 말풍선이 31px 올라가고 띠가 17px 좁아졌습니다. 그래서
           <code>#hv2 &gt; *</code> 에서 그 둘만 빼고 걸고, 띠 안 글씨는 따로 올립니다.
         ⚠ 시트도 같습니다 — <code>#hv2Sheet</code> 는 <code>max-height:88vh</code> 라
           통째로 키우면 <b>창보다 커져 손잡이가 위로 잘립니다.</b> 안쪽만 키웁니다.
         ★ 사장님이 정하신 색·토큰은 한 톨도 안 바꿉니다 — 크기만.                 */
      'body.hv2-big #hv2>*:not(.dock):not(.jvb){zoom:1.25}',
      'body.hv2-big #hv2Sheet>*{zoom:1.25}',
      'body.hv2-big #hv2 .nm{min-height:36px}',
      'body.hv2-big #hv2 .dock button{font-size:15px;min-height:46px}',
      'body.hv2-big #hv2 .jvb-b{font-size:16px}',
      'body.hv2-big #hv2 .jvb-b small,body.hv2-big #hv2 .jvb-go,body.hv2-big #hv2 .jvb-x{font-size:15px}',
      /* 🤖 판 X1137 — 사장님 말씀 (2026-12-23) 「숨기지 말고 직관적으로 볼 수 있는지」.
         말풍선이 <b>떠 있어서</b>(position:fixed · bottom 126px) 폰에서 단계별 숫자 칸을
         통째로 덮고 있었습니다 — 재어 보니 TA·AP·PC 세 수가 안 보였습니다.
         맨 아래만 비우는 --jvb-h 로는 <b>가운데를 보고 있을 때</b>를 못 막습니다.
         ★ <b>흐름 안으로 옮깁니다</b> — 인사 바로 밑에 한 칸으로 섭니다. 아무것도 안 덮고,
           첫 화면에서 바로 보입니다. 지우는 것이 아니라 <b>자리를 옮기는</b> 것입니다 (6번).
         ⚠ 판 X823 의 「절대 안 사라지게」 는 <b>다른 말풍선</b>(보장 전·후 만들기 .bar .bm)
           이야기입니다 — 대장을 읽고 확인했습니다. 이 말풍선은 묶인 데가 없습니다. */
      '.hv2 .jvb{margin:0 0 12px;display:flex;align-items:flex-end;gap:8px}',
      '.hv2 .jvb-a{flex:none;width:44px;height:44px;border-radius:22px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.14);font-size:22px}',
      '.hv2 .jvb-b{position:relative;flex:0 1 auto;min-width:0;max-width:300px;background:#fff;border-radius:16px 16px 16px 4px;box-shadow:0 6px 20px rgba(0,0,0,.14);padding:10px 12px;font-size:14px;line-height:1.45;color:var(--ink)}',
      '.hv2 .jvb-b small{display:block;font-size:13px;font-weight:800;color:var(--blue);margin-bottom:2px}',
      '.hv2 .jvb-go{display:inline-block;margin-top:6px;height:32px;padding:0 12px;border-radius:8px;background:var(--blue);color:#fff;font-size:13px;font-weight:700}',
      '.hv2 .jvb-x{flex:none;align-self:flex-start;width:28px;height:28px;border-radius:14px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);font-size:13px;color:var(--sub2)}',
      '.hv2 .dock button{height:44px;border-radius:12px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px;font-weight:700;text-align:center}',
      '.hv2 .dock button:active{background:var(--blue-l);color:var(--blue)}',
      '.hv2 .dock .e{font-size:18px}',
      '#hv2{padding-bottom:64px;padding-bottom:max(64px,var(--jvb-h,0px))}',
      '.hv2 .list.rt5{scroll-margin-bottom:calc(18px + var(--jvb-h,0px));scroll-margin-top:12px}',
      '.hv2 .list.rt5 .rt-go{display:block;width:100%;margin:10px 0 2px;padding:13px 14px;border:0;border-radius:var(--t-r-btn,15px);background:var(--t-point,#1A56DB);color:#fff;font-size:16px;font-weight:800;letter-spacing:-.3px;cursor:pointer;font-family:inherit}',
      '.hv2 .list.rt5 .rt-go i{font-style:normal;opacity:.82;font-weight:700;margin-left:4px}',
      '.hv2 .list.rt5 .rt-go.on{background:var(--t-card,#fff);color:var(--t-point,#1A56DB);box-shadow:inset 0 0 0 1.5px var(--t-point,#1A56DB)}',
      '.hv2 .list.rt5 .rt-go:active{filter:brightness(.94)}',
      '@media(min-width:1101px){.hv2 .dock{position:sticky;left:auto;right:auto;bottom:16px;margin-top:12px}#hv2{padding-bottom:0;padding-bottom:var(--jvb-h,0px)}}',
      /* 판 X591 — 사장님 말씀 「컴퓨터 버전은 한줄로만 세우지말고 11월 상품전략 이하 내용은 오른쪽으로 배치해서 한눈에」
         왼쪽 = 인사 ~ 지금 이분 · 오른쪽 = 🧭 상품전략 ~ ☰ 다른 메뉴. 폰 · 좁은 창은 예전처럼 한 줄(왼쪽 다음 오른쪽 = 예전 차례 그대로). */
      '@media(min-width:1101px){.hv2{max-width:1180px}.hv2 .hv2-g{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 24px;align-items:start}.hv2 .hv2-c{min-width:0}.hv2 .hv2-c>:first-child,.hv2 .hv2-c>.hv2-b:first-child>:first-child{margin-top:0}.hv2 .hv2-c.sp{display:flex;flex-direction:column;justify-content:space-between}}',
      /* 🛰 챙기는 중 */
      '.hv2 .jv{display:flex;align-items:center;gap:12px;width:100%;background:#fff;border-radius:18px;padding:12px 16px;margin-top:12px;min-height:60px;border:1.5px solid #CFE0FF}',
      '.hv2 .jv-i{font-size:22px}',
      '.hv2 .jv-t{flex:1;min-width:0;display:flex;flex-direction:column}',
      '.hv2 .jv-t b{font-size:15px}',
      '.hv2 .jv-t small{font-size:13px;color:var(--sub2)}',
      '.hv2 .jv-gap{display:block;font-style:normal;font-size:13px;font-weight:700;color:#F04452;margin:2px 0 1px}',
      '.hv2 .jv-gap.w{color:var(--sub2);font-weight:600}',
      /* 🙋 판 X1088 — 오늘 따라가기 (hfw) · 색·모서리·글꼴은 <b>본체 토큰 그대로</b> (사장님 「토큰과 클래스는 반드시 한 곳에만」) */
      '.hv2 .hfw{margin:20px 2px 2px;padding:16px 16px 14px;border-radius:var(--t-r,20px);background:var(--t-card,#fff);border:1px solid var(--t-line,#E5E8EB)}',
      '.hv2 .hfw.ask{background:var(--t-point,#1A56DB);border-color:var(--t-point,#1A56DB);color:#fff}',
      /* ✂ 판 X1105 — 묻는 판은 좀 더 바짝. 아래에 카드가 이어 서므로 해마다 놓아 두면 두 번 띄웁니다. */
      '.hv2 .hfw.ask{margin-top:14px;padding:13px 14px 12px}',
      '.hv2 .hfw.ask>b{font-size:18px}',
      '.hv2 .hfw.ask .hfw-b{margin-top:11px}',
      '.hv2 .hfw.ask b,.hv2 .hfw.ask span,.hv2 .hfw.ask em{color:#fff}',
      '.hv2 .hfw>b{display:block;font-size:19px;font-weight:800;line-height:1.35}',
      '.hv2 .hfw>span{display:block;margin-top:6px;font-size:15px;font-weight:600;line-height:1.5;opacity:.95}',
      '.hv2 .hfw>span em,.hv2 .hfw>em{display:block;margin-top:4px;font-style:normal;font-size:15px;font-weight:600;opacity:.88}',
      '.hv2 .hfw>small{display:block;margin-top:6px;font-size:15px;font-weight:600;color:var(--t-sub,#6B7684)}',
      '.hv2 .hfw-b{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}',
      '.hv2 .hfw-b button{flex:1 1 150px;min-height:48px;border:0;border-radius:var(--t-r-btn,15px);font-size:17px;font-weight:800;cursor:pointer}',
      '.hv2 .hfw-b .go{background:#fff;color:var(--t-point,#1A56DB)}',
      '.hv2 .hfw-b .gr{flex:0 1 120px;background:rgba(255,255,255,.18);color:#fff;font-weight:700}',
      '.hv2 .hfw.run{padding:12px 14px 14px}',
      '.hv2 .hfw-r1{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
      '.hv2 .hfw-r1>b{flex:1 1 auto;font-size:17px;font-weight:800;line-height:1.4}',
      '.hv2 .hfw.run>em{display:block;margin-top:6px;font-style:normal;font-size:15px;font-weight:600;color:var(--t-sub,#6B7684)}',
      '.hv2 .hfw-n{flex:0 0 auto;padding:5px 11px;border-radius:999px;background:var(--t-point,#1A56DB);color:#fff;font-size:15px;font-weight:800}',
      '.hv2 .hfw-n b{color:#fff;font-size:17px;font-weight:900}',
      '.hv2 .hfw-x{flex:0 0 auto;min-height:36px;padding:0 12px;border:1px solid var(--t-line,#E5E8EB);border-radius:var(--t-r-btn,15px);background:transparent;color:var(--t-sub,#6B7684);font-size:15px;font-weight:700;cursor:pointer}',
      '.hv2 .hfw.end{text-align:center;background:#E8F3FF;border-color:#C9E0FF}',
      '.hv2 .hfw.end>b{font-size:21px}',
      '.hv2 .hfw-go{display:flex;gap:8px;margin-top:12px}',
      '.hv2 .hfw-go button{flex:1;min-height:52px;border:0;border-radius:var(--t-r-btn,15px);font-size:17px;font-weight:800;cursor:pointer}',
      '.hv2 .hfw-go .y{background:var(--t-point,#1A56DB);color:#fff}',
      '.hv2 .hfw-go .n{flex:0 0 40%;background:var(--t-bg,#F2F4F6);color:var(--t-sub,#6B7684)}',
      '.hv2 .c6rail.hfw-top{margin:10px 0 14px;border-radius:var(--t-r,20px);overflow:hidden}',
      '.hv2 .c6rail.hfw-top .hfw{margin-top:0}',
      '.hv2 .hfw.re{display:flex;align-items:center;gap:10px;padding:10px 12px}',
      '.hv2 .hfw.re button{flex:0 0 auto;min-height:44px;padding:0 14px;border:1px solid var(--t-point,#1A56DB);border-radius:var(--t-r-btn,15px);background:#fff;color:var(--t-point,#1A56DB);font-size:15px;font-weight:700;font-family:inherit;cursor:pointer}',
      '.hv2 .hfw.re>span{flex:1 1 180px;margin-top:0;font-size:15px;font-weight:600;color:var(--t-sub,#6B7684)}',
      /* 지금 이분 */
      '.hv2 .qhd{display:flex;justify-content:space-between;align-items:baseline;margin:20px 2px 8px}',
      '.hv2 .qhd b{font-size:18px;font-weight:800}',
      '.hv2 .qhd span{font-size:13px;color:var(--sub2);font-weight:600}',
      /* 🧭 판 X1058 — 오늘 한 화면: ◀▶ · 600클럽 한 줄 · 📅 일정 · 동선 · 언제·어디 · 🎣 한 줄 · 단추 둘 (글씨는 13px 아래로 안 내림) */
      '.hv2 .qnv{display:inline-flex;gap:6px;margin-left:8px;vertical-align:middle}',
      '.hv2 .qnv button{width:40px;height:36px;border:1px solid var(--line,#E5E8EB);border-radius:10px;background:#fff;color:var(--ink,#191F28);font-size:14px;font-weight:800;cursor:pointer}',
      /* 🗜 판 X1064 안 B — 칸 넷 한 줄(숫자 위 · 이름 아래) · 🎓 교육은 그 밑 한 줄 통째 */
      '.hv2 .c6ck{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:6px;margin:8px 0 2px}',
      '.hv2 .c6ck>span,.hv2 .c6ck>button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;min-width:0;min-height:52px;padding:4px 2px;border-radius:12px;background:#F2F4F6;color:var(--sub,#4E5968);font:inherit;font-weight:700;border:0;white-space:nowrap}',
      '.hv2 .c6ck>span.y{background:#E8F3FF;color:#1B64DA}.hv2 .c6ck b{color:inherit;font-size:18px;font-weight:900;line-height:1.2}',
      '.hv2 .c6ck small{font-size:15px;font-weight:600;line-height:1.25}',
      '.hv2 .c6ck>.ed{grid-column:1/-1;flex-direction:row;gap:6px;min-height:44px}.hv2 .c6ck>button.ed{background:#FFF4E5;color:#B25E09;cursor:pointer}',
      '.hv2 .tlx{margin:10px 0 4px;padding:8px;border:1px solid var(--line,#E5E8EB);border-radius:16px;background:#fff}',
      '.hv2 .tlx-r{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}.hv2 .tlx-r::-webkit-scrollbar{display:none}',
      '.hv2 .tlx-b{display:flex;gap:6px;align-items:stretch}.hv2 .tlx-b .tlx-r{flex:1;min-width:0}',
      '.hv2 .tlx-m{flex:none;display:flex;gap:4px}.hv2 .tlx-m button{display:flex;flex-direction:column;align-items:center;justify-content:center;width:52px;min-height:48px;padding:2px 0;border:1px solid var(--line,#E5E8EB);border-radius:12px;background:#fff;font:inherit;font-size:18px;line-height:1.1;cursor:pointer;color:var(--ink,#191F28)}',
      '.hv2 .tlx-m button small{font-size:13px;font-weight:700;color:var(--sub2);white-space:nowrap}.hv2 .tlx-m button.on{background:#191F28;border-color:#191F28}.hv2 .tlx-m button.on small{color:#fff}',
      '.hv2 .tlx-r button{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-height:48px;padding:6px 12px;border-radius:12px;border:1px solid var(--line,#E5E8EB);background:#F9FAFB;font:inherit;font-size:14px;font-weight:800;color:var(--ink,#191F28);cursor:pointer;text-align:left}',
      '.hv2 .tlx-r button small{font-size:13px;font-weight:600;color:var(--sub2)}',
      '.hv2 .tlx-r button.ap{background:#E8F3FF;border-color:#C9E2FF;color:#1B64DA}',
      '.hv2 .tlx-r button.gp{background:#E6F9F1;border-color:#B5EBD3;color:#0A8F5A;border-style:dashed}.hv2 .tlx-r button.gp.on{border-style:solid;background:#0A8F5A;color:#fff}.hv2 .tlx-r button.gp.on small{color:#fff}',
      '.hv2 .tlx-e{margin:2px 4px 8px;font-size:15px;color:var(--sub2)}.hv2 .tlx-w{margin-top:10px}',
      '.hv2 .qwhere{margin:6px 0 2px;font-size:13.5px;font-weight:700;color:var(--sub,#4E5968)}',
      '.hv2 .qwhere button{border:0;background:none;padding:0;font:inherit;font-size:13.5px;font-weight:800;color:#1B64DA;cursor:pointer}',
      '.hv2 .qdoor{margin:10px 0 0;padding:10px 12px;border-radius:12px;background:#FFF8E6;font-size:14.5px;line-height:1.5;color:var(--ink,#191F28);font-weight:600}',
      '.hv2 .qdoor small{display:flex;justify-content:flex-end;margin:-4px -6px -8px 0;font-size:13px;color:var(--sub2);font-weight:600}',
      '.hv2 .qdoor small button{flex:0 0 auto;display:inline-flex;align-items:center;padding:0 6px!important;border:0;background:none;padding:0;font:inherit;font-size:13.5px;font-weight:800;color:#1B64DA;cursor:pointer}',
      /* 💬 판 X1106 — 「보낼 말 고르기」 는 왼쪽, 「더 보기」 는 오른쪽 (margin-right:auto — 더 보기만 있을 때는 예전처럼 오른쪽 그대로). 색은 이 줄이 쓰던 #1B64DA 한 곳 */
      '.hv2 .qdoor small .qpick{margin-right:auto;padding:5px 11px!important;border-radius:999px;background:#1B64DA;color:#fff;font-size:13.5px;font-weight:800}',
      '.hv2 .tl-m{float:right;margin-left:8px;width:30px;height:30px;border-radius:9px;background:#EAF1FF;color:#1B64DA;font-size:14px;border:0;cursor:pointer}',
      '.hv2 .li-w{display:flex;align-items:stretch;gap:6px}',
      '.hv2 .li-w .li{flex:1 1 auto;min-width:0}',
      '.hv2 .li-m{flex:0 0 auto;align-self:center;width:40px;height:40px;border-radius:12px;background:#EAF1FF;color:#1B64DA;font-size:17px;border:0;cursor:pointer}',
      '.hv2 .qpick-r{display:flex;justify-content:flex-end;margin-top:8px}',
      '.hv2 .qpick-r .qpick{padding:7px 13px;border-radius:999px;background:#1B64DA;color:#fff;font-size:13.5px;font-weight:800;border:0;cursor:pointer}',
      /* 📋 판 X1114 — 「오늘 이분께」 + 「열어 볼 칸」. 글씨는 15px 밑으로 안 내려갑니다(판 X1071) · 색은 이 화면이 쓰던 #1B64DA 한 곳 */
      '.hv2 .qdo{margin:10px 0 0;padding:11px 12px;border-radius:12px;background:#F4F7FF;border:1px solid #DCE6FB}',
      '.hv2 .qdo-t{font-size:15px;line-height:1.5;font-weight:600;color:var(--ink,#191F28)}',
      '.hv2 .qdo-t b{font-size:15px;font-weight:800;color:#1B64DA;margin-right:3px}',   /* ★ 같은 줄에 — 블록으로 세우면 16장이 저마다 한 줄씩 더 길어져 아래쪽 바닥을 넘습니다(check-lowtrim [6]) */
      '.hv2 .qdo-r{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}',
      '.hv2 .qdo-r button{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:4px;min-height:46px;padding:0 6px;white-space:nowrap;border:1px solid #CBD9F7;border-radius:12px;background:#fff;font:inherit;font-size:15px;font-weight:800;color:#1B64DA;cursor:pointer}',
      '.hv2 .qdo-r button i{font-style:normal;font-size:16px}',
      '.hv2 .qb2{display:flex;gap:8px;margin-top:10px}',
      '.hv2 .qb2 .go,.hv2 .qb2 .gr{display:flex;align-items:center;justify-content:center;min-height:50px;border-radius:14px;font:inherit;font-size:15.5px;font-weight:800;cursor:pointer;text-decoration:none;border:0}',
      '.hv2 .qb2 .go{flex:1;background:var(--blue,#3182F6);color:#fff}.hv2 .qb2 .gr{flex:0 0 112px;background:#F2F4F6;color:var(--sub,#4E5968)}',
      /* 📰 판 X1165 — 뉴스 문은 그림만 — 세 단추가 한 줄에 들어가야 키가 0px 입니다(글자를 두었더니 줄이 접혀 23px 늘었습니다).
     읽어 주는 이름표(aria-label)는 그대로 두어 무엇인지 알 수 있게 합니다. */
      '.hv2 .qb2 .gr.nw{flex:0 0 44px;font-size:20px;line-height:1;padding:0}',
      /* 큰 단추 글은 한 줄로 — 세 칸이 되면서 「보낼 말 / 고르기」 로 접혔습니다. */
      '.hv2 .qb2 .go{white-space:nowrap}',
      '.hv2 .qtop .qsk{flex:none;margin-left:auto;min-width:56px;min-height:44px;padding:0 10px;border:0;border-radius:12px;background:#F2F4F6;font:inherit;font-size:15px;font-weight:700;color:var(--sub2);cursor:pointer}',
      '.hv2 .hello .yb{min-height:36px;padding:0 12px;border:1px solid var(--line,#E5E8EB);border-radius:999px;background:#fff;font:inherit;font-size:13.5px;font-weight:800;color:var(--ink,#191F28);cursor:pointer;margin-right:4px}',
      /* 시안 그대로 flex-start — 라이브는 카드 길이가 분마다 많이 달라(첫 전화 카드가 김) 줄 높이를
         <b>지금 보는 카드</b>에 맞춥니다(dots 가 넘길 때마다 맞춤) — 짧은 카드 밑에 큰 빈칸이 안 생깁니다 */
      '.hv2 .qrail{display:flex;align-items:flex-start;gap:10px;transition:height .2s;overflow-y:hidden;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:0 0 4px}',
      '.hv2 .qrail::-webkit-scrollbar{display:none}',
      '.hv2 .qc{flex:none;width:calc(100% - 28px);scroll-snap-align:start;background:#fff;border-radius:22px;padding:18px}',
      '.hv2 .qc:only-child{width:100%}',
      /* 📇 판 X1061 — 넓은 화면 카드: 누르는 칸은 오른쪽 창 한 곳 · 600클럽 「했어요」 도 창의 기록 한 칸이 대신 */
      '.hv2 .qc.dk .c6x-b{display:none}',
      '.hv2 .qc.dk .hm-door{margin:10px 0 0}',
      '.hv2 .qc.dk .qgo{display:block;margin-top:10px;font-size:13px;font-weight:700;color:var(--sub2);text-align:center}',
      /* ⚠ 판 X510 — 마지막 카드는 「끝에 맞춰」 멈춥니다. 시안처럼 카드 폭이 「100% - 28px」 라 마지막 카드의 왼쪽 끝은
           스크롤 끝보다 멀어 멈출 자리가 없었고, 넘기면 두 번째 카드로 튕겨 돌아왔습니다(라이브에서 넘겨 보고 찾음). */
      '.hv2 .qc:last-child:not(:only-child){scroll-snap-align:end}',
      '.hv2 .qtop{display:flex;align-items:center;gap:10px}',
      '.hv2 .av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;flex:none;background:var(--blue-l);color:var(--blue)}',
      '.hv2 .qtop .nm{font-size:19px;font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.hv2 .qtop .amt{flex:none;margin-left:auto;height:32px;padding:0 10px;border-radius:8px;font-size:13px;font-weight:700;background:var(--blue-l);color:var(--blue);white-space:nowrap}',
      '.hv2 .qtop .amt.miss{background:var(--warn-l);color:var(--warn)}',
      '.hv2 .btn.ok{background:var(--green-l);color:var(--green);margin-top:8px}',
      /* 판 X591 — 사장님 말씀 「지금 이분 AP · 만남 이거를 글씨를 키우고」 13px → 16px */
      '.hv2 .qtop .sg{flex:none;font-size:16px;font-weight:800;color:var(--blue);background:var(--blue-l);border-radius:8px;padding:4px 10px;white-space:nowrap}',
      /* 판 X591 — 「금액 ?」 → 「목표 계약금액」: 이름 줄에서 내려 제 줄에 크게(이름이 안 잘리게) */
      '.hv2 .qamt{margin-top:10px}.hv2 .qamt .amt{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:12px;font-size:15px;font-weight:800;background:var(--blue-l);color:var(--blue)}',
      '.hv2 .qamt .amt.miss{background:var(--warn-l);color:var(--warn)}',
      '.hv2 .qwhy{font-size:15px;color:var(--ink);margin:10px 0 0;line-height:1.5}',
      '.hv2 .qwhy small{display:block;font-size:13px;color:var(--sub2);margin-top:2px}',
      '.hv2 .qmsg{margin-top:12px;background:var(--bg);border-radius:14px;padding:12px 14px;font-size:15px;line-height:1.55;position:relative}',
      '.hv2 .qmsg .lb{font-size:13px;font-weight:700;color:var(--sub2);margin-bottom:3px;padding-right:56px}',
      '.hv2 .qmsg .tx{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-line}',
      '.hv2 .qmsg .cp{position:absolute;right:8px;top:6px;height:44px;padding:0 12px;border-radius:10px;font-size:13px;font-weight:700;color:var(--blue)}',
      /* 판 X825 — 💬 문구 고치기 · 📋 단계 한 판 · ✏️ 오늘 꾸미기 */
      '.hv2 .qmsg .ed{position:absolute;right:62px;top:6px;height:44px;padding:0 10px;border-radius:10px;font-size:13px;font-weight:700;color:var(--sub)}.hv2 .qmsg .edk{color:var(--green)}',
      '.hv2 .med .medt{display:block;width:100%;box-sizing:border-box;min-height:150px;margin-top:8px;padding:10px 12px;border:1px solid var(--line2);border-radius:12px;background:var(--t-card);font:inherit;font-size:15px;line-height:1.55;color:var(--ink);resize:vertical}',
      '.hv2 .med .medb{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.hv2 .med .medb button{min-height:44px;padding:0 14px;border-radius:12px;background:var(--line2);font-size:14px;font-weight:700;color:var(--ink)}.hv2 .med .medb .p{background:var(--blue);color:var(--t-card)}.hv2 .med .medn{margin-top:6px;font-size:13px;color:var(--sub2)}',
      '.hv2 .spn{display:flex;gap:6px;margin:12px 0 4px}.hv2 .spn span{flex:1;padding:10px 4px;border-radius:12px;background:var(--bg);text-align:center;font-size:13px;color:var(--sub)}.hv2 .spn b{display:block;font-size:22px;color:var(--ink)}.hv2 .spn .ok b{color:var(--green)}.hv2 .spn .late b{color:var(--warn)}',
      '.hv2 .spl{margin-top:14px}.hv2 .spl .lb{font-size:14px;font-weight:800;color:var(--sub);margin-bottom:6px}.hv2 .spe{padding:12px;border-radius:12px;background:var(--bg);font-size:14px;color:var(--sub2)}',
      '.hv2 .spr{display:flex;align-items:center;gap:8px;width:100%;min-height:52px;margin:0 0 6px;padding:8px 12px;border:1px solid var(--line2);border-radius:12px;background:var(--t-card);text-align:left}.hv2 .spr b{font-size:16px;color:var(--ink);white-space:nowrap}.hv2 .spr small{flex:1;min-width:0;font-size:13px;color:var(--sub2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hv2 .spr i{font-style:normal;color:var(--sub3)}.hv2 .spr.ok{background:var(--green-l);border-color:var(--green-l)}',
      '.hv2 .hv2-my{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;margin-top:12px;border:1px dashed var(--line2);border-radius:14px;background:none;font-size:15px;font-weight:700;color:var(--sub)}.hv2 .hv2-my small{font-size:13px;font-weight:500;color:var(--sub2)}',
      '.hv2 .myg{margin-top:14px}.hv2 .myh{font-size:14px;font-weight:800;color:var(--sub);margin-bottom:6px}.hv2 .mye{padding:10px;border-radius:12px;background:var(--bg);font-size:14px;color:var(--sub2)}',
      '.hv2 .myr{display:flex;align-items:center;gap:6px;min-height:52px;margin-bottom:6px;padding:4px 6px 4px 12px;border:1px solid var(--line2);border-radius:12px;background:var(--t-card)}.hv2 .myr.off{opacity:.7}.hv2 .myr .mic{font-size:20px}.hv2 .myr .mnm{flex:1;min-width:0;font-size:15px;font-weight:700;color:var(--ink)}.hv2 .myr .mnm small{display:block;font-size:12px;font-weight:500;color:var(--sub2)}',
      '.hv2 .myr button{min-width:44px;min-height:44px;padding:0 8px;border-radius:10px;background:var(--bg);font-size:13px;font-weight:700;color:var(--ink)}.hv2 .myr button:disabled{opacity:.3}.hv2 .myr button.on{background:var(--blue-l);color:var(--blue)}',
      '.hv2 .qmsg.help ol{margin:6px 0 0;padding-left:20px}',
      '.hv2 .qmsg.help li{font-size:15px;line-height:1.5;margin:3px 0}',
      '.hv2 .hp-s{font-size:14px;color:var(--sub);line-height:1.5}',
      '.hv2 .hp-s b{color:var(--blue)}',
      '.hv2 .qta{display:grid;grid-template-columns:1.4fr 1fr;gap:6px;margin-top:8px}',
      '.hv2 .qta button{height:46px;border-radius:12px;background:var(--ink);color:#fff;font-size:15px;font-weight:700;text-align:center}',
      '.hv2 .qta button+button{background:var(--line2);color:var(--ink)}',
      '.hv2 .btn{display:flex;align-items:center;justify-content:center;gap:6px;height:52px;border-radius:14px;font-size:16px;font-weight:700;width:100%;text-align:center}',
      '.hv2 .btn.p{background:var(--blue);color:#fff}',
      '.hv2 .btn.g{background:var(--line2);color:var(--ink)}',
      '.hv2 .btn.sm{height:44px;font-size:15px;border-radius:12px}',
      '.hv2 .fl{font-size:13px;font-weight:700;color:var(--sub2);margin:10px 2px 4px}',
      '.hv2 .qres{display:grid;grid-template-columns:1fr 1fr;gap:6px}',
      /* 🩺 읽은 증권 칸 — 담보 한 줄 + 단추 셋 (44px 밑으로 안 내립니다) */
      '.hv2 .qmsg.chkone .cv{margin-top:6px;font-size:14px;font-weight:700;color:var(--sub2)}',
      '.hv2 .qchk{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}',
      '.hv2 .qchk button{min-height:44px;padding:0 10px;border-radius:12px;font-size:14px;font-weight:700;' +
        'border:1px solid var(--line);background:#fff;color:var(--ink)}',
      '.hv2 .qchk button:first-child{grid-column:1/-1}',
      '.hv2 .qres button{min-height:48px;border-radius:12px;background:var(--line2);font-size:14px;font-weight:700;text-align:center}',
      '.hv2 .qres button.ok{background:var(--green-l);color:var(--green)}',
      '.hv2 .chtg{display:flex;align-items:center;gap:6px;margin-top:8px;flex-wrap:wrap}',
      '.hv2 .chtg button{height:44px;padding:0 14px;border-radius:12px;background:var(--line2);font-size:14px;font-weight:700;color:var(--sub2)}',
      '.hv2 .chtg button.on{background:var(--ink);color:#fff}',
      '.hv2 .qbtns{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}',
      '.hv2 .qbtns button{height:44px;border-radius:12px;background:var(--line2);font-size:14px;font-weight:700;text-align:center}',
      '.hv2 .qins{display:grid;grid-template-columns:1fr auto;gap:6px;margin-top:8px}',
      /* 판 X529 — 시안 qCard 의 「오늘 소식」 · 「🙋 물어볼 것」 */
      '.hv2 .qnews{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;margin-top:8px;padding:8px 12px;border-radius:12px;background:var(--bg);font-size:14px;text-align:left}',
      '.hv2 .qnews b{flex:none;font-size:13px;font-weight:800;color:var(--blue)}',
      '.hv2 .qnews span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);font-weight:600}',
      '.hv2 .qnews i{flex:none;font-style:normal;font-size:13px;font-weight:700;color:var(--sub2)}',
      '.hv2 .qask{margin-top:8px;padding:10px 12px;border-radius:12px;background:var(--warn-l)}',
      '.hv2 .qask .q{font-size:14px;font-weight:700;color:var(--ink);line-height:1.45}',
      '.hv2 .qask .t-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
      /* 판 X532 — 🧰 이분께 맞는 도구 */
      '.hv2 .qtools{margin-top:8px}',
      '.hv2 .qtop .nm[role=button]{cursor:pointer;text-decoration:underline;text-decoration-color:#D1D6DB;text-underline-offset:4px}',
      '.hv2 .qtools .lb{display:flex;align-items:center;gap:4px;flex-wrap:wrap}.hv2 .qtools .cfx{margin-left:auto;font-size:13px;font-weight:700;color:var(--blue);padding:2px 4px}',
      '.hv2 .qtools .tmore{display:block;width:100%;margin-top:6px;height:40px;border-radius:10px;background:var(--line2);font-size:14px;font-weight:700;color:var(--ink)}',
      '.hv2 .qsit{display:flex;align-items:center;gap:8px;margin-top:10px;padding:10px 12px;border-radius:12px;background:#F9FAFB}',
      '.hv2 .qsit .k{font-size:13px;font-weight:700;color:var(--sub2)}.hv2 .qsit b{font-size:15px;font-weight:800}.hv2 .qsit .no{font-size:14px;color:var(--sub3)}',
      '.hv2 .qsit button{margin-left:auto;height:32px;padding:0 12px;border-radius:8px;background:#fff;border:1px solid var(--line);font-size:13px;font-weight:700;color:var(--blue)}',
      '.hv2 .qtools .lb{font-size:13px;font-weight:700;color:var(--sub2)}',
      '.hv2 .qtools .lb small{font-weight:600;color:var(--sub3);margin-left:4px}',
      '.hv2 .qtools .tc{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}',
      '.hv2 .qtools .tc button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:64px;padding:6px 4px;border-radius:12px;background:var(--blue-l);color:var(--blue);font-size:13px;font-weight:700;line-height:1.3;text-align:center;word-break:keep-all}',
      '.hv2 .qtools .tc button i{font-style:normal;font-size:20px;line-height:1}',
      '.hv2 .qtools .tc button span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
      '.hv2 .qask .t-chip{min-height:44px;height:auto;padding:0 12px;border:0;border-radius:22px;background:#fff;font-size:14px;font-weight:700;color:var(--ink);text-align:center}',
      '.hv2 .qins .ins{display:grid;grid-template-columns:1fr auto;grid-template-areas:"k a" "p p";row-gap:2px;align-items:center;gap:2px 8px;min-height:52px;padding:8px 12px;border-radius:12px;background:var(--blue-l);text-align:left}',
      '.hv2 .qins .k{grid-area:k;font-size:14px;font-weight:800;color:var(--blue);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .qins .a{grid-area:a;font-size:13px;font-weight:700;color:var(--blue);white-space:nowrap}',
      '.hv2 .qins .p{grid-area:p;font-size:14px;color:var(--ink);font-weight:600;line-height:1.35}',
      '.hv2 .qins .rc{min-height:52px;padding:0 14px;border-radius:12px;background:var(--line2);font-size:14px;font-weight:700;text-align:center}',
      '.hv2 .dots{display:flex;justify-content:center;gap:5px;margin-top:10px}',
      '.hv2 .dots i{width:6px;height:6px;border-radius:3px;background:#D1D6DB;transition:.2s}',
      '.hv2 .dots i.on{width:18px;background:var(--ink)}',
      '.hv2 .qempty{background:#fff;border-radius:22px;padding:22px 18px;text-align:center;font-size:15px;color:var(--sub)}',
      '.hv2 .qempty b{display:block;font-size:30px;margin-bottom:4px}',
      /* 🧭 이번 달 상품전략 */
      '.hv2 .insc{background:#fff;border-radius:20px;padding:14px 0 14px 16px;margin-top:12px}',
      '.hv2 .insc-h{display:flex;justify-content:space-between;align-items:center;padding-right:16px}',
      '.hv2 .insc-h b{font-size:16px}',
      '.hv2 .insc-h button{height:44px;font-size:14px;font-weight:700;color:var(--blue)}',
      '.hv2 .insc-r{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-right:16px;margin-top:4px}',
      '.hv2 .insc-r::-webkit-scrollbar{display:none}',
      '.hv2 .insc-r button{flex:none;width:150px;min-height:92px;border-radius:14px;background:var(--bg);padding:10px 12px;display:flex;flex-direction:column;gap:3px;text-align:left}',
      '.hv2 .insc-r b{font-size:15px}',
      '.hv2 .insc-r span{font-size:13px;color:var(--sub);line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
      '.hv2 .insc-r em{font-style:normal;font-size:13px;font-weight:800;color:var(--blue);margin-top:auto}',
      /* 이번 주 */
      '.hv2 .wkc{background:#fff;border-radius:20px;padding:14px 16px;margin-top:12px}',
      '.hv2 .wkd{display:grid;grid-template-columns:repeat(7,1fr);gap:2px}',
      '.hv2 .wkt{display:flex;gap:6px;margin:0 0 10px}.hv2 .wkt button{flex:1;min-height:44px;border-radius:12px;background:#F2F4F7;font-size:15px;font-weight:800;color:var(--sub)}.hv2 .wkt button.on{background:var(--ink);color:#fff}',
      '.hv2 .tl.nv .x{color:var(--ink)}.hv2 .tl .wkb{font-style:normal;font-size:15px}',
      '.hv2 .wkm-d{display:flex;justify-content:space-between;align-items:baseline;margin:10px 0 2px;font-size:15px;font-weight:800}.hv2 .wkm-d small{font-size:13px;color:var(--sub2);font-weight:700}',
      '.hv2 .wka{display:block;width:100%;text-align:left;margin-top:10px;padding:10px 12px;border-radius:12px;background:#FFF4E5;font-size:15px;font-weight:700;color:var(--ink);line-height:1.4;min-height:44px}.hv2 .wka.on{background:#EAF6EE}.hv2 .wka.s{background:none;padding:4px 2px;min-height:0;font-size:13px;font-weight:600;color:var(--sub2)}',
      '.hv2 .wkd button{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:56px;justify-content:center;border-radius:12px;font-size:13px;color:var(--sub2);text-align:center}',
      '.hv2 .wkd button b{font-size:15px;color:var(--ink)}',
      '.hv2 .wkd button i{width:5px;height:5px;border-radius:50%;background:transparent}',
      '.hv2 .wkd button i.y{background:var(--blue)}',
      '.hv2 .wkd button.on{background:var(--ink);color:#C9CED6}',
      '.hv2 .wkd button.on b{color:#fff}',
      '.hv2 .wkd button small{font-size:12px;font-weight:800;color:var(--blue);line-height:1}',
      '.hv2 .wkd button.on small{color:#9EC5FF}',
      '.hv2 .wkp{font-size:14px;line-height:1.55;color:var(--sub);margin:0 0 10px}',
      /* 🗺 판 X1132 — 이번 주 줄 밑 「그 동네 들를 분」. 줄 하나를 더 쓰므로 <b>작게 쓰지 않습니다</b>
         (판 X1071 글씨 15px 바닥) — 대신 위아래 여백을 줄여 키를 아낍니다. */
      '.hv2 .wknr{margin-top:-2px}',
      '.hv2 .wknr-b{border:0;background:transparent;padding:2px 0;font-family:inherit;font-size:15px;line-height:1.4;color:var(--blue);cursor:pointer;text-align:left}',
      '.hv2 .wknr-b b{font-weight:800}',
      '.hv2 .wknr-b i{font-style:normal;opacity:.7;margin-left:3px}',
      '.hv2 .wknr-b:hover{text-decoration:underline}',
      '.hv2 .wkp b{color:var(--ink)}',
      '.hv2 .wkp span{display:block;font-size:13px;color:var(--sub2)}',
      '.hv2 .tl{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:14px}',
      '.hv2 .tl .t{font-weight:800;color:var(--blue);width:66px;flex:none}',
      '.hv2 .tl .x{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .rtl{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:48px;margin-top:10px;padding:0 14px;border-radius:14px;background:var(--blue-l);color:var(--blue);font-size:14px;font-weight:700}',
      '.hv2 .row2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}',
      /* 영업 한 바퀴 */
      '.hv2 .sec{display:flex;justify-content:space-between;align-items:baseline;margin:20px 2px 0}',
      '.hv2 .sec b{font-size:17px;font-weight:800}',
      '.hv2 .sec small{font-size:13px;color:var(--sub2)}',
      '.hv2 .road2{display:grid;grid-template-columns:repeat(6,1fr);background:#fff;border-radius:18px;padding:6px;margin-top:8px}',
      '.hv2 .road2 button{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:56px;border-radius:12px;text-align:center;position:relative}',
      '.hv2 .road2 b{font-size:17px;font-weight:800}',
      '.hv2 .road2 span{font-size:13px;color:var(--sub2);white-space:nowrap}',
      '.hv2 .road2 button.hot b{color:var(--blue)}',
      '.hv2 .road2 button.hot::after{content:"";position:absolute;top:7px;right:9px;width:6px;height:6px;border-radius:50%;background:#F04452}',
      /* 🌙 · ☰ */
      '.hv2 .eve{display:flex;align-items:center;gap:12px;width:100%;background:#fff;border-radius:18px;padding:12px 16px;margin-top:12px;min-height:60px}',
      '.hv2 .eve .tx{flex:1;min-width:0}',
      '.hv2 .eve .t1{font-size:15px;font-weight:700}',
      '.hv2 .eve .t2{font-size:13px;color:var(--sub2)}',
      /* 📍 오늘 동선 카드 · 시트 (시안 4차 routeCard · openRoute) */
      '.hv2 .rtc{display:flex;align-items:center;gap:12px;width:100%;background:#fff;border-radius:var(--r);padding:14px 16px;margin-top:10px;min-height:72px;text-align:left}',
      '.hv2 .rtc .tile{background:var(--blue-l)}',
      '.hv2 .rtc .tx{flex:1;min-width:0}',
      '.hv2 .rtc .t1{font-size:16px;font-weight:700;line-height:1.35}',
      '.hv2 .rtc .t2{font-size:13px;color:var(--sub2);margin-top:2px}',
      '.hv2 .rtc .ar{color:#B0B8C1;font-size:18px}',
      '.hv2 .mapsvg{display:block;width:100%;height:auto;margin-top:12px}',
      '.hv2 .mapnote{font-size:13px;color:var(--sub3);margin:6px 2px 0}',
      /* ① 오늘 칸 동선 그림 (판 X584) */
      '.hv2 .rtw{background:#fff;border-radius:var(--r);margin-top:10px;overflow:hidden}',
      '.hv2 .rtw .rtc{margin-top:0;border-radius:0}',
      '.hv2 .rtmap{padding:0 14px 12px;cursor:pointer}',
      '.hv2 .rtmap .mapsvg{margin-top:0;border-radius:12px;background:#F7F9FC}',
      /* ④ 카톡 글 전체 보기 (판 X584) */
      '.hv2 .qmsg.open .tx{display:block;-webkit-line-clamp:unset;overflow:visible}',
      '.hv2 .qmsg .more{display:block;height:40px;margin-top:2px;padding:0;font-size:14px;font-weight:700;color:var(--blue);background:none}',
      /* ② 챙기는 중 — 갈래 · 완료 (판 X584) */
      '#hv2Sheet .jvp{display:flex;align-items:center;gap:10px;margin:8px 0 4px}',
      '#hv2Sheet .jvp .bar{flex:1;height:8px;border-radius:99px;background:var(--line);overflow:hidden}#hv2Sheet .jvp .bar i{display:block;height:100%;background:var(--green);border-radius:99px}',
      '#hv2Sheet .jvp span{font-size:14px;font-weight:700;color:var(--sub)}',
      '#hv2Sheet .jvg{background:#fff;border-radius:16px;margin-top:10px;overflow:hidden}',
      '#hv2Sheet .jvg-h{display:block;padding:12px 16px 4px;font-size:16px;font-weight:800}',
      '#hv2Sheet .jvg-h small{display:block;margin-top:2px;font-size:13px;font-weight:600;color:var(--sub2)}',
      /* 🎯 판 X599 — 같은 줄(.jvr)을 <b>홈 카드 안(.mis-it)에서도</b> 씁니다. 옷을 베껴 두면
         한쪽만 늙습니다 (5번) — 고르개에 자리만 보탰습니다. 색·크기는 한 톨도 안 바꿨습니다. */
      '#hv2Sheet .jvr,.hv2 .mis-it .jvr{padding:10px 16px 12px}#hv2Sheet .jvr+.jvr,.hv2 .mis-it .jvr+.jvr{border-top:1px solid var(--line2)}',
      '#hv2Sheet .jvr-n,.hv2 .mis-it .jvr-n{display:block;width:100%;text-align:left;font-size:16px;font-weight:700;color:var(--ink);background:none;padding:0}',
      '#hv2Sheet .jvr-n small,.hv2 .mis-it .jvr-n small{display:block;font-size:13px;font-weight:500;color:var(--sub2);margin-top:2px;line-height:1.4}',
      '#hv2Sheet .jvr-b,.hv2 .mis-it .jvr-b{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}',
      '#hv2Sheet .jvr-b button,.hv2 .mis-it .jvr-b button{height:38px;padding:0 12px;border-radius:10px;font-size:14px;font-weight:700;background:var(--line2);color:var(--ink)}',
      '#hv2Sheet .jvr-b button.y,.hv2 .mis-it .jvr-b button.y{background:var(--green);color:#fff}#hv2Sheet .jvr-b button.p,.hv2 .mis-it .jvr-b button.p{background:var(--blue);color:#fff}',
      '#hv2Sheet .jvmore,.hv2 .mis-it .jvmore{display:block;width:100%;height:44px;font-size:14px;font-weight:700;color:var(--blue);background:none;border-top:1px solid var(--line2)}',
      /* 🎯 오늘 할 일 줄 묶음 — 미션 줄 바로 밑에 한 칸 들여 세웁니다 */
      '.hv2 .mis-it{margin:0 0 12px 52px;border:1px solid var(--line2);border-radius:14px;background:#fff;overflow:hidden}',
      '.hv2 .mis-it .jvr{padding:10px 12px 12px}',
      '.hv2 .mis-n{flex:none;margin-left:auto;padding:3px 9px;border-radius:999px;background:var(--blue-l);color:var(--blue);font-size:13px;font-weight:800}',
      '#hv2Sheet .jvdone{font-size:13px;color:var(--sub2);margin:8px 4px 0}',
      /* ⑤ 일정 넣기 — 무엇 여섯 갈래 · 새 고객 (판 X584) */
      '#hv2Sheet .whatr{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}',
      '#hv2Sheet .whatr button{height:44px;border-radius:12px;background:#fff;border:1px solid var(--line);font-size:14px;font-weight:700;color:var(--ink)}',
      '#hv2Sheet .whatr button.on{background:var(--blue);border-color:var(--blue);color:#fff}',
      '#hv2Sheet .sch-add{display:block;width:100%;height:44px;margin-top:6px;border-radius:12px;border:1px dashed #B5C7F2;background:#fff;font-size:14px;font-weight:700;color:var(--blue)}',
      '.hv2 .tile.no{background:var(--blue);color:#fff;font-weight:800;font-size:16px}',
      '.hv2 .tile.w{background:var(--warn-l)}',
      /* 📅 일정 넣기 시트 */
      '#hv2Sheet .seg2{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#E5E8EB;border-radius:14px;padding:4px;margin-top:10px}',
      '#hv2Sheet .seg2 button{height:44px;border-radius:11px;font-size:15px;font-weight:700;color:var(--sub);text-align:center}',
      '#hv2Sheet .seg2 button.on{background:#fff;color:var(--ink)}',
      '#hv2Sheet .chipr{display:flex;gap:6px;flex-wrap:wrap}',
      '#hv2Sheet .jvw{flex:none;min-width:58px;height:28px;padding:0 8px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;background:var(--line2);color:var(--sub2)}',
      '#hv2Sheet .jvw.on{background:var(--warn-l);color:var(--warn)}',
      '#hv2Sheet .jvw.late{background:#FFEBEE;color:#F04452}',   /* 📜 판 X997 — 증권 7일 넘김 */
      '#hv2Sheet .jvgap{background:#FFF0F1;border:1.5px solid #FFC9CE;border-radius:16px;padding:12px 4px 8px;margin:12px 0 4px}',
      '#hv2Sheet .jvgap>b{display:block;padding:0 12px;font-size:16px;font-weight:800;color:#D22030}',
      '#hv2Sheet .jvgap>p{margin:4px 12px 6px;font-size:14px;color:var(--sub);line-height:1.55}',
      '#hv2Sheet .jvgap>.btn{margin:4px 12px 4px;width:calc(100% - 24px)}',
      '#hv2Sheet .jvgap.w{background:#F2F4F6;border-color:#E5E8EB}',
      '#hv2Sheet .gpk{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:2px 12px 8px}#hv2Sheet .gpk small{font-size:13px;font-weight:700;color:var(--sub2);margin-right:2px}',
      '#hv2Sheet .gpk button{padding:7px 12px;border-radius:999px;background:#fff;font-size:14px;font-weight:800;color:#D22030;box-shadow:inset 0 0 0 1.5px #FFC9CE}',
      /* 빈칸 줄은 챙기는 중 줄(.jvr · .jvr-n · .jvw)과 <b>다른 이름의 옷</b>(꼴은 같음) — 챙기는 중 줄을 세는 자(check-onedo [2])에 안 섞이게 */
      '#hv2Sheet .gpr{padding:10px 16px 12px}#hv2Sheet .gpr+.gpr{border-top:1px solid var(--line2)}',
      '#hv2Sheet .gpr-n{display:block;width:100%;text-align:left;font-size:16px;font-weight:700;color:var(--ink);background:none;padding:0}',
      '#hv2Sheet .gpr-n small{display:block;font-size:13px;font-weight:500;color:var(--sub2);margin-top:2px;line-height:1.4}',
      '#hv2Sheet .gpw{min-width:58px;height:28px;padding:0 8px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;background:var(--warn-l);color:var(--warn)}',
      '#hv2Sheet .jvgap.w>b{color:var(--sub)}',
      '#hv2Sheet .jvnote{background:#fff;border-radius:16px;padding:12px 14px;margin-top:12px;font-size:14px;color:var(--sub);line-height:1.6}',
      '#hv2Sheet .chipr button,#hv2Sheet .chipr .pick{position:relative;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:64px;height:52px;padding:0 12px;border-radius:14px;background:#fff;font-size:15px;font-weight:700;color:var(--ink);text-align:center;overflow:hidden}',
      '#hv2Sheet .chipr small{font-size:12px;font-weight:600;color:var(--sub2)}',
      '#hv2Sheet .chipr button.on{background:var(--ink);color:#fff}',
      '#hv2Sheet .chipr button.on small{color:#D1D6DB}',
      '#hv2Sheet .chipr .pick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;font-size:16px}',
      '#hv2Sheet .sch-in{display:block;width:100%;height:52px;border:0;border-radius:14px;background:#fff;padding:0 14px;font:inherit;font-size:16px;color:var(--ink)}',
      '#hv2Sheet .sch-ok{display:flex;flex-direction:column;gap:4px;background:var(--green-l);border-radius:16px;padding:16px;margin-top:10px}',
      '#hv2Sheet .sch-ok b{color:var(--green);font-size:17px}',
      '#hv2Sheet a.btn{text-decoration:none}',
      /* 판 X514 — 화법 · 상품전략 · 공부 시트 (시안 .seg · .say · .card · .mini 그대로) */
      '#hv2Sheet .tseg{display:flex;gap:6px;overflow-x:auto;margin:12px -20px 6px;padding:0 20px;scrollbar-width:none}',
      '#hv2Sheet .tseg::-webkit-scrollbar{display:none}',
      '#hv2Sheet .tseg button{flex:none;height:40px;padding:0 14px;border-radius:20px;background:#fff;font-size:15px;font-weight:700;color:var(--sub);white-space:nowrap}',
      '#hv2Sheet .tseg button.on{background:var(--ink);color:#fff}',
      '#hv2Sheet .say .q{font-size:14px;font-weight:800;color:var(--warn);margin-bottom:4px;white-space:normal}',
      '#hv2Sheet .say .tp{font-size:13px;color:var(--sub2);line-height:1.5;margin-top:8px;white-space:normal}',
      '#hv2Sheet .say .cp{display:block;margin:8px 0 0 auto;height:40px;padding:0 14px;border-radius:10px;background:var(--blue-l);color:var(--blue);font-size:14px;font-weight:700}',
      '#hv2Sheet .pcard{background:#fff;border-radius:20px;padding:16px;margin-top:10px}',
      '#hv2Sheet .who2{font-size:14px;color:var(--sub2);font-weight:600}',
      '#hv2Sheet .rprod{background:#fff;border-radius:16px;padding:14px 16px;margin-top:10px;font-size:15px;font-weight:600;line-height:1.7}',
      '#hv2Sheet .rprod small{display:block;font-size:13px;font-weight:500;color:var(--sub3);margin-top:4px}',
      '#hv2Sheet .pcard .ph{display:flex;justify-content:space-between;align-items:baseline;gap:8px}',
      '#hv2Sheet .pcard .ph b{font-size:17px;font-weight:800}',
      '#hv2Sheet .pcard .ph span{font-size:13px;color:var(--blue);font-weight:700;flex:none}',
      '#hv2Sheet .pcard .hk{font-size:14px;color:var(--sub);line-height:1.5;margin:6px 0}',
      '#hv2Sheet .pcard .p1{font-size:13px;color:var(--sub2);margin-bottom:6px}',
      '#hv2Sheet .pcard .mini{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;border-top:1px solid var(--line2);text-align:left}',
      '#hv2Sheet .pcard .mini .av{width:34px;height:34px;border-radius:50%;background:var(--blue-l);color:var(--blue);display:grid;place-items:center;font-weight:800;flex:none}',
      '#hv2Sheet .pcard .mini .tx{flex:1;min-width:0;display:flex;flex-direction:column}',
      '#hv2Sheet .pcard .mini .tx b{font-size:15px;font-weight:700}',
      '#hv2Sheet .pcard .mini .tx small{font-size:13px;color:var(--sub2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#hv2Sheet .pcard .mini .go{font-size:14px;color:var(--blue);font-weight:700;flex:none}',
      '#hv2Sheet .pcard .door{display:block;width:100%;height:44px;margin-top:8px;border-radius:12px;background:var(--line2);font-size:15px;font-weight:700;color:var(--ink);text-align:center}',
      '#hv2Sheet .scard{background:#fff;border-radius:20px;padding:16px 18px;margin-top:12px}',
      '#hv2Sheet .scard .k{font-size:13px;color:var(--sub2);font-weight:600}',
      '#hv2Sheet .scard .n{font-size:18px;font-weight:800;margin:4px 0 6px;line-height:1.4}',
      '#hv2Sheet .scard .d{font-size:14px;color:var(--sub);line-height:1.55;margin-top:4px}',
      '#hv2Sheet .numin{display:flex;align-items:center;gap:8px;background:#fff;border-radius:14px;height:58px;padding:0 16px}',
      '#hv2Sheet .numin input{flex:1;min-width:0;border:0;background:none;font:inherit;font-size:22px;font-weight:800;color:var(--ink);outline:none}',
      '#hv2Sheet .numin span{font-size:16px;font-weight:700;color:var(--sub2)}',
      '#hv2Sheet h2 small{font-size:13px;color:var(--sub2);font-weight:600;margin-left:4px}',
      '.hv2 .tile{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-size:22px;background:var(--line2);flex:none}',
      /* 🗂 판 X658 — 접힌 줄(fold) · 누르면 그 칸이 아래로 펴짐 */
      '.hv2 .hv2-f{background:#fff;border-radius:18px;margin-top:10px;overflow:hidden}',
      '.hv2 .hv2-fh{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:8px 16px;background:none;border:0;text-align:left;color:inherit;font:inherit;cursor:pointer}',
      '.hv2 .hv2-fh .ic{font-size:22px;flex:none}',
      '.hv2 .hv2-fh .tx{flex:1;min-width:0}',
      '.hv2 .hv2-fh .tx b{display:block;font-size:15px;font-weight:800}',
      '.hv2 .hv2-fh .tx small{display:block;font-size:15px;color:var(--sub2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}',
      /* 판 X819 — 「펼치기 ▾」 를 <b>눌러지게 보이는 단추</b>로(작은 ▾ 하나라 누르는 자리인 줄 몰랐음) · 줄 전체도 그대로 눌림 */
      '.hv2 .hv2-fh .ar{flex:none;display:inline-flex;align-items:center;height:36px;padding:0 14px;border-radius:18px;background:var(--blue-l);color:var(--blue);font-size:15px;font-weight:800;white-space:nowrap}',
      '.hv2 .hv2-f.on .hv2-fh .ar{background:var(--line2);color:var(--sub2)}',
      '.hv2 .hv2-f:not(.on)>.hv2-fb{display:none}',
      '.hv2 .hv2-fb{padding:0 8px 10px;border-top:1px solid var(--line2)}',
      '.hv2 .hv2-fb>.sec:first-child{display:none}',
      '.hv2 .hv2-fb>*:first-child,.hv2 .hv2-fb>.sec:first-child+*{margin-top:8px}',
      '.hv2 .rtpk{margin-top:10px;padding:0 6px 4px}',
      '.hv2 .rt5{padding:0;margin-top:8px}',
      '.hv2 .rt5 .li{padding:10px 8px}',
      '.hv2 .rt5 .tile.no{background:#1A56DB;color:#fff;font-size:16px;font-weight:800;width:36px;height:36px;border-radius:18px}',
      '.hv2 .rtpk-q,#hv2Sheet .rtpk-q{font-size:15px;font-weight:800;margin:4px 0 8px}',
      '.hv2 .rtpk-q small,#hv2Sheet .rtpk-q small{font-size:13px;font-weight:600;color:var(--sub2);margin-left:4px}',
      '.hv2 .rtpk-r,#hv2Sheet .rtpk-r{display:flex;flex-wrap:wrap;gap:8px}',
      '.hv2 .rtpk-r button,#hv2Sheet .rtpk-r button{min-height:44px;padding:0 14px;border-radius:22px;border:1.5px solid var(--line2);background:#fff;font-size:15px;font-weight:700;color:inherit}',
      '.hv2 .rtpk-r button.on,#hv2Sheet .rtpk-r button.on{background:#1A56DB;border-color:#1A56DB;color:#fff}',
      '.hv2 .mm{display:flex;align-items:center;gap:10px;width:100%;background:#fff;border-radius:18px;padding:0 16px;min-height:56px;margin-top:12px}',
      '.hv2 .mm span:first-child{flex:1;font-size:15px;font-weight:800}',
      '.hv2 .mm small{font-size:13px;color:var(--sub2)}',
      '.hv2 .mm .ar,.hv2 .mmg .ar{transition:transform .2s}',
      '.hv2 .mmb{margin-top:6px}',
      '.hv2 .mmg{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:0 6px}',
      '.hv2 .mmg b{flex:1;font-size:15px}',
      '.hv2 .mmg small{font-size:13px;color:var(--sub2)}',
      '.hv2 .mmg.on .ar{transform:rotate(90deg)}',
      '.hv2 .list{background:#fff;border-radius:var(--r);padding:6px 0}',
      '.hv2 .li{display:flex;align-items:center;gap:12px;padding:12px 20px;min-height:56px;width:100%}',
      '.hv2 .li+.li{border-top:1px solid var(--line2)}',
      '.hv2 .li .tx{flex:1;min-width:0}',
      '.hv2 .li .t1{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .li .t2{font-size:13px;color:var(--sub2);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.hv2 .li .e{font-size:20px;width:28px;text-align:center;flex:none}',
      /* 시트 — 아래에서 올라오는 판 */
      '#hv2Dim{position:fixed;inset:0;background:rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity .2s;z-index:9990}',
      '#hv2Dim.on{opacity:1;pointer-events:auto}',
      '#hv2Sheet{position:fixed;left:0;right:0;bottom:0;margin:0 auto;max-width:560px;background:#F2F4F6;border-radius:24px 24px 0 0;max-height:88vh;overflow-y:auto;' +
        'transform:translateY(102%);transition:transform .28s cubic-bezier(.2,.8,.2,1);z-index:9991;padding:10px 20px calc(24px + env(safe-area-inset-bottom,0px))}',
      '#hv2Sheet.on{transform:none}',
      '#hv2Sheet .grab{width:40px;height:5px;border-radius:3px;background:#D1D6DB;margin:0 auto 12px}',
      '#hv2Sheet h1{font-size:22px;font-weight:800;letter-spacing:-.4px;line-height:1.3;margin:6px 0 4px}',
      '#hv2Sheet .sub{font-size:14px;color:var(--sub2);font-weight:600}',
      '#hv2Sheet .say{background:#fff;border-radius:16px;padding:16px 18px;font-size:16px;line-height:1.6;white-space:pre-line;margin-top:10px}',
      '#hv2Sheet .hint{font-size:13px;color:var(--blue);background:var(--blue-l);border-radius:10px;padding:8px 10px;margin-top:10px}',
      '#hv2Sheet .btn{margin-top:8px}',
      '#hv2Sheet h2{font-size:16px;font-weight:800;margin:18px 2px 8px}',
      '#hv2Sheet .nwh{margin-top:12px;background:#ECFDF3;border-radius:14px;padding:12px 14px;font-size:15px;line-height:1.5;color:#05603A}',
      '#hv2Sheet .nwh div+div{margin-top:6px}',
      '#hv2Sheet .nwh b{display:block;font-size:13px;color:#027A48;margin-bottom:1px}',
      /* 🔠 판 X1071 — 사장님 말씀 (2026-12-19) 「작은 글씨 키우기」 — 오늘 화면에 실제로 보이던 13px 안팎 글씨(46곳 · 21가지)의 바닥을 15px 로.
         ★ 자리마다 흩어진 옛 크기는 그대로 두고 <b>바닥 한 곳</b>에서 올립니다(#hv2 가 앞서 덮음) — 다음에 글씨가 또 작아지면 이 줄 하나만 봄(5번).
         ★ 재는 자는 check-bigtext — 오늘 화면(폰 · 넓은 화면)에 보이는 글씨 중 15px 아래가 0 인가 */
      '#hv2 .stm-h span,#hv2 .stm .stm-r.stm1 em,#hv2 .stm .stm-r.stm1 small,#hv2 .stm .stm-r.stm1 b i,#hv2 .stm-r em,#hv2 .stm-r small,#hv2 .stm-r b i,' +
        '#hv2 .c6f-s,#hv2 .c6f-p,#hv2 .c6x-t small,#hv2 .c6x-l,#hv2 .qhd span,#hv2 .qwhere,#hv2 .qwhere button,#hv2 .qdoor small,#hv2 .qdoor small button,#hv2 .qsit .k,#hv2 .qsit button,' +
        '#hv2 .tlx-r button small,#hv2 .tlx-m button small,#hv2 .tlx-e,#hv2 .jv-t small,#hv2 .jv-gap,#hv2 .qnews b,#hv2 .qnews i,#hv2 .qnews span,#hv2 .hv2-my small,' +
        '#hv2 .stm .act-r.act5 em,#hv2 .stm .act-r.act5 small,#hv2 .stm .act-r.act5 b,#hv2 .stm .act-r.act5 small.gl,#hv2 .stm-r small.mo b,#hv2 .pcbar span,#hv2 .pcbar span i,#hv2 .tlx-r button,#hv2 .qtop .av,#hv2 .c6x-b,#hv2 .qdoor,#hv2 .qdoor b,#hv2 .qnv button,#hv2 .qsit .no{font-size:15px!important}',
      /* 글씨가 커져 좁은 칸이 터지지 않게 — 단계 칸 「/ 목표 10」 은 한 줄 · 600클럽 머리 제목이 안 잘리게 · 일정 칩은 조금 좁게 */
      '#hv2 .stm .stm-r.stm1 em{letter-spacing:-.4px;line-height:1.25}#hv2 .stm .stm-r.stm1 small,#hv2 .stm .stm-r.stm1 b i{letter-spacing:-.4px;line-height:1.25;white-space:nowrap}#hv2 .stm .stm-r.stm1 button{padding-left:0;padding-right:0}',
      '#hv2 .cms.c6f .mis-r.cms-b{gap:8px}#hv2 .cms.c6f .cms-b .mis-c{width:38px;height:38px;flex:none}#hv2 .c6f-p{padding:2px 7px;letter-spacing:-.3px}#hv2 .cms.c6f .mis-t b{letter-spacing:-.4px}',
      '#hv2 .tlx-r button{padding:6px 9px}#hv2 .tlx-m button{width:56px}'
    ];
    var st = d.createElement('style'); st.id = 'hmV2Css'; st.textContent = C.join('\n');
    d.head.appendChild(st);
  }

  /* ── 인사 줄 단추 (옛 홈 · index.html hmTossGreet 가 부릅니다) ───────────── */
  function chip() {
    if (!ALLOWED) return '';
    try { chipCss(); } catch (e) {}
    return on()
      ? '<button type="button" class="hm-v2-chip" onclick="homeV2Use(false)" title="예전 오늘 화면으로 돌아갑니다">↩ 예전 화면</button>'
      : '<button type="button" class="hm-v2-chip" onclick="homeV2Use(true)" title="시안 디자인의 새 오늘 화면 — 언제든 예전 화면으로 돌아갈 수 있습니다">✨ 새 화면</button>';
  }
  function chipCss() {
    var d = g.document;
    if (d.getElementById('hmV2ChipCss')) return;
    var st = d.createElement('style'); st.id = 'hmV2ChipCss';
    /* ⚠ 옛 홈 안이라 <b>목업 색표(ui.css 토큰)만</b> 씁니다 — #3182F6 을 썼다가 「목업에 없는 색 · 대비 3.7」 로 CI 셋이 잡았습니다 */
    st.textContent = '.hm-v2-chip{float:right;appearance:none;border:1px solid var(--t-line);background:var(--t-card);border-radius:999px;padding:4px 10px;min-height:30px;' +
      'font-family:inherit;font-size:13px;font-weight:800;color:var(--t-ink);cursor:pointer;letter-spacing:-.02em;margin-top:2px}';
    d.head.appendChild(st);
  }
  function use(v) {
    set(!!v); OLD = false;
    try { if (typeof g.toast === 'function') g.toast(v ? '✨ 새 오늘 화면입니다 — 맨 위 「↩ 예전 화면」 으로 언제든 돌아갑니다' : '↩ 예전 오늘 화면으로 돌아왔습니다'); } catch (e) {}
    try { if (typeof g.go === 'function') g.go('home'); } catch (e2) {}
  }

  /* ── 칸마다 — 라이브 함수에 묻기만 합니다 ─────────────────────────────── */
  function who() { return T(function () { return g.hwhoFor(); }, ''); }
  function hidden() { return T(function () { return !!g.hmNmHidden(); }, false); }
  function nameOf(x) {
    var n = T(function () { return g.hmFullNm(x.t); }, x && x.t) || '고객';
    n = String(n).replace(/님$/, '');
    if (hidden()) n = n.charAt(0) + '○○';
    return n;
  }
  function dayLabel() {
    var d = new Date(); return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + '일월화수목금토'.charAt(d.getDay()) + '요일';
  }
  /* 🗜 짧게 보기가 켜졌나 — <b>묻는 곳은 본체의 hmShortOn 하나</b>입니다 (5번).
     여기서 또 담으면 단추와 화면이 다른 답을 하게 됩니다. */
  function shortOn() { return T(function () { return g.hmShortOn(); }, false) === true; }
  /* <b>무엇을 접었는지 이름으로</b> 적습니다 (1번) — 조용히 사라지면 「어디 갔지」 하십니다.
     ★ 이 줄은 <b>이 화면이 실제로 접은 것</b>만 적습니다. 옛 홈의 안내 줄을 그대로
       쓰면 또 거짓말이 됩니다(그 줄은 옛 홈이 접는 것을 적습니다).                */
  function shortNote() {
    /* 🗜 판 X1207 — <b>적는 이름을 접는 표(LAY_C · layGet)에서 가져옵니다</b> (5번).
       예전에는 아홉을 글로 박아 두어 두 가지를 거짓말을 했습니다 (1번) —
       ① 꺼 둔 칸(오늘 꾸미기에서 off)까지 「접었다」 고 적었고, ② 켜 둔 📆 이번 주는 접지도 않고 적었습니다.
       이제 <b>진짜 접은 것만</b> 섬니다 — 항상 접는 둘(팀 명단 · 어제 돌아보기) · 사장님 차례에 서 있는 칸 · 켜 둔 이번 주. */
    return '<div class="hv2-sn">🗜 <b>짧게</b> — 접은 것: ' + shortFolded().join(' · ')
         + ' · <b>「🗜 다 보기」</b> 로 돌아와요</div>';
  }
  /* 🗜 판 X1207 — <b>짧게가 진짜로 접은 칸의 이름</b>. 안내 줄도 점검도 <b>여기 하나</b>를 봅니다 (5번).
     항상 접는 둘(팀 명단 whoHtml · 어제 돌아보기 yrvHtml) + 사장님 차례(layGet 의 L·R)에 서 있는 칸
     + 켜 두셨던 📆 이번 주. 꺼 둔 칸(off)은 원래 화면에 없었으니 접을 것도 없습니다 (1번).
     이름 안의 가운뙙점은 지웁니다 — 가운뙙점으로 잉는 줄에 들어가면 칸 수가 다르게 읽힙니다. */
  function shortFolded() {
    var o = T(layGet, null) || {}, nm = ['팀 명단', '어제 돌아보기'];
    [].concat(o.L || [], o.R || []).forEach(function (k) {
      if (k !== 'mis' && LAY_C[k]) nm.push(String(LAY_C[k][1]).replace(/\s*·\s*/g, ' '));
    });
    if (TL_WK) nm.push('이번 주');
    return nm;
  }
  /* 🔎 <b>큰 글씨</b> (판 X597) — 사장님 말씀 「50대가 봐도 할 수 있을 정도로」.
     ★ 켜고 끄는 <b>자리는 여기 하나</b>입니다 — 크기를 정하는 옷은 <code>css()</code> 의
       <code>body.hv2-big</code> 한 겹에만 있고, 그 겹이 하는 일은 거기 적혀 있습니다.
     ★ 이 기기에만 담습니다(보기 취향) — 서버로 안 올립니다 (3번 · 7번).
     ★ 다시 열어도 켜진 채여야 해 <code>paint()</code> 첫 줄에서 <code>bigApply()</code> 를
       부릅니다 — 「켜 두었는데 새로 열면 꺼져 있다」 가 되지 않게.                */
  var BIG_KEY = 'apex_hv2_big_v1';
  function bigOn() { return T(function () { return g.localStorage.getItem(BIG_KEY); }, null) === '1'; }
  function bigSet(v) {
    try { if (v) g.localStorage.setItem(BIG_KEY, '1'); else g.localStorage.removeItem(BIG_KEY); } catch (e) {}
    bigApply();
  }
  function bigApply() {
    try { g.document.body.classList.toggle('hv2-big', bigOn()); } catch (e) {}
  }
  /* 🙈 <b>위 띠가 이미 세우는 단추를 여기서 또 세우지 않습니다</b> (판 X598 · 5번).
     재어 보니 「🙈 이름 가리기」 가 <b>글자 하나 안 다르게 69px 차이로 둘</b>이었습니다 —
     위 띠 y44(<code>#hmNmBtn</code>)와 이 줄 y113. 50대 팀원이 보면 어느 것이 참인지
     알 수 없고, 둘 중 하나만 눌러 보고 「안 된다」 고 하실 자리입니다 (1번).
     ★ <b>묻는 곳은 HM_NM_TABS 하나</b>입니다 — 위 띠가 어느 화면에 그 단추를 세우는지
       아는 곳이 거기 하나라, 여기서 다시 세지 않고 그것을 봅니다 (5번).
     ★ <b>길을 없앤 것이 아닙니다</b> — 위 띠가 안 세우는 화면에서는 여기서 세웁니다.
       사장님이 2026-11-09 (판 X399) 에 「맨 위 띠」 에 두라 하신 그 단추가 임자입니다 (6번). */
  function nmUp() {
    return T(function () { return !!(g.HM_NM_TABS && g.HM_NM_TABS[g.currentTab()]); }, false);
  }
  function topHtml() {
    return '<div class="top"><span class="day">' + E(dayLabel()) + '</span><div class="r">' +
      (nmUp() ? '' : '<button type="button" class="nmbtn" onclick="HOME_V2.nm()">' + (hidden() ? '👁 이름 보기' : '🙈 이름 가리기') + '</button>') +
      (viewUp() ? '' : '<button type="button" class="nmbtn" onclick="HOME_V2.view()">👁 보기</button>') + '</div></div>';
  }
  /* 👁 판 X1004 — <b>보기 시트</b> (사장님 말씀 2026-12-17 「메뉴가 오늘에서 너무 복잡해」 · 목각 docs/mokgak/오늘_메뉴정리.html ①).
     맨 위 띠 · 날짜 줄에 흩어져 있던 「이 폰에서 어떻게 볼지」 단추 넷(🗜 짧게 · 🔎 글씨 크게 · 🖼 오늘 뉴스 · ↩ 예전 화면)을 한 시트로 모읍니다.
     ★ 지우지 않고 옮겼습니다 — 누르면 하는 일은 예전 그 함수 그대로(hmShortToggle · bigSet · hmNw1Open · use) (6번).
     ★ 🙈 이름 가리기는 <b>맨 위 띠에 그대로</b> — 고객 앞에서 한 번에 (판 X399). 띠가 안 세우는 판이면 날짜 줄(nmUp).
     ★ 띠에 「👁 보기」 가 서 있으면(index.html hmViewBtnSync) 날짜 줄에는 또 안 세웁니다 — 같은 단추 둘(판 X598 에서 데인 자리 · 5번). */
  function viewUp() { return T(function () { return !!g.hmViewOn(); }, false); }
  function viewSheet() {
    var sh = shortOn(), bg = bigOn();
    var row = function (e, t, sub, js) {
      return '<button type="button" class="li" onclick="' + js + '"><span class="e">' + e + '</span><div class="tx"><div class="t1">' + t + '</div><div class="t2">' + sub + '</div></div><span class="ar">›</span></button>';
    };
    sheet('<h1>👁 보기</h1><div class="sub">이 폰에서만 바뀌어요 · 다시 누르면 돌아와요</div><div class="list" style="margin-top:12px">' +
      row('🗜', sh ? '다 보기' : '짧게 보기', sh ? '지금 짧게 보는 중 — 누르면 다 펴져요' : '오늘 할 일만 남기고 접어요', 'HOME_V2.close();hmShortToggle()') +
      row('🔎', bg ? '글씨 작게' : '글씨 크게', bg ? '지금 큰 글씨 — 누르면 원래대로' : '글씨 · 단추를 크게', 'HOME_V2.close();HOME_V2.big()') +
      (typeof g.hmNw1Open === 'function' ? row('🖼', '오늘 뉴스 한 장', '받아 둔 소식을 이미지 한 장으로', 'HOME_V2.close();hmNw1Open()') : '') +
      row('↩', '예전 화면', '예전 오늘 화면으로 — 언제든 다시 새 화면', 'HOME_V2.close();HOME_V2.use(false)') +
      '</div>');
  }
  /* 👥 팀원 화면 그대로 보기 — 시안 who-strip(동그라미 한 줄 · 목표 고리).
     누가 내 팀인지·오늘 몇 건인지는 hwhoList 한 곳, 고르는 것은 hwhoSet 한 곳(옛 고르개와 같은 자 · 5번).
     고리 = 그 분 이번 달 실적/목표(PF.rows · monthly_perf). 목표가 없으면 주황 고리(시안 그대로) — 지어내지 않습니다.
     🏷 판 X778 · 사장님 말씀 (2026-12-07) 「맨 위에 이름별로가 아니라, 팀별로 분류하고 볼수 있도록 보여줘 검색기능도 넣어주고」
     ★ 맨 앞 「나」 와 끝 「🏢 팀 전체」 는 그대로 — 그 사이를 <b>팀 칩</b>(우리 팀이 처음 · 전체 · 팀 모름)으로 고르고 <b>🔍 이름 찾기</b>로 좁힙니다.
     ★ 팀은 arTeamOf(GB) 한 곳. 못 읽었으면 「팀 모름」 — 지어내지 않습니다. 홈은 gbLoad 를 스스로 안 부르므로(7번) 「↻ 팀 읽기」 를 눌렀을 때만 hwhoReload.
     ★ 고른 팀·찾는 글은 이 화면 동안만(메모리) — 저장 없음. 찾는 글은 다시 그리지 않고 줄만 가립니다(쓰는 중 글자판이 안 닫히게). */
  var WHO = { q: '', t: null };
  function whoTeam(id) { return T(function () { return g.arTeamOf(id); }, '') || ''; }
  function whoTName(t) { return t ? (T(function () { return g.arTeamName(t); }, '') || '팀') : '팀 모름'; }
  function whoNorm(s) { return String(s || '').replace(/\s+/g, '').toLowerCase(); }
  /* 이 줄을 보일까 — 그릴 때와 글자 칠 때 <b>같은 자</b> (5번) */
  function whoShow(k, nm, sel) {
    var q = whoNorm(WHO.q);
    if (q) return whoNorm(nm).indexOf(q) >= 0;
    return sel === '*' || sel === k;
  }
  function whoSel(keys, myK) {
    if (WHO.t != null && (WHO.t === '*' || keys.indexOf(WHO.t) >= 0)) return WHO.t;
    return (keys.length > 1 && myK !== '-' && keys.indexOf(myK) >= 0) ? myK : '*';
  }
  function whoF() {
    var d = g.document, s = d && d.querySelector && d.querySelector('#hv2 .who-strip');
    if (!s || !s.querySelectorAll) return false;
    var sel = s.getAttribute('data-sel') || '*', hit = {}, n = 0;
    Array.prototype.forEach.call(s.querySelectorAll('[data-nm]'), function (e) {
      var k = e.getAttribute('data-k'), v = whoShow(k, e.getAttribute('data-nm'), sel);
      if (v) { hit[k] = 1; n++; e.removeAttribute('hidden'); } else e.setAttribute('hidden', '');
    });
    Array.prototype.forEach.call(s.querySelectorAll('.who-tl'), function (e) {
      if ((WHO.q || sel === '*') && hit[e.getAttribute('data-k')]) e.removeAttribute('hidden'); else e.setAttribute('hidden', '');
    });
    var z = s.querySelector('.who-0'); if (z) { if (WHO.q && !n) z.removeAttribute('hidden'); else z.setAttribute('hidden', ''); }
    /* 찾는 동안엔 팀 칩 불을 끔 — 팀을 넘어 찾고 있다는 표시 (그릴 때와 같은 자) */
    var tp = d.querySelector('#hv2 .whotop');
    if (tp && tp.querySelectorAll) Array.prototype.forEach.call(tp.querySelectorAll('button[data-t]'), function (b) {
      if (!WHO.q && b.getAttribute('data-t') === sel) b.classList.add('on'); else b.classList.remove('on');
    });
    return true;
  }
  function whoHtml() {
    if (!T(function () { return g.hwhoCan(); }, false)) return '';
    var L = T(function () { return g.hwhoList(); }, []) || [];
    if (L.length < 2) { var h0 = T(function () { return g.hwhoBarHtml(1); }, '');   /* 🗜 판 X1063 A — 고를 분이 없으면 한 줄 */ return h0 ? '<div class="whowrap">' + h0 + '</div>' : ''; }
    var cur = T(function () { return g.hwhoId(); }, ''), me = T(function () { return g.arMyId(); }, ''), all = T(function () { return g.hwhoIsAll(); }, false);
    var rows = T(function () { return g.PF.rows; }, []) || [], gp = {};
    rows.forEach(function (r) { if (r && r.owner_id) gp[r.owner_id] = { g: +r.goal_prem || 0, a: +r.act_prem || 0 }; });
    var C = 2 * Math.PI * 20;
    var ring = function (id, mid, on, lab, n, attr) {
      var q = gp[id], p = (q && q.g) ? Math.min(1, q.a / q.g) : 0;
      return '<button type="button" class="' + (on ? 'on' : '') + '"' + (attr || '') + ' onclick="hwhoSet(\'' + Q(id === me ? '' : id) + '\')"><div class="ring"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20" fill="none" stroke="' + ((q && q.g) ? '#E5E8EB' : '#FFD8BF') + '" stroke-width="3"/>' +
        ((q && q.g) ? '<circle cx="22" cy="22" r="20" fill="none" stroke="#1A56DB" stroke-width="3" stroke-dasharray="' + (C * p) + ' ' + C + '" transform="rotate(-90 22 22)" stroke-linecap="round"/>' : '') + '</svg><span>' + E(mid) + '</span></div>' +
        E(lab) + (n != null ? '<small>' + n + '</small>' : '') + '</button>';
    };
    /* 🏷 팀으로 묶기 — 나는 언제나 맨 앞 한 칸(묶음 밖), 나머지를 팀마다 (판 X778) */
    var meX = null, O = [], G = {}, keys = [], myK = whoTeam(me) || '-';
    L.forEach(function (x) { if (x.id === me) meX = x; else O.push(x); });
    O.forEach(function (x) { var k = whoTeam(x.id) || '-'; if (!G[k]) { G[k] = []; keys.push(k); } G[k].push(x); });
    keys.sort(function (a, b) {
      return ((b === myK) - (a === myK)) || ((a === '-') - (b === '-')) || whoTName(a === '-' ? '' : a).localeCompare(whoTName(b === '-' ? '' : b), 'ko');
    });
    var sel = whoSel(keys, myK);
    var noTeam = keys.length === 1 && keys[0] === '-' && O.length > 0;
    var canRead = noTeam && !T(function () { return g.GB && g.GB.loaded; }, false) && T(function () { return g.hwhoAllTeams(); }, false);
    var h = '';
    if (O.length >= 4 || keys.length > 1 || canRead) {
      h += '<div class="whotop">';
      if (O.length >= 4) h += '<input type="search" class="whoq" placeholder="🔍 이름 찾기" value="' + E(WHO.q) + '" oninput="HOME_V2.whoQ(this.value)" aria-label="팀원 이름 찾기">';
      if (keys.length > 1) {
        keys.forEach(function (k) {
          h += '<button type="button" class="' + (sel === k && !WHO.q ? 'on' : '') + '" data-t="' + E(k) + '" onclick="HOME_V2.whoT(\'' + Q(k) + '\')">' + (k === myK ? '⭐ ' : '') + E(whoTName(k === '-' ? '' : k)) + '<small>' + G[k].length + '</small></button>';
        });
        h += '<button type="button" class="' + (sel === '*' && !WHO.q ? 'on' : '') + '" data-t="*" onclick="HOME_V2.whoT(\'*\')">전체<small>' + O.length + '</small></button>';
      }
      if (canRead) h += '<button type="button" class="rd" onclick="hwhoReload()">↻ 팀 읽기</button>';
      h += '</div>';
    }
    h += '<div class="who-strip" data-sel="' + E(sel) + '">';
    if (meX) h += ring(meX.id, '나', (!cur || cur === me) && !all, '내 화면', meX.n);
    keys.forEach(function (k) {
      var vis = G[k].filter(function (x) { return whoShow(k, x.nm, sel); }).length;
      if (keys.length > 1) h += '<span class="who-tl" data-k="' + E(k) + '"' + (vis && (WHO.q || sel === '*') ? '' : ' hidden') + '>' + E(whoTName(k === '-' ? '' : k)) + '</span>';
      G[k].forEach(function (x) {
        h += ring(x.id, String(x.nm || '').charAt(0), cur === x.id, x.nm || '팀원', x.n,
          ' data-k="' + E(k) + '" data-nm="' + E(x.nm || '') + '"' + (whoShow(k, x.nm, sel) ? '' : ' hidden'));
      });
    });
    if (O.length >= 4) h += '<span class="who-0"' + (WHO.q && !O.some(function (x) { return whoShow(whoTeam(x.id) || '-', x.nm, sel); }) ? '' : ' hidden') + '>찾는 분이 없어요</span>';
    var A = T(function () { return g.HWHO_ALL; }, '');
    if (A) h += '<button type="button" class="' + (all ? 'on' : '') + '" onclick="hwhoSet(\'' + Q(A) + '\')"><div class="ring">🏢</div>팀 전체</button>';
    h += '</div>';
    /* 📊 시안 「팀」 탭 — 아래 탭 띠는 그대로 두라 하셔서 여기서 시트로 (team-v2.js · 판 X528) */
    /* 👥 판 X1073 — 단추 둘(📊 우리 팀 한눈에 · ☀️ 팀 아침 점검)을 「어제 돌아보기」 요약 한 줄로(AM_V2.sumHtml · 사장님 고름 「안 B」).
       누르면 아침 점검 시트 — 맨 위가 어제 팀 돌아보기 · 그 안에 📊 우리 팀 한눈에 단추(빼지 않음). am-v2 가 없을 때만 예전 단추 둘. */
    var tsum = (g.AM_V2 && typeof g.AM_V2.sumHtml === 'function') ? T(function () { return g.AM_V2.sumHtml(); }, '') : '';
    if (tsum) h += tsum;
    else {
      if (typeof g.teamV2Open === 'function') h += '<button type="button" class="tmall" onclick="teamV2Open()">📊 우리 팀 한눈에<span>›</span></button>';
      /* ☀️ 팀 아침 점검 · 지점장 체크리스트 (am-v2.js · 판 X589) */
      if (typeof g.amV2Open === 'function') h += '<button type="button" class="tmall" onclick="amV2Open()">☀️ 팀 아침 점검 · 지점장 체크리스트<span>›</span></button>';
    }
    if (cur && cur !== me) h += '<div class="whonote"><span>' + (all ? '🏢 팀 전체를 보고 있어요 — 내 것이 아니에요' : '👀 ' + E(T(function () { return g.hwhoName(cur); }, '팀원')) + '님 화면을 그대로 보고 있어요') + '</span><button type="button" onclick="hwhoMe()">← 내 화면</button></div>';
    return h;
  }
  function helloHtml(L) {
    var nm = T(function () { return g.OS.profile.name; }, '') || '설계사';
    var n = (L && L.list) ? L.list.length : 0;
    /* 🙋 나 — 시안 오른쪽 위 단추(openMe). 맨 위 줄은 폰 폭이 꽉 차 인사 줄 오른쪽에 (team-v2.js · 판 X528) */
    var meB = typeof g.meV2Open === 'function' ? '<button type="button" class="mebtn" onclick="meV2Open()" aria-label="나 — 알람 · 공지 · 설정">🙋</button>' : '';
    /* 🤖 자비스 — 시안 오른쪽 위 「자비스에게 말로 묻기」(openJarvis · 판 X530). 🙋 나 옆에 */
    var jvB = can('apexmap') ? '<button type="button" class="mebtn" onclick="HOME_V2.ai()" aria-label="자비스에게 묻기 · AI 도우미">🤖</button>' : '';
    /* 🧭 판 X1058 — A 「봤어요」 를 누른 날은 어제 돌아보기가 인사 줄 단추 하나(🤖 어제 nP ›) — 누르면 다시 펴짐(yrvOpen) */
    var yb = T(function () { if (!yrvSeen()) return ''; var gp = /class="jv-gap"/.test(part(jvHtml)); return '<button type="button" class="yrv-o yb" onclick="HOME_V2.yrvOpen()" title="' + E(yrvSum()) + '">🤖 어제' + (gp ? ' <b style="color:#F04452">⚠</b>' : '') + ' ›</button>'; }, '');
    return '<div class="hello"><span>' + E(nm) + '님, ' + (n ? '오늘 <b>' + n + '분</b> 남았어요' : '오늘 할 일 끝! 🎉') + '</span><span class="hb">' + yb + jvB + meB + '</span></div>';
  }
  /* 이번 달 목표 — monthly_perf(목표·실적, 만원) + 진행 중 예상(pexSum, 원 → 만원) */
  /* 🎯 판 X1063 C — 이번 달 목표 셈은 여기 한 곳(monHtml 카드 · 단계별 머리 칩이 같이 씀 · 5번) */
  function monData() {
    var mo = (new Date().getMonth() + 1) + '월', PF = g.PF || {};
    if (!PF.loaded) return { mo: mo, st: 'wait' };
    var r = PF.mine || {}, goal = +r.goal_prem || 0, act = +r.act_prem || 0;
    if (!goal) return { mo: mo, st: 'none', act: act };
    var exp = Math.round((T(function () { return g.pexSum().live.won; }, 0) || 0) / 10000);
    return { mo: mo, st: 'ok', goal: goal, act: act, exp: exp, gap: goal - act - exp };
  }
  /* 🎯 판 X1063 C — 목표는 단계별 머리 칩 한 곳(따로 서던 목표 카드는 오늘 꾸미기 「숨긴 칸」 으로 · 지우지 않음).
     못 읽었으면 「읽는 중」 · 없으면 「정하기」 — 0 을 「0만」 으로 안 적음 (1번) */
  function stmGoalHtml() {
    var M = monData(), t, c = '';
    if (M.st === 'wait') t = '목표 읽는 중';
    else if (M.st === 'none') { t = M.mo + ' 목표 정하기'; c = ' no'; }
    else { t = M.mo + ' ' + M.act + ' / ' + M.goal + '만'; c = (M.act >= M.goal || M.gap <= 0) ? ' ok' : ''; }
    return '<button type="button" class="stm-goal' + c + '" onclick="HOME_V2.goal()" title="' + (M.st === 'ok' ? (M.act >= M.goal ? '넘었어요' : M.gap > 0 ? '이대로면 ' + M.gap + '만 모자라요' : '예상대로면 넘어요') : '') + '">🎯 ' + t + ' ›</button>';
  }
  function monHtml() {
    var mo = (new Date().getMonth() + 1) + '월';
    var PF = g.PF || {};
    if (!PF.loaded) return '<button type="button" class="mon" onclick="HOME_V2.goal()"><div class="mt">' + mo + '</div><div class="mb"><div class="mn"><em class="n">목표를 읽는 중이에요</em></div><div class="mbar"></div></div><span class="ar">›</span></button>';
    var r = PF.mine || {}, goal = +r.goal_prem || 0, act = +r.act_prem || 0;
    var exp = Math.round((T(function () { return g.pexSum().live.won; }, 0) || 0) / 10000);
    if (!goal) return '<button type="button" class="mon" onclick="HOME_V2.goal()"><div class="mt">' + mo + '</div><div class="mb"><div class="mn"><em>목표가 아직 없어요</em> — 정하기</div><div class="mbar"></div></div><span class="ar">›</span></button>';
    var gap = goal - act - exp, top = Math.max(goal, act + exp) || 1;
    return '<button type="button" class="mon" onclick="HOME_V2.goal()"><div class="mt">' + mo + ' 목표</div><div class="mb"><div class="mn">' + act + ' / ' + goal + '만 · ' +
      (act >= goal ? '<em class="ok">넘었어요</em>' : gap > 0 ? '<em>이대로면 ' + gap + '만 모자라요</em>' : '<em class="ok">예상대로면 넘어요</em>') + '</div>' +
      '<div class="mbar"><i class="act" style="width:' + (act / top * 100) + '%"></i><i class="exp" style="width:' + (exp / top * 100) + '%"></i><span class="gl" style="left:' + Math.min(99.5, goal / top * 100) + '%"></span></div></div><span class="ar">›</span></button>';
  }
  /* 다섯 걸음 — 시안 그대로 영업 넷(연락 · 만남 · 정리 · 관리) + 📣 나를 알리기.
     영업 넷은 라이브 HM_WAY 와 같은 자(hmWayCall/Meet/Tidy/Care), 알리기는 아침 미션 ⑤
     「오늘 올릴 SNS 캐러셀」 체크(체크판 day · d10)와 같은 자입니다 — 새로 세지 않습니다(5번). */
  /* 🎯 오늘의 미션 (판 X557 · 사장님 말씀 2026-11-25 「오늘 해야 될 미션을 딱 보여주고 그 미션을 해결해나가는게 오늘이야」 → 「제안대로 세워」).
     흩어져 있던 셋(옛 홈 아침 미션 여섯 · 실행 체크판 열하나 · 다섯 걸음)에서 하루에 꼭 끝낼 다섯을 골라 맨 위 한 판.
     ★ 새로 세지 않습니다 — 끝났나는 <b>실행 체크판(hmMsCk · 지점장 화면의 그 근거)</b>과 <b>오늘 약속 카드(hmSteps · hmIsDone · hmQdone)</b> 그대로.
       칸 이름 · 설명 · 가는 곳은 체크판 표(CK_ITEMS.day) 한 곳에서 읽습니다(여기 또 적지 않음).
     ★ 「✓ 했어요」 = 아침 미션 · 📣 알리기 걸음이 쓰던 hmMsDid(ck) · 「되돌리기」 = hmMsUndo — 새 저장 코드 없음.
     ★ 약속 미션은 오늘 약속 카드를 다 챙기면(🤝 만났어요 · 이분 끝) 저절로 끝 · 약속이 없는 날은 「오늘 약속 없음」 으로 끝난 셈. */
  var MIS = [
    { e: '📞', t: '고객관리 시작', ck: ['d4', 'd5'], rail: 1, j: 'call' },   /* 판 X708 — 「전화 · 카톡」 + 지금 이분 = 한 단추 */
    { e: '🤝', t: '오늘 약속', appt: 1, j: 'appt' },
    { e: '✍️', t: '통화 결과 · 만난 분 기록', ck: ['d6', 'd8'], j: 'rec' },
    { e: '🩺', t: '내일 상담 자료 준비', ck: ['d9'], j: 'prep' },
    { e: '📣', t: 'SNS 올리기', ck: ['d10'], make: 1, j: 'sns' }
  ];
  /* 🤖 자비스가 적은 오늘의 미션 (판 X589 · 사장님 말씀 2026-11-27 「자비스가 오늘의 미션 내용들을 적어줘」).
     칸 이름만 있던 다섯 칸에 <b>오늘 누구 · 몇 시 · 몇 통</b>을 자비스가 한 줄로 적습니다.
     ★ 새로 세지 않습니다 — 걸 분 = 오늘 챙길 줄(hmLeft · 아래 카드 줄과 같은 차례) · 오늘 약속 = hmSteps 의 약속(apptRows) ·
       오늘 건 통수 = 배정 줄 통화(AR.calls) · 내일 약속 = 배정 줄 약속(AR.db · 챙기는 중과 같은 자) · SNS = 체크판 d10 의 「월화목금」.
     ★ 못 읽으면 지어내지 않고 칸 설명만 — 이름은 nameOf(🙈 이름 가리기를 따름). 저장 없음. */
  function misTm(s) { var m = /(\d{1,2}):(\d{2})/.exec(String(s || '')); return m ? m[1] + ':' + m[2] : ''; }
  function misNames(L, f, max) { return L.slice(0, max).map(f).join(' · ') + (L.length > max ? ' 외 ' + (L.length - max) + '명' : ''); }
  function misDb(ds) {
    var w = who();
    return (T(function () { return g.AR.db; }, []) || []).filter(function (r) { return r && r.appt && String(r.appt).slice(0, 10) === ds && (!w || r.who === w); })
      .sort(function (a, b) { return String(a.appt) < String(b.appt) ? -1 : 1; });
  }
  /* ══ 📞 <b>그날 몇 통 걸었나 — 묻는 곳은 여기 하나</b> (판 X1078) ══════════════
     사장님 말씀 (2026-12-20) 「오늘 이분하고 오늘 활동량하고 맞추어서 … 컴퓨터에서
     편안하게 <b>따라만 가도 고객 관리가 되는</b> 완벽한 시스템을 만들고 싶어」.

     ⚠ 재어 보니 <b>따라만 가면 활동량이 0 그대로</b>였습니다. 오른쪽 고객 창에서
       「통화됐어요 → 남기기」 를 눌러도 600클럽은 <b>0 / 30P</b> 였습니다 —
       그 기록은 <b>고객 창 접촉기록</b>(mlogRows src 'cli')에 남는데, 여기서는
       <b>배정 줄 통화 장부</b>(AR.calls)만 세고 있었기 때문입니다.
     ⚠ 그래서 한 화면이 같은 창의 같은 손짓에 <b>두 답</b>을 냈습니다 —
       「🤝 만났어요」 는 600클럽에 오르고(yrvDay 가 mlogRows 를 읽습니다)
       「☎️ 통화됐어요」 는 안 올랐습니다. 같은 자리에서 같게 세야 합니다 (0-1번).
     ★ <b>두 번 세지 않습니다</b> — mlogRows 는 배정 줄 통화를 src 'db' 로 따로
       담아 주므로 <b>'cli' 만</b> 봅니다. 「DB 상담은 통화로 이미 셌으니 또 안 셈」
       이라는 이 파일의 본래 규칙 그대로입니다 (5번).
     ★ 통화로 치는 갈래는 <b>전화 · 부재 · 거절</b>입니다 — 배정 줄 장부가 부재 ·
       상담 · 거절을 모두 한 통으로 세는 것과 같습니다. 카톡 · 문자는 통화가
       아니고, 만남은 <b>만남</b>으로 따로 셉니다(여기서 또 세면 겹칩니다).
     ★ <b>모르면 모른다</b>고 합니다 (1번) — 배정 줄을 아직 못 읽었으면 null.
       접촉기록을 못 읽는 것은 0 이 아니라 <b>안 보탬</b>입니다.
     ★ 오늘(misCalls)과 어제 돌아보기(yrvDay)가 <b>이 자 하나</b>를 부릅니다 —
       따로 세던 탓에 같은 날 수가 갈릴 자리였습니다 (5번). */
  var C6_CALL_KG = { '전화': 1, '부재': 1, '거절': 1 };
  function c6CallsOn(ds) {
    var w = who() || T(function () { return g.arMyId(); }, ''), n = 0;
    if (!T(function () { return g.AR.loaded; }, false)) return null;
    (T(function () { return g.AR.calls; }, []) || []).forEach(function (c) { if (c && c.d === ds && (!w || c.w === w)) n++; });
    var ML = T(function () { return g.mlogRows(String(ds).slice(0, 7)); }, null);
    if (ML) ML.forEach(function (x) {
      if (!x || x.src !== 'cli' || x.d !== ds) return;
      if (w && x.who && x.who !== w) return;
      if (C6_CALL_KG[T(function () { return g.mlogKg(x.how); }, '')]) n++;
    });
    return n;
  }
  function misCalls() { return c6CallsOn(ymdPlus(0)); }
  /* 🏆 판 X708 — 600클럽 활동량 (사장님 말씀 2026-12-03 「자비스가 적었어요는, 오늘 꼭 해야할 미션
     600클럽에 맞추어서 활동 권유 세팅 … 전화 10통 카톡 10건은 빼버리고 활동량을 권유해줘 —
     무조건 활동량을 관리하는게 목표야」).
     ★ <b>새로 적는 칸이 없습니다</b> — 오늘 이미 남은 기록으로만 셉니다(판 X668 갈래에서 옮김):
       통화 = 배정 줄 통화(misCalls · AR.calls) · 만남 = 오늘 약속 카드를 챙긴 수(apptRows) ·
       계약 · 증권전달 = 배정 줄 계약일 · 증권 전달일이 오늘(cAt · pAt) · SNS = 체크판 d10 ✓.
     ★ 점수는 온탑 600클럽 포스터 그대로 — 여기 <b>한 곳</b>(C6_PT). 포스터의 나머지(초회 · 동행 · 소개 · 면담 · 채용)는
       앱이 그날 기록을 따로 안 가져 <b>안 셉니다</b>(지어내지 않음).
     ★ 하루 목표 = 600P ÷ 20영업일 = 30P · 지점장 800P ÷ 20 = 40P.
     ★ 권유 = 남은 점수를 <b>오늘 할 수 있는 것</b>으로 나눔 — SNS(올리는 날이고 아직이면) → 남은 약속 만나기 → 나머지는 통화. 저장 없음. */
  var C6_PT = { ta: 1, meet: 3, con: 5, pol: 3, sns: 5 };
  /* 🌱 판 X1092 — 사장님 「홈에서 300클럽 점수세기 · 신입기준으로 6개월이내」.
     기준(하루 · 한 달 · 이름)은 <b>여기 한 곳</b> — c6Club() 하나가 답하고 c6Data · c6Goal · c6Mon · 글자가 다 그것을 부릅니다(5번).
     ★ 위촉일은 프로필에 없어 <b>본인이 넣습니다</b>(apex_c6_start_v1 · apex_ 라 본인 기기끼리 따라감).
       안 넣으면 600클럽 그대로 — 「신입인지」 를 지어 정하지 않습니다(1번). 지점장은 언제나 800P.
     ★ 점수표(C6_PT · C6_ACT)는 300클럽 포스터와 같은 값이라 그대로 — 목표만 바뀝니다.
     ★ 몸(C6_CLUBS · c6Club · 위촉일 칸)은 c6Goal 옆에 — 이 자리(C6_PT ~ misSay)는 「세기만 · 저장 없음」 구역이라서. */
  function c6Data() {
    var n = misCalls(); if (n == null) return null;
    var A = T(function () { return apptRows(); }, null), met = A ? A.all - A.left.length : 0, left = A ? A.left.length : 0;
    var w = who() || T(function () { return g.arMyId(); }, ''), td = ymdPlus(0), con = 0, pol = 0;
    (T(function () { return g.AR.db; }, []) || []).forEach(function (r) {
      if (!r || (w && r.who !== w)) return;
      if (String(r.cAt || '').slice(0, 10) === td) con++;
      if (String(r.pAt || '').slice(0, 10) === td) pol++;
    });
    var sns = (T(function () { return g.hmMsCk(); }, {}) || {}).d10 ? 1 : 0;
    /* 🎯 판 X768 — 오늘 권유(c6Plan)의 [했어요] · 끝냄 · ＋ − 몫(ep)을 총점에 더함 · 권유가 서면 「약속 n곳」 대신 「권유 n분」 */
    var PL = T(function () { return c6Plan(); }, null), ep = PL ? PL.ep : 0;
    var p = n * C6_PT.ta + met * C6_PT.meet + con * C6_PT.con + pol * C6_PT.pol + sns * C6_PT.sns + ep;
    var goal = c6Club().day;   /* 🌱 판 X1092 — 300클럽 15 · 600클럽 30 · 지점장 40 (c6Club 한 곳) */
    if (PL) T(function () { c6Tp(p); return 1; }, 0);   /* 🏆 판 X780 — 팀장 아침 카톡이 읽는 오늘 총점(내 화면 · 권유가 선 뒤에만) */
    var wd = new Date(td + 'T00:00:00Z').getUTCDay(), snsDay = [1, 2, 4, 5].indexOf(wd) >= 0;
    var R = [], rest = goal - p;
    var EdT = PL && PL.me ? T(function () { return c6EdDay(td); }, []) : [], EdL = EdT.filter(function (e) { return !PL || PL.ed.indexOf(e.id) < 0; }), edLeft = EdL.length, edP = c6EdPs(EdL);
    if (rest > 0 && edLeft > 0) { R.push({ e: '🎓', t: '교육 ' + edLeft + '번 참석', p: edP }); rest -= edP; }   /* 🌱 판 X1122 — 점수는 c6EdP(300클럽이면 포스터대로) */   /* 🎓 판 X979 — 오늘 교육이 있으면 맨 앞 */
    if (PL && rest > 0 && PL.pend.length) { var pp = 0; PL.pend.forEach(function (it) { pp += C6_ACT[it.a].p; }); R.push({ e: '🎯', t: '권유 ' + PL.pend.length + '분', p: pp }); rest -= pp; }
    if (rest > 0 && !sns && snsDay) { R.push({ e: '📣', t: 'SNS 1건', p: C6_PT.sns }); rest -= C6_PT.sns; }
    if (!PL && rest > 0 && left) { var k = Math.min(left, Math.ceil(rest / C6_PT.meet)); R.push({ e: '🤝', t: '약속 ' + k + '곳 만나기', p: k * C6_PT.meet }); rest -= k * C6_PT.meet; }
    if (rest > 0) { R.push({ e: '📞', t: '통화 ' + rest + '통', p: rest * C6_PT.ta }); rest = 0; }
    return { n: n, met: met, left: left, con: con, pol: pol, sns: sns, p: p, ep: ep, goal: goal, R: R,
      bits: [['📞', '통화', n, C6_PT.ta], ['🤝', '만남', met, C6_PT.meet], ['✍️', '계약', con, C6_PT.con], ['📄', '증권전달', pol, C6_PT.pol], ['📣', 'SNS', sns, C6_PT.sns]] };
  }
  /* 🧭 판 X1058 — F <b>600클럽 오늘 한 것</b> 한 줄 — 수는 c6Data 가 이미 센 그것(D.bits · 새로 안 셈) · 🎓 교육은 오늘 일정이 있으면 누르면 참석 ✓(c6EdCk 그대로).
     목표 수(「/14」 같은)는 적지 않습니다 — 하루 목표는 점수(30P) 한 곳이고, 무엇을 얼마나는 펴면 나오는 자비스 권유가 말함 (0-1번). */
  function c6CkHtml(D) {
    if (!D || !D.bits) return '';
    var h = D.bits.filter(function (b) { return b[1] !== '계약' || b[2]; }).map(function (b) {
      /* 🗜 판 X1064 안 B — 칸 넷을 한 줄(숫자 위 · 이름 아래) — 두 줄로 접히던 것 */
      return '<span class="' + (b[2] ? 'y' : '') + '"><b>' + (b[1] === 'SNS' ? (b[2] ? '✓' : '—') : b[2]) + '</b><small>' + b[0] + ' ' + E(b[1]) + '</small></span>';
    }).join('');
    var td = ymdPlus(0), Ed = T(function () { return c6EdDay(td); }, []) || [], P = T(function () { return c6Plan(); }, null), on = (P && P.ed) || [];
    if (Ed.length) {
      var nx = Ed.filter(function (e) { return on.indexOf(e.id) < 0; })[0];
      h += nx ? '<button type="button" class="ed" onclick="HOME_V2.c6EdCk(\'' + Q(nx.id) + '\')">🎓 교육 ☐ <small>' + E(String(nx.t || nx.nm || '').slice(0, 10)) + '</small></button>'
        : '<span class="y ed"><b>✓</b><small>🎓 교육</small></span>';
    }
    return '<div class="c6ck">' + h + '</div>';
  }
  function c6Say(D) {
    if (!D) return '';
    if (D.p >= D.goal) return '🏆 오늘 ' + D.goal + 'P 달성 🎉 (' + D.p + 'P) — 더 하면 이번 달 ' + c6Club().mon + 'P가 빨라져요';
    return '🏆 오늘 ' + D.goal + 'P 중 ' + D.p + 'P — ' + D.R.map(function (r) { return r.t; }).join(' · ') + '이면 달성';
  }
  function c6Html(D) {
    if (!D) return '';
    return '<div class="c6s"><div class="c6s-h"><b>' + (c6Club().id === 'c300' ? '🌱' : '🏆') + ' 오늘 ' + c6Club().nm + ' 활동량</b><span class="' + (D.p >= D.goal ? 'ok' : '') + '">' + D.p + ' / ' + D.goal + 'P</span></div>' +
      '<div class="c6s-bar"><i style="width:' + Math.min(100, Math.round(D.p / D.goal * 100)) + '%"></i></div>' +
      (D.R.length ? '<div class="c6s-r"><small>🤖 자비스 권유 — 오늘 이것만 하면 ' + D.goal + 'P</small>' + D.R.map(function (r) { return '<div><span>' + r.e + ' ' + E(r.t) + '</span><b>+' + r.p + 'P</b></div>'; }).join('') + '</div>'
        : '<div class="c6s-ok">오늘 목표 달성 🎉 — 더 하면 이번 달 ' + c6Club().mon + 'P가 빨라져요</div>') +
      '<div class="c6s-f">총점만 보여요 — 기록(통화 · 만남 · 계약 · 증권 · SNS)은 저절로 · 권유 [했어요] · 권유 밖 ＋ − 도 같이 셉니다</div></div>';
  }
  /* 🏆 판 X733 — <b>이번 달 600클럽</b> + <b>오늘 걸 분을 600클럽만큼 · 포지션으로 나눠</b>
     (사장님 말씀 2026-12-04 「오늘의 미션에서 할일 4건은 너무 적은데? 오늘 걸 ㅇㅇ명 600클럽 활동에 맞게 분배해서,
      오늘 할일들을 여유있게 띄어줘 각자 해야 할 포지션을 분배해줘」 · 「이걸 없애도 되고(오늘 약속 · 기록 · 내일 자료 · SNS 네 줄)
      지금 매월 600 클럽 어떻게 관리되고 있는지를 만드는거지」).
     ★ <b>새로 적는 칸이 없습니다</b> — 600클럽 점수는 남은 기록으로만(판 X708 c6Data 와 같은 점수표 C6_PT 한 곳):
       📞 통화 = DB 통화 장부(AR.calls · 오늘 줄과 같은 자) · 🤝 만남 = 고객 창 「기록 · 만남」(mlogRows · 「이번 달 어떻게 하셨나」 와 같은 자 ·
       DB 「상담」 은 통화로 이미 셌으니 또 안 셈) · ✍️ 계약 · 📄 증권 = 배정 줄 계약일 · 전달일 · 📣 SNS = 이 기기 체크판 하루치(d10 · 이번 달은 기기에 남음).
       초회 · 동행 · 소개 · 면담 · 채용은 앱이 날짜를 안 가져 <b>안 셉니다</b>(지어내지 않음 · 단톡방 인증).
     ★ 이번 달 목표 600P(지점장 800P) · 영업일 = 그달 월~금 · 「지금쯤 와야 할 자리」 = 목표 × 지난 영업일 ÷ 영업일.
     ★ 오늘 걸 분 = 600클럽 권유의 「통화 N통」 만큼. 오늘 차례(hmLeft · 지금 이분과 같은 줄)가 모자라면
       <b>이미 짜 둔 한 달 계획</b>(CAL_PLAN.plan · 이번 주 · 달력과 같은 자)에서 다음 날짜 첫 연락을 <b>앞당겨</b> 채웁니다 — 사람을 새로 고르는 자가 없습니다.
       포지션 = 단계별 다섯(STM · stmKeyOf) 그대로. 배정 고객이 모자라면 모자란다고 적습니다(채운 척 안 함). 저장 없음 · 서버 안 부름. */
  /* 판 X950 — 차례: TA → AP(만남·보장분석) → PC(제안·청약) → CS(증권전달 · 관리 · 청구) */
  var C6_POS = [['ta', '☎️', 'TA'], ['ap', '🤝', 'AP'], ['pc', '📝', 'PC'], ['pdel', '📜', '증권'], ['cs', '✍️', 'CS']];
  /* 🤖 판 X776 — 자비스가 「600클럽」 을 물으면 <b>이 셈 그대로</b> 읽어 갑니다(점수표 · 목표 · 오늘). 자비스가 다시 세지 않게 — 읽기만(5번) */
  g.c6Info = function () {
    var now = null;
    try { var D = c6Data(); if (D) now = { p: D.p, goal: D.goal, say: c6Say(D) }; } catch (e) { now = null; }
    var C = c6Club();
    return { pt: C6_PT, club: C.nm, day: C.day, mon: C.mon, start: c6Start(), now: now };
  };
  function c6Md(ds) { return (+String(ds).slice(5, 7)) + '/' + (+String(ds).slice(8, 10)); }
  function c6Pool() {
    var D = T(function () { return c6Data(); }, null); if (!D) return null;
    var need = 0; D.R.forEach(function (r) { if (r.e === '📞') need = Math.round(r.p / C6_PT.ta); });
    var L = (T(function () { return misItems(MIS[0]); }, []) || []).map(function (it) { return it.x; }).filter(Boolean);
    var have = {}, td = ymdPlus(0);
    var rows = L.map(function (x) { if (x.id) have[x.id] = 1; return { nm: nameOf(x), pos: stmKeyOf(x.k === 'db' ? x.tk : x.k), go: nmGo(x), ds: '' }; });
    var P = need > rows.length ? T(function () { return g.CAL_PLAN.plan(); }, null) : null;
    if (P && P.ok) Object.keys(P.days || {}).sort().forEach(function (ds) {
      if (ds <= td) return;
      (P.days[ds] || []).forEach(function (z) {
        if (rows.length >= need || !z || z.again || !z.dbid || have[z.dbid]) return;
        have[z.dbid] = 1;
        rows.push({ nm: nameOf({ t: z.t }), pos: stmKeyOf(z.st), go: 'HOME_V2.crm(\'' + Q(z.dbid) + '\',\'\')', ds: ds });
      });
    });
    var by = {}; rows.forEach(function (r) { by[r.pos] = (by[r.pos] || 0) + 1; });
    var ext = rows.filter(function (r) { return r.ds; }).length;
    return { need: need, rows: rows, n0: rows.length - ext, ext: ext, short: Math.max(0, need - rows.length), by: by };
  }
  function c6PoolHtml(Pl) {
    if (!Pl || !Pl.rows.length && !Pl.need) return '';
    var SHOW = 6, X = Pl.rows.filter(function (r) { return r.ds; });
    var chips = C6_POS.filter(function (p) { return Pl.by[p[0]]; }).map(function (p) { return '<span>' + p[1] + ' ' + p[2] + ' <b>' + Pl.by[p[0]] + '</b></span>'; }).join('') +
      (Pl.by[''] ? '<span>🎂 그 밖 <b>' + Pl.by[''] + '</b></span>' : '');
    var sub = Pl.ext ? '오늘 차례 ' + Pl.n0 + '명 + 다음 계획에서 앞당긴 ' + Pl.ext + '명' :
      Pl.need ? (Pl.n0 >= Pl.need ? '오늘 차례만으로 통화 ' + Pl.need + '통이 채워져요' : '오늘 차례 ' + Pl.n0 + '명') : '오늘 ' + c6Club().nm + '은 채웠어요 — 남은 분은 여유 있게';
    return '<div class="c6p"><div class="c6p-h">🎯 ' + c6Club().nm + ' 맞춤 오늘 걸 분 <b>' + Pl.rows.length + '명</b>' + (Pl.need ? '<span>통화 ' + Pl.need + '통이면 오늘 달성</span>' : '') + '</div>' +
      '<div class="c6p-sub">' + E(sub) + '</div>' +
      (chips ? '<div class="c6p-c">' + chips + '</div>' : '') +
      (X.length ? '<div class="c6p-l"><small>⏩ 앞당겨 걸 분 — 계획보다 먼저 · 이름을 누르면 그분 줄</small>' + C6_POS.map(function (p) {
        var G = X.filter(function (r) { return r.pos === p[0]; });
        return G.length ? '<div class="c6p-g"><em>' + p[1] + ' ' + p[2] + ' ' + G.length + '</em>' + G.slice(0, SHOW).map(function (r) {
          return '<button type="button" onclick="' + r.go + '">' + E(r.nm) + '님<i>' + c6Md(r.ds) + '</i></button>'; }).join('') +
          (G.length > SHOW ? '<span>외 ' + (G.length - SHOW) + '명</span>' : '') + '</div>' : '';
      }).join('') + '</div>' : '') +
      (Pl.short ? '<p class="c6p-s">⚠ 배정 고객이 모자라 통화 ' + Pl.short + '통 자리가 비어요 — DB를 더 받거나 기고객 안부 · 소개로 채워요</p>' : '') + '</div>';
  }
  function c6Mon() {
    if (!T(function () { return g.AR.loaded; }, false)) return null;
    var td = ymdPlus(0), ym = td.slice(0, 7), me = T(function () { return g.arMyId(); }, ''), w = who() || me, n = 0, met = 0, con = 0, pol = 0, sns = 0;
    (T(function () { return g.AR.calls; }, []) || []).forEach(function (c) { var d = String((c && c.d) || ''); if (d.slice(0, 7) === ym && d <= td && (!w || c.w === w)) n++; });
    (T(function () { return g.AR.db; }, []) || []).forEach(function (r) {
      if (!r || (w && r.who !== w)) return;
      if (String(r.cAt || '').slice(0, 7) === ym) con++;
      if (String(r.pAt || '').slice(0, 7) === ym) pol++;
    });
    (T(function () { return g.mlogRows(ym); }, []) || []).forEach(function (x) { if (x && x.src === 'cli' && T(function () { return g.mlogKg(x.how); }, '') === '만남') met++; });
    /* 📣 SNS — 체크판 하루치를 <b>달력이 읽는 자</b>(mrtLoad · 체크판과 같은 열쇠)로 그날그날 읽기만. 이 기기 것이라 팀원 화면을 볼 땐 모름 */
    var snsOk = (!who() || who() === me) && typeof g.mrtLoad === 'function';
    var y = +ym.slice(0, 4), mo = +ym.slice(5, 7), last = new Date(Date.UTC(y, mo, 0)).getUTCDate(), wd = 0, wdN = 0;
    for (var d = 1; d <= last; d++) {
      var ds = ym + '-' + (d < 10 ? '0' : '') + d, k2 = new Date(ds + 'T00:00:00Z').getUTCDay();
      if (k2 >= 1 && k2 <= 5) { wd++; if (ds <= td) wdN++; }
      if (snsOk && ds <= td && (T(function () { return g.mrtLoad(ds); }, {}) || {}).d10) sns++;
    }
    var goal = c6Club().mon;
    var p = n * C6_PT.ta + met * C6_PT.meet + con * C6_PT.con + pol * C6_PT.pol + sns * C6_PT.sns;
    /* 🎯 판 X768 — 그날그날 권유 [했어요] · 끝냄 · ＋ − 몫(이 기기 apex_c6_day_ · 오늘은 새로 셈) */
    if (c6Me()) { T(function () { return c6Plan(); }, null); for (var dd = 1; dd <= last; dd++) { var ds2 = ym + '-' + (dd < 10 ? '0' : '') + dd; if (ds2 > td) break; var o2 = c6Ld(ds2); if (o2 && +o2.ep > 0) p += +o2.ep; } }
    var left = wd - wdN;
    return { ym: ym, goal: goal, p: p, wd: wd, wdN: wdN, left: left, snsOk: snsOk,
      pace: wd ? Math.round(goal * wdN / wd) : 0, proj: wdN ? Math.round(p / wdN * wd) : p,
      per: left > 0 ? Math.ceil(Math.max(0, goal - p) / left) : 0,
      bits: [['📞', '통화', n, '통', C6_PT.ta], ['🤝', '만남', met, '건', C6_PT.meet], ['✍️', '계약', con, '건', C6_PT.con], ['📄', '증권', pol, '건', C6_PT.pol], ['📣', 'SNS', sns, '일', C6_PT.sns]] };
  }
  function c6MonHtml() {
    var M = T(function () { return c6Mon(); }, null);
    if (!M) return '<div class="c6m"><div class="c6m-h"><b>🏆 이번 달 ' + c6Club().nm + '</b><span>기록을 읽는 중…</span></div></div>';
    var gap = M.p - M.pace;
    return '<div class="c6m" onclick="HOME_V2.mis(0)"><div class="c6m-h"><b>' + (c6Club().id === 'c300' ? '🌱' : '🏆') + ' 이번 달 ' + c6Club().nm + '</b><span' + (M.p >= M.goal ? ' class="ok"' : '') + '>' + M.p + ' / ' + M.goal + 'P</span></div>' +
      '<div class="c6m-bar"><i style="width:' + Math.min(100, Math.round(M.p / M.goal * 100)) + '%"></i><s style="left:' + Math.min(99, Math.round(M.pace / M.goal * 100)) + '%"></s></div>' +
      '<div class="c6m-s">' + (+M.ym.slice(5, 7)) + '월 영업일 <b>' + M.wdN + ' / ' + M.wd + '일</b>째 · 지금쯤 ' + M.pace + 'P 자리 — ' +
        (M.p >= M.goal ? '<em class="ok">이번 달 달성 🎉</em>' : gap >= 0 ? '<em class="ok">' + gap + 'P 앞서요</em>' : '<em>' + (-gap) + 'P 뒤져요</em>') + '</div>' +
      '<div class="c6m-f">' + (M.p >= M.goal ? '더 하면 다음 단계가 빨라져요' : '이대로면 월말 약 <b>' + M.proj + 'P</b>' + (M.left > 0 ? ' · 남은 ' + M.left + '일 하루 <b>' + M.per + 'P</b>씩이면 ' + M.goal + 'P' : '')) + '</div>' +
      '<small class="c6m-n">총점만 — 기록은 저절로 · 권유 [했어요] · 권유 밖 ＋ − (초회 · 동행 · 소개 · 면담 · 채용)는 이 기기에 담아 같이 셉니다</small></div>';
  }
  /* 🏆 판 X884 — 사장님 말씀 (2026-12-14) 「고객관리 [600 클럽] 이 조금 더 잘 보일수 있도록 메뉴를 짜주고, 만들어줘」.
     홈에서는 「오늘의 미션」 안에 <b>접힌 한 줄</b>(사장님 2026-12-07 「접어 둬」)이라 메뉴에서 바로 갈 길이 없었습니다.
     ★ <b>새로 세는 자가 없습니다</b> — 홈이 쓰는 그 넷(c6Html · c6RecHtml · c6PoolHtml · c6MonHtml)을 그대로 한 화면에 세웁니다 (5번).
       그래서 이 화면의 점수 · 권유 · 걸 분 · 이번 달은 홈과 <b>언제나 같은 수</b>입니다(data-ask 오늘600 · 걸분600 · 이번달600).
     ★ [했어요] · ＋ − 를 누르면 paint() 가 이 화면도 같이 다시 그립니다(c6PgPaint). 서버는 안 부릅니다 —
       명단을 아직 안 읽었으면 그때 <b>한 번</b>만(홈의 「↻ 오늘 건수 읽기」 와 같은 길 · 7번). */
  var C6_PG_ASK = false;
  function c6PageHtml() {
    css();
    var loaded = T(function () { return g.AR.loaded; }, false);
    if (!loaded && !C6_PG_ASK) {
      C6_PG_ASK = true;
      T(function () { if (g.AR.busy !== 'load' && typeof g.arLoad === 'function') g.arLoad(); return 0; }, 0);
    }
    C6_MEMO = null; C6_PAINT = true;
    var D = null, PL = null, rec = '', pool = '', mon = '';
    try {
      D = T(function () { return c6Data(); }, null);
      PL = D ? T(function () { return c6Pool(); }, null) : null;
      rec = D ? T(function () { return c6RecHtml(); }, '') : '';
      pool = T(function () { return c6PoolHtml(PL); }, '');
      mon = D ? part(c6MonHtml) : '';
    } finally { C6_PAINT = false; C6_MEMO = null; }
    var n = PL ? PL.rows.length : 0;
    var h = '<div class="c6pg-hd"><h2>🏆 고객관리 [' + c6Club().nm + ']</h2>' +
      '<div class="c6pg-sub">오늘 점수 · 오늘 권유 · 오늘 걸 분 · 이번 달을 한 화면에 — 홈 「오늘의 미션」 과 <b>같은 셈</b>이에요</div></div>';
    if (!D) {
      return h + '<div class="c6pg-wait">' + (loaded ? '600클럽 점수를 셀 기록이 아직 없어요 — 배정 고객 · 통화 기록이 생기면 여기에 섭니다. 아무 숫자도 만들지 않습니다.'
        : '팀 명단 · 통화 기록을 읽는 중이에요 — 다 읽으면 저절로 섭니다') + '</div>' +
        '<button type="button" class="btn g" onclick="go(\'home\')">🏠 오늘 화면으로</button>';
    }
    h += T(function () { return c6ClubHtml(); }, '');   /* 🌱 판 X1092 */
    h += '<div class="c6pg-sec c6pg-ed">' + T(function () { return c6EdHtml(T(function () { return c6Plan(); }, null)); }, '') + '</div>';   /* 🎓 판 X979 — 맨 위 */
    /* 🙋 판 X1124 — 「오늘 N/30P」 가 이 화면에 <b>세 번</b> 섰습니다 (이 줄 · 활동량 게이지 머리 · 따라가기 머리).
       ★ <b>이 줄을 남깁니다</b> — 세 화면이 같은 수인지 재는 닻(data-ask)이 여기 있고, 자료를 다 읽기 전에도
         <b>곧바로</b> 섭니다. 대신 바로 아래 따라가기가 제 점수 딱지를 접고(bsf-nos), 게이지는 접는 칸으로
         내려갑니다 — 한 화면에 한 번만 (0-1번 · 5번). */
    h += '<div class="c6pg-q"><span data-ask="오늘600">오늘 <b>' + D.p + ' / ' + D.goal + 'P</b></span>' +
      (PL ? '<span data-ask="걸분600">걸 분 <b>' + n + '명</b></span>' : '') + '</div>';
    /* 「＋ 권유 밖에서 한 것」 은 아래 오늘 권유 칸 맨 끝에도 섭니다 — 그 칸이 없을 때만 여기 (같은 단추 두 개 안 세움) */
    h += '<div class="c6pg-btn' + (rec ? ' one' : '') + '"><button type="button" class="btn p" onclick="HOME_V2.mis(0)">📋 오늘 걸 분 ' + n + '명 한 줄씩 걸기</button>' +
      (rec ? '' : '<button type="button" class="btn g" onclick="HOME_V2.c6Ex()">＋ 권유 밖에서 한 것</button>') + '</div>';
    /* 🙋 판 X1124 — 사장님 말씀 (2026-12-22) 「<b>600클럽은 한 칸으로 굴려야 되는데 너무 겹쳐</b>」.
       재어 보니 같은 8분이 홈 · 이 화면 · 비서 <b>세 칸</b>에 섰고, 「했어요」 를 누르는 자리가
       이 화면(8개)과 비서 두 군데였습니다 — <b>굴리는 칸이 둘</b>입니다 (5번 · 0-1번).
       ★ 굴리는 칸을 <b>따라가기 하나</b>로 둡니다. 두 벌을 그리는 것이 아니라 <b>같은 한 벌</b>이라,
         이 화면에서 한 장을 넘기면 비서에서도 그 자리에서 이어집니다(하루 줄이 한 곳이라서).
       ★ 옛 칸(오늘 권유 · 걸 분 · 카톡 · 이번 달)은 <b>한 줄도 안 지우고</b> 접습니다 (6번). */
    var rest = T(function () { return c6Html(D); }, '') +
      '<div class="c6pg-sec"><h3>📅 오늘 시간표</h3>' + part(c6TlHtml) + '</div>' +
      (rec ? '<div class="c6pg-sec"><h3>🎯 오늘 권유</h3>' + rec + '</div>' : '') +
      (pool ? '<div class="c6pg-sec"><h3>👥 포지션별 오늘 걸 분</h3>' + pool + '</div>' : '') +
      '<div class="c6pg-sec"><h3>💬 오늘 보낼 카톡</h3>' + part(c6KkHtml) + '</div>' +
      (mon ? '<div class="c6pg-sec"><h3>📅 이번 달</h3>' + mon + '</div>' : '');
    if (g.BSF && typeof g.BSF.mount === 'function' && typeof g.BSF.wrapRest === 'function') {
      h += '<div id="bsFollow6" class="bsf-nos"></div>' + g.BSF.wrapRest(rest);
    } else h += rest;      /* 따라가기를 못 실으면 옛 칸이 <b>그대로</b> 섭니다 — 빈 화면을 세우지 않습니다 (1번) */
    h += '<button type="button" class="btn g c6pg-home" onclick="go(\'home\')">🏠 오늘 화면으로</button>';
    return h;
  }
  /* index.html 은 이 둘을 window 에서 부릅니다(go('c600') · 명단을 다 읽은 arPaintTail) — HOME_V2 를 부르는 자리를 늘리지 않게 */
  g.c6PageHtml = function () {
    /* ⚠ 판 X1124 — go('c600') 은 이 글만 받아 붙이고 <b>c6PgPaint 를 안 부릅니다</b>.
       그래서 600클럽 → 비서 → 600클럽 으로 돌아오면 따라가기가 <b>빈 상자</b>로 남았습니다
       (처음 한 번은 명단을 다 읽은 arPaintTail 이 대신 세워 줘서 안 보였습니다).
       붙은 <b>뒤에</b> 세워야 하므로 한 박자 뒤로 미룹니다 — 세우는 곳은 c6Mount6 <b>한 곳</b>입니다 (5번). */
    var h = c6PageHtml();
    setTimeout(c6Mount6, 0);
    return h;
  };
  g.c6PgPaint = function () { c6PgPaint(); };
  /* 🙋 판 X1124 — 따라가기를 세우는 곳은 여기 하나 (비서 화면과 <b>같은 한 벌</b>) */
  function c6Mount6() {
    try { var bf = el('bsFollow6'); if (bf && !bf.firstChild && g.BSF && g.BSF.mount) g.BSF.mount(bf); } catch (e) { }
  }
  function c6PgPaint() {
    var box = el('c6pg'); if (!box) return;
    try { box.innerHTML = c6PageHtml(); } catch (e) { box.innerHTML = '<div class="c6pg-wait">600클럽을 그리다 멈췄어요 — 오늘 화면에서 다시 열어 주세요.</div>'; }
    c6Mount6();   /* 🙋 판 X1124 — 세우는 곳은 한 곳 */
  }
  function misSay(m) {
    var P = [], t = '';
    var pp = function (x) { return { nm: nameOf(x) + '님', s: strip(x.s || ''), go: nmGo(x) }; };
    var pd = function (r) { return { nm: nameOf({ t: r.name || '' }) + '님', s: misTm(String(r.appt).slice(11, 16)) + (r.region ? ' · ' + r.region : ''), go: '' }; };
    if (m.j === 'call') {
      /* ⚠ 판 X599 — 여기가 hmLeft 를 <b>통째로</b> 세는 바람에, 딱지는 「2건」 인데 이 줄은
         「외 5명」 이라고 적었습니다 — <b>한 화면이 같은 물음에 두 답</b>을 했습니다 (1번).
         세는 곳을 misItems 하나로 맞춥니다 (5번). */
      var L = (T(function () { return misItems(m); }, []) || []).map(function (it) { return it.x; }).filter(Boolean);
      /* 🏆 판 X708 — 이 줄 = 600클럽 활동 권유(못 읽으면 예전 글) */
      t = c6Say(T(function () { return c6Data(); }, null)) ||
        (L.length ? misNames(L, function (x) { return nameOf(x) + '님'; }, 2) + ' — 안 받으시면 카톡으로' : '오늘 걸 분은 다 챙겼어요 👏');
      P = L.slice(0, 8).map(pp);
    } else if (m.j === 'appt') {
      var S = (T(function () { return g.hmSteps(); }, []) || []).filter(function (x) { return x && x.k === 'appt'; });
      var A = S.filter(function (x) { return !T(function () { return g.hmIsDone(x.key) || g.hmQdone(x.key); }, false); });
      t = !S.length ? '오늘 잡힌 약속이 없어요' : !A.length ? '오늘 약속 ' + S.length + '곳을 다 챙겼어요 👏'
        : (A.length < S.length ? (S.length - A.length) + ' / ' + S.length + '곳 · 다음 ' : '') +
          A.slice(0, 3).map(function (x) { var h = misTm(x.s); return (h ? h + ' ' : '') + nameOf(x) + '님'; }).join(' · ') + (A.length > 3 ? ' 외 ' + (A.length - 3) + '곳' : '');
      P = A.map(pp);
    } else if (m.j === 'rec') {
      var M = (T(function () { return g.hmSteps(); }, []) || []).filter(function (x) { return x && x.k === 'appt'; }), n = misCalls();
      t = (n ? '오늘 건 ' + n + '통 — 결과 한 줄씩' : '걸 때마다 그 자리에서 결과 한 줄') + (M.length ? ' · 만나고 나서 ' + misNames(M, function (x) { return nameOf(x) + '님'; }, 2) + ' 팩트파인딩' : '');
      P = M.map(pp);
    } else if (m.j === 'prep') {
      var D = misDb(ymdPlus(1));
      t = D.length ? '내일 ' + D.slice(0, 2).map(function (r) { var h = misTm(String(r.appt).slice(11, 16)); return (h ? h + ' ' : '') + nameOf({ t: r.name || '' }) + '님'; }).join(' · ') +
        (D.length > 2 ? ' 외 ' + (D.length - 2) + '곳' : '') + ' — 증권 받았으면 판독까지' : '내일 잡힌 약속이 없어요 — 「✓ 했어요」로 닫아도 돼요';
      P = D.map(pd);
    } else if (m.j === 'sns') {
      var wd = new Date(ymdPlus(0) + 'T00:00:00Z').getUTCDay();
      t = [1, 2, 4, 5].indexOf(wd) >= 0 ? '오늘은 올리는 날(월 · 화 · 목 · 금) — 캐러셀 한 장' : '오늘은 쉬는 날이에요 — 올리면 덤';
    }
    return { t: t, P: P };
  }
  function ckItem(id) {
    var L = T(function () { return g.CK_ITEMS.day; }, []) || [], i;
    for (i = 0; i < L.length; i++) if (L[i] && L[i][0] === id) return { id: id, t: strip(L[i][1] || id), d: strip(L[i][2] || ''), gl: L[i][3] || '', tab: L[i][4] || '' };
    return { id: id, t: id, d: '', gl: '', tab: '' };
  }
  function apptRows() {
    var S = (T(function () { return g.hmSteps(); }, []) || []).filter(function (x) { return x && x.k === 'appt'; });
    var left = S.filter(function (x) { return !T(function () { return g.hmIsDone(x.key) || g.hmQdone(x.key); }, false); });
    return { all: S.length, left: left };
  }
  /* 🤖 자비스가 짠 오늘 순서 (판 X591 · 사장님 말씀 2026-11-27 「자비스가 오늘의 미션 할일을 세부적으로 만들어줘 미션에 맞게」).
     ★ 한 줄(misSay)을 할 일 몇 가지로 풉니다 — 사람 · 시각은 misSay 와 <b>같은 줄</b>(hmLeft · hmSteps · AR.calls · AR.db)에서만,
       「어떻게」 는 체크판 칸 설명(CK_ITEMS d6 · d8 · d9) 그대로. 누르면 있던 화면(hmOpen · go · hmDoorGo · 지금 이분 카드)만 엽니다.
     ★ 저장 없음 · 서버 안 부름 · 이름은 nameOf(🙈 이름 가리기를 따름). 오늘 화면엔 지금 할 미션 밑에 세 가지, 미션 시트엔 전부. */
  /* ✏️ 판 X592 — 사장님 말씀 「고객 이름 뜨면, 클릭하면, 고객 메뉴로 들어가지는거 같은데, 이분 CRM으로 들어가서 수정할수 있도록」.
     이름을 누르면 <b>그분 배정 DB 고치기 창</b>(hdbOpen — 홈에서 바로 고치는 그 창 · DB 통합 CRM 과 같은 dbs 줄)이 열립니다.
     ★ 새 저장 코드 없음 — 저장은 hdbOpen 창이 하던 그대로. 내 고객(지점장은 내 팀)이 아니면(hdbCan) · 배정 DB 분이 아니면(고객 365일 분)
       예전 길 그대로(hmOpen → 그분 카드 · 없으면 hmRtPerson). 「이분 자세히」 단추는 예전처럼 그분 한 장.
     → 판 X594 에서 DB 통합 CRM 옆창으로, 판 X609 에서 다시 <b>앱의 고객 창 하나</b>로(아래 crmGo). */
  /* 👥 판 X609 — 고객 한 경로 ③ (사장님 말씀 「3번도 이어서 만들어」 · 시안 CRM_고객통합_시안 「어디서 눌러도 같은 고객 창」).
     이름을 누르면 <b>앱의 고객 창 하나</b>로 — 배정 DB 분은 cshOpen('', 배정 줄)(이어진 분은 고객 창 · 아직이면 빠른 창),
     고객 365일 분은 hmOpen(그분 카드 · navGoCli → 고객 창). 예전(판 X594)엔 DB 통합 CRM 옆창으로 갔습니다.
     ★ 새 저장 코드 없음 — 고치기는 고객 창 「고치기」 탭(판 X608)의 있던 칸들. 배정 줄을 못 읽었으면 예전 길(hmOpen · hmRtPerson). */
  function crmGo(id, key) {
    close();
    /* ✏️ 판 X734 — 사장님 말씀 「홈에서 고객 제대로 안될거면 DB통합CRM에서 수정하고, 오늘에서 바로 변경 가능하도록」:
       배정 줄이면 <b>DB 통합 CRM 의 그분 창</b>(고치기 · 통화 · 고객 한 장)을 오늘 위에 띄웁니다(crmSoloOpen).
       못 열면 그쪽이 예전 빠른 창(cshOpen)으로 엽니다. crmSoloOpen 이 없는 판이면 예전 그대로. */
    /* 🪪 판 X743 — 사장님 말씀 (2026-12-05) 「고객 창을 "하나로"」 → 계획 1판 「여는 창 하나」: 이름을 누르면 <b>고객 창 하나</b>(cusGo · db).
       이어진 분은 고객 창, CRM 에만 있는 분도 같은 껍데기 — 판 X734 의 ✏️ 고치기(crmSoloOpen)는 그 창 맨 위 단추입니다(한 번 더 누름). */
    /* 🪪 판 X1206 — 줄을 아직 못 읽었으면(hdbReady 거짓) 에도 고객 창을 엽니다.
       그 창은 「아직 명단을 못 읽었습니다」 라고 <b>제 입으로 말하고</b>(1번), 줄이 오면 저절로 채워집니다(arLoad).
       예전엔 여기서 조용히 다른 데로 가서, 느린 망에선 이름을 눌러도 고객 창이 안 뗴습니다. */
    if (id && (T(function () { return g.hdbRow(id); }, null) || !T(function () { return g.hdbReady(); }, true)) && typeof g.cusGo === 'function') { try { g.cusGo({ db: id }); } catch (e0) { try { g.cshOpen('', id); } catch (e1) {} } return; }
    if (id && T(function () { return g.hdbRow(id); }, null) && typeof g.cshOpen === 'function') { try { g.cshOpen('', id); } catch (e) {} return; }
    if (key) { try { g.hmOpen(key); } catch (e2) {} return; }
    if (id) { try { g.hmRtPerson(id); } catch (e3) {} }
  }
  /* ✏️ 판 X740 — 오늘 약속 카드(달력 줄)는 id 가 비어 있어 예전 「이분 자세히」 로 갔습니다 → 약속 줄이 실어 온 배정 번호(db)로 CRM 그분 창 */
  function nmGo(x) { var id = x && (x.k === 'db' || x.k === 'appt') ? (x.id || (x.k === 'appt' ? x.db || '' : '')) : ''; return 'HOME_V2.crm(\'' + Q(id) + '\',\'' + Q((x && x.key) || '') + '\')'; }
  /* ══ 📋 <b>단계별 미션 다섯</b> — 누르면 「지금 이분」 이 그분들만 (판 X665) ══
     사장님 말씀 (2026-12-01) —
       「오늘의 미션 / TA - 10통 / AP- 1건 + [주변 사람 추천] /
         증권전달 - [안된사람들 모두 띄어줘] / PC - [재 연락] /
         CS - 기 고객 안부연락 …
         <b>지금이분에서 한명만 띄우는데 오늘 미션 이름을 클릭하면 오늘 이분으로
         넘어가서 디테일한 관리를 할수 있도록</b> 만들어」

     ★ <b>사람을 새로 고르지 않습니다</b> (5번) — hmLeft().list(=hmSteps→arTouch)
       그대로이고 여기서는 <b>단계로 가르기만</b> 합니다. 그래서 「지금 이분」 카드와
       같은 분을 같은 차례로 말합니다.
     ★ <b>단계 뜻도 지어내지 않습니다</b> — apex-stage.js 의 aim 그대로 옮겼습니다
       (TA = 만날 날짜 · AP = 다음 자리 + 제안서에 걸리는 것 한 가지 · PC = 청약 날짜 ·
       증권전달 = 잘 받으셨는지 + 소개 한 분 · CS = 고객관리).
     ★ 판 X858 · 사장님 말씀 (2026-12-12) 「pc가 청약 / 증권전달 소개 고객관리가 cs야」 — 칸 뜻은 APEX_STAGE.pos 한 곳.
       팀 DB 에 옛 뜻으로 「CS」 라 적힌 분(계약 전 · 청약 중)은 📝 PC 칸에 섭니다. 📜 증권전달 · ✍️ CS 두 칸이 새 CS 묶음입니다.
     ★ <b>목표 수는 「목표」 라고 적습니다</b> (1번) — 세어 본 수가 아닙니다.
       TA 는 이미 있는 하루 목표(HM_MS_N) 를 <b>그 한 곳에서 읽고</b>, AP 1건은
       사장님이 이 말씀에서 정하신 수라 아래 <b>한 곳</b>에만 적습니다.
     ★ <b>증권전달은 「안 된 분 모두」</b> — 오늘 목록의 규칙(TDO 증권전달 =
       within · 기본 15일)이 그 날수를 넘기면 그분을 <b>빼 버립니다</b>. 계약하고
       40일이 지나 증권을 못 보낸 분이 <b>조용히 사라지는</b> 자리입니다. 그래서
       배정 줄에서 그 단계인 분 <b>전부</b>를 보고, 오늘 목록에 없던 분은
       <b>⚠ N일째</b> 로 따로 세웁니다 — 한 수로 뭉개면 「오늘 3분」 과
       「모두 7분」 이 같은 칸에서 두 답이 됩니다 (0-1번). 날수는 증권 전달일
       (pAt) → 계약일(cAt) 차례로 보고, <b>못 세면 모른다고</b> 적습니다 (1번).
     ★ <b>AP 의 「＋ 주변 사람 추천」</b> 은 이미 있는 recRoute() 를 부릅니다 —
       동네를 묶는 자는 그 하나입니다 (5번).
     ★ <b>단추를 감추지 않습니다</b> (6번) — 미션 다섯 칸·📊 영업활동·「지금 이분」 은
       그대로 있고, 고른 미션은 「✕ 전체」 로 언제든 풉니다.                   */
  var STM_AP_GOAL = 1;              /* 사장님 말씀 「AP- 1건」 — 하루 목표. 여기 한 곳 */
  var STM = [
    /* 🧭 판 X1002 — fl = 도구 「상담 흐름」 의 어느 칸인가(단계 값 · 칸과 메뉴는 TOOLS_GUIDE.col 이 한 곳에서 답함) */
    { k: 'ta', e: '☎️', t: 'TA', st: ['미접촉', 'TA', '부재'], fl: 'TA',
      goal: function () { return T(function () { return g.msN(); }, 0) || 0; },
      aim: '전화로 <b>만날 날짜</b>만 잡고 끊습니다' },
    { k: 'ap', e: '🤝', t: 'AP', st: ['AP'], near: 1, fl: 'AP',
      goal: function () { return STM_AP_GOAL; },
      aim: '만나서 펴 놓고 <b>다음 자리</b>를 잡습니다 · 제안 뒤엔 <b>걸리는 것 한 가지</b>를 받아 냅니다' },
    { k: 'pc', e: '📝', t: 'PC', st: ['PC', 'CS'], fl: 'PC',
      aim: '<b>청약</b> 서류와 <b>날짜</b>를 잡습니다' },
    { k: 'pdel', e: '📜', t: '증권전달', st: ['증권전달'], all: 1, fl: '증권전달',
      aim: '잘 받으셨는지 확인하고 <b>소개 한 분</b>을 여쭙습니다' },
    { k: 'cs', e: '✍️', t: 'CS', st: ['소개완료', '기고객'], fl: '소개완료',
      aim: '<b>고객관리</b> — 소개해 주신 분께 어떻게 됐는지 알려 드리고 · 기고객은 <b>안부</b>부터' }
  ];
  var STM_F = '';                   /* 지금 고른 미션 — 「지금 이분」 을 그 단계로만 좁힙니다 */
  /* 🗺📋 판 X1119 — <b>단계와 동네를 담는 곳은 여기 하나입니다</b> (5번).
     단계를 바꾸거나 풀면 동네도 같이 풀립니다 — 안 그러면 TA 에서 고른 「수지구」 가 PC 로 옮겨 가
     <b>고르지도 않은 동네로 좁힌 채</b> 서게 됩니다. 네 곳(stmGo · stm · rtGo · tlNear)이 이것을 부릅니다. */
  function stmSet(k, rg) { STM_F = k || ''; RG_F = STM_F ? (rg || '') : ''; }
  function stmOf(k) { var i; for (i = 0; i < STM.length; i++) if (STM[i].k === k) return STM[i]; return null; }
  /* ⚠ <b>빈칸도 단계로 가릅니다</b> — 판 X683 · 사장님 말씀 (2026-12-02) 「이걸 분류해서 오늘 할일에 띄어서 연결하고 싶은데 오늘이분? 거기에 맞추어서」.
     자비스 시트 맨 위 「고객 정보 정리 안 됨」(jvGaps · 판 X676 · X682)을 <b>새로 세지 않고</b> 그 줄을 단계 다섯(STM)으로 가르기만 합니다 (5번).
       · 단계 뜻은 STM.st 한 곳 — 미접촉 · TA · 부재 → ☎️ TA · AP → 🤝 AP · PC · 옛 CS(청약) → 📝 PC · 증권전달 → 📜 · 소개완료 · 기고객 → ✍️ CS (판 X858)
       · 계약완료는 다음 걸음이 증권 전달이라 📜 증권전달 칸으로 (계약일이 비면 증권 며칠째를 못 셈 — 그 칸 일입니다)
       · 기고객(고객 365일 명단)은 ✍️ CS 칸 — CS 의 「기고객 안부」 가 그 명단에서 옵니다
       · 단계가 비어 있으면 미접촉으로 봅니다(📊 영업활동과 같은 자) · 다섯 어디에도 안 맞으면 자비스 시트에만 남습니다(안 버림)
     ★ 한 분이 두 칸이 비면 한 줄에 둘 다 적습니다(두 줄로 세면 두 분인 줄 압니다 · 1번). 저장 없음 · 서버 안 부름. */
  function stmKeyOf(st) {
    st = String(st || '').trim() || '미접촉';
    if (st === '계약완료') return 'pdel';
    for (var i = 0; i < STM.length; i++) if (STM[i].st.indexOf(st) >= 0) return STM[i].k;
    return '';
  }
  /* 📌 판 X1103 — <b>총 현재현황</b>: <b>지금</b> 그 단계에 계신 분을 다섯으로 가릅니다.
     사장님 말씀 (2026-12-21) 「단계별 클릭하면 <b>총 현재현황 / 이번달현황 그냥 분리해</b>,
     눌러서 <b>명단이 안나와서 너무 답답해</b>」.
     ★ 단계 뜻은 <b>stmKeyOf 한 곳</b>입니다 (5번) — 여기서 다시 가르지 않습니다.
     ★ 「오늘 챙길 분」(stmRows)과 <b>다른 수</b>입니다. 그래서 줄머리에 <b>「지금」</b> 이라고
       적습니다 — 한 화면이 같은 물음에 두 답을 하지 않게 (0-1번).
     ★ 보고 있는 분(who)만 — 배정 줄을 거르는 자는 actData 하나입니다. */
  function stmBook(db) {
    var o = { ta: [], ap: [], pc: [], pdel: [], cs: [] };
    (db || []).forEach(function (r) { if (!r || !r.id) return; var k = stmKeyOf(r.stage); if (o[k]) o[k].push(r); });
    return o;
  }
  function stmGap(k) { return gapWho(function (q, r) { return r.sk === k; }); }
  /* 빈칸 줄(jvGaps)에서 고른 분들을 <b>한 분 한 줄</b>로 묶는 곳 — 단계(stmGap) · 미션(misGap)이 같이 씁니다 (5번) */
  function gapWho(pick) {
    var Gp = T(jvGaps, null), by = {}, out = [];
    if (!Gp || Gp.st !== 'ok') return out;
    Gp.G.forEach(function (q) {
      q.L.forEach(function (r) {
        if (!r || !T(function () { return pick(q, r); }, false)) return;
        var o = by[r.go];
        if (!o) { o = by[r.go] = { nm: r.nm, lab: r.lab, go: r.go, t: [] }; out.push(o); }
        o.t.push(q.e + ' ' + q.t);
      });
    });
    return out;
  }
  /* 🎯 <b>빈칸을 미션 할 일에도</b> — 판 X685 · 사장님 고름 (2026-12-02) 「빈칸을 미션 할 일에도」.
     오늘의 미션 다섯 중 <b>그 빈칸 때문에 못 하는 미션</b>에 붙입니다. 표는 여기 한 곳 (5번):
       · 📞 전화 · 카톡 ← 📵 전화번호 없음 · 📵 기고객 번호 없음 (걸 수가 없음)
       · 🤝 오늘 약속 ← 📅 약속 날짜 없음 · 🏘 동네 없음 (약속 확인 · 동선을 못 챙김)
       · ✍️ 기록 ← 🗓 기고객 연락 기록 없음 · 📜 계약일 없음 · 🎂 기고객 출생년도 없음 · 🪪 이름 없음 (적어야 할 칸)
       · 🩺 내일 자료 · 📣 SNS ← 없음
     ★ 할 일 수(misItems · 「할 일 N건」)는 <b>안 바꿉니다</b> — 빈칸은 「사람을 만나 끝내는 일」 과 다른 물음이라
       줄 수에 섞으면 머리 · 딱지 · 자비스 줄이 서로 다른 답을 합니다 (1번). 미션 줄 밑 빨간 한 줄 + 미션 시트 맨 위 묶음.
     ★ 세는 자는 jvGaps 하나(새로 안 셈) · 저장 없음 · 서버 안 부름. */
  var MIS_GAP = { call: ['phone', 'cphone'], appt: ['appt', 'dong'], rec: ['cnever', 'cat', 'cby', 'name'] };
  function misGap(m) {
    var ks = MIS_GAP[m && m.j] || [];
    return ks.length ? gapWho(function (q) { return ks.indexOf(q.k) >= 0; }) : [];
  }
  function misGapTxt(L) {
    var c = {};
    L.forEach(function (p) { p.t.forEach(function (t) { c[t] = (c[t] || 0) + 1; }); });
    return '⚠ 정보 빈칸 ' + L.length + '분 — ' + Object.keys(c).map(function (t) { return t.replace(/^\S+ /, '') + ' ' + c[t]; }).join(' · ');
  }
  function misGapHtml(m) {
    var L = T(function () { return misGap(m); }, []) || [];
    if (!L.length) return '';
    var SHOW = 8;
    return '<div class="jvgap" id="hv2MisGap"><b>' + E(misGapTxt(L)) + '</b><p>이 칸이 비어 있으면 이 미션을 자비스가 못 챙겨요. 이름을 누르면 고객 창 — 「고치기」 에서 채우면 빠져요.</p>' +
      L.slice(0, SHOW).map(function (p) {
        return '<div class="gpr"><button type="button" class="gpr-n" onclick="' + p.go + '"><span class="gpw">' + E(p.lab) + '</span> ' + E(p.nm) + '님<small>' + E(p.t.join(' · ')) + ' — 눌러서 채우기</small></button></div>';
      }).join('') +
      (L.length > SHOW ? '<button type="button" class="jvmore" onclick="HOME_V2.jvGap()">나머지 ' + (L.length - SHOW) + '분 — 자비스 시트에서 다 보기 ›</button>' : '') + '</div>';
  }
  function stmGapHtml(m, L) {
    var SHOW = 8;
    return '<div class="stmL gp" id="hv2StmGap"><div class="lb">⚠ ' + E(m.t) + ' 고객 정보 빈칸 ' + L.length + '분 — 채워야 자비스가 오늘 미션에 넣어요</div>' +
      L.slice(0, SHOW).map(function (p) {
        return '<button type="button" onclick="' + p.go + '"><b>' + E(p.nm) + '님</b><small>' + E(p.lab) + ' · ' + E(p.t.join(' · ')) + ' — 눌러서 채우기</small></button>';
      }).join('') +
      (L.length > SHOW ? '<div class="mo">외 ' + (L.length - SHOW) + '분 — 🛰 자비스가 챙기는 중 맨 위에서 다 봐요</div>' : '') + '</div>';
  }
  /* 그 미션의 분들 — <b>오늘 목록에서 가르기만</b> 합니다 (5번) */
  function stmRows(m, L) {
    var list = (L && L.list) || [];
    if (!m) return list;
    return list.filter(function (x) { return x && x.k === 'db' && m.st.indexOf(String(x.tk || '')) >= 0; });
  }
  /* ⚠ 그 단계인데 <b>오늘 목록에 없는 분</b> — 날수 규칙이 빼 버린 분들 */
  function stmOff(m, L) {
    if (!m || !m.all) return [];
    var have = {}, w = who(), all = T(function () { return g.hwhoIsAll(); }, false);
    stmRows(m, L).forEach(function (x) { if (x && x.id) have[x.id] = 1; });
    return (T(function () { return g.AR.db; }, []) || []).filter(function (r) {
      return r && r.id && !have[r.id] && m.st.indexOf(String(r.stage || '')) >= 0 && (all || !w || r.who === w);
    }).map(function (r) {
      var at = r.pAt || r.cAt || '';
      return { id: r.id, nm: nameOf({ t: r.name || '' }),
               d: at ? T(function () { return g.arDaysAgo(at); }, null) : null, rg: r.region || '' };
    }).sort(function (a, b) { return (b.d == null ? -1 : b.d) - (a.d == null ? -1 : a.d); });
  }
  /* 오늘 목록에 <b>이미 선 분</b>의 아이디 — 추천에서 빼려고 (5번) */
  function stmSeen(L) {
    var o = {};
    ((L && L.list) || []).forEach(function (x) { if (x && x.id) o[x.id] = 1; });
    return o;
  }
  function stmHtml(L) {
    /* 배정 줄을 아직 못 읽었으면 <b>아무 칸도 안 세웁니다</b> — 0 은 「없다」 가 아니라 「모른다」 입니다 (1번) */
    if (!T(function () { return g.AR.loaded; }, false)) return '';
    var tot = 0, gT = 0;
    /* 🧭 판 X1058 — F 칸 하나에 <b>오늘 · 이번 달 두 숫자</b>(사장님 고름 2026-12-17 「B · 카드 다섯 · 두 층」 · 목각 오늘_한화면) — 따로 서던 이번 달 줄(stmMonHtml)을 칸 안으로.
       이번 달 수는 그 줄과 같은 자 actData 하나(TA 통화 · AP 약속 · PC 제안·청약 · 증권 전달 · CS 관리·청구) · 명단은 좁힌 머리의 「📊 N월 명단」(actSheet 그대로) */
    var AD = T(function () { return actData(); }, null), mo = AD ? (+AD.ym.slice(5)) + '월' : '';
    var monN = function (k) { return !AD ? null : k === 'ta' ? AD.taN : k === 'ap' ? AD.ap.length : k === 'pc' ? AD.pc.length : k === 'pdel' ? AD.pdel.length : k === 'cs' ? AD.cs.length : null; };
    var h = STM.map(function (m) {
      var c = stmRows(m, L).length, o = stmOff(m, L).length, gl = m.goal ? m.goal() : 0, num = c + o;
      var gp = stmGap(m.k).length;   /* 판 X683 — 그 단계 빈칸 수(사람 수 · 세는 자는 jvGaps) */
      tot += num; gT += gp;
      var cls = [];
      if (STM_F === m.k) cls.push('on');
      if (gl && c >= gl) cls.push('ok');
      if (o) cls.push('late');
      /* 🧭 판 X1058 — F 누르면 「지금 이분」 이 그 단계 분들만(다시 누르면 전체) · 한 판(남은 · 마친 · 밀린)은 좁힌 머리의 「📋 한눈에」 (판 X825 stmPop 그대로) */
      /* 📋 판 X1103 — ① 큰 수는 <b>지금 이 단계에 계신 분</b>(총 현재현황) ② 누르면 <b>명단</b>(stmPop).
         여태 큰 수가 「오늘 챙길 분」 이고 그 밑에 「12월 N」 이 끼어 있어 <b>한 칸에 수가 셋</b>이었고,
         눌러도 「지금 이분」 만 좁혀져 <b>명단이 안 나왔습니다</b> — 사장님 말씀 2026-12-21.
         ★ 좁히는 길은 <b>그 판 안</b>에 그대로 있습니다(「▶ 지금 이분에서 이분들만 차례로」) — 길을 안 지웁니다 (6번).
         ★ 배정 줄을 아직 못 읽었으면 <b>옛 수(오늘 챙길 분)</b>를 그대로 적고 「오늘」 이라고 말합니다 (1번). */
      var bk = (AD && AD.now && AD.now[m.k]) ? AD.now[m.k].length : null;
      return '<button type="button" class="' + cls.join(' ') + '" onclick="HOME_V2.stmPop(\'' + m.k + '\')">' +
        '<em>' + m.e + ' ' + E(m.t) + '</em>' +
        '<b>' + (bk == null ? num : bk) + '<i>' + (bk == null ? ' 오늘' : '명') + '</i></b>' +
        '<small>' + (o ? '오늘 ' + c + ' · <b style="color:var(--warn)">밀린 ' + o + '</b>' : (num ? '오늘 ' + num + '분' : '없어요')) + '</small>' +   /* 오늘 · 밀린 을 한 수로 안 뭉갬(0-1번) */
        '</button>';   /* 📅 「12월 N」 은 아래 <b>따로 한 줄</b>로 섭니다 (판 X1103) */   /* ⚠ 칸마다 「빈칸 n」 도 뺌 — 누르면 여는 한 판(stmPop)에는 그대로 섬 */
    }).join('');
    var f = STM_F ? stmOf(STM_F) : null;
    /* ⚠ 「다섯 단계 N분」 이라고 <b>무엇을 센 수인지</b> 적습니다. 바로 아래 「지금 이분」 의
       「0 / N」 은 <b>오늘 목록 전체</b>(약속·생일·계약완료까지)라 수가 다릅니다 — 그냥
       「모두 N분」 이라 적으면 한 화면이 같은 물음에 두 답을 합니다 (0-1번 · 1번). */
    return '<div class="stm"><div class="stm-h"><b>📋 단계별</b><span>' +
      /* 🤖 판 X1007 — 합계 「N분」 · 「정보 빈칸 N분」 은 뺌(사람 수는 인사 한 줄, 빈칸은 어제 돌아보기 🛰 줄 한 곳 · 목각 ①).
         ★ 칸마다 수는 그대로 서므로 <b>그 수가 무엇인지</b>는 남깁니다 — 「다섯 단계 · 오늘 챙길 분」 (0-1번 · check-stmis) */
      (AD && AD.now ? '지금 이 단계에 계신 분 · <b>누르면 명단</b>' : (tot ? '다섯 단계 · 오늘 챙길 분 · 누르면 명단' : '이 다섯 단계에 오늘 챙길 분은 없어요')) + '</span>' + T(stmGoalHtml, '') + '</div>' +   /* 🎯 판 X1063 C — 목표 한 곳 */
      /* 📋 판 X1039 — B′: 줄머리 「오늘」 한 번 · 바로 밑 같은 칸 차례로 「12월」 · 그 밑 📝 PC 띠 */
      /* 🏷 판 X1103 — 줄머리 <b>「지금」 · 「12월」</b> (판 X1039 의 .lgd 칸을 도로 세웁니다).
         수만 두 줄로 나란히 두면 <b>어느 줄이 무엇인지</b>를 칸마다 적어야 합니다 — 줄머리 한 번이면 됩니다 (0-1번). */
      '<div class="stm-r stm1">' + h + '</div>' + stmMonRow(AD, mo) + T(function () { return pcBarHtml(); }, '') +
      /* 🧭 판 X1063 D — 「단계마다 여는 메뉴 · 도구에서 흐름으로」 줄은 뺌(도구 화면 흐름판 tgFocus 가 그대로 · 같은 길을 두 곳에 안 둠) */
      (f ? '<div class="stm-aim">' + f.e + ' <b>' + E(f.t) + '</b> — ' + f.aim + '</div>' : '') + '</div>';
  }
  /* 📅 판 X1103 — <b>이번달현황</b>을 같은 차례로 <b>따로 한 줄</b>.
     판 X1015 가 세웠던 그 줄이고 CSS(.act-r.act5)도 그대로 있습니다 — 판 X1058 이 단계 칸 안
     「12월 N」 으로 접어 넣으면서 한 칸에 수가 셋이 됐습니다. 사장님 말씀대로 <b>도로 가릅니다</b>.
     ★ 수도 명단도 <b>actData · actSheet 한 곳</b>입니다 (5번) — 여기서 새로 세지 않습니다.
     ★ 사장님 말씀 (2026-12-01) 「영업활동 네칸은 빼지마」 — 그 네 칸이 여기 다섯으로 섭니다. */
  /* ✂ 판 X1105 — 글씨를 15px 로 올리면 「제안·청약」 은 68px 칸을 넘습니다. 두 글자로 줄이되,
     단추 속 숨은 글(em)에는 <b>단계 이름 그대로</b> 남아 읽어 주는 기계가 제대로 읽습니다. */
  var MON_LAB = { ta: '통화', ap: '약속', pc: '제안', pdel: '전달', cs: '관리' };
  function stmMonRow(AD, mo) {
    if (!AD) return '';
    return '<div class="act stmmon"><div class="act-h"><b>📊 ' + E(mo) + ' 한 일</b><span>이번 달 · 누르면 명단</span></div><div class="act-r act5">' +
      STM.map(function (m) {
        var n = T(function () { return m.k === 'ta' ? AD.taN : m.k === 'ap' ? AD.ap.length : m.k === 'pc' ? AD.pc.length : m.k === 'pdel' ? AD.pdel.length : m.k === 'cs' ? AD.cs.length : null; }, null);
        /* 🎯 판 X1105 — 「목표 N」 은 <b>이번 달 수</b>라 이 줄에 붙입니다. 윗줄(지금 몇 명)에 붙여 두었더니
           「지금 3명 · 목표 10」 이 돼 <b>같은 칸에 두 달의 수</b>가 섬였고, 글도 칸을 넘어 터졌습니다 (0-1번). */
        var gl = T(function () { return m.goal ? m.goal() : 0; }, 0);
        return '<button type="button" onclick="HOME_V2.act(\'' + m.k + '\')"><em>' + m.e + ' ' + E(m.t) + '</em>' +
          '<b>' + (n == null ? '–' : n) + '</b><small>' + E(MON_LAB[m.k] || '') + '</small>' +
          (gl ? '<small class="gl">목표 ' + gl + '</small>' : '') + '</button>';
      }).join('') + '</div></div>';
  }
  /* ⚠ 밀려 있던 분 — <b>왜 빠져 있었는지</b> 까지 적습니다. 날수는 tdoWait 한 곳에서 읽습니다 (5번) */
  function stmOffHtml(m, off) {
    var SHOW = 12, w = T(function () { return g.tdoWait(m.st[0]); }, 0);
    return '<div class="stmL"><div class="lb">⚠ ' + E(m.t) + ' 안 된 분 ' + off.length + '분 — ' +
      (w ? w + '일이 지나 ' : '') + '오늘 목록에서 빠져 있었어요</div>' +
      off.slice(0, SHOW).map(function (q) {
        return '<button type="button" onclick="HOME_V2.crm(\'' + Q(q.id) + '\',\'\')"><b>' + E(q.nm) + '님</b>' +
          '<small>' + (q.d == null ? '며칠째인지 몰라요' : q.d + '일째') + (q.rg ? ' · ' + E(q.rg) : '') + '</small></button>';
      }).join('') +
      (off.length > SHOW ? '<div class="mo">외 ' + (off.length - SHOW) + '분 — DB 통합 CRM 에서 다 봐요</div>' : '') + '</div>';
  }
  /* ＋ 그 동네에서 더 만날 분 — 묶는 자는 recRoute 하나입니다 (5번) */
  function stmNearHtml(seen) {
    var R = T(function () { return recRoute(); }, null);
    if (!R || !R.list || !R.list.length) R = { rg: '', list: T(function () { return recAny(); }, []) || [] };
    /* <b>이미 띄운 분은 뺍니다</b> — 같은 분이 두 곳에 서면 두 번 챙기시게 됩니다 (5번) */
    var L = (R.list || []).filter(function (r) { return r && r.id && !(seen || {})[r.id]; });
    if (!L.length) return '';
    return '<div class="stmL near"><div class="lb">＋ 그 동네에서 더 만날 분' + (R.rg ? ' · ' + E(R.rg) : '') + '</div>' +
      L.slice(0, 6).map(function (r) {
        return '<button type="button" onclick="HOME_V2.crm(\'' + Q(r.id) + '\',\'\')"><b>' + E(nameOf({ t: r.name || '' })) + '님</b>' +
          '<small>' + E([r.stage || '첫 전화', [r.region, r.dong].filter(Boolean).join(' ')].filter(Boolean).join(' · ')) + '</small></button>';
      }).join('') + '</div>';
  }
  /* 📊 이번 달 영업활동 (판 X592 · 사장님 말씀 「이번달 영업활동 보고 TA-AP-PC-CS 몇건인지 위와 연결해서」).
     ★ 새로 세는 자 없음 — 배정 줄(AR.db) · 통화 장부(AR.calls) 그대로. 보고 있는 분(hwhoFor · 없으면 나)만.
       TA = 이번 달 통화(calls · 그달 건 통수) · AP = 이번 달로 잡힌 약속(next_appt 가 이번 달) ·
       PC · CS = <b>지금</b> 그 단계인 분(단계를 언제 옮겼는지는 서버에 날짜가 없어 「이번 달」로 지어내지 않음) · 계약 = 계약일이 이번 달.
     ★ 칸을 누르면 그 명단 → 이름을 누르면 그분 CRM(crmGo). */
  function actData() {
    if (!T(function () { return g.AR.loaded; }, false)) return null;
    var w = who() || T(function () { return g.arMyId(); }, ''), ym = ymdPlus(0).slice(0, 7);
    var db = (T(function () { return g.AR.db; }, []) || []).filter(function (r) { return r && r.id && (!w || r.who === w); }), by = {};
    db.forEach(function (r) { by[r.id] = r; });
    var ta = {}, taN = 0;
    (T(function () { return g.AR.calls; }, []) || []).forEach(function (c) {
      if (!c || String(c.d || '').slice(0, 7) !== ym || (w && c.w !== w)) return;
      taN++;
      if (c.b) { var o = ta[c.b] || (ta[c.b] = { n: 0, d: '', r: '' }); o.n++; if (String(c.d) >= o.d) { o.d = String(c.d); o.r = c.r || ''; } }
    });
    /* 판 X858 — PC · CS 칸 뜻은 APEX_STAGE.posOf 한 곳(옛 「CS」 = 청약 중 → PC · 계약완료 · 증권전달 · 소개완료 → CS) */
    var pk = function (r) { return T(function () { return g.APEX_STAGE.posOf(r.stage || '미접촉', r.cAt).k; }, ''); };
    return { ym: ym, by: by, now: stmBook(db), ta: ta, taN: taN, taP: Object.keys(ta).filter(function (id) { return by[id]; }).length,
      ap: db.filter(function (r) { return r.appt && String(r.appt).slice(0, 7) === ym; }).sort(function (a, b) { return String(a.appt) < String(b.appt) ? -1 : 1; }),
      pc: db.filter(function (r) { return pk(r) === 'PC'; }), cs: db.filter(function (r) { return pk(r) === 'CS'; }), won: db.filter(function (r) { return String(r.cAt || '').slice(0, 7) === ym; }),
      /* 📜 판 X1015 — 12월 증권 전달 = 증권 전달일(pAt · policy_sent_at)이 이번 달인 분. 적힌 날짜만 셈 — 날짜가 없으면 안 셈(지어내지 않음 · 1번) */
      pdel: db.filter(function (r) { return String(r.pAt || '').slice(0, 7) === ym; }) };
  }
  function actHtml() {
    var D = actData(); if (!D) return '';
    var t = function (k, lab, n, sm) { return '<button type="button" onclick="HOME_V2.act(\'' + k + '\')"><em>' + lab + '</em><b>' + n + '</b><small>' + sm + '</small></button>'; };
    return '<div class="act"><div class="act-h"><b>📊 ' + (+D.ym.slice(5)) + '월 영업활동</b><span>누르면 명단 · 이름은 CRM</span></div><div class="act-r">' +
      t('ta', 'TA', D.taN, '이번 달 통화') + t('ap', 'AP', D.ap.length, '이번 달 약속') + t('pc', 'PC', D.pc.length, '제안·청약' + (D.won.length ? ' · 계약 ' + D.won.length : '')) +
      t('cs', 'CS', D.cs.length, '관리·청구') + '</div></div>';
  }
  function actSheet(k) {
    var D = actData(); if (!D) { try { g.toast('배정 줄을 아직 못 읽었어요 — 잠시 뒤 다시'); } catch (e) {} return; }
    var mo = (+D.ym.slice(5)) + '월', md = function (d) { d = String(d || ''); return d.length >= 10 ? (+d.slice(5, 7)) + '/' + (+d.slice(8, 10)) : ''; };
    var R = [], h1 = '', sub = '';
    var one = function (r, s) { R.push({ id: r.id, nm: nameOf({ t: r.name || '' }) + '님', s: s }); };
    if (k === 'ta') {
      h1 = '📞 ' + mo + ' TA — 통화 ' + D.taN + '통'; sub = '이번 달 건 분 ' + D.taP + '명 · 최근 건 분부터';
      Object.keys(D.ta).filter(function (id) { return D.by[id]; }).sort(function (a, b) { return D.ta[a].d < D.ta[b].d ? 1 : -1; })
        .forEach(function (id) { var o = D.ta[id]; one(D.by[id], o.n + '통 · 마지막 ' + md(o.d) + (o.r ? ' ' + o.r : '') + ' · 지금 ' + (D.by[id].stage || '미접촉')); });
    } else if (k === 'ap') {
      h1 = '🤝 ' + mo + ' AP — 약속 ' + D.ap.length + '건'; sub = '이번 달로 잡힌 약속 · 날짜 차례';
      D.ap.forEach(function (r) { one(r, md(r.appt) + ' ' + String(r.appt).slice(11, 16) + ' · 지금 ' + (r.stage || '미접촉') + (r.region ? ' · ' + r.region : '')); });
    } else if (k === 'pdel') {
      h1 = '📜 ' + mo + ' 증권 전달 — ' + D.pdel.length + '건'; sub = '증권 전달일이 ' + mo + '로 적힌 분 · 날짜 차례';
      D.pdel.slice().sort(function (a, b) { return String(a.pAt) < String(b.pAt) ? -1 : 1; }).forEach(function (r) { one(r, '전달 ' + md(r.pAt) + ' · 지금 ' + (r.stage || '') + (r.region ? ' · ' + r.region : '')); });
    } else if (k === 'pc' || k === 'cs') {
      var L = k === 'pc' ? D.pc : D.cs, won = function (v) { var m = Math.round((+v || 0) / 10000); return m > 0 ? m + '만원' : ''; };
      h1 = (k === 'pc' ? '📝 PC — 지금 제안·청약 중 ' : '📮 CS — 증권전달 · 관리 · 청구 ') + L.length + '명';
      sub = '지금 이 단계인 분' + (k === 'pc' && D.won.length ? ' · ' + mo + ' 계약 ' + D.won.length + '건은 맨 아래' : '');
      L.forEach(function (r) { one(r, [r.appt ? '약속 ' + md(r.appt) : '', won(r.expect) ? '목표 계약금액 ' + won(r.expect) : '', r.region || ''].filter(Boolean).join(' · ') || '다음 걸음 적기'); });
      if (k === 'pc') D.won.forEach(function (r) { one(r, '✓ 계약 ' + md(r.cAt) + (won(r.contract) ? ' · ' + won(r.contract) : '')); });
    } else return;
    var SHOW = 60;
    sheet('<h1>' + E(h1) + '</h1><div class="sub">' + E(sub) + ' · 이름을 누르면 그분 CRM 에서 고쳐요</div>' +
      (R.length ? '<div class="list" style="margin-top:12px">' + R.slice(0, SHOW).map(function (p) {
        return '<button type="button" class="li" onclick="HOME_V2.crm(\'' + Q(p.id) + '\',\'\')"><span class="e">✏️</span><div class="tx"><div class="t1">' + E(p.nm) + '</div><div class="t2">' + E(p.s) + '</div></div><span class="ar">›</span></button>';
      }).join('') + '</div>' + (R.length > SHOW ? '<div class="sub" style="margin-top:8px">외 ' + (R.length - SHOW) + '명 — DB 통합 CRM 에서 다 봐요</div>' : '')
        : '<div class="say" style="margin-top:12px">아직 없어요</div>') +
      '<button type="button" class="btn g" style="margin-top:12px" onclick="HOME_V2.close();go(\'crm\')">DB 통합 CRM 열기</button>');
  }
  /* ══ 📝 <b>PC 띠 · PC 한 판 · 컨셉 · 목표업적</b> — 판 X1039 ══════════════════════════════════════
     사장님 말씀 (2026-12-18) 「PC 누르면, 컨셉 + 목표업적 입력하는 칸을 단계별과 월별 영업활동 같이 만들어서 같이 터치하고 관리할 수 있도록」
       → 「우선 B인데 조금 더 다듬고 PC는 누르면 고객 누르면 어떻게 되는지 재구성해줘」 → 목각 docs/mokgak/단계월별_PC컨셉.html 「응 목각대로 하고」.
     ★ <b>PC 분은 새로 세지 않습니다</b> — actData().pc(APEX_STAGE.posOf 가 PC 라고 답한 분 · 12월 영업활동 PC 칸과 같은 자) · 오늘 분은 stmRows(PC) 그대로.
     ★ 목표업적 = 있던 「목표 계약금액」 칸(expect_premium · 원) · 컨셉 = 배정 줄 새 칸 dbs.concept(migration_92 · 40자). 저장은 pexSave 한 곳(pipeline_save).
       서버에 칸이 아직 없으면(AR.noConcept · 줄의 concept 가 undefined) 컨셉 칸을 <b>안 세웁니다</b> — 적어도 안 남는 칸을 세우면 거짓말입니다 (1번).
     ★ 이름을 누르면 할 일 띠(cusQPcStart · index.html) — PC 관리 1/N, 컨셉 · 목표업적 · ✓ 계약됐어요 · 다음 PC 분. */
  var PC_CF = ['보장 정리', '치료비 통장', '간병', '연금 · 노후', '저축 · 목돈', '달러', '상속 · 증여'], PC_TAB = 'today', PC_ED = { id: '', cf: '', back: 0 };
  function pcData() {
    var D = actData(); if (!D) return null;
    var L = T(function () { return g.hmLeft(); }, null), m = stmOf('pc'), on = {};
    (T(function () { return stmRows(m, L); }, []) || []).forEach(function (x) { if (x && x.id) on[x.id] = 1; });
    var all = D.pc.slice(), sum = 0, cfN = 0, cfOk = false;
    all.forEach(function (r) { sum += manOf(r.expect); if (r.concept !== undefined) cfOk = true; if (r.concept) cfN++; });
    var wonS = 0; D.won.forEach(function (r) { wonS += manOf(r.contract); });
    return { D: D, all: all, today: all.filter(function (r) { return on[r.id]; }), sum: sum, cfN: cfN, cfOk: cfOk, won: D.won, wonS: wonS, mo: (+D.ym.slice(5)) + '월' };
  }
  function pcBarHtml() {
    var P = pcData(); if (!P || (!P.all.length && !P.won.length)) return '';
    var miss = P.all.filter(function (r) { return !manOf(r.expect) || (P.cfOk && !r.concept); }).length;
    return '<button type="button" class="pcbar" onclick="HOME_V2.pcBoard()"><b>📝 PC ' + P.all.length + '분</b><span>' +
      '목표업적 ' + (P.sum ? P.sum + '만' : '안 적힘') + (P.cfOk ? ' · 컨셉 ' + P.cfN + '/' + P.all.length : '') +
      ' · ' + P.mo + ' 계약 ' + P.won.length + '건' + (P.wonS ? ' ' + P.wonS + '만' : '') +
      (miss ? ' · <i>채울 분 ' + miss + '</i>' : '') + '</span><span class="ar">›</span></button>';
  }
  function pcRowHtml(r, P) {
    var man = manOf(r.expect), id = Q(r.id), md = function (d) { d = String(d || ''); return d.length >= 10 ? (+d.slice(5, 7)) + '/' + (+d.slice(8, 10)) : ''; };
    return '<div class="pcrow"><button type="button" class="nm" onclick="HOME_V2.pcGo(\'' + id + '\')">' + E(nameOf({ t: r.name || '' })) + '님 <small>' +
      E([r.appt ? '약속 ' + md(r.appt) : '', r.region || ''].filter(Boolean).join(' · ')) + '</small><i>고객 창 ›</i></button>' +
      '<div class="fx">' + (r.concept === undefined ? '' : '<button type="button" class="' + (r.concept ? '' : 'miss') + '" onclick="HOME_V2.pcEdit(\'' + id + '\')">' + (r.concept ? '🎯 ' + E(r.concept) : '🎯 컨셉 ＋') + '</button>') +
      '<button type="button" class="' + (man ? '' : 'miss') + '" onclick="HOME_V2.pcEdit(\'' + id + '\')">' + (man ? '💰 목표 ' + man + '만' : '💰 목표업적 ＋') + '</button></div></div>';
  }
  function pcBoard(tab) {
    var P = pcData(); if (!P) { try { g.toast('배정 줄을 아직 못 읽었어요 — 잠시 뒤 다시'); } catch (e) {} return; }
    if (tab) PC_TAB = tab === 'mon' ? 'mon' : 'today';
    var L = PC_TAB === 'mon' ? P.all : P.today;
    var md = function (d) { d = String(d || ''); return d.length >= 10 ? (+d.slice(5, 7)) + '/' + (+d.slice(8, 10)) : ''; };
    sheet('<h1>📝 PC 한 판 — 청약</h1><div class="sub">청약 서류와 날짜를 잡는 분들 · 컨셉과 목표업적을 여기서 바로 적어요</div>' +
      '<div class="pcq"><div><b>' + P.all.length + '분</b><small>지금 PC</small></div><div><b>' + (P.sum ? P.sum + '만' : '—') + '</b><small>목표업적 합</small></div>' +
      '<div><b>' + P.won.length + '건' + '</b><small>' + P.mo + ' 계약' + (P.wonS ? ' ' + P.wonS + '만' : '') + '</small></div></div>' +
      '<div class="pctab"><button type="button" class="' + (PC_TAB === 'today' ? 'on' : '') + '" onclick="HOME_V2.pcBoard(\'today\')">오늘 ' + P.today.length + '분</button>' +
      '<button type="button" class="' + (PC_TAB === 'mon' ? 'on' : '') + '" onclick="HOME_V2.pcBoard(\'mon\')">지금 PC 전부 ' + P.all.length + '분</button></div>' +
      (L.length ? L.map(function (r) { return pcRowHtml(r, P); }).join('') +
        '<button type="button" class="btn p" style="margin-top:12px" onclick="HOME_V2.pcRun()">▶ 이 ' + L.length + '분 차례로 보기</button>'
        : '<div class="say" style="margin-top:12px">' + (PC_TAB === 'today' ? '오늘 챙길 PC 분은 없어요 — 「지금 PC 전부」 에서 보세요' : '지금 PC 단계인 분이 없어요') + '</div>') +
      (PC_TAB === 'mon' && P.won.length ? '<div class="sub" style="margin-top:14px">✓ ' + P.mo + ' 계약 ' + P.won.length + '건</div>' + P.won.map(function (r) {
        return '<div class="pcrow"><button type="button" class="nm" onclick="HOME_V2.crm(\'' + Q(r.id) + '\',\'\')">' + E(nameOf({ t: r.name || '' })) + '님 <small>계약 ' + md(r.cAt) + (manOf(r.contract) ? ' · ' + manOf(r.contract) + '만' : '') + '</small><i>›</i></button></div>';
      }).join('') : '') +
      '<button type="button" class="btn g" onclick="HOME_V2.close()">닫기</button>');
  }
  function pcList() { var P = pcData(); if (!P) return []; return (PC_TAB === 'mon' ? P.all : P.today).map(function (r) { return r.id; }); }
  function pcTodo() { var m = stmOf('pc'); return m ? String(m.aim).replace(/<[^>]*>/g, '') : ''; }
  function pcRun() { var ids = pcList(); close(); try { g.cusQPcStart(ids, pcTodo()); } catch (e) {} }
  /* 이름 하나 — 그분부터 그 탭 차례로(앞분들은 이미 보셨을 수 있어 그분부터) */
  function pcGo(id) {
    var ids = pcList(), i = ids.indexOf(String(id)); close();
    if (i < 0) ids = [String(id)]; else ids = ids.slice(i);
    try { g.cusQPcStart(ids, pcTodo()); } catch (e) { crmGo(id, ''); }
  }
  function pcEdit(id, fromWin) {
    var r = dbr(id); if (!r) { try { g.toast('그분 줄을 아직 못 읽었어요 — 잠시 뒤 다시'); } catch (e) {} return; }
    PC_ED = { id: String(id), cf: r.concept || '', back: fromWin ? 0 : 1 };
    var cfOn = r.concept !== undefined, man = manOf(r.expect);
    sheet('<h1>' + E(nameOf({ t: r.name || '' })) + '님 — 컨셉 · 목표업적</h1><div class="sub">DB · 업적관리 · EM 상담 보드와 같은 줄에 적혀요</div>' +
      (cfOn ? '<h2>🎯 컨셉</h2><div class="cfchips" id="hv2Cf">' + PC_CF.map(function (c) {
        return '<button type="button" class="' + (PC_ED.cf === c ? 'on' : '') + '" onclick="HOME_V2.pcCf(this,\'' + Q(c) + '\')">' + E(c) + '</button>';
      }).join('') + '</div><input class="cfin" id="hv2CfIn" maxlength="40" placeholder="✏️ 직접 — 40자까지" value="' + E(PC_CF.indexOf(PC_ED.cf) < 0 ? PC_ED.cf : '') + '" oninput="HOME_V2.pcCf(null,this.value)">'
        : '<div class="say">컨셉 칸이 아직 서버에 없어요 — 목표업적만 적어요</div>') +
      '<h2>💰 목표업적 (월 보험료)</h2><label class="numin"><input id="hv2Num" type="number" inputmode="numeric" min="0" value="' + (man || '') + '" placeholder="0"><span>만원</span></label>' +
      '<div class="chipr" style="margin-top:6px">' + PEX_Q.concat([50]).map(function (q) { return '<button type="button" onclick="HOME_V2.numQ(' + q + ')">' + q + '<small>만원</small></button>'; }).join('') + '</div>' +
      '<button type="button" class="btn p" onclick="HOME_V2.pcPut()">저장</button><button type="button" class="btn g" onclick="' + (PC_ED.back ? 'HOME_V2.pcBoard()' : 'HOME_V2.close()') + '">' + (PC_ED.back ? '← PC 한 판' : '닫기') + '</button>');
  }
  function pcCf(b, v) {
    v = String(v || '').slice(0, 40); PC_ED.cf = v;
    var box = el('hv2Cf'); if (box) [].forEach.call(box.children, function (x) { x.classList.toggle('on', x === b); });
    if (b) { var i = el('hv2CfIn'); if (i) i.value = ''; }
  }
  function pcPut() {
    var id = PC_ED.id, r = dbr(id); if (!r) return;
    var v = numVal(), patch = {}, loc = {}, back = PC_ED.back;
    if (r.concept !== undefined && PC_ED.cf !== (r.concept || '')) { patch.concept = PC_ED.cf; loc.concept = PC_ED.cf; }
    if (v && v !== manOf(r.expect)) { patch.expect_premium = String(toWon(v)); loc.expect = toWon(v); }
    if (!Object.keys(patch).length) { if (back) pcBoard(); else close(); return; }
    pexSave(id, patch, function () {
      try { g.hdbLocal(id, loc); } catch (e) {}
      if (loc.expect) { try { g.hmPexPut(id, loc.expect); } catch (e1) {} }
      cusSync(id, patch);
      try { g.toast('저장했어요' + (patch.concept !== undefined ? ' · 컨셉 「' + (patch.concept || '비움') + '」' : '') + (v && loc.expect ? ' · 목표업적 ' + v + '만원' : '')); } catch (e2) {}
      paint();
      try { var t = g.document.getElementById('cusTodo'); if (t && typeof g.cusTodoHtml === 'function') t.outerHTML = g.cusTodoHtml(); } catch (e3) {}
      if (back) pcBoard();
    });
  }
  /* 🎯🛰 <b>미션과 챙기는 중을 한 줄로</b> (판 X599 · 사장님 말씀 2026-11-28
       「자비스가 챙기는중 이 오늘의 미션하고 비슷한데, 이걸 <b>하나로 오늘 할일을
        따라가면서 할수 있도록</b> 하고 싶어, 오늘의 미션은 <b>그냥 알려만 주는거라서</b> 아쉽거든」).

     ⚠ <b>재어 보니 사장님 말씀대로였습니다.</b> 같은 분이 두 칸에 나란히 서 있었고
       (홍길동마님 16:00 약속이 미션 ②와 챙기는 중 「오늘」 양쪽에, 내일 약속이 미션 ④와
       「노쇼」 양쪽에), <b>할 수 있는 단추는 한쪽에만</b> 있었습니다 —
       미션 시트의 「자비스가 짠 순서」 는 <b>다른 화면으로 보내는 단추가 8·3·5·3·2개</b>인데
       그 자리에서 끝내는 단추는 1~2개뿐이었고, 챙기는 중은 줄마다 2~4개였습니다.

     ★ <b>여기가 「이 미션에 딸린 오늘 할 일」 을 답하는 한 곳</b>입니다 (5번).
       세는 자를 새로 만들지 않습니다 — 걸 분은 hmLeft, 오늘 약속은 apptRows(hmSteps),
       지난 약속·내일 약속 확인은 jvData 그대로입니다.
     ★ <b>약속은 두 자리에서 옵니다</b> — 달력(hmSteps)과 배정 줄(AR.db). 한쪽에만 있는
       분이 있을 수 있어 <b>둘을 합치되 이름+시각이 같으면 한 줄</b>로 둡니다. 어느 한쪽을
       버리면 그 분이 통째로 사라집니다 (1번).                                        */
  function misKey(nm, hm) { return String(nm || '').replace(/\s+/g, '') + '@' + String(hm || ''); }
  /* 📌 <b>이미 임자가 있는 분</b> — 약속 · 약속 지남 · 내일 확인 · 증권 · 소개.
     묻는 곳은 여기 하나입니다 (5번) — 갈래가 늘어도 여기만 보탭니다. */
  function misClaimed() {
    var o = {}, J = jvOnce();
    /* ⚠ <b>오늘 넘긴 분(K)도 임자가 있는 분</b>입니다. 처음에 남은 줄(L)만 보았더니,
       「약속 지남」 을 ⏭ 오늘 넘김 으로 치우자 그분이 임자를 잃고 <b>📞 전화 줄로
       되살아났습니다</b> — 치웠는데 다른 데서 또 뜨면 치운 것이 아닙니다 (1번). */
    (J.L || []).concat(J.K || []).forEach(function (x) { if (x && x.id) o[x.id] = x.g; });
    return o;
  }
  /* ⚡ 한 번 그리는 동안 <b>jvData 는 한 번만</b> 돕니다 (7번) — 미션 다섯이 저마다 부르면
     달력(mcalItems)을 다섯 번 훑습니다. 그릴 때마다 비웁니다(아래 html). */
  var JVC = null;
  function jvOnce() { if (!JVC) JVC = T(jvData, null) || { L: [], K: [], P: [], D: [] }; return JVC; }
  /* ⚠ <b>다시 그리기 전에는 반드시 비웁니다.</b> 처음에 html() 에서만 비웠더니,
     「⏭ 오늘 넘김」 을 눌러 시트를 다시 그릴 때 <b>낡은 값을 그대로 써서 줄이 안 빠졌습니다</b> —
     눌러도 아무 일이 없는 것처럼 보입니다 (1번). 아끼려다 거짓말을 하면 안 됩니다. */
  function jvFresh() { JVC = null; MIC = {}; GPC = null; }
  /* ⚡ 한 번 그리는 동안 <b>미션마다 한 번만</b> 묻습니다 (7번) — 머리의 「할 일 N건」 과
     줄 펴기가 저마다 부르면 같은 것을 두 번 셉니다. 그릴 때마다 비웁니다(jvFresh). */
  var MIC = {};
  /* 🌱 <b>가벼운 것부터</b> — 판 X658 · 사장님 말씀 (2026-12-01) 「가볍게 시작할수 있는것부터 따라가게 해주고」.
     오늘 챙길 분(hmLeft)의 차례만 바꿉니다 — 누가 서는지 · 몇 분인지는 그대로(새로 세지 않음 · 5번).
       0 = 카톡 한 통으로 끝나는 분(안부 · 관리 — 문구가 이미 서 있음)
       1 = 아는 분 이어가기(연락 · 만남 · 제안 · 청약 · 약속 — 이미 말을 나눈 분)
       2 = 처음 거는 분(미접촉 · 부재 — 가장 무거운 첫 전화)
     같은 무게 안에서는 원래 차례 그대로(오늘 목록이 정한 급한 차례를 안 흔듦).
     ★ 「지금 이분」 카드 · 📞 미션 줄 · 자비스 한 마디가 <b>같은 차례</b>를 씁니다(한 화면 두 답 금지 · 1번). */
  function lightW(x) {
    if (!x) return 3;
    if (x.k === 'touch') return 0;
    if (x.k === 'db' && /^(미접촉|부재)$/.test(String(x.tk || ''))) return 2;
    return 1;
  }
  function lightOrd(L) {
    return (L || []).map(function (x, i) { return { x: x, i: i, w: lightW(x) }; })
      .sort(function (a, b) { return (a.w - b.w) || (a.i - b.i); }).map(function (o) { return o.x; });
  }
  function misItems(m) {
    if (MIC[m.j]) return MIC[m.j];
    return (MIC[m.j] = misItemsOf(m));
  }
  function misItemsOf(m) {
    var J = jvOnce();
    var jg = function (f) { return (J.L || []).filter(f); };
    if (m.j === 'call') {
      /* ⚠ hmLeft 는 <b>오늘 챙길 분 전부</b>입니다 — 그대로 쓰면 이미 다른 자리가 임자인 분까지
         여기 또 섭니다. 재어 보니 홍길동가·나님은 「약속 지남」(③)에도, 홍길동다님은
         「내일 확인」(④)에도, 홍길동라님은 「증권 전달」(챙기는 중)에도 서 있었습니다.
         한 분을 두 줄로 세우면 <b>어느 줄을 눌러야 하는지</b> 알 수 없습니다 (1번·5번).
       ★ 그래서 <b>임자가 있는 분은 뺍니다</b> — 약속(②) · 약속 지남(③) · 내일 확인(④) ·
         증권 · 소개(챙기는 중). 「지금 이분」 카드는 그대로 전부 들고 있어 빠지지 않습니다 (6번). */
      var own = misClaimed();
      return lightOrd((T(function () { return g.hmLeft(); }, { list: [] }) || { list: [] }).list || [])   /* 🌱 가벼운 분부터 (판 X658) */
        .filter(function (x) { return x && x.k !== 'appt' && !(x.id && own[x.id]); })
        .map(function (x) {
          return { kind: 'call', key: x.key, x: x, w: '전화', t: nameOf(x) + '님', s: strip(x.s || '') || '전화 → 안 받으시면 카톡' };
        });
    }
    if (m.j === 'appt') {
      var out = [], seen = {};
      apptRows().left.forEach(function (x) {
        var hh = misTm(x.s), nm = nameOf(x);
        seen[misKey(nm, hh)] = 1;
        out.push({ kind: 'appt', key: x.key, x: x, w: hh || '약속', t: nm + '님', s: '가기 전 확인 카톡 → 만나면 「🤝 만났어요」' });
      });
      jg(function (x) { return x.g === 'appt' && x.w === '오늘'; }).forEach(function (x) {
        var mm = /([^ ]+)님 (\d{1,2}:\d{2})/.exec(String(x.t || '')), nm = mm ? mm[1] : '', hh = mm ? mm[2] : '';
        if (nm && seen[misKey(nm, hh)]) return;        /* 달력 쪽에 이미 있는 분 (5번) */
        out.push({ kind: 'jv', jx: x, w: x.w, t: x.t });
      });
      return out;
    }
    if (m.j === 'rec') return jg(function (x) { return x.g === 'late'; }).map(function (x) { return { kind: 'jv', jx: x, w: x.w, t: x.t }; });
    if (m.j === 'prep') return jg(function (x) { return x.g === 'appt' && x.w === '노쇼'; }).map(function (x) { return { kind: 'jv', jx: x, w: x.w, t: x.t }; });
    return [];
  }
  /* 한 줄 = 이름 + 무엇 + <b>그 자리에서 끝내는 단추</b>. 단추는 <b>있던 것</b>만 부릅니다 —
     챙기는 중 줄은 jvBtns 그대로, 전화·약속은 hmQfin(「이분 끝」 과 같은 칸) 과 지금 이분 카드. */
  function misItemRow(it, i) {
    if (it.kind === 'jv') return jvRow(it.jx);
    var nm = String(it.t || ''), b = '';
    if (it.kind === 'call') {
      b = '<button type="button" class="p" onclick="' + nmGo(it.x) + '">💬 카드 열기</button>' +
          '<button type="button" class="y" onclick="HOME_V2.misNext(\'' + Q(it.key) + '\',' + i + ')">✓ 했어요 · 다음은?</button>';
    } else {
      b = '<button type="button" class="y" onclick="HOME_V2.misApt(\'' + Q(it.key) + '\',' + i + ')">✓ 다녀왔어요</button>' +
          '<button type="button" class="p" onclick="HOME_V2.misRail(\'' + Q(it.key) + '\')">🤝 만났어요</button>';
    }
    return '<div class="jvr"><button type="button" class="jvr-n" onclick="' + nmGo(it.x) + '"><span class="jvw on">' + E(it.w) + '</span> ' + E(nm) +
      (it.s ? '<small>' + E(it.s) + '</small>' : '') + '</button><div class="jvr-b">' + b + '</div></div>';
  }
  function misItemsHtml(R, max, i) {
    if (!R || !R.length) return '';
    var S = max ? R.slice(0, max) : R;
    return '<div class="mis-it">' + S.map(function (x) { return misItemRow(x, i); }).join('') +
      (max && R.length > max ? '<button type="button" class="jvmore" onclick="HOME_V2.mis(' + i + ')">나머지 ' + (R.length - max) + '건 — 여기서 그대로 ›</button>' : '') + '</div>';
  }
  function misPlan(m) {
    var R = [], cl = 'HOME_V2.close();';
    var add = function (t, s, go) { R.push({ t: t, s: s || '', go: go || '' }); };
    var op = function (x) { return nmGo(x); };
    var tab = function (id) { return cl + 'go(\'' + Q(id) + '\')'; };
    var door = cl + 'hmDoorGo(\'\',\'\')', rail = cl + 'HOME_V2.step(0)';
    var appts = function () { return (T(function () { return g.hmSteps(); }, []) || []).filter(function (x) { return x && x.k === 'appt'; }); };
    if (m.j === 'call') {
      var L = lightOrd((T(function () { return g.hmLeft(); }, { list: [] }) || { list: [] }).list || []);   /* 🌱 판 X658 */
      L.slice(0, 5).forEach(function (x) { add('📞 ' + nameOf(x) + '님', strip(x.s || '') || '전화 → 안 받으시면 카톡', op(x)); });
      if (L.length > 5) add('나머지 ' + (L.length - 5) + '분', '지금 이분 카드에서 한 분씩 넘기며', rail);
      if (L.length) add('💬 안 받으신 분은 그 자리에서 카톡', '카드의 카톡 문구 복사 → 보내기', rail);
      else add('오늘 챙길 분은 다 챙겼어요', 'DB 통합 CRM 에서 새 분 걸기', tab('crm'));
    } else if (m.j === 'appt') {
      var A = apptRows();
      A.left.forEach(function (x) { var h = misTm(x.s); add('🤝 ' + (h ? h + ' ' : '') + nameOf(x) + '님', '가기 전 확인 카톡 → 만나면 「🤝 만났어요」', op(x)); });
      if (A.left.length) add('🧭 들고 갈 이번 달 상품', '상품전략에서 이분 상황 하나 고르기', door);
      else add(A.all ? '오늘 약속 ' + A.all + '곳을 다 챙겼어요 👏' : '오늘은 잡힌 약속이 없어요', '달력에서 이번 주 약속 보기', tab('mycal'));
    } else if (m.j === 'rec') {
      var n = misCalls(), c6 = ckItem('d6'), c8 = ckItem('d8');
      add('✍️ ' + (n ? '오늘 건 ' + n + '통 — 결과 한 줄씩' : '걸 때마다 그 자리에서 결과 한 줄'), c6.d || 'TA완료 · 부재 · 거절 · 상담', tab(c6.tab || 'crm'));
      appts().slice(0, 4).forEach(function (x) { add('📝 ' + nameOf(x) + '님 팩트파인딩', c8.d || '소득 · 지출 · 기존보험 · 걱정', tab(c8.tab || 'fact_find')); });
      add('📅 다시 걸 분은 날짜 잡기', '부재 · 「나중에」 하신 분 — 달력에', tab('mycal'));
    } else if (m.j === 'prep') {
      var D = misDb(ymdPlus(1)), c9 = ckItem('d9');
      D.slice(0, 4).forEach(function (r) { var h = misTm(String(r.appt).slice(11, 16)); add('🩺 내일 ' + (h ? h + ' ' : '') + nameOf({ t: r.name || '' }) + '님', '증권 받기 카톡 → 받았으면 판독 → 제안 초안', tab(c9.tab || 'frmake')); });
      if (D.length) add('🧭 이번 달 상품 맞춰 보기', '내일 만날 분 상황에 맞는 상품 한 장', door);
      else add('내일 약속 잡기', '오늘 통화에서 「언제 뵐까요?」 한 번 더', rail);
    } else if (m.j === 'sns') {
      var wd = new Date(ymdPlus(0) + 'T00:00:00Z').getUTCDay();
      if ([1, 2, 4, 5].indexOf(wd) < 0) add('오늘은 쉬는 날이에요', '올리면 덤 — 지난 글 댓글 · DM 답하기', '');
      add('① 주제 하나 고르기', '이번 달 상품전략 · 고객이 자주 묻는 것', door);
      add('② 캐러셀 한 장 만들기', '콘텐츠에서 카드 만들기', tab('content'));
      add('③ 심의 받은 문구로 올리기', '블로그 · 인스타는 게시물마다 심의', '');
      add('④ 댓글 · DM 에 답하기', '그날 안에', '');
    }
    return R;
  }
  function misPlHtml(R, max, i) {
    if (!R || !R.length) return '';
    var S = max ? R.slice(0, max) : R;
    return '<div class="mis-pl">' + S.map(function (p, k) {
      var inn = '<span class="no">' + (k + 1) + '</span><span class="tx"><b>' + E(p.t) + '</b>' + (p.s ? '<small>' + E(p.s) + '</small>' : '') + '</span>';
      return p.go ? '<button type="button" onclick="' + p.go + '">' + inn + '<span class="ar">›</span></button>' : '<div>' + inn + '</div>';
    }).join('') + (max && R.length > max ? '<button type="button" class="more" onclick="HOME_V2.mis(' + i + ')">자비스가 짠 할 일 ' + R.length + '가지 모두 보기 ›</button>' : '') + '</div>';
  }
  function misState(m) {
    if (m.appt) {
      var A = apptRows();
      return { done: !A.left.length, sub: A.all ? (A.all - A.left.length) + ' / ' + A.all + '곳 · 만나면 「🤝 만났어요」' : '오늘 약속 없음', n: A.all };
    }
    var ck = T(function () { return g.hmMsCk(); }, {}) || {}, k = 0;
    m.ck.forEach(function (id) { if (ck[id]) k++; });
    return { done: k === m.ck.length, sub: m.ck.map(function (id) { return (ck[id] ? '✓ ' : '') + ckItem(id).t; }).join(' · '), k: k };
  }
  /* 🎯 판 X592 — 사장님 말씀 「오늘의 미션과 지금 이분을 합쳐서 효율적인 방안을 만들자」:
     한 카드 = 미션 다섯 줄 → 📊 이번 달 영업활동(TA · AP · PC · CS) → 「지금 이분」 카드(옆으로 넘김).
     지금 할 미션이 📞 · 🤝 면 사람 카드가 바로 밑에 서니 세 줄 순서는 안 세움(시트엔 그대로) · ✍️ 🩺 📣 는 세 줄 순서. */
  /* 🧭 판 X998 — 「지금 할 일 한 줄」 (사장님 말씀 2026-12-17 「오늘에서 더 효율적으로 관리하고 싶은데 너라면 설계사들을 어떻게 가르칠거니」 → A + C).
     가르치는 것은 메뉴가 아니라 <b>하루 세 번 여는 법</b> 하나입니다 — ☀️ 아침 5분 · 🤝 만남 사이 · 🌙 퇴근 5분.
     ★ 때마다 볼 미션은 이 표 <b>한 곳</b>에 둡니다(5번). 끝났나는 새로 세지 않고 misState 그대로 · 말은 misSay 그대로.
     ★ 시각은 이 기기의 시계 · 그때 미션을 다 끝냈으면 「다음 때」 를 알려 줍니다 · 하루를 다 끝냈으면 안 섭니다(밑 「오늘 미션 완료」 가 그 자리). */
  var NOW_SLOT = [
    { to: 11, e: '☀️', t: '아침 5분', mi: [0, 1], next: '낮에는 만난 분 기록' },
    { to: 18, e: '🤝', t: '만남 사이', mi: [1, 2], next: '퇴근 전 5분 — 기록 · 내일 준비' },
    { to: 24, e: '🌙', t: '퇴근 5분', mi: [2, 3, 4], next: '' }
  ];
  function nowSlot(hr) { for (var i = 0; i < NOW_SLOT.length; i++) if (hr < NOW_SLOT[i].to) return NOW_SLOT[i]; return NOW_SLOT[NOW_SLOT.length - 1]; }
  function nowHtml(S) {
    var sl = nowSlot(new Date().getHours()), k = -1;
    sl.mi.forEach(function (i) { if (k < 0 && S[i] && !S[i].done) k = i; });
    if (k < 0) {
      if (!sl.next) return '';
      return '<div class="now1 ok"><span class="now1-t"><span class="now1-s">' + sl.e + ' ' + E(sl.t) + '</span> <b>✓ 지금 할 일은 끝났어요</b><small>' + E('다음: ' + sl.next) + '</small></span></div>';
    }
    var m = MIS[k], say = T(function () { return misSay(m); }, null);
    /* 🤖 판 X1007 — 「30P 중 0P」 는 600클럽 줄 한 곳 · 여기는 <b>오늘 다듬을 한 가지</b>(어제 돌아보기 · 🌙 에서 고른 것)를 같이 적음 */
    var tu = T(function () { var o = tuneMine(), D = o ? null : yrvDay(ymdPlus(-1)), a = o || yrvTune(D); return a ? tuneOf(a.k) : null; }, null);
    /* 🗜 판 X1064 안 B — 📞 고객관리 + 600클럽이면 안 섬: 바로 밑 「지금 이분」 카드가 곧 그 일이라 같은 말이 두 번 섰음
       (다듬을 것은 맨 위 어제 돌아보기가 말함) · 낮 · 퇴근의 다른 일은 한 줄로 그대로 */
    if (m.j === 'call' && T(function () { return c6Data(); }, null)) return '';
    /* 👤 판 X1090 — 사장님 말씀 (2026-12-21) 「<b>지금 이분에서도, 그렇고</b>」 (사라져 있다).
         판 X1079 에서 제가 「좌우가 겹친다」 며 넓은 화면에서 뺐던 것입니다. 사장님은 <b>겹침보다 기능이
         그 자리에 있는 것</b>을 보십니다 — 되살립니다 (6번 「길·단추를 안 지운다」).
         ⚠ 되살리지 <b>않는</b> 것은 「N번째」 숫자 하나뿐입니다. 그것은 재어 보니 왼쪽 1번째 · 오른쪽 3번째로
            <b>갈린 수</b>라, 되살리면 사장님께 틀린 숫자를 보여 드립니다 (0-1번 · check-dupside [1][2]). */
      
    if (tu && say && say.t) say = { t: '✏️ ' + tu[2] + ' · ' + say.t };
    return '<button type="button" class="now1" onclick="HOME_V2.mis(' + k + ')"><span class="now1-t"><span class="now1-s">' + sl.e + ' ' + E(sl.t) + ' · 지금 할 일</span> ' +
      '<b>' + m.e + ' ' + E(m.t) + '</b><small>' + E(say && say.t ? say.t : S[k].sub) + '</small></span><span class="ar">›</span></button>';
  }
  var MIS_PL = null;    /* 판 X733 — 이번 그리기의 600클럽 맞춤 오늘 걸 분(c6Pool) — cmsHtml 이 같은 것을 씀 */
  var MIS_ALL = null;   /* 판 X667 — 이번 그리기에서 미션을 다 끝냈나(misHtml 이 셈 · 미션을 못 세우는 판이면 null) */
  function misHtml(L) {
    MIS_ALL = null;
    if (typeof g.hmMsCk !== 'function' || !T(function () { return g.CK_ITEMS.day.length; }, 0)) return '';
    var S = MIS.map(misState), n = S.filter(function (x) { return x.done; }).length, all = n === MIS.length;
    /* 🎯 판 X599 — 미션 수(0/5)만으로는 <b>하루가 얼마나 남았는지</b> 모릅니다.
       오늘 실제로 할 줄이 몇 건인지 같이 적습니다 — 세는 자는 misItems 한 곳입니다 (5번). */
    var todo = 0; MIS.forEach(function (m, k) { if (!S[k].done) todo += (T(function () { return misItems(m); }, []) || []).length; });
    /* 🏆 판 X733 — 머리는 <b>600클럽 오늘 점수 · 오늘 걸 분</b>(사장님 말씀 「할일 4건은 너무 적은데」). 못 읽으면 예전 「n / 5」 */
    var C6 = T(function () { return c6Data(); }, null), PL = C6 ? T(function () { return c6Pool(); }, null) : null;
    MIS_PL = PL;
    /* 🏆 판 X814 — 사장님 말씀 (2026-12-11) 구상안 3번 「600클럽 네 곳을 한 줄로」 진행: 점수는 <b>이 머리 한 줄</b>에만(오늘 · 걸 분 · 이번 달).
       「고객관리 [600클럽]」 줄은 할 일(권유)만 · 맞춤 걸 분(.c6p) · 이번 달(.c6m) 칸은 그 줄을 펴면 안에 섬(c6Fold). */
    /* 🏆 판 X1015 — 사장님 말씀 (2026-12-17) 「오늘의 미션이 애매해, 고객관리랑 오늘의 미션을 합쳐 … 오늘의 미션이 고객관리 600클럽이 될거니까」.
       ★ 600클럽을 읽은 판은 카드 머리가 곧 「🏆 고객관리 [600클럽] · 오늘 점수」 — 「🎯 오늘의 미션」 이름은 안 세움(같은 카드에 두 이름이 서서 애매했음).
       ★ 머리를 누르면 펴지는 것(오늘 권유 · 맞춤 걸 분 · 이번 달 · 크게 보기)은 그대로 · 자리만 맨 위로. 못 읽는 판은 예전 「🎯 오늘의 미션 n / 5」 그대로(길 안 지움). */
    var CM = C6 ? MIS.filter(function (m) { return m.j === 'call'; })[0] : null, CMi = CM ? MIS.indexOf(CM) : -1;
    var h = '<div class="mis' + (all ? ' all' : '') + '">' + (CM ? T(function () { return cmsHtml(CM, S[CMi], L, false, 'head'); }, '') : '<div class="mis-h"><b>🎯 오늘의 미션</b><span>' +
      (n + ' / ' + MIS.length + (todo ? ' · 할 일 ' + todo + '건' : '')) + '</span></div>' +
      '<div class="mis-bar"><i style="width:' + Math.round(n / MIS.length * 100) + '%"></i></div>');
    h += part(function () { return g.TEAM_CARE ? g.TEAM_CARE.mineHtml() : ''; });   /* 💛 판 X1154 — 「○○ 팀장님이 오늘 챙긴 것」 한 칸(몸은 team-care.js · 받은 한마디 없으면 내 숫자로 같은 규칙) */
    /* 🌙 판 X667 — 돌아보기는 미션을 다 끝냈을 때 <b>이 자리에</b>(12차 시안) · 그 전엔 안 섬(하루 중간엔 쓸 일이 없는 칸) */
    if (!all) h += part(function () { return nowHtml(S); });   /* 🧭 판 X998 — 지금 할 일 한 줄 */
    /* 🧭 판 X1058 — ⭐ 보낼 뉴스 · 👆 오늘 한 분씩 두 줄은 「지금 이분」 카드 <b>밑</b>으로 옮김(빼지 않음) — 600클럽 · 단계 · 일정 · 카드가 한눈에 이어지게(목각 오늘_한화면) */
    var tail = part(function () { return g.INW_NWS ? g.INW_NWS.line() : ''; }) +   /* ⭐ 판 X1030 — 오늘 보낼 뉴스 한 줄(몸은 apex-insight-news.js · 고르는 자 nwsBuild 하나) */
      part(function () { return g.INW_DUE && g.INW_DUE.one ? g.INW_DUE.one() : ''; });   /* 👆 판 X1008 — 오늘 한 분씩(한 장 흐름 할 일을 카드 한 장 · 큰 단추 하나로 · 몸은 apex-insight-news.js todayOneHtml) */
    if (all) h += '<div class="mis-ok">오늘 미션 완료 🎉 수고 많으셨어요</div>' + part(function () { return eveHtml(L); });
    /* 📋 판 X665 — 단계별 다섯 칸. 미션 다섯 칸(행동)과 <b>다른 물음</b>이라 이름을
       나눕니다 — 위 「n / 5」 는 <b>오늘 미션을 몇 칸 끝냈나</b>, 이 칸은
       <b>어느 단계에 몇 분이 있나</b> 입니다. 한 이름을 둘에 쓰면 사장님이
       같은 물음에 두 답을 보십니다 (0-1번). */
    /* 📋 판 X1063 — 단계별은 맨 위(html · 인사 밑)로 옮김 · 사장님 말씀 (2026-12-19) 「단계별 맨위로 하고」 */
    var tl = part(tlHtml); if (tl) { TL_ON = true; h += tl; }   /* 🧭 판 X1058 — G 📅 오늘 일정 · 동선 한 칸(단계 표와 카드 사이) */
    var cur = -1; S.forEach(function (x, k) { if (cur < 0 && !x.done) cur = k; });
    /* 🎯 판 X599 — <b>지금 할 미션은 줄을 펼쳐 그 자리에서 끝냅니다.</b>
       예전에는 「자비스가 짠 순서」 를 폈는데 그 단추가 거의 다 <b>다른 화면으로 보내는 것</b>
       이었습니다(재어 보니 8·3·5·3·2개). 사장님 말씀 「그냥 알려만 주는 거라서 아쉽다」 가
       그 자리입니다 (1번). 이제 사람 줄과 <b>끝내는 단추</b>를 폅니다.
       ★ 할 사람이 없는 미션(📣 SNS)만 예전처럼 순서를 폅니다 — 그쪽은 길잡이가 맞습니다.
       ★ 📞 는 <b>안 폅니다</b> — 바로 밑 「지금 이분」 카드가 이미 그 일을 하는 자리입니다
         (TA 대본 · 카톡 복사 · 「이분 끝」). 여기서 또 펴면 같은 일이 두 번이고(5번)
         재어 보니 화면이 <b>293px</b> 길어졌습니다. 시트를 열면 거기엔 다 섭니다. */
    var cmsOn = CMS_ON || !!STM_F;   /* 판 X708 — 단계 칸으로 좁혔으면 저절로 펼침 */
    h += MIS.map(function (m, i) {
      var st = S[i];
      if (m.j === 'call') return T(function () { return cmsHtml(m, st, L, cmsOn, CM ? 'rail' : ''); }, '');
      /* ✂️ 판 X733 — 사장님 말씀 「이걸 없애도 되고」: 🤝 오늘 약속 · ✍️ 기록 · 🩺 내일 자료 · 📣 SNS 네 줄은 카드에 안 세웁니다.
         표(MIS) · 시트(HOME_V2.mis(i)) · 체크판 d6 · d8 · d9 · d10 은 그대로 — 오늘 약속은 「지금 이분」 카드 · 달력에 서고,
         SNS 는 아래 「이번 달 600클럽」 점수로 셉니다. 600클럽을 못 읽는 판에서만 예전 네 줄을 세웁니다(길 안 지움). */
      if (C6) return '';
      var say = st.done ? null : T(function () { return misSay(m); }, null);
      var R = st.done ? [] : (T(function () { return misItems(m); }, []) || []);
      var cnt = R.length ? '<span class="mis-n">' + R.length + '건</span>' : '';
      var gq = st.done ? [] : (T(function () { return misGap(m); }, []) || []);   /* 판 X685 — 이 미션의 정보 빈칸 */
      return '<button type="button" class="mis-r' + (st.done ? ' done' : '') + '" onclick="HOME_V2.mis(' + i + ')"><span class="mis-c">' + (st.done ? '✓' : m.e) + '</span>' +
        '<span class="mis-t"><b>' + E(m.t) + '</b>' + (say && say.t ? '<small class="mis-j">🤖 ' + E(say.t) + '</small>' : '<small>' + E(st.sub) + '</small>') +
        '</span>' + cnt + '<span class="ar">›</span></button>' +
        (i !== cur || m.j === 'call' ? '' : R.length ? T(function () { return misItemsHtml(R, 3, i); }, '')
          : (m.j !== 'appt' ? T(function () { return misPlHtml(misPlan(m), 3, i); }, '') : ''));
    }).join('');
    /* 🏆 판 X733 의 이번 달 600클럽 칸은 판 X814 부터 「고객관리 [600클럽]」 을 펴면 그 안에(cmsHtml) */
    /* 📊 영업활동 네 칸은 미션 카드 안 그대로 — 사장님 말씀 (2026-12-01) 「영업활동 네칸은 빼지마 한눈에 내 활동은 중요하니까」 */
    if (!CM) h += part(actHtml);   /* 📊 판 X1015 · 🧭 X1058 — 600클럽 판은 그 달 영업활동이 단계 칸마다 「N월 n」 으로 들어감(stmHtml) */
    h += tail;
    MIS_ALL = all;
    /* 🛰 판 X668 — 사장님 고름 (2026-12-01) 「챙기는 중 → 미션 안으로」(12차 시안 거둠 중 하나만).
       따로 서던 한 칸을 미션 카드 <b>맨 아래</b>로 — 칸 안 모양 · 누르면 여는 시트는 그대로이고 자리만 옮깁니다.
       ★ 부르는 차례도 그대로(지금 이분 다음) · 못 세우면(미션을 못 세우는 판) 예전처럼 오른쪽에 섭니다 — 길은 안 지웁니다 (6번). */
    /* 🤖 판 X1007 — 🛰 챙기는 중 한 줄은 맨 위 「어제 돌아보기」 카드 맨 아래로 옮김(yrvHtml · 자비스 칸 하나) */
    return h + '</div>';
  }
  /* ▶ 판 X708 — 「고객관리 시작」 (사장님 말씀 2026-12-03 「오늘의 미션에서 고객관리 시작 이라는 버튼을 만들고
     전화 카톡과 지금이분을 합쳐서 만들고」).
     ★ 📞 미션 줄 자리에 <b>큰 단추 하나</b> + 바로 밑에 「지금 이분」 카드(늘 펴 둠) — 단추를 누르면 첫 카드로 갑니다.
     ★ 카드 · 단추 · 저장은 <b>있던 그대로</b>(railHtml · cardHtml) — 자리만 합쳤습니다. 끝났나 = 체크판 d4 · d5 그대로. */
  var CMS_ON = true;   /* 늘 펴 둠 — 사장님 말씀 (2026-12-02) 「우선은 다 펼쳐놔줘」 · 단추는 첫 카드로 데려감 */
  /* 🏆 판 X772 — 사장님 말씀 (2026-12-07) 「고객관리 시작에서 고객관리[600클럽] 해서 접어두고 오늘 권유 이게 600클럽 상황에 맞게 띄어줘
     밑에 오늘권유 칸은 없애고, 그리고 각 자간들 맞춰서 정리해줘」.
     ★ 머리 줄 = 「🏆 고객관리 [600클럽]」 + 오늘 점수 한 줄 · 누르면 그 밑에 오늘 권유가 펴짐(처음엔 접힘 · 이 화면 동안만 기억 · 저장 없음).
     ★ 「지금 이분」 밑에 따로 서던 🎯 오늘 권유 칸은 걷음 — 같은 목록이 머리 줄 안으로 들어감(c6RecHtml 하나).
     ★ 600클럽을 못 읽는 판에선 예전 「▶ 고객관리 시작」 그대로(길 안 지움). */
  var C6_OPEN = false;
  function cmsHtml(m, st, L, on, only) {
    var n = (T(function () { return misItems(m); }, []) || []).length;
    var say = st.done ? null : T(function () { return misSay(m); }, null);
    var gq = st.done ? [] : (T(function () { return misGap(m); }, []) || []);
    var D = T(function () { return c6Data(); }, null), P = D ? T(function () { return c6Plan(); }, null) : null;
    if (D && P) {
      var sub = D.p >= D.goal ? '오늘 ' + D.goal + 'P 달성 🎉' : (D.R.map(function (r) { return r.t; }).join(' · ') || '오늘 권유');   /* 🗜 판 X1063 B — 꼬리 「· 펴면 이번 달 · 걸 분」 뺌(펴는 단추가 이미 말함) */
      /* 🏆 판 X1015 — 머리(only='head' · 카드 맨 위)와 「지금 이분」(only='rail' · 단계 표 밑)을 나눠 세움 · 「📋 오늘 걸 분 한 줄씩 보기」 는 뺌
         (사장님 「오늘 걸 분 한줄씩 보기는 필요없어」 — 같은 분들을 「지금 이분」 이 넘겨 보여 줌 · 단계 칸을 누르면 그 단계만 · 시트 HOME_V2.mis(0) 는 그대로) */
      if (only === 'rail') return on ? '<div class="cms c6f on c6rail"><div class="mis-now">' + railHtml(L) + '</div></div>' : '';
      return '<div class="cms c6f' + (on ? ' on' : '') + (st.done ? ' done' : '') + (C6_OPEN ? ' open' : '') + '">' +
        '<button type="button" class="mis-r cms-b" onclick="HOME_V2.c6Fold()" aria-expanded="' + (C6_OPEN ? 'true' : 'false') + '"><span class="mis-c">' + (st.done ? '✓' : '🏆') + '</span>' +
        '<span class="mis-t"><b>고객관리 [' + c6Club().nm + ']</b><small class="c6f-s">' + E(st.done ? '오늘 고객관리 끝 👏' : sub) + '</small>' +
        '</span>' +   /* 🤖 판 X1007 — 정보 빈칸 경고 · 「n분」 딱지는 뺌(빈칸은 어제 돌아보기 · 사람 수는 인사 한 줄) */
        '<span class="c6f-p' + (D.p >= D.goal ? ' ok' : '') + '">' + D.p + ' / ' + D.goal + 'P</span><span class="c6f-ar">' + (C6_OPEN ? '⌃' : '⌄') + '</span></button>' +
        T(function () { return c6CkHtml(D); }, '') +   /* 🧭 판 X1058 — F 오늘 한 것 한 줄(펴지 않아도 보임) */
        (C6_OPEN ? T(function () { return c6ClubHtml(); }, '') + T(function () { return c6RecHtml(); }, '') + T(function () { return c6PoolHtml(MIS_PL); }, '') + part(c6MonHtml) +
          '<button type="button" class="cms-more c6f-pg" onclick="go(\'c600\')">🏆 ' + c6Club().nm + ' 한 화면으로 크게 보기 ›</button>' : '') +   /* 판 X884 — 메뉴의 그 화면 */
        (on && only !== 'head' ? '<div class="mis-now">' + railHtml(L) + '</div>' : '') +
        '</div>';
    }
    return '<div class="cms' + (on ? ' on' : '') + (st.done ? ' done' : '') + '">' +
      '<button type="button" class="mis-r cms-b" onclick="HOME_V2.cmStart()"><span class="mis-c">' + (st.done ? '✓' : '▶') + '</span>' +
      '<span class="mis-t"><b>' + E(m.t) + '</b>' + (say && say.t ? '<small class="mis-j">🤖 ' + E(say.t) + '</small>' : '<small>' + E(st.done ? '오늘 고객관리 끝 👏' : '전화 → 안 받으시면 카톡') + '</small>') +
      '</span>' + (n ? '<span class="mis-n">' + n + '분</span>' : '') + '<span class="ar">›</span></button>' +
      (on ? '<div class="mis-now">' + railHtml(L) + T(function () { return c6PoolHtml(MIS_PL); }, '') + '<button type="button" class="cms-more" onclick="HOME_V2.mis(0)">📋 ' + (MIS_PL && MIS_PL.ext ? '오늘 차례 ' : '오늘 걸 분 ') + n + '명 한 줄씩 · 🏆 600클럽 활동량 ›</button></div>' : '') +
      '</div>';
  }
  function cmOpen() { if (!CMS_ON) { CMS_ON = true; paint(); } }
  /* ✓ 했어요 → 다음은? (판 X708 · 사장님 말씀 「했어요 누르면 그 다음 할것을 클릭해서 다음스케줄로 이어지도록」).
     ★ 고르는 단추는 <b>있던 길</b>만 — 결과 넷은 카드의 그 단추(API.res: 카톡 복사 → 이분 끝 · 약속은 이분 한 장),
       「📅 다음 일정」 은 오늘 화면 일정 넣기(schedOpen · mcalCusPut / mcalMyPut). 새 저장 코드 없음. */
  function misNext(key, i) {
    var x = rowOf(key); if (!x) { misApt(key, i); return; }
    var nm = nameOf(x), B = function (cls, go, t, s) { return '<button type="button" class="li" onclick="' + go + '"><span class="e">' + t.split(' ')[0] + '</span><div class="tx"><div class="t1">' + E(t.slice(t.indexOf(' ') + 1)) + '</div><div class="t2">' + E(s) + '</div></div><span class="ar">›</span></button>'; };
    var k = Q(key);
    sheet('<div class="sub">' + E(nm) + '님</div><h1>다음은 무엇으로 이어갈까요?</h1><div class="sub">고르면 그 자리에서 다음 일정 · 카톡까지 — 이분은 오늘 목록에서 빠져요</div>' +
      '<div class="list" style="margin-top:12px">' +
      B('', 'HOME_V2.misNextGo(\'' + k + '\',' + i + ',\'sched\')', '📅 다음 연락 · 상담 일정 잡기', '날짜 · 시각 고르면 달력에 — 폰 달력 알림까지') +
      B('', 'HOME_V2.res(\'' + k + '\',\'ok\')', '🤝 약속 잡았어요', '약속 카톡 복사 → 이분 한 장에서 날짜 적기') +
      B('', 'HOME_V2.res(\'' + k + '\',\'hold\')', '🤔 생각해 볼게요', '생각할 거리 카톡 → 다음 분으로') +
      B('', 'HOME_V2.res(\'' + k + '\',\'miss\')', '📵 안 받으셨어요', '부재 카톡 → 단계 규칙대로 다시 떠요') +
      B('', 'HOME_V2.res(\'' + k + '\',\'soft\')', '🙅 거절하셨어요', '정중한 마무리 카톡') +
      '</div><button type="button" class="btn g" style="margin-top:12px" onclick="HOME_V2.misApt(\'' + k + '\',' + i + ')">그냥 끝 · 다음 분으로</button>');
  }
  function misNextGo(key, i, k) {
    var x = rowOf(key); if (!x) return;
    var cid = cliOf(x), nm = nameOf(x);
    try { if (typeof g.hmQfin === 'function') g.hmQfin(key); } catch (e) {}
    paint();
    if (k === 'sched') {
      schedOpen({ cid: cid });
      SCH.what = WHAT[0][1]; schedPaint();
      if (!cid) { var t = el('mcalMyT'); if (t) t.value = nm + '님 다시 연락'; }
    }
  }
  function misSheet(i) {
    jvFresh();
    JV_BACK = i;                                 /* 🎯 여기서 누른 것은 여기로 돌아옵니다 (판 X599) */
    var m = MIS[i]; if (!m) return;
    if (m.appt) {
      var A = apptRows();
      if (!A.left.length) { sheet('<h1>🤝 오늘 약속</h1><div class="sub">' + (A.all ? '오늘 약속 ' + A.all + '곳을 다 챙겼어요 👏' : '오늘은 잡힌 약속이 없어요') + '</div>' + misGapHtml(m) + (A.all ? '' : '<button type="button" class="btn g" onclick="HOME_V2.close();go(\'mycal\')">📅 달력에서 약속 보기</button>')); return; }
      /* ✅ 판 X596 — 사장님 말씀 (2026-11-28) 「오늘 할일에서는 <b>완료를 칠 수가 없는데</b>」.
         ⚠ <b>재어 보니 미션 다섯 중 이 칸만 완료 단추가 0개였습니다</b>(나머지 넷은 체크판
           칸이 있어 「✓ 했어요」 가 섭니다). MIS 표에서 이 칸만 ck 가 없고, 이 가지가
           체크줄을 하나도 안 세우고 먼저 return 했습니다. 그래서 「오늘의 미션 0/5」 가
           <b>영원히 5/5 가 안 됐습니다</b> — 다 됐다고 적을 길이 없는 자리입니다 (1번·6번).
         ★ <b>새 저장 코드를 짜지 않았습니다</b> (5번) — 약속 하나하나의 「됐나」 를 묻는 곳은
           이미 apptRows 의 hmIsDone · hmQdone 이고, <b>적는 자는 hmQfin 하나</b>입니다
           (apex_hm_qdone_v1 · 하루치 · apex-kv-sync 가 서버로 올림 · 날이 바뀌면 다시 섬).
           「지금 이분 카드」 의 「이분 끝」 과 <b>같은 칸</b>이라 두 곳이 어긋나지 않습니다.
         ★ 단계는 <b>안 바꿉니다</b> — 단계를 올리는 것은 「🤝 만났어요」 가 할 일입니다.
           여기서 올리면 안 만나고 미룬 약속도 PC 로 올라갑니다 (1번). 그래서 두 단추를
           나란히 둡니다 — 「만났어요」 는 단계까지, 「다녀왔어요」 는 오늘 표시만. */
      sheet('<h1>🤝 오늘 약속</h1><div class="sub">만나면 「🤝 만났어요」(단계까지) · 그 밖은 「✓ 다녀왔어요」(오늘 표시만)</div>' + misGapHtml(m) + misJvHtml(m) +
        /* 옷은 <b>있는 것</b>을 씁니다 — 바로 아래 체크줄과 같은 칸입니다 (새 CSS 0줄) */
        /* 🎯 판 X599 — 줄을 짓는 곳을 <b>misItems 하나</b>로 모았습니다 (5번). 달력(hmSteps)과
           배정 줄(AR.db) 양쪽 약속을 합치되 이름+시각이 같으면 한 줄입니다 — 여태 달력 쪽만
           보아, 배정 줄에만 있는 분은 이 시트에 아예 안 섰습니다. */
        misItemsHtml(T(function () { return misItems(m); }, []) || [], 0, 1) +
        '<button type="button" class="btn p" style="margin-top:12px" onclick="HOME_V2.misRail()">🤝 지금 이분 카드로</button>'); return;
    }
    var ck = T(function () { return g.hmMsCk(); }, {}) || {};
    /* 🎯 판 X599 — <b>할 사람이 있으면 그 줄을 맨 위에</b> 세웁니다. 그 자리에서 끝내는
       단추(💬 카드 열기 · ✓ 했어요 · 🤝 만났어요 · 📅 다시 약속 · ⏭ 오늘 넘김)가 같이 섭니다 —
       챙기는 중이 쓰던 그 단추 그대로입니다(jvBtns · 새 저장 코드 0 · 5번).
       체크판 칸(「✓ 했어요」)은 <b>그 아래 그대로</b> 둡니다 — 없애지 않습니다 (6번). */
    var IT = T(function () { return misItems(m); }, []) || [];
    var h = '<h1>' + m.e + ' ' + E(m.t) + '</h1><div class="sub">' +
      (IT.length ? '오늘 ' + IT.length + '건 — 한 줄씩 그 자리에서 끝내세요 · 다 하면 아래 「✓ 했어요」' : '끝내면 「✓ 했어요」 — 실행 체크판에도 같이 담겨요') + '</div>' + misGapHtml(m) +
      (IT.length ? misItemsHtml(IT, 0, i) : '') + misJvHtml(m) + (m.j === 'call' ? c6Done(i, m, ck) : '<div class="list" style="margin-top:12px;padding:0">' + m.ck.map(function (id) {
      var c = ckItem(id), on = !!ck[id];
      return '<div class="mis-s"><div class="mis-s1"><span class="e">' + (on ? '✅' : '⬜') + '</span><div><b>' + E(c.t) + '</b>' + (c.d ? '<small>' + E(c.d) + '</small>' : '') + '</div></div><div class="mis-s2">' +
        (on ? '<button type="button" class="mis-b g" onclick="HOME_V2.misUndo(' + i + ',\'' + id + '\')">되돌리기</button>' : '<button type="button" class="mis-b" onclick="HOME_V2.misDid(' + i + ',\'' + id + '\')">✓ 했어요</button>') +
        (c.tab ? '<button type="button" class="mis-go" onclick="HOME_V2.close();go(\'' + Q(c.tab) + '\')">' + E(c.gl || '가기') + ' ›</button>' : '') + '</div></div>';
    }).join('') + '</div>');
    if (m.rail) h += '<button type="button" class="btn p" style="margin-top:12px" onclick="HOME_V2.close();HOME_V2.step(0)">▶ 고객관리 시작 — 한 분씩 걸기</button>';
    if (m.make) h += '<button type="button" class="btn p" style="margin-top:12px" onclick="HOME_V2.close();go(\'content\')">🖼 카드 만들러 가기</button>';
    sheet(h);
  }
  /* 🏆 판 X708 — 📞 시트 맨 아래: 「전화 10통 · 카톡 10건」 체크 두 줄 대신 600클럽 활동량 한 칸.
     끝났나 표시는 그대로 체크판 d4 · d5(지점장 아침 점검이 읽는 칸) — 단추 하나가 둘을 같이 적고 같이 되돌립니다. */
  function c6Done(i, m, ck) {
    var on = m.ck.every(function (id) { return !!ck[id]; });
    return '<div style="margin-top:12px">' + (T(function () { return c6Html(c6Data()); }, '') || '') + '</div>' +
      (on ? '<button type="button" class="btn g" style="margin-top:8px" onclick="HOME_V2.misAll(' + i + ',1)">✅ 오늘 고객관리 끝 — 되돌리기</button>'
          : '<button type="button" class="btn p" style="margin-top:8px" onclick="HOME_V2.misAll(' + i + ',0)">✓ 오늘 고객관리 끝</button>');
  }
  function misJvHtml(m) {
    var say = T(function () { return misSay(m); }, null); if (!say || !say.t) return '';
    var R = T(function () { return misPlan(m); }, []) || [];
    return '<div class="mis-jv"><small>🤖 자비스가 적었어요</small><b>' + E(say.t) + '</b>' + (R.length ? '<span class="mis-plh">자비스가 짠 오늘 순서 · ' + R.length + '가지</span>' + misPlHtml(R, 0) : '') + '</div>';
  }
  function misRail(key) {
    cmOpen();   /* 판 X708 — 지금 이분은 「고객관리 시작」 안에 */
    var L = (T(function () { return g.hmLeft(); }, { list: [] }) || { list: [] }).list || [], j = -1, k;
    for (k = 0; k < L.length; k++) if (L[k].key === key) { j = k; break; }
    var r = el('hv2Rail'); if (!r) return;
    r.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (j >= 0 && r.children[j]) r.scrollTo({ left: r.children[j].offsetLeft - r.offsetLeft, behavior: 'smooth' });
  }
  /* ✅ 판 X596 — 약속 하나를 「오늘 다녀왔다」 로 적습니다. <b>적는 자는 hmQfin 하나</b>
     입니다 (5번) — 「지금 이분 카드」 의 「이분 끝」 과 같은 칸이라 두 화면이 안 어긋납니다.
     ★ 못 부르면 <b>그렇다고 말합니다</b> — 조용히 삼키면 눌러도 아무 일이 없는데 까닭을
       알 길이 없습니다 (1번). 앞서 misDid 가 try/catch 로 삼키던 그 꼴을 안 따릅니다. */
  function misApt(key, i) {
    if (!key) return;
    var ok = false;
    try { if (typeof g.hmQfin === 'function') { g.hmQfin(key); ok = true; } } catch (e) { ok = false; }
    if (!ok) { try { g.toast('오늘 표시를 못 담았습니다 — 화면을 한 번 새로 열어 주십시오'); } catch (e2) {} return; }
    /* 🎯 판 X599 — 시트에서 눌렀으면 <b>그 시트</b>로, 카드에서 눌렀으면 카드만 다시 그립니다.
       예전에는 어디서 눌러도 ②번 시트를 열어, 카드에서 누르면 엉뚱한 창이 떴습니다. */
    paint();
    if (typeof i === 'number' && i >= 0) misSheet(i);
    else if (el('hv2Sheet') && el('hv2Sheet').classList.contains('on')) misSheet(1);
  }
  function misDid(i, ck, undo) {
    try { if (undo) g.hmMsUndo(ck); else g.hmMsDid(ck); } catch (e) {}
    paint(); misSheet(i);
  }
  var WAY = [['📞', '연락', 'hmWayCall'], ['🤝', '만남', 'hmWayMeet'], ['✍️', '정리', 'hmWayTidy'], ['💌', '관리', 'hmWayCare']];
  var PROMO_CK = 'd10';
  function promoDone() { return !!T(function () { return g.hmMsCk()[PROMO_CK]; }, false); }
  function stepsHtml() {
    var now = T(function () { return g.hmWayNow(); }, 0), pd = promoDone();
    var cur = now === 4 ? 3 : (now === 3 ? -1 : now);
    if (cur < 0) cur = pd ? -1 : 4;
    var st = T(function () { return g.actStreak(); }, null);
    return '<div class="steps5">' + WAY.map(function (w, i) {
      var v = T(function () { return g[w[2]](); }, null);
      return '<button type="button" class="' + (i === cur ? 'cur' : '') + '" onclick="HOME_V2.step(' + i + ')"><span class="si">' + w[0] + '</span><span class="sl">' + w[1] + '</span><span class="sn">' + E(v == null ? '—' : v) + '</span></button>';
    }).join('') +
      '<button type="button" class="pr' + (pd ? ' done' : '') + (cur === 4 ? ' cur' : '') + '" onclick="HOME_V2.step(4)"><span class="si">📣</span><span class="sl">알리기</span><span class="sn">' + (pd ? '1/1' : '0/1') + '</span></button></div>' +
      (st && typeof st.n === 'number' ? '<div class="streak">쉬지 않고 일한 날 <b>연속 ' + st.n + '일</b></div>' : '');
  }
  /* 🛰 챙기는 중 — 시안 9차 openJv (판 X526) · 「오늘 끊기기 쉬운 자리」 + 「미리 세워 둔 연락」.
     ★ 새로 세는 자가 없습니다 — 배정 줄의 약속 · 단계(AR.db) · 약속 지난 분(arApptPast) · 소개 여쭐 차례(hmReferRows)
       · 이번 달 마디(mstDueList) · 달력의 앞날 할 일 · 약속(mcalItems · mcalDay — 달력 탭과 같은 자).
     ★ 시안의 「예약 확인 · 감사 · 철회 안내 보냈나」 는 라이브가 보낸 날을 안 남겨 세우지 않습니다(지어내지 않음).
       그 대신 라이브가 아는 자리 — 내일 약속(노쇼) · 오늘 약속 · 약속 지남 · 계약완료인데 증권 전달 전 · 소개 차례. */
  function ymdPlus(n) { var t = T(function () { return g.mcalToday(); }, '') || new Date().toISOString().slice(0, 10), d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  /* ✅ 판 X584 — 사장님 말씀 「챙기는 중에서 손승훈 들어가면 30명 … 깔끔하게 정리해 주고, 완료 처리를 할 수 있도록 · 이걸로 매일 스케줄 관리」.
     ★ 갈래(g): appt 약속 확인 · late 약속 지남 · pol 증권 전달 · ref 소개 요청 — 시트가 갈래마다 묶어 그림.
     ★ 「오늘 마침 · 오늘 넘김」 은 <b>있던 하루 넘김 칸</b>을 씀 — 약속 지남 = hmLateSkip(홈 🕗 와 같은 칸) · 소개 = hmReferSkip(홈 💬 와 같은 칸) ·
       약속 확인 · 증권은 hmDaySkip(JV_DONE · 같은 꼴 · 날이 바뀌면 다시 섬). 새 저장 코드 없음.
     ★ 진짜 끝내기는 있던 단계 함수: 증권 = hdbOpen(id,'증권전달')(전달일을 묻는 그 창) · 만났어요 = hdbTo(id, MET_TO · 판 X858 부터 AP) ·
       다시 약속 = hmLateAgain · 거절로 정리 = hmLateEnd · 소개 받음 = hmReferGot — 단계가 바뀌면 줄에서 저절로 빠짐. */
  var JV_DONE = 'apex_hv2_jv_done_v1';
  function jvSk(k) { return T(function () { return g.hmDaySkips(k); }, []) || []; }
  function jvData() {
    var w = who(), td = ymdPlus(0), tm = ymdPlus(1), L = [], P = [], D = [], done = 0;
    var nm = function (r) { return nameOf({ t: r.name || r.t || '' }) + '님'; };
    var dn = jvSk(JV_DONE), lsk = T(function () { return g.hmLateSkips(); }, []) || [], rsk = jvSk(T(function () { return g.HM_REFER_KEY; }, '') || 'apex_hm_refer_skip_v1');
    /* 🎯 판 X599 — <b>끝낸 줄도 갈래를 들고 다닙니다</b>(K). 미션으로 옮겨 간 갈래의 완료가
       챙기는 중 수에 섞여, 보이지도 않는 줄을 「마침」 으로 세고 있었습니다 (1번).
       done 은 수 그대로 둡니다 — 부르는 자리가 있습니다 (6번). */
    var K = [];
    var add = function (o, skip) { if (skip) { done++; K.push(o); } else L.push(o); };
    var db = (T(function () { return g.AR.db; }, []) || []).filter(function (r) { return r && r.id && (!w || r.who === w); });
    db.forEach(function (r) {
      var ad = r.appt ? String(r.appt).slice(0, 10) : '', hm = r.appt ? String(r.appt).slice(11, 16) : '';
      if (ad === tm) add({ id: r.id, g: 'appt', w: '노쇼', t: nm(r) + ' 내일' + (hm ? ' ' + hm : '') + ' 약속 — 전날 확인 카톡' }, dn.indexOf('노쇼:' + r.id) >= 0);
      else if (ad === td) add({ id: r.id, g: 'appt', w: '오늘', t: nm(r) + (hm ? ' ' + hm : '') + ' 약속 — 출발할 때 카톡' }, dn.indexOf('오늘:' + r.id) >= 0);
      /* 📜 판 X997 — <b>며칠째인지와 그날 할 일</b>을 같이 적습니다(D+3 약속 · D+7 전달 · 넘김). 표는 APEX_STAGE.polSteps 한 곳 (5번).
         계약일부터 셉니다 — 도착일 칸은 없습니다. 계약일이 비면 「며칠째인지 몰라요」 라고 적습니다 (1번).
         ⏭ 넘김 열쇠는 그대로 「증권:id」 — w 를 D+N 으로 바꿔도 넘긴 것이 되살아나지 않습니다. */
      if (r.stage === '계약완료') {
        var ps = T(function () { return g.APEX_STAGE.polStep(r.cAt); }, null);
        add({ id: r.id, g: 'pol', w: ps ? ps.dl : '증권', ps: ps,
              t: nm(r) + ' 계약완료 — ' + (ps ? ps.t : '증권 전달이 남았어요 (계약일이 없어 며칠째인지 몰라요)') }, dn.indexOf('증권:' + r.id) >= 0);
      }
    });
    /* 📜 판 X997 — 증권 줄은 <b>오래 기다린 분부터</b>(D+ 큰 것 위 · 계약일 없는 분 맨 아래). 다른 갈래 차례는 그대로 */
    (function () {
      var P2 = L.filter(function (x) { return x.g === 'pol'; });
      if (P2.length < 2) return;
      P2.sort(function (a, b) { return (b.ps ? b.ps.d : -1) - (a.ps ? a.ps.d : -1); });
      var k = 0; L = L.map(function (x) { return x.g === 'pol' ? P2[k++] : x; });
    })();
    (T(function () { return g.arApptPast(w); }, []) || []).forEach(function (r) {
      add({ id: r.id, g: 'late', w: '약속 지남', st: String(r.stage || ''), t: nm(r) + ' ' + String(r.appt || '').slice(5, 10).replace('-', '/') + ' 약속 지남 — 만났으면 감사, 못 만났으면 다시 약속' }, lsk.indexOf(r.id) >= 0);
    });
    (T(function () { return g.hmReferRows(w); }, []) || []).forEach(function (r) { add({ id: r.id, g: 'ref', w: '소개', t: nm(r) + ' 소개 여쭐 차례' }, rsk.indexOf(r.id) >= 0); });
    /* ⏳ 판 X596 — 사장님 말씀 (2026-11-28) 「오늘 스케줄 <b>밀린 것들</b> 다 정리해 주는데 왜 그거 안 되고」.
       ⚠ <b>재어 보니 여기가 모레(n=2)부터 읽고 있었습니다.</b> mcalItems 는 날이 지난 것을
         <b>오늘 자리로 끌어다 late 에 원래 날짜를 적어</b> 둡니다(index.html 19777행 그대로).
         그런데 이 고리가 오늘·내일을 건너뛰어, <b>밀린 것이 한 줄도 안 섰습니다</b> —
         달력 오늘 자리에 다섯이 있는데 카드는 「미리 세운 연락 0개」 라고 적었습니다 (1번).
       ★ 그래서 <b>오늘(0)부터</b> 읽습니다. 밀린 것(late)은 D 로 따로 담아 시트가 맨 위에
         세웁니다 — 「앞으로 할 것」 과 섞으면 지난 것이 2주 목록 안에 묻힙니다.
       ★ <b>오늘·내일 약속은 여기서 안 셉니다</b> — 바로 위 배정 DB 줄(약속 확인)이 이미
         세었습니다. 두 곳에서 각자 세면 같은 분이 두 줄로 섭니다 (5번).
       ★ 세는 자를 새로 만들지 않았습니다 — mcalItems · mcalDay 는 달력 탭과 같은 자입니다. */
    var I = T(function () { return g.mcalItems(); }, {}) || {};
    for (var n = 0; n <= 14; n++) {
      var ds = ymdPlus(n);
      (T(function () { return g.mcalDay(I, ds); }, []) || []).forEach(function (x) {
        if (!x || (x.k !== 'next' && x.k !== 'appt')) return;
        if (x.k === 'next' && T(function () { return g.INW_DUE && g.INW_DUE.mine(x.s); }, false)) return;   /* 📣 판 X956 — 한 장 흐름 할 일은 위 「📣 한 장」 한 곳에 (두 줄 금지 · 5번) */
        if (x.k === 'appt' && n < 2) return;               /* 위에서 이미 세었습니다 (5번) */
        /* ★ 이름을 적는 곳은 <b>nameOf 하나</b>입니다 (5번). 여태 약속 줄만 hmFullNm 을
           바로 불러 <b>🙈 이름 가리기를 안 따랐습니다</b> — 가리기를 켠 폰에서 이 줄만
           실명이 섰습니다 (3번). 할 일 줄은 거꾸로 hmFullNm 을 안 거쳤습니다. */
        var t = nameOf({ t: x.t });
        var lt = x.late ? String(x.late) : '';
        /* ★ <b>무엇이 밀렸는지</b> 적습니다 (1번) — mcalItems 가 x.s 에 그 일을 담아 주는데
           여태 버리고 「할 일」 이라고만 적었습니다. 「무엇이 밀렸나」 를 모르면 정리를
           할 수가 없습니다. 약속은 예전처럼 시각만(뒤는 자리 이름이라 길어집니다). */
        var what = x.k === 'appt' ? ('약속' + (x.s ? ' ' + String(x.s).slice(0, 5) : ''))
                                  : (x.s ? String(x.s).slice(0, 40) : '할 일');
        var o = { ds: ds, cid: x.id || '', late: lt,
                  w: lt ? ((+lt.slice(5, 7)) + '/' + (+lt.slice(8, 10))) : ((+ds.slice(5, 7)) + '/' + (+ds.slice(8, 10))),
                  t: (t || '') + ' · ' + what };
        if (lt) D.push(o); else P.push(o);
      });
    }
    return { L: L, K: K, P: P, D: D, done: done, madi: T(function () { return g.mstDueList().monLeft; }, 0) || 0 };
  }
  /* 🎯🛰 판 X599 — <b>약속·지난 약속은 이제 「오늘의 미션」 이 안습니다.</b>
     사장님 말씀 「이걸 하나로 오늘 할일을 따라가면서 할수 있도록」 그대로, 같은 분이 두 칸에
     나란히 서던 것을 한쪽으로 모았습니다 (5번). 여기 남는 것은 미션에 안 붙는 것 —
     📄 증권 전달 · 🙌 소개 요청 · ⏳ 밀린 것 · 미리 세워 둔 연락입니다.
     ★ <b>세는 자는 jvData 하나 그대로</b>입니다 — 여기서 거르기만 합니다.
     ★ <b>어디로 갔는지 적습니다</b> — 소리 없이 줄이 사라지면 사장님은 빠뜨린 줄 아십니다 (1번). */
  var MIS_OWN = ['appt', 'late'];
  function jvNotMis(x) { return MIS_OWN.indexOf(x.g) < 0; }
  function jvLeft(J) { return (J.L || []).filter(jvNotMis); }
  function jvFin(J) { return (J.K || []).filter(jvNotMis); }
  /* ⚠ <b>고객 정보 정리 안 됨</b> — 판 X676 · 사장님 말씀 (2026-12-02)
       「오늘 미션 할일 기준파악하고 자비스가 수집하는 내용 제대로 수집해 —
         만약 그게 안된다면, 자비스에서 고객정보 정리가 안되었다고 알람을 띄어줘」.
     재어 보니 자비스(jvData)와 오늘의 미션(misSay · misItems · stmRows)은 <b>배정 DB 한 줄(AR.db)</b>의
     네 칸으로 사람을 모읍니다 — 단계(stage) · 약속 날짜(appt) · 계약일 · 증권 전달일(cAt · pAt) · 동네(region · dong).
     전화는 번호(phone)가 있어야 겁니다. 그 칸이 <b>비어 있으면 그분은 소리 없이 빠집니다</b> —
       · 📵 미접촉 · 부재 · TA 인데 번호가 없음 → 📞 전화 · 카톡 미션에 서도 걸 수가 없음
       · 📅 AP 인데 약속 날짜가 없음 → 📌 약속 확인 · ⏰ 약속 지남 · 🩺 내일 자료 어디에도 안 섬
       · 📜 계약완료 · 증권전달인데 계약일 · 전달일이 둘 다 없음 → 📄 증권 전달 며칠째인지 못 셈
       · 🏘 AP · PC · CS 인데 지역 · 동네가 없음 → 🗺 오늘 어디로? 동선에 못 묶음
       · 🪪 이름 없음 → 카톡 · 기록에 이름이 안 섬
     그리고 <b>배정 DB 를 아직 못 읽었거나(읽는 중) 읽다 막혔으면(AR.err)</b> 자비스 줄이 비어
     「오늘은 다 챙겼어요」 라고 말했습니다 — 못 모은 것을 다 한 것처럼 말하면 안 됩니다 (1번).
     ★ 세는 자를 새로 만들지 않습니다 — 자비스와 같은 AR.db · 같은 사람(who) 거름 그대로, 칸이 비었나만 봅니다 (5번).
       닫힌 분(closed · 거절)은 안 셉니다. 저장 없음 · 서버 안 부름.
     ★ 알림은 세 곳 — 🛰 챙기는 중 줄(빨간 한 줄) · 자비스 시트 맨 위(누가 무엇이 비었나 · 누르면 그분 고객 창) ·
       🤖 자비스 말풍선(처음 한 번 · 「정리하기」 를 누르면 시트로 가고 말풍선은 예전 말로). */
  var GAP = [
    ['phone', '📵', '전화번호 없음', '📞 전화 · 카톡 미션에서 걸 수가 없어요', function (r) { return /^(미접촉|부재|TA)$/.test(String(r.stage || '')) && !String(r.phone || '').replace(/\D/g, ''); }],
    ['appt', '📅', '약속 날짜 없음', 'AP 인데 날짜가 없어 약속 확인 · 약속 지남을 못 챙겨요', function (r) { return r.stage === 'AP' && !String(r.appt || '').slice(0, 10).trim(); }],
    ['cat', '📜', '계약일 없음', '증권 전달이 며칠째인지 못 세요', function (r) { return /^(계약완료|증권전달)$/.test(String(r.stage || '')) && !r.cAt && !r.pAt; }],
    ['dong', '🏘', '동네 없음', '🗺 오늘 어디로? 동선에 못 묶어요', function (r) { return /^(AP|PC|CS)$/.test(String(r.stage || '')) && !String(r.region || '').trim() && !String(r.dong || '').trim(); }],
    ['name', '🪪', '이름 없음', '카톡 · 기록에 이름이 안 서요', function (r) { var n = String(r.name || '').trim(); return !n || n === '(이름 없음)'; }]
  ];
  var GPC = null;
  /* 👵 <b>기고객도</b> — 판 X682 · 사장님 고름 (2026-12-02) 「기고객도 빈칸 알림」.
     CS 미션의 「기고객 안부」 는 고객 365일 명단(OSC.list)에서 옵니다(홈 hmQPromise · 30일 약속).
     그 명단의 칸이 비어도 자비스는 소리 없이 놓칩니다 —
       · 📵 번호 없음 → 안부를 카톡 · 전화로 못 보냄(고객 창 번호 · CM_BASE 번호 둘 다 봄)
       · 🎂 출생년도 없음 → 나이를 몰라 나이에 맞는 안부 · 점검을 못 고름
       · 🗓 통화 · 만남 기록이 한 번도 없음 → 안부 차례를 「한 번도 없음」 으로만 셈(hmQPromise 의 never 그대로 · 새로 안 셈)
     ★ <b>모르면 안 셉니다</b> (1번) — 옛 서버라 그 칸을 안 읽어 왔으면(칸 이름이 줄에 없음) 빈칸이 아니라 「모름」 입니다.
     ★ 누구 것인가는 mcalMine 한 곳에 묻습니다(달력 · 홈과 같은 거름 · 5번). 명단을 아직 못 읽었으면 기고객 갈래는 안 섭니다.
     ★ 누르면 그분 고객 창(osOpenClient) — 거기 「고치기」 에서 채웁니다. 저장 없음 · 서버 안 부름. */
  var GAP_C = [
    ['cphone', '📵', '기고객 번호 없음', '💌 기고객 안부(CS 미션)를 카톡 · 전화로 못 보내요', function (c) {
      if (!('phone' in c)) return false;
      var b = T(function () { return g.CM_BASE[c.id].ph; }, '') || '';
      return !String(c.phone || b || '').replace(/\D/g, ''); }],
    ['cby', '🎂', '기고객 출생년도 없음', '나이를 몰라 나이에 맞는 안부 · 점검을 못 골라요', function (c) {
      return ('birth_year' in c) && (c.birth_year == null || String(c.birth_year).trim() === ''); }],
    ['cnever', '🗓', '기고객 연락 기록 없음', '통화 · 만남이 한 번도 안 적혀 안부 차례를 못 세요 — 했으면 기록 한 줄', function (c, nv) { return !!nv[c.id]; }]
  ];
  function cliRows() {
    var O = T(function () { return g.OSC; }, null);
    if (!O || !O.loaded || O.err || !O.list) return null;
    var L = O.list.filter(function (c) { return c && c.id; }).map(function (c) { return { c: c, who: c.advisor_id || '' }; });
    var M = T(function () { return g.mcalMine(L); }, null);
    return (M || L).map(function (x) { return x.c; });
  }
  function jvGaps() {
    if (GPC) return GPC;
    var A = T(function () { return g.AR; }, null);
    if (!A) return (GPC = { st: 'none', G: [], n: 0 });                    /* 배정 DB 가 없는 화면 — 알릴 것 없음 */
    if (A.err) return (GPC = { st: 'err', err: String(A.err), G: [], n: 0 });
    if (A.db == null) return (GPC = { st: 'wait', G: [], n: 0 });          /* arLoad 가 읽기 전에 AR.db = null */
    var w = who(), seen = {}, n = 0;
    var mine = (A.db || []).filter(function (r) { return gapLive(r) && (!w || r.who === w); });
    var G = GAP.map(function (q) {
      var L = mine.filter(function (r) { return T(function () { return q[4](r); }, false); });
      L.forEach(function (r) { if (!seen['d' + r.id]) { seen['d' + r.id] = 1; n++; } });
      return { k: q[0], e: q[1], t: q[2], why: q[3], L: L.map(function (r) {
        return { id: r.id, nm: nameOf({ t: r.name || '' }), sk: stmKeyOf(r.stage), lab: r.stage || '—', go: 'HOME_V2.crm(\'' + Q(r.id) + '\',\'\')' }; }) };
    });
    /* 👵 기고객 (판 X682) */
    var C = cliRows(), nv = {};
    if (C) {
      (T(function () { return g.hmQPromise(); }, []) || []).forEach(function (x) { if (x && x.pk === 'never' && x.id) nv[x.id] = 1; });
      G = G.concat(GAP_C.map(function (q) {
        var L = C.filter(function (c) { return T(function () { return q[4](c, nv); }, false); });
        L.forEach(function (c) { if (!seen['c' + c.id]) { seen['c' + c.id] = 1; n++; } });
        return { k: q[0], e: q[1], t: q[2], why: q[3], L: L.map(function (c) {
          return { id: c.id, nm: nameOf({ t: T(function () { return g.cmName(c); }, '') || c.name_masked || '' }), sk: 'cs', lab: '기고객', go: 'HOME_V2.close();osOpenClient(\'' + Q(c.id) + '\')' }; }) };
      }));
    }
    var cerr = T(function () { return g.OSC.err; }, '') || '';
    G = G.filter(function (x) { return x.L.length; });
    return (GPC = { st: 'ok', G: G, n: n, all: mine.length, cerr: cerr ? String(cerr) : '' });
  }
  /* 👥 <b>팀원 한 분의 고객 정보 빈칸</b> — 판 X691 · 사장님 고름 (2026-12-03) 「지점장 팀 명단 줄」.
     지점장 화면(📊 우리 팀 한눈에 · ☀️ 팀 아침 점검)에서 팀원마다 「⚠ 고객 정보 빈칸 N분」 한 줄 — 누가 정리가 안 됐는지 한눈에.
     ★ 자는 위 GAP 표 하나 — 내 오늘 화면 빈칸과 같은 칸 · 같은 거름(gapLive: 닫힘 · 거절 뺌) (5번).
     ★ 배정 DB(AR.db) 만 셉니다 — 고객 365일 명단(OSC.list)은 내 것만 읽어 와서(osMineOnly) 팀원 기고객 빈칸은 <b>모릅니다</b> → 안 셈 (1번).
     ★ 못 읽었으면(AR 없음 · 오류 · 읽기 전) null — 「0분」 이라고 안 적습니다. 한 분이 두 칸 비어도 1분. 저장 없음 · 서버 안 부름. */
  function gapLive(r) { return !!(r && r.id && !String(r.closed || '').trim() && r.stage !== '거절'); }
  function infoGapOf(id) {
    var A = T(function () { return g.AR; }, null);
    if (!id || !A || A.err || A.db == null) return null;
    var c = {}, n = 0;
    (A.db || []).forEach(function (r) {
      if (!gapLive(r) || r.who !== id) return;
      var hit = 0;
      GAP.forEach(function (q) { if (T(function () { return q[4](r); }, false)) { c[q[0]] = (c[q[0]] || 0) + 1; hit = 1; } });
      n += hit;
    });
    return { n: n, c: GAP.filter(function (q) { return c[q[0]]; }).map(function (q) { return { k: q[0], e: q[1], t: q[2], n: c[q[0]] }; }) };
  }
  function jvGapTxt(Gp) {
    if (Gp.st === 'err') return '⚠ 고객 정보를 못 읽었어요 — 자비스가 못 모았어요';
    if (Gp.st === 'wait') return '고객 정보를 읽는 중…';
    return Gp.n ? '⚠ 고객 정보 정리 안 됨 ' + Gp.n + '명 — 자비스가 못 챙겨요' : '';
  }
  function gapHtml() {
    var Gp = jvGaps();
    if (Gp.st === 'err') return '<div class="jvgap" id="hv2Gap"><b>⚠ 고객 정보를 못 읽었어요</b><p>' + E(Gp.err) + ' — 그래서 자비스가 오늘 챙길 분을 못 모았어요. 아래가 비어 있어도 「다 챙겼다」 는 뜻이 아니에요.</p>' +
      '<button type="button" class="btn g" onclick="HOME_V2.close();try{arLoad(true)}catch(e){}">다시 불러오기</button></div>';
    if (Gp.st === 'wait') return '<div class="jvgap w" id="hv2Gap"><b>고객 정보를 읽는 중이에요</b><p>다 읽으면 자비스가 오늘 챙길 분을 모아요.</p></div>';
    var ce = Gp.cerr ? '<div class="jvgap w"><b>고객 365일 명단을 못 읽었어요</b><p>' + E(Gp.cerr) + ' — 그래서 기고객 빈칸은 못 셌어요.</p></div>' : '';   /* 판 X682 */
    if (!Gp.n) return ce;
    var h = ce + '<div class="jvgap" id="hv2Gap"><b>⚠ 고객 정보 정리가 안 됐어요 — ' + Gp.n + '명</b><p>칸이 비어 있으면 자비스가 그분을 오늘 미션에 못 넣어요. 이름을 누르면 고객 창이 열려요 — 「고치기」 에서 채우면 이 줄에서 빠져요.</p>';
    /* 판 X683 — 단계별로 가른 수 · 누르면 오늘 화면 「지금 이분」 이 그 단계로 좁혀지고 빈칸 묶음이 섭니다 */
    var K = STM.map(function (m) { return { m: m, n: stmGap(m.k).length }; }).filter(function (x) { return x.n; });
    if (K.length) h += '<div class="gpk"><small>오늘 단계별로</small>' + K.map(function (x) {
      return '<button type="button" onclick="HOME_V2.stmGo(\'' + x.m.k + '\')">' + x.m.e + ' ' + E(x.m.t) + ' ' + x.n + '</button>'; }).join('') + '</div>';
    Gp.G.forEach(function (q) {
      var open = !!JVO.more['gap_' + q.k], S = open ? q.L : q.L.slice(0, 5);
      h += '<div class="jvg"><div class="jvg-h">' + q.e + ' ' + E(q.t) + ' <small>' + q.L.length + '명 · ' + E(q.why) + '</small></div>' +
        S.map(function (r) {
          return '<div class="gpr"><button type="button" class="gpr-n" onclick="' + r.go + '"><span class="gpw">' + E(r.lab) + '</span> ' + E(r.nm) + '님<small>' + E(q.t) + ' — 눌러서 채우기</small></button></div>';
        }).join('') +
        (q.L.length > 5 ? '<button type="button" class="jvmore" onclick="HOME_V2.jvDo(\'more\',\'gap_' + q.k + '\')">' + (open ? '접기 ▴' : '나머지 ' + (q.L.length - 5) + '명 더 보기 ▾') + '</button>' : '') + '</div>';
    });
    return h + '</div>';
  }
  function jvHtml() {
    var J = jvOnce(), Lf = jvLeft(J), n = Lf.length, Gp = jvGaps(), gt = jvGapTxt(Gp), S = [];
    if (n) S.push('오늘 끊기기 쉬운 자리 ' + n + '곳'); else if (Gp.st !== 'wait' && Gp.st !== 'err' && !Gp.n) S.push('오늘은 다 챙겼어요');   /* 빈칸이 있으면 「다 챙겼다」 가 아님 (1번) */
    if (jvFin(J).length) S.push('✓ ' + jvFin(J).length);
    if (J.D && J.D.length) S.push('⏳ 밀린 것 ' + J.D.length + '개');
    /* ✏️ 판 X730 — 「미리 세운 연락」 → 「직접 적어 둔 일정」 (사장님 말씀 2026-12-04 · 실제 계정 점검).
       같은 화면 「📆 이번 주」 가 「연락 계획 미리 깔아 뒀어요 — 3분」 이라 적는데 여기는 「미리 세운 연락 0개」 —
       J.P 는 <b>직접 적어 둔</b> 할 일 · 약속(mcalItems next/appt)만 셉니다. 셈은 그대로, 이름만 바꿔 두 말이 안 부딪칩니다. */
    S.push('직접 적어 둔 일정 ' + J.P.length + '개');
    if (J.madi) S.push('마디 ' + J.madi);
    /* 📮 판 X910 — 청구 챙김(보낸 지 며칠 지난 청구). 세는 자는 apex-claim-send.js 의 CLS_DUE 하나 — 시트 줄과 같은 자 (5번) */
    var cd = T(function () { return g.CLS_DUE ? g.CLS_DUE.n() : 0; }, 0);
    if (cd) S.push('📮 확인할 청구 ' + cd + '건');
    /* 📞 판 X965 — 청구 후 안부(정리한 지 석 달). 세는 자는 apex-claim-send.js 의 CLS_CARE 하나 (5번) */
    var cc = T(function () { return g.CLS_CARE ? g.CLS_CARE.n() : 0; }, 0);
    if (cc) S.push('📞 청구 후 안부 ' + cc + '분');
    /* 📣 판 X956 — 한 장 흐름(한 번 더 · 상담 · 소개 · 안부). 세는 자는 apex-insight-news.js 의 INW_DUE 하나 (5번) */
    var idn = T(function () { return g.INW_DUE ? g.INW_DUE.n() : 0; }, 0);
    if (idn) S.push('📣 한 장 ' + idn + '분');
    return '<button type="button" class="jv" onclick="HOME_V2.jv()"><span class="jv-i">🛰</span><span class="jv-t"><b>자비스가 챙기는 중</b>' +
      (gt ? '<em class="jv-gap' + (Gp.st === 'wait' ? ' w' : '') + '">' + E(gt) + '</em>' : '') + '<small>' + S.join(' · ') + '</small></span><span class="ar">›</span></button>';
  }
  /* 🤖 자비스로 합친 AI (시안 9차 openJarvis · PLACE 의 'ai' 일곱 · 판 X530) — 사장님 말씀 「AI 7개 → 자비스 하나로」(2026-11-24).
     ★ 묻는 곳은 자비스 하나 — 「APEX 자비스 모드」(apexmap · 서랍 맨 위 그 칸과 같은 길 · 말로 물으면 화면을 엶).
     ★ 나머지 여섯은 <b>지우지 않고</b> 자비스 밑 한 묶음으로 — 화면 · 메뉴 표(TABS) · 서랍은 그대로, 이름 · 그림 · 설명은 메뉴 표에서.
       오늘 화면 「☰ 다른 메뉴」 에서도 흩어져 있던 일곱을 맨 아래 한 갈래로 모읍니다(이 화면 안에서만 · TABS 안 건드림). */
  var AI_IDS = ['apexmap', 'assistant', 'voiceasst', 'brain', 'cs_assist', 'ins_asst', 'helpme'];
  function aiItems() {
    var by = {};
    (T(function () { return g.TABS; }, []) || []).forEach(function (gr) { (gr.items || []).forEach(function (it) { if (it && it.id && AI_IDS.indexOf(it.id) >= 0 && !by[it.id]) by[it.id] = it; }); });
    return AI_IDS.filter(function (id) { return by[id] && can(id); }).map(function (id) { return by[id]; });
  }
  function aiSheet() {
    var A = aiItems(), main = A.filter(function (it) { return it.id === 'apexmap'; })[0], rest = A.filter(function (it) { return it.id !== 'apexmap'; });
    var n = T(function () { return g.navJvCount(); }, 0) || 0;
    sheet('<h1>🤖 자비스</h1><div class="sub">말로 물으면 화면을 열어 드려요</div>' +
      (main ? '<button type="button" class="btn p" onclick="HOME_V2.close();go(\'apexmap\')">🤖 자비스에게 묻기' + (n ? ' · 화면 ' + n + '개' : '') + '</button>' : '') +
      '<button type="button" class="btn g" onclick="HOME_V2.jv()">🛰 자비스가 챙기는 중 보기</button>' +
      (rest.length ? '<h2>자비스로 합친 AI <small>' + rest.length + '</small></h2>' + dockRows(rest) : '') +
      aiMineHtml());
  }
  /* ➕ 판 X549 — 사장님 말씀 「자비스로 합친 AI 에서 추천 메뉴를 내가 추가할 수 있도록」(2026-11-24).
     ★ 일곱(AI_IDS)은 그대로 — 사장님이 고른 메뉴는 그 아래 「내가 더한 메뉴」 한 묶음 · ✕ 로 뺌 · ▲ 로 위로.
     ★ 이 기기에 · 사람마다 남습니다 — 즐겨찾기(navFav) · 상담 자리 보내기(stg) 와 같은 자리 · 이름도 같은 navWho.
       서버로 안 나갑니다(새 서버 저장 없음).
     ★ 메뉴 표(TABS) · ☰ 서랍 · 오늘 「다른 메뉴」 묶음은 안 건드림 — 이름 · 그림 · 설명은 메뉴 표에서 읽기만.
     ★ 열 수 없는 화면(권한 · 없어진 화면)은 안 섬 — 적어 둔 것은 그대로 두어 다시 열리면 다시 섬. */
  var AI_KEY = 'apex_ai_mine_';
  function aiKey() { return AI_KEY + (T(function () { return g.navWho(); }, '') || 'local'); }
  function aiMine() {
    var v = T(function () { return JSON.parse(g.localStorage.getItem(aiKey()) || '[]'); }, []), out = [];
    (v && v.push ? v : []).forEach(function (id) { if (typeof id === 'string' && id && AI_IDS.indexOf(id) < 0 && out.indexOf(id) < 0) out.push(id); });
    return out;
  }
  function aiMineSet(L) { try { g.localStorage.setItem(aiKey(), JSON.stringify(L.slice(0, 30))); } catch (e) {} prefPush(); }
  function menuBy() {
    var by = {};
    (T(function () { return g.TABS; }, []) || []).forEach(function (gr) { (gr.items || []).forEach(function (it) { if (it && it.id && !by[it.id]) by[it.id] = it; }); });
    return by;
  }
  function aiMineItems() { var by = menuBy(); return aiMine().map(function (id) { return by[id]; }).filter(function (it) { return it && can(it.id); }); }
  function aiMineHtml() {
    var M = aiMineItems();
    var desc = function (id) { return strip(T(function () { var m = g.TAB_META[id]; return m && (m.desc || m.d || m.s); }, '') || ''); };
    var h = M.length ? '<h2>내가 더한 메뉴 <small>' + M.length + '</small></h2><div class="list">' + M.map(function (it, i) {
      var d = desc(it.id);
      return '<div class="li" style="padding:0 6px 0 0;gap:0"><button type="button" style="flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:12px 8px 12px 20px;text-align:left" onclick="HOME_V2.close();go(\'' + Q(it.id) + '\')"><span class="e">' + E(it.icon || '•') + '</span><div class="tx"><div class="t1">' + E(it.title || it.id) + '</div>' +
        (d ? '<div class="t2">' + E(d) + '</div>' : '') + '</div></button>' +
        (i ? '<button type="button" aria-label="위로" title="위로" style="width:40px;height:44px;font-size:15px;color:var(--sub2)" onclick="HOME_V2.aiUp(\'' + Q(it.id) + '\')">▲</button>' : '') +
        '<button type="button" aria-label="자비스에서 빼기" title="자비스에서 빼기" style="width:40px;height:44px;font-size:17px;color:var(--sub2)" onclick="HOME_V2.aiDel(\'' + Q(it.id) + '\')">✕</button></div>';
    }).join('') + '</div>' : '';
    return h + '<button type="button" class="btn" style="margin-top:12px;background:#fff;color:var(--blue);border:1px dashed #B5C7F2" onclick="HOME_V2.aiAdd()">＋ 메뉴 더하기</button>';
  }
  /* 고르는 판 — 「다른 메뉴」 와 같은 묶음(menuGroups) · 일곱은 이미 있으니 뺌 · 이름으로 찾기 */
  var AIQ = '';
  function aiPickList() {
    var mine = aiMine(), q = AIQ.replace(/\s+/g, '').toLowerCase(), n = 0;
    var h = menuGroups().map(function (gr) {
      var L = gr.items.filter(function (x) { return AI_IDS.indexOf(x.it.id) < 0 && (!q || String(x.it.title || x.it.id).replace(/\s+/g, '').toLowerCase().indexOf(q) >= 0); });
      if (!L.length) return '';
      n += L.length;
      return '<h2>' + E(gr.t) + ' <small>' + L.length + '</small></h2><div class="list">' + L.map(function (x) {
        var it = x.it, on = mine.indexOf(it.id) >= 0;
        return '<button type="button" class="li" onclick="HOME_V2.aiPut(\'' + Q(it.id) + '\')"><span class="e">' + E(it.icon || '•') + '</span><div class="tx"><div class="t1">' + E(it.title || it.id) + '</div>' +
          (x.sub ? '<div class="t2">' + E(x.sub) + '</div>' : '') + '</div><span style="flex:none;font-size:14px;font-weight:700;color:' + (on ? 'var(--blue)' : 'var(--sub2)') + '">' + (on ? '✓ 들어감' : '＋ 더하기') + '</span></button>';
      }).join('') + '</div>';
    }).join('');
    return n ? h : '<div class="say">「' + E(AIQ) + '」 이(가) 들어간 메뉴가 없어요</div>';
  }
  function aiAddSheet() {
    AIQ = '';
    sheet('<h1>＋ 자비스에 메뉴 더하기</h1><div class="sub">누르면 자비스 「내가 더한 메뉴」 에 들어가요 · 이 기기에 남아요</div>' +
      '<input id="hv2AiQ" type="search" placeholder="메뉴 이름으로 찾기" oninput="HOME_V2.aiQ(this.value)" style="width:100%;height:48px;margin-top:12px;border:1px solid #D1D6DB;border-radius:12px;padding:0 14px;font-size:16px;background:#fff">' +
      '<div id="hv2AiL">' + aiPickList() + '</div>' +
      '<button type="button" class="btn p" style="margin-top:14px" onclick="HOME_V2.ai()">다 골랐어요 — 자비스로</button>');
  }
  var JVG = [['appt', '📌 약속 확인', '내일 · 오늘 약속 — 카톡 한 통'], ['late', '⏰ 약속 지남', '만났으면 다음 단계 · 못 만났으면 다시 약속'],
    ['pol', '📄 증권 전달', '계약일부터 D+3 안에 약속 · D+7 안에 전달'], ['ref', '🙌 소개 요청', '증권 전해 드린 분 — 소개 여쭐 차례']];
  var JVO = { more: {}, late: '' };
  /* 🎯 판 X599 — <b>어느 시트에서 눌렀는지</b> 기억합니다. 챙기는 중의 줄을 미션 시트에서도
     쓰게 되자, 미션에서 「⏭ 오늘 넘김」 을 눌러도 jvDo 가 늘 <b>챙기는 중</b>을 다시 그려
     보고 있던 창이 엉뚱한 창으로 바뀌었습니다 — 누르면 그 자리에 있어야 합니다 (1번·6번). */
  var JV_BACK = null;
  function jvBtns(x) {
    var r = T(function () { return g.hdbRow(x.id); }, null), can = !!(r && T(function () { return g.hdbCan(r); }, false)), id = Q(x.id), b = [];
    var B = function (cls, on, t) { return '<button type="button"' + (cls ? ' class="' + cls + '"' : '') + ' onclick="' + on + '">' + t + '</button>'; };
    /* 💬 카톡 단추는 한 벌 — 약속 확인 · 증권 약속(판 X997)이 같이 씁니다 (5번) */
    var KT = function () { return B('p', 'HOME_V2.close();hmRtPerson(\'' + id + '\')', '💬 카톡 보내기'); };
    if (x.g === 'appt') {
      b.push(KT());
      b.push(B('y', 'HOME_V2.jvDo(\'done\',\'' + Q(x.w) + ':' + id + '\')', '✓ 했어요'));
    } else if (x.g === 'late') {
      if (can && x.st === 'AP') b.push(B('y', 'HOME_V2.jvDo(\'met\',\'' + id + '\')', '🤝 만났어요'));
      if (can) b.push(B('p', 'HOME_V2.jvDo(\'again\',\'' + id + '\')', '📅 다시 약속'));
      b.push(B('', 'HOME_V2.jvDo(\'lateskip\',\'' + id + '\')', '⏭ 오늘 넘김'));
      if (can) b.push(B('', 'HOME_V2.jvDo(\'end\',\'' + id + '\')', '✖ 거절로 정리'));
    } else if (x.g === 'pol') {
      if (x.ps && x.ps.w !== '전달') b.push(KT());   /* 판 X997 — 약속 잡을 때(D+0~2) · 넘겼을 때(D+8~) 「증권 나왔습니다」 */
      if (can) b.push(B('y', 'HOME_V2.close();hdbOpen(\'' + id + '\',\'증권전달\')', '✓ 전달했어요'));
      b.push(B('', 'HOME_V2.jvDo(\'done\',\'증권:' + id + '\')', '⏭ 오늘 넘김'));
    } else if (x.g === 'ref') {
      if (can) b.push(B('y', 'HOME_V2.jvDo(\'ref\',\'' + id + '\')', '🤝 소개 받았어요'));
      b.push(B('', 'HOME_V2.jvDo(\'refskip\',\'' + id + '\')', '⏭ 오늘 넘김'));
    }
    var f = (x.g === 'late' && can && JVO.late === x.id) ? '<div class="jvr-b"><input type="datetime-local" id="hmLateAt" aria-label="새 약속 일시" oninput="hmLateKeep(this.value)" onchange="hmLateKeep(this.value)" style="flex:1;min-width:0;height:40px;border:1px solid #D1D6DB;border-radius:10px;padding:0 8px;font-size:16px">' +
      B('p', 'HOME_V2.jvDo(\'againPut\',\'' + id + '\')', '저장') + '</div>' : '';
    return '<div class="jvr-b">' + b.join('') + '</div>' + f;
  }
  function jvRow(x) {
    var t = String(x.t || ''), i = t.indexOf(' — ');
    var head = i > 0 ? t.slice(0, i) : t, tail = i > 0 ? t.slice(i + 3) : '';
    return '<div class="jvr"><button type="button" class="jvr-n" onclick="HOME_V2.crm(\'' + Q(x.id) + '\',\'\')"><span class="jvw on' + (x.ps && x.ps.late ? ' late' : '') + '">' + E(x.w) + '</span> ' + E(head) + (tail ? '<small>' + E(tail) + '</small>' : '') + '</button>' + jvBtns(x) + '</div>';
  }
  function jvSheet() {
    jvFresh();
    JV_BACK = null;
    var J = jvOnce(), Lf = jvLeft(J), Kf = jvFin(J), all = Lf.length + Kf.length;
    var 옮긴 = ((J.L || []).length - Lf.length) + ((J.K || []).length - Kf.length);
    var row = function (x, on) {
      var go = x.id ? 'HOME_V2.crm(\'' + Q(x.id) + '\',\'\')' : (x.cid ? 'HOME_V2.close();osOpenClient(\'' + Q(x.cid) + '\')' : 'HOME_V2.close();try{MCAL.sel=\'' + Q(x.ds) + '\'}catch(e){};go(\'mycal\')');
      return '<button type="button" class="li" onclick="' + go + '"><span class="jvw' + (on ? ' on' : '') + '">' + E(x.w) + '</span><div class="tx"><div class="t1" style="white-space:normal;font-size:15px">' + E(x.t) + '</div></div><span class="ar">›</span></button>';
    };
    var h = '<h1>🛰 자비스가 챙기는 중</h1><div class="sub">고객이 중간에 끊기기 쉬운 자리 — 하나씩 끝내면 줄에서 빠져요</div>' +
      part(gapHtml) +   /* ⚠ 판 X676 — 고객 정보 정리 안 됨(맨 위 · 비었으면 안 섬) */
      /* 📋 판 X634 — 사업단장 「메뉴에 넣어줘」 · 내 할 일 앱(새 창) 단추 한 줄. 몸은 index.html go('mytodo') */
      (can('mytodo') ? '<div class="list" style="margin:10px 0 4px"><button type="button" class="li" onclick="HOME_V2.close();go(\'mytodo\')"><div class="tile">📋</div><div class="tx"><div class="t1">내 할 일</div><div class="t2">개인 할 일 앱 — 새 창으로 열려요</div></div><span class="ar">›</span></button></div>' : '') +
      '<div class="jvp"><div class="bar"><i style="width:' + (all ? Math.round(Kf.length * 100 / all) : 100) + '%"></i></div><span>오늘 ' + Kf.length + ' / ' + all + ' 마침</span></div>' +
      (옮긴 ? '<div class="jvnote" style="margin:10px 0 0">🎯 <b>약속 · 지난 약속 ' + 옮긴 + '곳은 「오늘의 미션」 에서 챙겨요</b> — 같은 분이 두 곳에 서지 않게 한쪽으로 모았습니다(판 X599). 홈의 🎯 오늘의 미션에서 그 자리에 단추가 섭니다.</div>' : '') +
      '<h2>오늘 <small>' + Lf.length + '곳 남음</small></h2>';
    if (!Lf.length) h += '<div class="list"><div class="li"><div class="tx"><div class="t2">' + (옮긴 ? '남은 것은 미션에서 챙겨요' : jvGaps().n ? '끊기기 쉬운 자리는 다 챙겼어요 — 위 빈칸은 따로 채워 주세요' : '오늘은 다 챙겼어요') + '</div></div></div></div>';
    JVG.forEach(function (G) {
      if (MIS_OWN.indexOf(G[0]) >= 0) return;                 /* 미션이 안은 갈래 (5번) */
      var L = Lf.filter(function (x) { return x.g === G[0]; }); if (!L.length) return;
      var open = !!JVO.more[G[0]], S = open ? L : L.slice(0, 5);
      h += '<div class="jvg"><div class="jvg-h">' + G[1] + ' <small>' + L.length + '곳 · ' + E(G[2]) + '</small></div>' + S.map(jvRow).join('') +
        (L.length > 5 ? '<button type="button" class="jvmore" onclick="HOME_V2.jvDo(\'more\',\'' + G[0] + '\')">' + (open ? '접기 ▴' : '나머지 ' + (L.length - 5) + '곳 더 보기 ▾') + '</button>' : '') + '</div>';
    });
    if (Kf.length) h += '<div class="jvdone">✓ 오늘 마치거나 넘긴 ' + Kf.length + '곳은 내일 다시 확인해요(단계를 바꾼 분은 다시 안 서요)</div>';
    h += T(function () { return g.CLS_DUE ? g.CLS_DUE.html() : ''; }, '');   /* 📮 판 X910 — 확인할 청구 (몸은 apex-claim-send.js) */
    h += T(function () { return g.CLS_CARE ? g.CLS_CARE.html() : ''; }, '');   /* 📞 판 X965 — 청구 후 안부 (몸은 apex-claim-send.js) */
    h += T(function () { return g.INW_DUE ? g.INW_DUE.html() : ''; }, '');   /* 📣 판 X956 — 한 장 흐름 오늘 할 것 (몸은 apex-insight-news.js) */
    h += T(function () { return g.MY_PROMISE ? g.MY_PROMISE.html() : ''; }, '');   /* 💬 판 X577 — 내가 한 약속 · 카톡 붙여넣기 (몸은 my-promise.js) */
    /* ⏳ 판 X596 — <b>밀린 것</b>을 「앞으로」 위에 따로 세웁니다. 지난 것을 2주 목록에
       섞으면 가장 급한 줄이 맨 아래로 묻힙니다. 날짜는 <b>원래 날</b>을 적습니다 —
       오늘로 끌어온 날을 적으면 「오늘 할 일」 처럼 보여 며칠 밀렸는지 모르십니다 (1번). */
    if (J.D && J.D.length) h += '<h2>⏳ 밀린 것 <small>' + J.D.length + '개 · 날이 지났어요 · 날짜는 원래 날</small></h2><div class="list">' +
      J.D.slice(0, 20).map(function (x) { return row(x, 1); }).join('') +
      (J.D.length > 20 ? '<button type="button" class="li" onclick="HOME_V2.close();go(\'mycal\')"><div class="tx"><div class="t1" style="color:var(--blue)">나머지 ' + (J.D.length - 20) + '개 — 달력에서 ›</div></div></button>' : '') + '</div>';
    h += '<h2>직접 적어 둔 일정 <small>' + J.P.length + '개 · 2주 안 · 달력에도 있어요</small></h2><div class="list">' + (J.P.length ? J.P.slice(0, 20).map(function (x) { return row(x, false); }).join('') : '<div class="li"><div class="tx"><div class="t2">2주 안에 잡아 둔 연락이 없어요</div></div></div>') +
        (J.P.length > 20 ? '<button type="button" class="li" onclick="HOME_V2.close();go(\'mycal\')"><div class="tx"><div class="t1" style="color:var(--blue)">나머지 ' + (J.P.length - 20) + '개는 달력에서 ›</div></div></button>' : '') + '</div>' +
      (J.madi ? '<button type="button" class="btn g" style="margin-top:12px" onclick="HOME_V2.close();go(\'clients\')">💌 이번 달 보낼 마디 ' + J.madi + ' — 고객 365일에서</button>' : '') +
      '<div class="jvnote">끊기기 쉬운 자리 — 약속 전날 확인을 안 함(노쇼) · 약속이 지난 뒤 연락이 끊김 · 계약 뒤 증권 전달이 빠짐 · 소개 여쭐 때를 놓침. 앞날 연락은 고객 칸의 「다음 할 일」 과 약속에서 와요.</div>';
    sheet(h);
  }
  /* 누르면 — 있던 함수를 부르고, 같은 자리(스크롤)에서 다시 그림. 서버를 거치는 것(단계 · 약속)은 돌아올 즈음 한 번 더 */
  function jvDo(k, v) {
    var sh = el('hv2Sheet'), y = sh ? sh.scrollTop : 0, later = false;
    try {
      if (k === 'done') g.hmDaySkip(JV_DONE, v);
      else if (k === 'lateskip') g.hmLateSkip(v);
      else if (k === 'refskip') g.hmReferSkip(v);
      else if (k === 'met') {   /* 판 X858 — 만남 전 단계일 때만 AP 로(이미 PC · 계약 뒤인 분을 끌어내리지 않음) */
        var r0 = T(function () { return g.hdbRow(v); }, null);
        if (!r0 || MET_PRE.indexOf(String(r0.stage || '').trim() || '미접촉') >= 0) g.hdbTo(v, MET_TO);
        else T(function () { g.toast('이미 「' + r0.stage + '」 단계라 단계는 그대로예요 — 다음 약속은 📅 다시 약속으로'); return 1; }, 0);
        later = true;
      }
      else if (k === 'end') { g.hmLateEnd(v); later = true; }
      else if (k === 'ref') { g.hmReferGot(v); later = true; }
      else if (k === 'again') { JVO.late = JVO.late === v ? '' : v; }
      else if (k === 'againPut') { g.hmLateAgain(v); JVO.late = ''; later = true; }
      else if (k === 'more') JVO.more[v] = !JVO.more[v];
    } catch (e) {}
    var back = JV_BACK;
    var re = function () { if (typeof back === 'number') misSheet(back); else jvSheet(); var s2 = el('hv2Sheet'); if (s2) s2.scrollTop = y; try { paint(); } catch (e2) {} };
    re(); if (later) setTimeout(re, 1200);
  }
  /* 지금 이분 — 한 분 = 한 카드(옆으로 넘김) */
  function isCall(x) { return x && x.k === 'db' && /미접촉|TA|부재/.test(String(x.tk || '')); }
  function taDb(x) {
    var s = T(function () { return g.hmSrcOf(x); }, '') || (x && x.src) || '';
    var d = T(function () { return g.TA_OPENER.db(s); }, null);
    var th = d ? T(function () { return g.TA5.THEMES[d.theme]; }, null) : null;
    return { db: d, th: th, src: s };
  }
  /* 💬 판 X584 — 사장님 말씀 「카톡 TA 에서 말 안 잘리게 열어 보는 칸」: 카드 글은 다섯 줄까지만 보이므로(.qmsg .tx) 넘으면 「전체 보기 ▾」 */
  function longMsg(t) { t = String(t || ''); return t.split('\n').length > 2 || t.length > 46; }   /* 판 X1007 — 카드엔 두 줄만(line-clamp:2) */
  function msgAll(b) {
    var q = b && b.parentNode; if (!q) return;
    var on = q.classList.toggle('open'); b.textContent = on ? '접기 ▴' : '전체 보기 ▾';
    var c = q; while (c && !(c.classList && c.classList.contains('qc'))) c = c.parentNode;
    var r = el('hv2Rail'); if (r && c && c.offsetHeight) r.style.height = (c.offsetHeight + 4) + 'px';
  }
  function msgKey(x) { var L = T(function () { return g.HM_TAMSG.list(x); }, []) || []; return L[0] || ''; }
  /* 💬 판 X825 — 고친 문구가 있으면 그것(이분께만 → 다음부터 이 문구로 → 원래 문구 차례) · 복사 · 보냈어요 · 카톡처럼 보기가 다 여기서 읽음 (5번) */
  function msgText(k, x, ch) {
    if (!k) return '';
    var c = ch || CH, one = MSG_ONE[((x && x.key) || '') + '|' + k + '|' + c];
    if (typeof one === 'string') return one;
    var tp = msgTpl()[k + '|' + c];
    if (typeof tp === 'string' && tp) return tp;
    return msgOrig(k, x, c);
  }
  function msgTitle(k) {
    var M = T(function () { return g.TA_MSG.MSG; }, []) || [], i;
    for (i = 0; i < M.length; i++) if (M[i].k === k) return M[i].t || '';
    return '';
  }
  function doorOf(x) {
    var P = T(function () { return g.HM_DOOR.pick(x); }, null) || {};
    var cat = (P.by === 'none') ? '' : (P.cat || '');
    var C = cat ? T(function () { return g.MK_TALK.CATS[cat]; }, null) : null;
    /* 상품은 hm-door.js 의 prods 한 곳 — 걱정을 모르면 그 자가 주는 「이번 달 1위」(HM_DOOR_TOP.top) */
    var p = (T(function () { return g.HM_DOOR.prods(cat); }, []) || [])[0] || null;
    return { cat: cat, band: P.band === '2030' ? 'y2030' : '', lab: C ? C.label : '이번 달 1위', prod: p ? ((p.co ? p.co + ' · ' : '') + p.nm) : '상품전략기에서 보기' };
  }
  /* 🤝 만났어요 (판 X555 · 시안 9차 jMeet · 3차 점검표 ⑩ · 사장님 말씀 「10번 해」 2026-11-25).
     오늘 약속 카드에서 한 번 — 만남을 마친 분을 <b>AP(만남·보장분석) 단계로 넘기고</b>(판 X858 · 예전엔 그때 뜻 「PC = 제안」) 감사 카톡(TA 스크립트 thanks)을 복사.
     ★ 저장은 <b>있던 함수 하나</b> — DB 통합 CRM 의 「어느 단계로든」 hdbTo(id, MET_TO) (내 고객인지 · 서버 · 실패 알림 · 손에 든 줄 고치기 다 그 함수가 함).
       새 저장 코드 없음. 만남 횟수를 따로 세는 칸은 라이브에 없어 세우지 않음(지어내지 않음).
     ★ 약속 카드(달력 줄)는 DB 줄 번호를 안 들고 와서, 오늘 약속 목록 hmRtAppts(지역 동선과 같은 자)에서 <b>이름 + 시각이 딱 한 분</b> 맞을 때만 단추를 세움 — 둘 이상이거나 없으면 안 섬(엉뚱한 분을 넘기지 않게).
     ★ 이미 AP 이거나 그 뒤인 분은 단계를 안 건드리고 감사 카톡만. 남의 고객(hdbCan 아님)이면 단계 단추를 안 냄. */
  function metRow(x) {
    if (!x || x.k !== 'appt' || !x.t) return null;
    var hm = String(x.s || '').slice(0, 5), nm = String(x.t);
    var L = (T(function () { return g.hmRtAppts(); }, []) || []).filter(function (a) { return a && a.id && a.nm === nm && (!hm || !a.hm || a.hm === hm); });
    if (L.length !== 1) return null;
    var r = T(function () { return g.hdbRow(L[0].id); }, null);
    return r ? { id: r.id, st: String(r.stage || '미접촉'), can: !!T(function () { return g.hdbCan(r); }, false) } : null;
  }
  /* 판 X858 — 만나면 AP(만남·제안). 예전엔 PC(그때 뜻 「제안」) 로 올렸습니다 — 이제 PC 는 청약이라 만남만으로 올리지 않습니다 */
  var MET_TO = 'AP', MET_PRE = ['미접촉', '부재', 'TA'];
  function metSheet(key) {
    var x = rowOf(key), M = metRow(x); if (!M) return;
    var t = msgText('thanks', x, 'kakao'), up = M.can && MET_PRE.indexOf(M.st) >= 0;
    var h = '<div class="sub">' + E(nameOf(x)) + '님 · 오늘 약속</div><h1>🤝 만났어요</h1>';
    if (up) h += '<div class="hint">단계 <b>' + E(M.st) + ' → ' + MET_TO + '(만남·보장분석)</b> 으로 넘겨요 — DB 통합 CRM 의 그 단계 칸이 같이 바뀌어요</div>';
    else if (MET_PRE.indexOf(M.st) < 0) h += '<div class="hint">이미 「' + E(M.st) + '」 단계라 단계는 그대로 두고 감사 카톡만 드려요</div>';
    else h += '<div class="hint">내 고객이 아니라 단계는 못 바꿔요 — 감사 카톡만 드려요</div>';
    h += t ? '<div class="say">' + E(t) + '</div>' : '<div class="say">TA 스크립트에 감사 카톡이 없어요</div>';
    if (up) h += '<button type="button" class="btn p" onclick="HOME_V2.metGo(\'' + Q(key) + '\',1)">' + MET_TO + '로 넘기고' + (t ? ' 감사 카톡 복사' : '') + '</button>' +
      '<button type="button" class="btn g" onclick="HOME_V2.metGo(\'' + Q(key) + '\',0)">단계는 그대로' + (t ? ' · 감사 카톡만 복사' : '') + '</button>';
    else h += '<button type="button" class="btn p" onclick="HOME_V2.metGo(\'' + Q(key) + '\',0)">' + (t ? '감사 카톡 복사하고 ' : '') + '이분 끝</button>';
    sheet(h);
  }
  function metGo(key, up) {
    var x = rowOf(key), M = metRow(x); if (!M) return;
    copyT(msgText('thanks', x, 'kakao'));
    if (up && M.can && MET_PRE.indexOf(M.st) >= 0) { try { g.hdbTo(M.id, MET_TO); } catch (e) {} }
    close();
    try { g.hmQfin(key); } catch (e2) {}
  }
  /* 🩺 판 X765 — 읽은 증권으로 오늘 꺼낼 한 가지 + 쓰던 단추 셋(chkCopy · hmChkMk · hmFinGo) — 긴 카드 · 짧은 카드(판 X1058)가 같이 부름 (5번) */
  function chkHtml(CKS) {
    var h = '';
    h += '<div class="qmsg chkone"><div class="lb">\uD83E\uDE7A 읽은 증권으로' +
        (CKS.at ? ' · ' + E(CKS.at) + ' 기준' : '') + '</div><div class="tx">' + CKS.line + '</div>' +
        (CKS.cov ? '<div class="cv">' + (CKS.from === 'loss'
          ? '\uD83D\uDCC9 줄어드는 곳' : '\uD83D\uDCC8 채워지는 곳') +
          ' — <b>' + E(CKS.cov) + '</b></div>' : '') + '</div>';
    h += '<div class="qchk">' +
        '<button type="button" onclick="chkCopy(\'' + Q(CKS.id) + '\')">\uD83D\uDCCB 할 말 복사</button>' +
        (CKS.covSafe ? '<button type="button" onclick="hmChkMk(\'' + CKS.covSafe + '\',\'' + CKS.nmSafe +
          '\')">\uD83C\uDFA3 이 담보로 미끼 레이더</button>' : '') +
        '<button type="button" onclick="hmFinGo(\'' + CKS.nmSafe + '\')">\uD83E\uDDEE 이 분으로 계산기</button>' +
      '</div>';
    return h;
  }
  function cardHtml(x, i) {
    var key = Q(x.key), nm = nameOf(x), stg = x.kt || T(function () { return g.hmOrdOf(x.k).t; }, '') || '';
    /* 📋 판 X1114 — 「왜 지금」 과 「뭐 할지」 를 <b>갈라 둘니다</b>.
       ⚠ 여태는 한 줄이었습니다 — hmWhy 가 비면 그 자리에 <b>할 일(x.s)</b> 이 그냥 들어았고,
         그래서 카드마다 「📋 오늘 이분께」 라벨이 붙었다 안 붙었다 했습니다(재어 보니 16장 중 4장).
       ★ 이제 「왜」 는 hmWhy 가 말할 때만 서고, 「뭐 할지」 는 <b>늘 같은 자리</b>(qdo)에 섭니다. */
    var w0 = T(function () { return g.hmWhy(x); }, '') || '';
    var why = w0 || E(x.s || '');
    /* 🗜 판 X1064 안 B — 「뒤로」 는 이름 옆 작은 단추(밑 한 줄을 안 씀)
       👤 판 X1090 — <b>넓은 화면에도 섭니다.</b> 「오늘은 이분 뒤로」 는 오른쪽 창에 없는 길입니다 (6번) */
    var dk = qlOn(), sk1 = typeof g.cusOverTry === 'function';
    var h = '<div class="qc' + (dk ? ' dk' : '') + '" data-i="' + i + '" data-k="' + E(x.key) + '"><div class="qtop"><div class="av">' + E(nm.charAt(0)) + '</div><span class="nm" role="button" onclick="' + nmGo(x) + '">' + E(nm) + '님</span>' + (stg ? '<span class="sg">' + E(stg) + '</span>' : '') + (sk1 ? '<button type="button" class="qsk" aria-label="오늘은 뒤로" onclick="hmSkip(\'' + key + '\')">뒤로</button>' : '') + '</div>' + (!dk && x.k === 'db' && /^(AP|PC|CS)$/.test(String(x.tk || '')) && x.id ? '<div class="qamt' + (/^(PC|CS)$/.test(String(x.tk || '')) ? ' two' : '') + '">' + amtChip(x.id) + (/^(PC|CS)$/.test(String(x.tk || '')) ? '<button type="button" class="btn ok" onclick="HOME_V2.won(\'' + Q(x.id) + '\')">✓ 계약됐어요</button>' : '') + '</div>' : '');   /* 🗜 판 X1012 — 청약 분은 💰 목표 금액 옆에 「✓ 계약됐어요」(돈 이야기 한 줄 · 따로 한 줄 안 씀) */
    h += T(function () { return whereHtml(x, why); }, '');   /* 🧭 판 X1058 — H 언제 · 어디(「왜 지금」 이 이미 말한 것은 빼고) */
    if (w0) h += '<div class="qwhy">' + w0 + '</div>';
    /* 📋 판 X1114 — 「오늘 이분께 무엇을」 + 「어느 칸을 열까요」.
       ⚠ 여태 이 자리는 <code>&lt;small&gt;x.s&lt;/small&gt;</code> 하나였고, 그 꼬리글은 <b>13px · 한 줄에서 잘림</b>이라
         「소개해 주신 지 44일. 어떻게 됐는…」 으로 끝이 사라졌습니다. 이제 제 칸에서 끝까지 섭니다. */
    h += T(function () { return qdoHtml(x, key, w0, dk); }, '');
    /* 🗜 판 X1012 — 🙋 이분 상황(첫 통화)은 「왜 지금」 밑 한 줄 · 누르면 도와드릴 것이 다 뜨는 판(helpSheet) · 📍 지금 상황도 이 자리 */
    if (isCall(x) && !dk) { var P0 = taDb(x); h += '<button type="button" class="qhelp" onclick="HOME_V2.help(\'' + key + '\')">🙋 ' + (P0.db ? E(P0.db.src) + (P0.th && P0.th.kw ? ' <b>' + E(strip(P0.th.kw)) + '</b>' : '') + ' 신청' : '신청 경로를 몰라요') + ' <span>도와드릴 것 ›</span></button>'; }
    h += sitHtml(x, dk);
    h += T(function () { return c6StripHtml(x); }, '');   /* 🎯 판 X768 — 이분께 할 600클럽 활동 · 점수 · [했어요] */
    /* 📇 판 X1061 — 넓은 화면은 여기까지 + 🧭 상품전략기 내용 · 누르는 일은 오른쪽 창 */
    /* 🧭 판 X1058 — 폰도 같은 짧은 카드(목각 오늘_눌러보기): 🎣 한 줄(C) + 큰 단추 하나(E · 첫 통화면 📞) + ✍ 결과만.
       결과 · 보낼 말 · 다음 분은 누르면 뜨는 고객 창(폰 = 아래에서 올라오는 판 cusOver · 넓은 화면 = 오른쪽 창)에서 — 고객 창이 없는 판만 예전 긴 카드 */
    if (dk || typeof g.cusOverTry === 'function') {
      /* 넓은 화면은 카드에 누르는 칸을 안 둡니다(판 X1061 · check-todaysync) — 📞 · 🩺 단추는 오른쪽 창에. 폰만 카드에서 바로 */
      var tel0 = (!dk && isCall(x)) ? T(function () { return g.hmTelOf(x); }, '') : '';
      var b1 = tel0 ? '<a class="go" href="tel:' + E(String(tel0).replace(/[^0-9+]/g, '')) + '">📞 전화 걸기</a>'
        /* 💬 판 X1106 — 사장님 말씀 (2026-12-21) 「메시지를 <b>선택</b>할수 있도록」.
           한 줄만 넘기던 pass 대신 pick — 그분 창을 열고 <b>보내기 화면까지</b> 엽니다.
           꺼낼 한 줄은 그 화면 <b>맨 앞 칩</b>이라 예전 길도 그대로 있습니다 (6번). */
        : '<button type="button" class="go" onclick="HOME_V2.pick(\'' + key + '\')">💬 보낼 말 고르기</button>';
      /* 🩺 읽은 증권이 있는 분은 그 한 가지가 🎣 자리(더 그분 것) — 없으면 🎣 꺼낼 한 줄 */
      var CK1 = dk ? null : T(function () { return g.hmChkSay(x); }, null);
      /* 💬 판 X1106 — 큰 단추가 「📞 전화 걸기」 인 분(폰 · 번호 있음)은 보낼 말로 가는 길이 없었습니다 — 그때만 꺼낼 한 줄 칸에 두고, 🩺 읽은 증권 칸이 그 자리를 대신했으면 그 밑에 둡니다 (6번 · 꼴은 .qpick 한 곳). */
      var one1 = CK1 ? (chkHtml(CK1) + (tel0 && key ? '<div class="qpick-r"><button type="button" class="qpick" onclick="HOME_V2.pick(\'' + Q(key) + '\')">💬 보낼 말 고르기 ›</button></div>' : '')) : T(function () { return doorHtml(x, key, !!tel0); }, '');
      /* 📰 판 X1165 — 사장님 말씀 (2026-12-24) 「여기서 사용하는 화면을 바로 보거나 이미지 띄우고
         바로 연락할수 있도록」. 뉴스 줄은 아래 newsHtml 에 있었는데, 이 가지가 여기서 먼저
         돌아가 — 판 X1061 에서 칸을 걷어낸 뒤로는 폰·PC 어디서도 <b>한 번도 안 섬니다</b>.
         (cusOverTry 가 서면 참이라 지금은 늘 이쪽입니다.) 같은 문을 여기에도 달아 둡니다.
         ★ 문은 newsHtml 한 곩에서 짓습니다 — 두 벌로 적지 않습니다 (5번). */
      return h + one1 +
        /* 👤 판 X1090 — 사장님 말씀 (2026-12-21) 「<b>지금 이분에서도, 그렇고</b>」 (사라져 있다).
         판 X1079 에서 제가 「좌우가 겹친다」 며 넓은 화면에서 뺐던 것입니다. 사장님은 <b>겹침보다 기능이
         그 자리에 있는 것</b>을 보십니다 — 되살립니다 (6번 「길·단추를 안 지운다」).
         ⚠ 되살리지 <b>않는</b> 것은 「N번째」 숫자 하나뿐입니다. 그것은 재어 보니 왼쪽 1번째 · 오른쪽 3번째로
            <b>갈린 수</b>라, 되살리면 사장님께 틀린 숫자를 보여 드립니다 (0-1번 · check-dupside [1][2]). */
      '<div class="qb2">' + newsBtn(x) + b1 + '<button type="button" class="gr" onclick="' + nmGo(x) + '">✍ 결과만</button></div>' + hfwBtnHtml(x, i) + '</div>';
    }
    /* 🩺 판 X765 — <b>읽은 증권으로 오늘 꺼낼 한 가지</b>를 이 줄에 세우고,
       쓰던 단추 셋도 여기서 바로 눌리게 합니다
       (사장님 말씀 2026-12-07 「오늘 연락할 사람이 두 곳 … 하나로 만들어서 … 오늘에서 뜨도록」).
       ★ 말을 짓는 곧은 아침 미션 ⑥ 이 쓰는 <b>chkSay 한 곳</b>입니다 — 여기서는 부르기만 합니다 (5번).
       ★ 단추도 그 칸이 쓰던 chkCopy · hmChkMk · hmFinGo 그대로입니다 — 새로 지은 것이 없습니다.
       ★ 아직 🩺 를 안 여셌으면 <b>아무 말도 안 서기고</b> 서버도 새로 안 부릅니다 (1번 · 7번). */
    var CKS = T(function () { return g.hmChkSay(x); }, null);
    if (CKS) h += chkHtml(CKS);
    var tel = T(function () { return g.hmTelOf(x); }, '');
    var callBtn = tel ? '<a class="btn p" style="margin-top:10px" href="tel:' + E(String(tel).replace(/[^0-9+]/g, '')) + '">📞 전화 걸기</a>'
                      : '<button type="button" class="btn p" style="margin-top:10px" onclick="' + nmGo(x) + '">📞 번호 보고 걸기</button>';
    /* 🪪 판 X762 — 사장님 말씀 (2026-12-07) 「1·2번 같이 해」(남은 예전 창을 고객 창 하나로): 「📞 번호 보고 걸기」 · 「이분 자세히」 도
       이름과 <b>같은 길</b>(nmGo → HOME_V2.crm) — 배정 줄이면 그분 고객 창(번호 · 📞 걸기 · ✏️ 고치기가 맨 위),
       고객 365일 분 · 배정 줄을 못 읽었으면 crm() 이 예전 그분 카드(hmOpen)로. 새 저장 코드 없음. */
    if (isCall(x)) {
      /* 🗜 판 X1012 — 🙋 상황 상자는 위 한 줄(qhelp → helpSheet) · 📜 TA 스크립트 바로 는 아래 도구 줄 맨 앞(대본 한 장과 한 줄) */
      h += callBtn + '<div class="fl">끊고 나서 — 결과 하나만</div>' +
        '<div class="qres"><button type="button" class="ok" onclick="HOME_V2.res(\'' + key + '\',\'ok\')">🤝 약속 잡음</button><button type="button" onclick="HOME_V2.res(\'' + key + '\',\'hold\')">🤔 생각해 볼게요</button>' +
        '<button type="button" onclick="HOME_V2.res(\'' + key + '\',\'miss\')">📵 안 받음</button><button type="button" onclick="HOME_V2.res(\'' + key + '\',\'soft\')">🙅 거절</button></div>';
    } else {
      var k = msgKey(x), t = msgText(k, x);
      if (t) {
        var lab = T(function () { return g.HM_TAMSG.tag(x); }, '💬 보낼 문구') || '💬 보낼 문구';
        var tt = msgTitle(k);
        var edt = !!(MSG_ONE[key + '|' + k + '|' + CH] != null || msgTpl()[k + '|' + CH]);   /* 판 X825 — 고친 글이면 머리에 「고친 글」 */
        if (MSG_ED === key + '|' + k) h += msgEdHtml(key, k, x);
        else h += '<div class="qmsg one' + (g.MSG_V2 ? ' v2' : '') + '"><i class="le" aria-hidden="true">' + E(String(lab).split(' ')[0]) + '</i><div class="lb">' + E(lab) + (tt ? ' · ' + E(tt) : '') + (edt ? ' · <b class="edk">고친 글</b>' : '') + '</div><div class="tx">' + E(t) + '</div>' +
          (longMsg(t) ? '<button type="button" class="more" onclick="HOME_V2.msgAll(this)">전체 보기 ▾</button>' : '') +
          '<button type="button" class="ed" onclick="HOME_V2.msgEd(\'' + key + '\',\'' + Q(k) + '\')">✏️ 고치기</button>' +
          '<button type="button" class="cp" onclick="HOME_V2.copy(\'' + key + '\',\'' + Q(k) + '\')">복사</button></div>';
        /* 🤖 판 X1007 — 카톡 · 문자 고르기는 보내기 화면(msg-v2) 안에 이미 있음 — 그 화면이 없는 판에서만 카드에 세움 */
        if (!g.MSG_V2) h +=
          '<div class="chtg"><button type="button" class="' + (CH === 'kakao' ? 'on' : '') + '" onclick="HOME_V2.ch(\'kakao\')">카톡</button><button type="button" class="' + (CH === 'sms' ? 'on' : '') + '" onclick="HOME_V2.ch(\'sms\')">문자</button></div>';
        /* 💬 카톡처럼 보고 보내기 — 사장님 말씀 (2026-11-21) 「안부 카톡이나 문자도 디자인 짜라니까」 → 보내기 화면(msg-v2.js).
           빨리 끝낼 때를 위해 「복사하고 보냈어요」 는 그대로 둡니다 */
        if (g.MSG_V2) h += '<div class="qsend"><button type="button" class="btn p" onclick="HOME_V2.say(\'' + key + '\')">💬 보고 보내기</button>' +
          '<button type="button" class="btn g sm" onclick="HOME_V2.sent(\'' + key + '\',\'' + Q(k) + '\')">📋 복사 · 보냈어요</button></div>';
        else h += '<button type="button" class="btn p" style="margin-top:10px" onclick="HOME_V2.sent(\'' + key + '\',\'' + Q(k) + '\')">💬 복사하고 보냈어요</button>';
      } else {
        h += callBtn + '<button type="button" class="btn g sm" style="margin-top:8px" onclick="hmQfin(\'' + key + '\')">✅ 이분 끝</button>';
      }
    }
    h += newsHtml(x) + askHtml(x) + needHtml(x, i);   /* 📍 상황은 아래 칩 줄로(판 X1007) */   /* 판 X709 — 「이분께 맞는 도구」 대신 */
    if (metRow(x)) h += '<button type="button" class="btn ok" onclick="HOME_V2.met(\'' + key + '\')">🤝 만났어요</button>';
    /* 🤖 판 X1007 — 카드 줄이기(목각 ④): 「📍 지금 상황」 · 「🧭 상품전략기」 · 「🎁 이분께 권할 것」 · 「🧭 권할 것」 네 칸 →
       칩 한 줄 — 📍 상황 · 🧭 권할 것 › (누르면 recPick 한 판에 🎁 멘트 · 상품전략기 · 이분께 권할 것이 다 섬 — 잃는 길 없음). */
    /* 🗜 판 X1012 — 아래 두 줄(🧭 권할 것 · 이분 자세히 / 다음 · 오늘은 뒤로)을 한 줄로 · 📍 지금 상황은 「왜 지금」 밑으로 옮김 */
    var cl = cliOf(x);
    h += '<div class="qbtns' + (cl ? '' : ' n4') + '"><button type="button" class="rc" onclick="HOME_V2.recPick(\'' + key + '\')">🧭 권할 것 ›</button>' +
      (cl ? '' : '<button type="button" class="rc dt" aria-label="이분 자세히" onclick="' + nmGo(x) + '">이분 자세히</button>') +
      '<button type="button" onclick="HOME_V2.next(' + i + ')">다음 →</button><button type="button" class="sk" aria-label="오늘은 뒤로" onclick="hmSkip(\'' + key + '\')">오늘은 뒤로</button></div>';
    return h + hfwBtnHtml(x, i) + '</div>';
  }
  /* 🧭 권할 것 (판 X568 · 3차 점검표 ⑪ · 시안 9차 qCard 맨 아래 「권할 것」 · 사장님 말씀 「그 다음거 진행해」 2026-11-26).
     고객 365일 고객 카드는 맨 아래 단추가 「🧭 권할 것」 — 한 번에 고객 화면 「이분께 권할 것」 시트(cusV2Rec · 무엇을 · 어떻게 · 들고 갈 화면 · 이 말이 나오면).
     여는 길은 있던 두 함수 — 고객 창 하나 cusGo({cli}) → 그 분이 열리면(OSC.current) cusV2Rec. 명단에 없는 분은 cusGo 가 한 줄 받아 열어서 잠깐 기다림(최대 3초).
     「이분 자세히」 는 이름을 누르면(시안처럼 이름에 밑줄) · 배정 DB 카드는 고객 창이 없어 단추도 예전처럼 「이분 자세히」. 새 저장 없음. */
  function recGo(key) {
    var x = rowOf(key), id = cliOf(x);
    if (!id) { try { g.hmOpen(key); } catch (e) {} return; }
    try { g.cusGo({ cli: id }); } catch (e1) { return; }
    var n = 0;
    (function wait() {
      var c = T(function () { return g.OSC.current; }, null);
      if (c && c.id === id) { setTimeout(function () { try { g.cusV2Rec(); } catch (e2) {} }, 150); return; }
      if (++n < 20) setTimeout(wait, 150);
    })();
  }
  /* 📰 오늘 소식 (시안 qCard 「오늘 소식」 · 판 X529) — 이분께 맞는 기사 한 건.
     고르는 자는 아침 미션 「이 분께 보낼 소식」 과 같은 ccNewsIdx(관심 갈래 ccFitOf × 받아 둔 뉴스 NLIVE) · 누르면 있던 ccNews(복사).
     고객 365일 고객만(배정 DB 줄은 관심을 몰라 안 섬) · 뉴스를 아직 못 받았거나 맞는 기사가 없으면 줄을 안 세움 — 소식을 지어내지 않습니다. */
  function cliOf(x) { return (x && x.id && x.k !== 'db' && x.k !== 'my') ? x.id : ''; }
  /* 📰 판 X1165 — 카드 단추 줄(.qb2) 안의 뉴스 문. <b>가로줄이라 홈 화면 키가 0px 늘어납니다</b>
     — 「창 줄이기부터해」(2026-12-12 · check-lowtrim)를 깨지 않고 넣는 길입니다.
     한 줄로 따로 세워 봤더니 아래쪽 키가 1247px 로 <b>한도(1210)를 37px 넘었습니다</b>.
     ★ 글자는 가리지 않고 큰 글씨로 두되, 좀은 폰에서는 그림만 — 누르는 것은 44px 넘게 (판 X1071).
     ★ 여는 길은 HOME_V2.news 한 곧 — 아래 newsHtml 과 같은 자입니다 (5번). */
  function newsBtn(x) {
    var id = cliOf(x);
    return '<button type="button" class="gr nw" aria-label="' + (id ? '이분께 보낼 뉴스' : '오늘 보낼 뉴스') +
      ' — 골라서 바로 보내기" onclick="HOME_V2.news(\'' + Q(id) + '\')">📰</button>';
  }
  function newsHtml(x) {
    var id = cliOf(x); if (!id) return '';
    /* 📰 판 X1030 — 복사만 하던 줄 → 이분께 맞춘 ⭐ 창(상황 · 관심 갈래로 추천 + 상황 칩으로 고르기 → 한 장 → 카톡 문구 → 📌 이분께 보냈어요).
       고르는 자는 ⭐ 창 nwsBuild 하나 — ccNewsIdx 로 따로 고르지 않음(같은 날 다른 기사를 권하지 않게 · 5번) */
    if (g.INW_NWS) return T(function () { return g.INW_NWS.who(id); }, '');
    var i = T(function () { return g.ccNewsIdx(id); }, -1); if (!(i >= 0)) return '';
    var it = T(function () { return g.NLIVE.items[i]; }, null); if (!it || !it.t) return '';
    return '<button type="button" class="qnews" onclick="ccNews(\'' + Q(id) + '\')"><b>📰 오늘 소식</b><span>' + E(it.t) + '</span><i>복사</i></button>';
  }

  /* 🙋 물어볼 것 (시안 qCard qask · 판 X529) — 「한 가지만 여쭙니다」 가 고른 한 가지(cqaAsk)와 그 답 단추(cqaAnsHtml) 그대로.
     답은 있던 자리(cmSave · cmNextSave · 고객 칸)로만 갑니다 — 저장 코드 새로 없음. 누른 뒤 이 화면도 한 번 다시 그립니다(askAfter). */
  /* 🧰 이분께 맞는 도구 (사장님 말씀 2026-11-24 「오늘에서 고객의 상황에 맞게 어떤 도구를 추천해주는지도 띄워줘」 · 판 X532)
     고르는 자는 고객 화면 「🧭 이분께 권할 것 · 들고 갈 화면」 과 <b>같은 한 곳</b>(CUS_V2.appsBy — 상황 CARE_APP 먼저 → 단계 APEX_STAGE know).
     상황 = 고객 365일 「지금 상황」(cmOf · 배정 DB 카드는 모름) · 단계 = 배정 DB 카드는 그 줄 단계, 고객 카드는 그분 배정 줄 단계(crmDbsOf), 모르면 단계 도구는 안 붙임.
     열 수 없는 화면은 안 섬 · 상황도 단계도 모르면 줄째 안 섬(지어내지 않음). 누르면 그 화면. */
  /* 📍 지금 상황 · ⚙ 상황별 추천 (판 X558 · 사장님 말씀 2026-11-25 「고객의 현재 상황이 안보이고 상황에 추천하는 메뉴 두개 정도 있는데
     내가 추가할수 있도록 해줘 다른 사람은 손 못대게」).
     ① 카드에 「📍 지금 상황」 — 고객 365일 고객만(배정 DB 줄은 상황 칸이 없음). 모르면 「고르기」.
        고르기는 고객 화면 「지금 상황」 과 같은 칸 — 목록 CM_CARE · 저장 cmSave(id, {care}) 그대로(새 저장 코드 없음).
     ② 「⚙ 추천 고치기」 — 대표 · 관리자에게만 단추(osIsAppAdmin). 상황마다 기본(CARE_APP · 🔒) 뒤에 더할 메뉴를 고름.
        저장은 있던 osCfgSet('care_apps', …) — 서버 app_config 는 is_owner() · is_admin() 만 쓸 수 있어 <b>다른 사람은 서버에서 막힘</b>.
        고른 것은 CUS_V2.appsBy 한 곳으로 들어가 오늘 카드 · 고객 화면 「권할 것」 에 같이 섬. */
  function isBoss() { return !!T(function () { return g.osIsAppAdmin(); }, false); }
  function careList() { return (T(function () { return g.CM_CARE; }, []) || []).filter(Boolean); }
  function sitHtml(x, dk) {
    var id = cliOf(x); if (!id || !careList().length) return '';
    var c = T(function () { return g.cmOf(id).care; }, '') || '';
    /* 👤 판 X1090 — 사장님 말씀 (2026-12-21) 「<b>지금 이분에서도, 그렇고</b>」 (사라져 있다).
         판 X1079 에서 제가 「좌우가 겹친다」 며 넓은 화면에서 뺐던 것입니다. 사장님은 <b>겹침보다 기능이
         그 자리에 있는 것</b>을 보십니다 — 되살립니다 (6번 「길·단추를 안 지운다」).
         ⚠ 되살리지 <b>않는</b> 것은 「N번째」 숫자 하나뿐입니다. 그것은 재어 보니 왼쪽 1번째 · 오른쪽 3번째로
            <b>갈린 수</b>라, 되살리면 사장님께 틀린 숫자를 보여 드립니다 (0-1번 · check-dupside [1][2]). */
      return '<div class="qsit"><span class="k">📍 지금 상황</span>' + (c ? '<b>' + E(c) + '</b>' : '<span class="no">몰라요</span>') +
      '<button type="button" onclick="HOME_V2.sit(\'' + Q(x.key) + '\')">' + (c ? '바꾸기' : '고르기') + '</button></div>';
  }
  /* 🙋 판 X1012 — 첫 통화 카드의 「이분 상황 · 도와드릴 것」 상자를 누르면 뜨는 한 판으로(카드엔 한 줄) — 글은 예전 상자 그대로 */
  function helpSheet(key) {
    var x = rowOf(key); if (!x) return;
    var P = taDb(x), gain = (P.th && P.th.gain) || [];
    sheet('<div class="sub">' + E(nameOf(x)) + '님</div><h1>🙋 이분 상황 · 도와드릴 것</h1>' +
      '<div class="qmsg help"><div class="hp-s">' +
        (P.db ? E(P.db.src) + (P.th && P.th.kw ? ' <b>' + E(strip(P.th.kw)) + '</b>' : '') + ' 신청' : '신청 경로를 몰라요' + (P.src ? ' (' + E(P.src) + ')' : '')) + '</div>' +
        (gain.length ? '<ol>' + gain.slice(0, 4).map(function (t) { return '<li>' + E(strip(t)) + '</li>'; }).join('') + '</ol>' : '') + '</div>' +
      '<div class="qta"><button type="button" onclick="HOME_V2.close();HOME_V2.ta(\'' + Q(key) + '\')">📜 TA 스크립트 바로</button><button type="button" onclick="HOME_V2.close();go(\'ta_script\')">대본 한 장</button></div>');
  }
  function sitSheet(key) {
    var x = rowOf(key), id = cliOf(x); if (!id) return;
    var L = careList(), c = T(function () { return g.cmOf(id).care; }, '') || '';
    sheet('<div class="sub">' + E(nameOf(x)) + '님</div><h1>📍 지금 상황</h1><div class="sub">고객 화면 「지금 상황」 과 같은 칸이에요 — 고르면 맞는 도구가 바뀌어요</div>' +
      '<div class="chipr" style="margin-top:12px;flex-wrap:wrap">' + L.map(function (t, i) { return '<button type="button" class="' + (t === c ? 'on' : '') + '" onclick="HOME_V2.sitPut(\'' + Q(key) + '\',' + i + ')">' + E(t) + '</button>'; }).join('') +
      '<button type="button" class="' + (c ? '' : 'on') + '" onclick="HOME_V2.sitPut(\'' + Q(key) + '\',-1)">없음 · 모름</button></div>');
  }
  function sitPut(key, i) {
    var x = rowOf(key), id = cliOf(x); if (!id) return;
    var v = i < 0 ? '' : (careList()[i] || ''), c = T(function () { return g.cmOf(id).care; }, '') || '';
    if (v === c) { close(); return; }
    try { g.cmSave(id, { care: v }, function () { try { g.toast(v ? '「' + v + '」 로 골랐어요 — 맞는 도구가 바뀌었어요' : '상황을 비웠어요'); } catch (e) {} close(); paint(); }); } catch (e2) {}
  }
  var CE = { care: '', q: '' };
  function careMap() { return T(function () { var o = JSON.parse(g.osCfgGet(g.CUS_V2.CARE_KEY, '{}') || '{}'); return (o && typeof o === 'object' && !o.push) ? o : {}; }, {}) || {}; }
  function careSave(M, msg) {
    var o = {}; Object.keys(M).forEach(function (k) { if (M[k] && M[k].length) o[k] = M[k].slice(0, 12); });
    try { g.osCfgSet(g.CUS_V2.CARE_KEY, JSON.stringify(o), function () { careEditSheet(); }); } catch (e) {}
  }
  function careEditSheet(care) {
    if (!isBoss()) { try { g.toast('대표 · 관리자만 고칠 수 있어요'); } catch (e) {} return; }
    var L = careList(); if (care != null) { CE.care = care || CE.care || L[0] || ''; CE.q = ''; }
    if (!CE.care) CE.care = L[0] || '';
    var base = careBase(CE.care), O = careOrder(CE.care);
    var nm = function (tab) { var it = T(function () { return g.navItemOf(tab); }, null) || {}; return (it.icon ? it.icon + ' ' : '') + (it.title || tab); };
    var h = '<h1>⚙ 상황별 추천 메뉴</h1><div class="sub">고른 상황의 고객 카드 · 고객 화면 「권할 것」 에 같이 떠요 · 팀 모두에게 · 고치기는 대표 · 관리자만</div>' +
      '<div class="chipr" style="margin-top:12px;flex-wrap:wrap">' + L.map(function (t, i) { return '<button type="button" class="' + (t === CE.care ? 'on' : '') + '" onclick="HOME_V2.careTo(' + i + ')">' + E(t) + '</button>'; }).join('') + '</div>' +
      '<h2>' + E(CE.care) + ' <small>' + O.length + '개 · ⭐ 위 셋이 오늘 카드에 바로 떠요 · ▲ 로 차례</small></h2><div class="list">' +
      O.map(function (t, i) {
        var b = base.indexOf(t) >= 0;
        return '<div class="li" style="padding-right:6px"><span class="e">' + (i < 3 ? '⭐' : (b ? '🔒' : '➕')) + '</span><div class="tx"><div class="t1">' + E(nm(t)) + '</div><div class="t2">' + (b ? '기본' : '사장님이 더함') + (i < 3 ? ' · 오늘 카드에 바로' : '') + '</div></div>' +
          (i ? '<button type="button" aria-label="위로" style="width:40px;height:44px;font-size:15px;color:var(--sub2)" onclick="HOME_V2.careUp(' + i + ')">▲</button>' : '') +
          (b ? '' : '<button type="button" aria-label="빼기" style="width:40px;height:44px;font-size:17px;color:var(--sub2)" onclick="HOME_V2.careDel(' + i + ')">✕</button>') + '</div>';
      }).join('') + '</div>' +
      '<h2>메뉴 더하기</h2><input id="hv2CareQ" type="search" placeholder="메뉴 이름으로 찾기" oninput="HOME_V2.careQ(this.value)" value="' + E(CE.q) + '" style="width:100%;height:48px;border:1px solid #D1D6DB;border-radius:12px;padding:0 14px;font-size:16px;background:#fff">' +
      '<div id="hv2CareL">' + carePick() + '</div>';
    sheet(h);
  }
  /* 기본(CARE_APP 의 화면 · 겹친 것 하나로) · 사장님이 정한 차례(저장된 것 + 거기 없는 기본은 뒤에) */
  function careBase(care) { var o = []; (T(function () { return g.CUS_V2.CARE_APP[care]; }, []) || []).forEach(function (b) { if (b && b.tab && o.indexOf(b.tab) < 0) o.push(b.tab); }); return o; }
  function careOrder(care) {
    var o = []; (careMap()[care] || []).forEach(function (t) { if (typeof t === 'string' && t && o.indexOf(t) < 0) o.push(t); });
    careBase(care).forEach(function (t) { if (o.indexOf(t) < 0) o.push(t); });
    return o;
  }
  function carePick() {
    var base = careBase(CE.care), mine = careOrder(CE.care);
    var q = CE.q.replace(/\s+/g, '').toLowerCase(), n = 0;
    var h = menuGroups().map(function (gr) {
      var L = gr.items.filter(function (x) { return base.indexOf(x.it.id) < 0 && (!q || String(x.it.title || x.it.id).replace(/\s+/g, '').toLowerCase().indexOf(q) >= 0); });
      if (!L.length) return '';
      n += L.length;
      return '<h2 style="margin-top:12px">' + E(gr.t) + '</h2><div class="list">' + L.map(function (x) {
        var on = mine.indexOf(x.it.id) >= 0;
        return '<button type="button" class="li" onclick="HOME_V2.carePut(\'' + Q(x.it.id) + '\')"><span class="e">' + E(x.it.icon || '•') + '</span><div class="tx"><div class="t1">' + E(x.it.title || x.it.id) + '</div></div>' +
          '<span style="flex:none;font-size:14px;font-weight:700;color:' + (on ? 'var(--blue)' : 'var(--sub2)') + '">' + (on ? '✓ 들어감' : '＋ 더하기') + '</span></button>';
      }).join('') + '</div>';
    }).join('');
    return n ? h : '<div class="say">「' + E(CE.q) + '」 이(가) 들어간 메뉴가 없어요</div>';
  }
  function careEdit(fn) {
    return function (a) {
      if (!isBoss()) return;
      var M = careMap(), L = careOrder(CE.care);
      fn(L, a, careBase(CE.care)); M[CE.care] = L; careSave(M);
    };
  }
  function toolsOf(x) {
    if (!x || x.k === 'my') return null;
    var db = x.k === 'db', id = x.id || '';
    var care = db ? '' : (T(function () { return g.cmOf(id).care; }, '') || '');
    var st = db ? String(x.tk || '') : (T(function () { return g.crmDbsOf(id)[0].stage; }, '') || '');
    var A = T(function () { return g.CUS_V2.appsBy(care, st, true); }, null);
    if (!A || !A.length) return null;
    var si = T(function () { return g.CUS_V2.stgI(st); }, -1), sn = si >= 0 ? T(function () { return g.CUS_V2.STG[si].t; }, '') : '';
    var why = [care ? '「' + care + '」' : '', sn ? sn + ' 단계' : ''].filter(Boolean).join(' · ');
    return { A: A, why: why, care: care };
  }
  /* 사장님 말씀 (2026-11-25) 「상황별 추천메뉴가 꽤 많을수도 있거든 그걸 누르면 메뉴들이 뜨도록 … 맨위에 세개 가장 추천하는것을 오늘에서 클릭 안하고 뜰수 있도록」
     → 카드엔 <b>맨 앞 셋만</b> 바로(누르면 그 화면) · 넷째부터는 「📋 추천 메뉴 n개 모두 보기」 → 시트(toolsSheet)에 전부. 차례는 appsBy 한 곳(사장님이 정한 차례 먼저). */
  function toolTile(a) {
    var ic = T(function () { return g.navItemOf(a.tab).icon; }, '') || '', nm = (ic && a.t.indexOf(ic + ' ') === 0) ? a.t.slice(ic.length + 1) : a.t;
    return '<button type="button" onclick="go(\'' + Q(a.tab) + '\')">' + (ic ? '<i>' + E(ic) + '</i>' : '') + '<span>' + E(nm) + '</span></button>';
  }
  function toolsHtml(x) {
    var R = toolsOf(x); if (!R) return '';
    return '<div class="qtools"><div class="lb">🧰 이분께 맞는 도구' + (R.why ? '<small>' + E(R.why) + '</small>' : '') +
      (isBoss() ? '<button type="button" class="cfx" onclick="HOME_V2.careEdit(\'' + Q(R.care || '') + '\')">⚙ 추천 고치기</button>' : '') + '</div><div class="tc">' +
      R.A.slice(0, 3).map(toolTile).join('') + '</div>' +
      (R.A.length > 3 ? '<button type="button" class="tmore" onclick="HOME_V2.tools(\'' + Q(x.key) + '\')">📋 추천 메뉴 ' + R.A.length + '개 모두 보기 ›</button>' : '') + '</div>';
  }
  function toolsSheet(key) {
    var x = rowOf(key), R = toolsOf(x); if (!R) return;
    sheet('<div class="sub">' + E(nameOf(x)) + '님</div><h1>🧰 이분께 맞는 도구</h1><div class="sub">' + E(R.why ? R.why + ' · ' : '') + R.A.length + '개 · 위 셋이 카드에 바로 떠요</div>' +
      '<div class="list" style="margin-top:12px">' + R.A.map(function (a, i) {
        return '<button type="button" class="li" onclick="HOME_V2.close();go(\'' + Q(a.tab) + '\')"><span class="e">' + (i < 3 ? '⭐' : '•') + '</span><div class="tx"><div class="t1">' + E(a.t) + '</div>' +
          (a.w ? '<div class="t2">' + E(strip(a.w)) + '</div>' : '') + '</div><span class="ar">›</span></button>';
      }).join('') + '</div>' +
      (isBoss() ? '<button type="button" class="btn g" style="margin-top:12px" onclick="HOME_V2.careEdit(\'' + Q(R.care || '') + '\')">⚙ 추천 차례 · 메뉴 고치기</button>' : ''));
  }
  /* 🙋 판 X709 — <b>고객에게 뭐가 필요할까요?</b> (사장님 말씀 2026-12-03 「이분께 맞는 도구는 지우고, 고객에게 뭐가 필요할까요??
     해서 TA- AP- PC -CS- 항상 나누어서 내가 맞게 메뉴 핵심적으로 분류할수 있도록 해주고」).
     ★ 네 칸(TA · AP · PC · CS)이 <b>늘</b> 섭니다 — 이분 단계 칸이 먼저 켜지고, 다른 칸을 누르면 그 카드 안에서만 바뀝니다(저장 없음).
     ★ 칸마다 메뉴는 <b>도구 화면 「지금 할 일」 의 그 칸 배치</b>(TOOLS_GUIDE.items · 판 X641 ✏️ 고치기 · user_prefs tg_my)를 그대로 —
       「내가 맞게 분류」 는 그곳 한 자리에서 하고, 여기 · 도구 화면이 같은 것을 봅니다(새 저장 코드 없음).
       도구 화면이 없는 판이면 단계 표(APEX_STAGE.box) 그대로.
     ★ 칸 위 한 줄 = 그 단계 목표(APEX_STAGE.aimText) — 지어내지 않음. */
  var NEED = [['TA', '약속 잡기'], ['AP', '만남·보장분석'], ['PC', '제안·청약'], ['CS', '관리·청구']];   /* 판 X858 — 이름은 APEX_STAGE.pos 와 같은 말 */
  function needStOf(x) {
    var st = x && x.k === 'db' ? String(x.tk || '') : (T(function () { return g.crmDbsOf(x.id)[0].stage; }, '') || '');
    if (/^(미접촉|부재|거절)?$/.test(st)) return 'TA';
    var P = T(function () { return g.APEX_STAGE.posOf(st).k; }, '');   /* 판 X858 — 옛 CS(청약) → PC · 계약 뒤 → CS */
    return NEED.some(function (n) { return n[0] === P; }) ? P : 'TA';
  }
  /* 판 X858 — 칸(POS 키) → 그 칸의 대표 단계는 APEX_STAGE.posSt 한 곳(CS → 계약완료 · 단계 값 「CS」 는 옛 뜻 청약) */
  function needSt(k) { return T(function () { return g.APEX_STAGE.posSt(k); }, '') || k; }
  function needBox(k) {
    var st = needSt(k);
    var P = T(function () { return g.TOOLS_GUIDE.path(); }, null);
    if (P) { var f = P.filter(function (p) { return p.b && p.b.st && p.b.st.indexOf(st) >= 0; })[0]; if (f) return { i: f.i, L: T(function () { return g.TOOLS_GUIDE.items(f.b); }, []) || [] }; }
    var B = T(function () { return g.APEX_STAGE.box; }, []) || [], k;
    for (k = 0; k < B.length; k++) if (B[k] && B[k].st && B[k].st.indexOf(st) >= 0) {
      return { i: k, L: (B[k].items || []).map(function (id) { var it = T(function () { return g.navItemOf(id); }, null); return it && T(function () { return g.osTabAllowed(id) !== false; }, true) ? { id: id, icon: it.icon || '🧰', title: it.title || id } : null; }).filter(Boolean) };
    }
    return { i: -1, L: [] };
  }
  /* ✂ 판 X1004 — 네 칸(TA · AP · PC · CS)을 늘 세우던 것을 <b>이분 단계 한 줄</b>로 (목각 오늘_메뉴정리 ③).
     재어 보니 한 화면에 단계 글자 줄이 <b>세 번</b>(📋 단계별 다섯 칸 · 카드 안 네 칸 · 📊 영업활동 네 칸) 서 있었습니다.
     카드 안 것은 이분 단계가 이미 정해져 있어 고를 일이 드뭅니다 → 이분 단계가 저절로 서고, 다른 칸은 「다른 단계 도구 ›」 시트에서.
     ★ 길은 그대로 — 시트에서 고르면 예전처럼 그 카드 안에서만 바뀝니다(HOME_V2.need · 저장 없음).
     ★ 메뉴 배치 · 고치기는 예전 그대로(needBox · needAll · 도구 화면 「지금 할 일」). */
  var NEED_E = { TA: '☎️', AP: '🤝', PC: '✍️', CS: '🎁' };
  function needInner(x, i, st) {
    var N = needBox(st), aim = strip(T(function () { return g.APEX_STAGE.aimText(needSt(st)); }, '') || ''), own = needStOf(x);
    var nm = (NEED.filter(function (n) { return n[0] === st; })[0] || ['', ''])[1];
    /* 🤖 판 X1007 — 카드 줄이기: 「다른 단계 ›」 는 머리 줄 오른쪽 · 「📋 메뉴 N개」 는 도구 셋 옆 넷째 칸 · 단계 목표(aim)는 머리 줄 title(누르면 판에) */
    var allB = '<button type="button" class="tmore" onclick="HOME_V2.needAll(\'' + st + '\')"><i>📋</i><span>메뉴 ' + N.L.length + '개 ›</span></button>';   /* ✏️ 고치기는 그 판 안(needAll) */
    /* 🗜 판 X1012 — 도구는 한 줄 알약(옆으로 밀면 더) · 「다른 단계 ›」 도 그 줄 끝 · 첫 통화면 맨 앞에 📜 TA 스크립트 바로(이분 맞춤 · 예전 qta 와 같은 길) */
    var sw = st !== own ? '<button type="button" class="nback" onclick="HOME_V2.need(' + i + ',\'' + own + '\')">↩ 이분 단계(' + own + ')</button>'
        : '<button type="button" class="nback nother" onclick="HOME_V2.needPick(' + i + ')">다른 단계 ›</button>';
    var pre = isCall(x) && st === own ? '<button type="button" class="tpre" onclick="HOME_V2.ta(\'' + Q(x.key) + '\')"><i>📜</i><span>TA 스크립트 바로</span></button>' : '';
    return '<div class="lb nst"' + (aim ? ' title="' + E(aim) + '"' : '') + '><span>' + (NEED_E[st] || '🙋') + ' <b>' + E(st) + '</b> ' + E(nm) + ' — 이분께 쓸 것</span></div>' +
      (N.L.length ? '<div class="tc">' + pre + N.L.slice(0, 3).map(function (a) { return '<button type="button" onclick="go(\'' + Q(a.id) + '\')"><i>' + E(a.icon) + '</i><span>' + E(strip(a.title)) + '</span></button>'; }).join('') + allB + sw + '</div>'
        : '<div class="naim">이 칸에 넣은 메뉴가 없어요</div><div class="tc">' + pre + allB + sw + '</div>');
  }
  function needPick(i) {
    var b = el('hv2Need' + i); if (!b) return;
    var x = rowOf(b.getAttribute('data-key') || ''); if (!x) return;
    var own = needStOf(x);
    sheet('<div class="sub">' + E(nameOf(x)) + '님 · 지금 ' + E(own) + ' 단계</div><h1>🙋 다른 단계 도구</h1><div class="sub">고르면 이 카드 안에서만 바뀌어요</div>' +
      '<div class="list" style="margin-top:12px">' + NEED.map(function (n) {
        return '<button type="button" class="li" onclick="HOME_V2.close();HOME_V2.need(' + i + ',\'' + n[0] + '\')"><span class="e">' + NEED_E[n[0]] + '</span><div class="tx"><div class="t1">' + n[0] + ' · ' + E(n[1]) + (n[0] === own ? ' (이분 단계)' : '') + '</div></div><span class="ar">›</span></button>';
      }).join('') + '</div>');
  }
  function needHtml(x, i) {
    if (!x || x.k === 'my') return '';
    return '<div class="qtools qneed" id="hv2Need' + i + '" data-key="' + E(x.key) + '">' + needInner(x, i, needStOf(x)) + '</div>';
  }
  function needAll(st) {
    var N = needBox(st), aim = strip(T(function () { return g.APEX_STAGE.aimText(needSt(st)); }, '') || '');
    sheet('<h1>🙋 ' + E(st) + ' — 고객에게 필요한 것</h1><div class="sub">' + E(aim ? aim + ' · ' : '') + N.L.length + '개 · 위 셋이 카드에 바로 떠요</div>' +
      '<div class="list" style="margin-top:12px">' + N.L.map(function (a, k) {
        return '<button type="button" class="li" onclick="HOME_V2.close();go(\'' + Q(a.id) + '\')"><span class="e">' + (k < 3 ? '⭐' : E(a.icon)) + '</span><div class="tx"><div class="t1">' + E(strip(a.title)) + '</div></div><span class="ar">›</span></button>';
      }).join('') + '</div>' +
      (N.i >= 0 ? '<button type="button" class="btn p" style="margin-top:12px" onclick="HOME_V2.needEdit(' + N.i + ')">✏️ ' + E(st) + ' 칸 메뉴 내 맞게 고치기 — 도구 화면에서</button>' +
        '<div class="sub" style="margin-top:8px">도구 화면 「지금 할 일」 의 ' + E(st) + ' 칸과 같은 배치예요 — 거기서 ↑↓ · 빼기 · 더하기 하면 여기도 바뀌어요</div>' : ''));
  }
  /* 💬 판 X709 — <b>추천 상품 + 짧은 멘트</b>, 그리고 <b>안부 카톡에 같이</b> (사장님 말씀 「지금 이분에서 추천 상품과 간략 멘트도 띄어줘
     이 분에게 — 그리고 그걸 안부 카톡 또는 권유 상품 넣어서 같이 할수 있도록해」).
     ★ 상품 = 아래 🧭 칸과 같은 자(doorOf → HM_DOOR.prods) · 멘트 = 그 상황의 던지는 한마디(MK_TALK.CATS[cat].hook) — 새 글 없음.
     ★ 카톡에는 <b>멘트만</b> 붙입니다 — 보험사 · 상품 이름은 고객 글에 안 넣습니다(상품명 노출 · 광고 오인 피함).
     ★ 상황을 모르면(이번 달 1위만) 멘트가 없어 이 칸을 안 세웁니다(지어내지 않음). */
  function prodSay(x, D) {
    var C = D && D.cat ? T(function () { return g.MK_TALK.CATS[D.cat]; }, null) : null;
    return C && C.hook ? strip(C.hook) : '';
  }
  function prodSayHtml(x, D) {
    var t = prodSay(x, D); if (!t) return '';
    return '<div class="qpsay"><div class="lb">🎁 이분께 권할 것 · ' + E(D.lab) + '</div><div class="pp">' + E(D.prod) + '</div><div class="tx">「' + E(t) + '」</div>' +
      '<button type="button" class="cp" onclick="HOME_V2.prodSend(\'' + Q(x.key) + '\')">💬 ' + (isCall(x) ? '이 멘트로 카톡 보내기' : '안부 카톡에 이 멘트 넣어 보내기') + '</button></div>';
  }
  /* 🧭 권할 것 한 판 — 판 X1007. 카드에 따로 서던 셋(🎁 이분께 권할 것 멘트 · 🧭 상품전략기 · 이분께 권할 것 시트)을 한 자리에 */
  function recPick(key) {
    var x = rowOf(key); if (!x) return;
    var D = doorOf(x), k = Q(key);
    sheet('<div class="sub">' + E(nameOf(x)) + '님</div><h1>🧭 권할 것</h1>' + part(function () { return prodSayHtml(x, D); }) +
      '<div class="list" style="margin-top:12px">' +
      '<button type="button" class="li" onclick="HOME_V2.close();hmDoorGo(\'' + Q(D.cat) + '\',\'' + D.band + '\')"><span class="e">🧭</span><div class="tx"><div class="t1">' + E(D.lab) + ' — 상품전략기</div><div class="t2">' + E(D.prod) + '</div></div><span class="ar">›</span></button>' +
      (cliOf(x) ? '<button type="button" class="li" onclick="HOME_V2.close();HOME_V2.rec(\'' + k + '\')"><span class="e">🎯</span><div class="tx"><div class="t1">이분께 권할 것 — 무엇을 · 어떻게</div><div class="t2">고객 화면 「이분께 권할 것」</div></div><span class="ar">›</span></button>' : '') +
      (D.cat ? '<button type="button" class="li" onclick="HOME_V2.recPic(\'' + k + '\')"><span class="e">🖼</span><div class="tx"><div class="t1">고객에게 보낼 그림 한 장 — ' + E(D.lab) + '</div><div class="t2">확인할 것 셋 · 상품 이름 없이 · 저장하거나 카톡으로</div></div><span class="ar">›</span></button>'
        : '<div class="sub" style="margin-top:10px">🖼 그림 한 장은 이분 걱정(상황)을 알아야 만들어요 — 지금은 「이번 달 1위」 칸이라 그림은 안 만들어요(지어내지 않음)</div>') +
      '</div>');
  }
  /* 🖼 판 X1015 — 권할 것 → <b>고객에게 보낼 그림 한 장</b> (사장님 말씀 2026-12-17 「상품전략기가 오늘에 미치는건 고객의 상황에 맞게 안내와 이미지까지 한번에 갈수 있도록 이어서 해줘」).
     ★ 글은 상품전략기 그 상황 칸(MK_TALK.CATS[cat]) 그대로 — 던지는 한마디(hook) · 확인할 담보 셋(dambo) · 빈자리 한 줄(gap). 새 글 · 숫자 없음 (1번).
     ★ 보험사 · 상품 이름 · 금액 없음. 「가입은 심사 결과에 따릅니다」 를 뺄 수 없게 그림 안에 (2번). 이름은 가림(나가는 자리 · 3번).
     ★ 그리기 · 저장 · 카톡 보내기는 🏠 보험 집 사진(판 X1010)과 같은 도구(INW_API.pic · cvSave · cvShare) — 새로 안 만듦 (5번).
     ★ 상황을 모르면(이번 달 1위) 그림을 안 만듦 — 위 시트에서 그렇게 말함. */
  var RP = { c: null, nm: '' };
  function recPicMask(n) { n = String(n || ''); return T(function () { return g.osMaskName(n); }, '') || (n ? n.charAt(0) + '○' + (n.length > 2 ? n.slice(2) : '') : ''); }
  function recPicPaint(x, dry, C, who, K) {
    var LW = K.LW, P = K.LP, W = LW - P * 2, LC = K.LC, LF = K.LF, y = 96;
    if (!dry) { x.textBaseline = 'top'; x.textAlign = 'left'; x.fillStyle = LC.sub; x.font = '700 36px' + LF; x.fillText((who ? who + '님께 · ' : '') + '한 번 같이 볼까요?', P, y); }
    y += 64;
    y += K.txt(x, dry, C.label + ', 지금 준비돼 있나요?', P, y, W, '900 64px', LC.ink, 84) + 36;
    y += K.txt(x, dry, '「' + strip(C.hook) + '」', P, y, W, '600 38px', LC.body, 58) + 52;
    if (!dry) { x.fillStyle = LC.blue; x.font = '900 40px' + LF; x.fillText('✔ 확인해 볼 것 셋', P, y); }
    y += 72;
    (C.dambo || []).slice(0, 3).forEach(function (d, i) {
      var bh = 118;
      if (!dry) {
        K.rr(x, P, y, W, bh, 28, LC.line); K.rr(x, P + 3, y + 3, W - 6, bh - 6, 26, '#FFFFFF');
        K.rr(x, P + 28, y + 29, 60, 60, 16, LC.blueBg);
        x.fillStyle = LC.blue; x.font = '900 36px' + LF; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), P + 58, y + 60);
        x.textAlign = 'left'; x.fillStyle = LC.ink; x.font = '800 40px' + LF; x.fillText(strip(d), P + 116, y + 44);
        x.fillStyle = LC.sub; x.font = '600 30px' + LF; x.textAlign = 'right'; x.fillText('있나요?', P + W - 36, y + 46); x.textAlign = 'left'; x.textBaseline = 'top';
      }
      y += bh + 18;
    });
    y += 24;
    if (C.gap) y += K.txt(x, dry, strip(C.gap), P, y, W, '600 34px', LC.amber, 52) + 40;
    y += K.txt(x, dry, '※ 있는지 · 얼마인지는 가입하신 증권마다 달라요. 같이 봐 드릴게요. 가입은 심사 결과에 따릅니다.', P, y, W, '500 28px', LC.sub, 42) + 48;
    y = K.cta(x, dry, y);
    return K.me(x, dry, y);
  }
  function recPic(key) {
    var x = rowOf(key); if (!x) return;
    var D = doorOf(x), C = D.cat ? T(function () { return g.MK_TALK.CATS[D.cat]; }, null) : null;
    var A = g.INW_API, K = A && A.pic;
    if (!C || !(C.dambo || []).length) { try { g.toast('이분 걱정(상황)을 몰라 그림을 못 만들어요'); } catch (e) {} return; }
    if (!K) { try { g.toast('그림 도구를 아직 못 읽었어요 — 잠시 뒤 다시'); } catch (e) {} return; }
    var who = recPicMask(nameOf(x));
    var draw = function () {
      var c = g.document.createElement('canvas'), cx = c.getContext('2d');
      c.width = K.LW; c.height = 10; var H = Math.ceil(recPicPaint(cx, true, C, who, K));
      c.height = H; cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, K.LW, H); recPicPaint(cx, false, C, who, K);
      var d = new Date(); RP.c = c; RP.nm = '권할것_' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
      sheet('<div class="sub">' + E(nameOf(x)) + '님 · ' + E(D.lab) + '</div><h1>🖼 고객에게 보낼 그림 한 장</h1>' +
        '<div class="row2" style="margin-top:12px"><button type="button" class="btn g" onclick="HOME_V2.recPicGo(0)">⬇️ 저장</button>' +
        (g.navigator && g.navigator.share ? '<button type="button" class="btn p" onclick="HOME_V2.recPicGo(1)">💬 카톡으로 보내기</button>' : '') + '</div>' +
        '<img alt="고객에게 보낼 그림" src="' + c.toDataURL('image/png') + '" style="display:block;width:100%;border:1px solid var(--line2);border-radius:14px;margin-top:12px">' +
        '<div class="sub" style="margin-top:10px">상품 · 회사 · 금액 없이 「확인해 볼 것」 만 들어가요. 이름은 가려서 넣어요. 맨 아래 내 사진 · 이름은 「고객에게 보낼 한 장」 창에서 바꿔요.</div>' +
        '<button type="button" class="btn g" style="margin-top:10px" onclick="HOME_V2.recPick(\'' + Q(key) + '\')">← 권할 것으로</button>');
    };
    var go2 = function () { K.loadMe(function () { try { draw(); } catch (e) { try { g.toast('그림을 못 그렸어요 — ' + (e && e.message || e)); } catch (e2) {} } }); };
    if (g.document.fonts && g.document.fonts.load) Promise.all([g.document.fonts.load('900 64px Pretendard'), g.document.fonts.load('500 30px Pretendard')]).then(go2, go2);
    else go2();
  }
  function recPicGo(share) {
    var A = g.INW_API; if (!A || !RP.c) return;
    if (share) A.cvShare(RP.c, RP.nm); else A.cvSave(RP.c, RP.nm);
  }
  function prodSend(key) {
    var x = rowOf(key); if (!x) return;
    var D = doorOf(x), t = prodSay(x, D); if (!t) return;
    var k = isCall(x) ? '' : msgKey(x);
    var join = function (ch) { var a = k ? msgText(k, x, ch) : ''; return (a ? a + '\n\n' : '') + t; };
    if (g.MSG_V2) {
      g.MSG_V2.open({ who: nameOf(x), tel: T(function () { return g.hmTelOf(x); }, ''), title: '💬 안부 + 🎁 권할 것', ch: CH,
        items: [{ k: 'prod', lb: '🎁 ' + D.lab + (k ? ' · 안부 카톡에 넣음' : ''), note: '상품 이름은 안 넣었어요 — 만나서 설명', text: join }],
        onSent: function () { try { g.hmQfin(key); } catch (e) {} paint(); } });
      return;
    }
    copyT(join(CH)); try { g.toast('안부 + 권할 멘트를 복사했어요 — 카톡에 붙여 넣으세요'); } catch (e2) {}
  }
  function askHtml(x) {
    var id = cliOf(x); if (!id) return '';
    var a = T(function () { return g.cqaAsk(id); }, null); if (!a || !a.q || !a.q.ask) return '';
    var ans = T(function () { return g.cqaAnsHtml(id, a); }, '') || '';
    return '<div class="qask" onclick="HOME_V2.askAfter()"><div class="q">🙋 ' + E(strip(a.q.ask)) + '</div>' + ans + '</div>';
  }
  /* 📇 판 X1061 — 사장님 말씀 (2026-12-18) 「오늘 고객을 클릭하면 오른쪽에 바로 고객의 현상황 로드맵이 같이 뜨게」 →
     「아니야 왼쪽은 지금 그대로인데,, 지금 만났어요 뭐 클릭하는거 다 없애고 상품전략기 내용 붙이고, 오른쪽에 고객 내용들어가면
       어디까지 진행되었는지로 바로 같이 연동되도록」.
     넓은 화면(오른쪽 고객 창 칸이 서는 곳 · 1280 이상)에서 —
       ① 왼쪽 「지금 이분」 카드는 그대로 옆으로 넘기되, 누르는 칸(결과 · 보낼 글 · 만났어요 · 단계 도구 · 다음)은 걷고
          <b>상품전략기 내용</b>(HM_DOOR.html 그대로 — 꺼낼 한 줄 · 담보 · 이번 달 상품)을 붙입니다. 누르는 일은 오른쪽 창 한 곳 (5번).
       ② 보고 있는 카드가 바뀌면 <b>오른쪽 창이 그분으로 따라갑니다</b> — 그 창 맨 위 띠 · 단계 띠가 「어디까지 왔나」 를 보입니다.
          여는 길은 이름과 같은 crmGo 하나. 창에서 「이분 끝 · 다음 분」 으로 넘어가면 왼쪽 카드도 그분으로 넘어갑니다.
       ★ 「지금 어느 분인가」 는 고객 창이 아는 한 곳(cusQIs · cusQCur) — 여기서 따로 기억하지 않습니다 (5번).
     폰(칸이 없는 곳)과 1280 아래는 예전 카드 그대로 — 거기는 오른쪽 창이 없어 단추를 걷으면 할 길이 없습니다 (6번). */
  var QL_W = null, QL_T = 0, QL_GO = 0, QL_H = 0, QL_AUTO = 0;   /* QL_AUTO — 저절로 여는 것은 처음 한 번(✕ 로 닫으면 넘길 때까지 닫힌 채) */   /* QL_H — 손이 카드 줄에 닿은 때(휠 · 손가락 · 누름 · 키) */   /* QL_GO — 방금 넘겨서 창을 바꾸라 한 때(창이 바뀌는 동안 다시 그려도 카드를 되돌리지 않게) */
  function qlOn() { return g.innerWidth >= 1280 && typeof g.cusSideFit === 'function'; }
  function qlFit() { var w = qlOn(); if (QL_W !== null && w !== QL_W) { QL_W = w; try { paint(); } catch (e) {} } QL_W = w; }
  function qlInit() {
    if (QL_W !== null) return;
    QL_W = qlOn();
    try { g.addEventListener('resize', function () { g.clearTimeout(qlInit.t); qlInit.t = g.setTimeout(qlFit, 160); }); } catch (e0) {}
  }
  function qlIdOf(x) { return x && (x.k === 'db' || x.k === 'appt') ? (x.id || (x.k === 'appt' ? x.db || '' : '')) : ''; }
  function qlIs(x) { return !!x && T(function () { return g.CUS_OVER.on; }, false) && !!T(function () { return g.cusQIs(x); }, false); }
  /* 보는 카드 → 오른쪽 창. 넘기는 동안 여러 번 부르지 않게 잠깐 기다렸다 한 번.
     넘겨서(byHand) 온 때만 떠 있는 창을 바꿉니다 — 다시 그리기만 한 때는 창이 비었을 때만 엽니다
     (오른쪽에서 찾아 연 다른 분을 다시 그릴 때마다 빼앗지 않게) */
  function qh() { QL_H = Date.now(); }
  function qlSync(i, byHand) {
    if (!qlOn()) return;
    /* 다시 그릴 때 앱이 넘긴 자리를 되살려도 scroll 이 납니다 — 손이 닿은 뒤 잠깐 안의 scroll 만 「넘김」 으로 셉니다 */
    if (byHand && Date.now() - QL_H > 2500) byHand = false;
    if (!byHand && T(function () { return g.CUS_OVER.on; }, false)) { QL_AUTO = 1; return; }
    if (!byHand && QL_AUTO) return;
    g.clearTimeout(QL_T);
    QL_T = g.setTimeout(function () {
      var r = el('hv2Rail'), c = r && r.children[i], key = c && c.getAttribute('data-k'); if (!key) return;
      var x = rowOf(key); if (!x || qlIs(x)) return;
      QL_GO = Date.now(); QL_AUTO = 1;
      crmGo(qlIdOf(x), key);
    }, 350);
  }
  /* 다시 그린 뒤 — 창에 이미 오늘 분이 떠 있으면 왼쪽 카드를 그분으로(창이 「다음 분」 으로 넘긴 때) · 아니면 첫 카드를 창에 */
  function qlAfter() {
    QL_H = 0;   /* 다시 그린 뒤 되살린 자리의 scroll 은 손이 아님 — 앞서 넘긴 손을 여기서 지웁니다 */
    if (!qlOn()) return;
    g.setTimeout(function () {
      var r = el('hv2Rail'); if (!r || !r.children.length) return;
      /* 🙋 판 X1088 — <b>따라가는 중에는 레일이 주인입니다.</b> 평소에는 「창에 떠 있는 분」 을
         찾아 레일을 그리로 옮기는데, 따라가는 중에 그러면 머리가 「1/8장 홍길동님」 인데
         바로 밑 카드는 먼저 열어 두셨던 <b>다른 분</b>이 섭니다 — 한 화면에 두 답입니다 (0-1).
         여기서는 레일을 지금 장에 두고, 창은 hfwSide() 가 그 분으로 따라오게 합니다. */
      if (hfwOn()) { hfwTop(); return; }
      if (Date.now() - QL_GO < 2500) return;
      for (var k = 0; k < r.children.length; k++) {
        if (qlIs(rowOf(r.children[k].getAttribute('data-k')))) {
          var w = r.children[0].offsetWidth + 10;
          if (Math.round(r.scrollLeft / (w || 1)) !== k) r.scrollLeft = k * w; else dots();
          return;
        }
      }
      var w0 = r.children[0].offsetWidth + 10; qlSync(Math.max(0, Math.min(r.children.length - 1, Math.round(r.scrollLeft / (w0 || 1)))), false);
    }, 300);
  }
  /* ══ 🧭 판 X1058 — <b>오늘 한 화면</b> (사장님 말씀 2026-12-18 「이 흐름대로 만들기」 · 목각 docs/mokgak/오늘_눌러보기.html · 오늘_폰PC_점검.html) ══
     ★ 새 셈 · 새 저장이 없습니다 — 일정은 「내 캘린더」 원본(mcalItems · mcalDay · 🟢 네이버가 이미 섞여 옴), 약속은 hmRtAppts,
       가는 김에 들를 분은 hmRtNear, 거리는 오늘 동선과 같은 자(GEO · legs · 길찾기 · 아니면 「(어림)」), 꺼낼 한 줄은 HM_DOOR 한 곳.
     ★ G 📅 오늘 일정 · 동선 한 칸 = 시간 줄 + 빈 시간 → 근처 분 + 🗺 지도(있던 동선 판 HOME_V2.route) + 📆 이번 주(있던 weekHtml 을 그 자리에서 폄).
       예전 「📅 오늘 일정 · 동선」 접힌 칸(plan · 이번 주 · 오늘 어디로?)은 이 칸이 서면 안 세움 — 같은 것이 두 곳에 서지 않게 (5번).
     ★ H 카드 맨 위 「📍 동네 · 약속에서 N km · ⏰ 시각」 — 동네를 모르면 지어내지 않고 「📍 동네 적기 ›」 (1번).
     ★ I 약속이 있는 날은 카드 차례 = 약속 → 그 동네 가는 김에 → 다음 약속 → 나머지(연락). 없는 날은 예전 🌱 가벼운 분부터 그대로. */
  var TL_ON = false, TL_WK = false, NEAR_F = false;
  /* 🗜 판 X1207 — 📆 <b>이번 주를 켜 둔 채 🗜 짧게를 누르면 짧게인데 더 길었습니다</b>
     (재어 보니 2307 → 2803 → 2654px). 안내 줄은 「이번 주를 접었다」 고 적는데 안 접혔습니다 (1번).
     ★ <b>묻는 고은 여기 하나</b>입니다 — 단추 꼴도 펀쳐지는 판도 이 자에게 묻습니다 (5번).
     짧게를 끄면 사장님이 열어 두셨던 그대로 돌아옵니다(TL_WK 는 그대로 둡니다). */
  function wkOpen() { return TL_WK && !shortOn(); }

  function hmMin(s) { var m = String(s || '').match(/^(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : null; }
  function tlItems() {
    var it = T(function () { return g.mcalItems(); }, null); if (!it) return null;
    WK_IT = it;
    var L = (T(function () { return g.mcalDay(it, ymd(new Date())); }, []) || []).filter(function (z) { return z && (z.k === 'appt' || z.k === 'nv' || z.k === 'my') && hmMin(z.s) != null; });
    return L.sort(function (a, b) { return hmMin(a.s) - hmMin(b.s); });
  }
  function tlNearRows() { return (T(function () { return g.hmRtAppts(); }, []) || []).length ? (T(function () { return g.hmRtNear(); }, []) || []) : []; }
  function tlHtml() {
    var L = tlItems(); if (!L) return '';
    var A = T(function () { return g.hmRtAppts(); }, []) || [], near = tlNearRows(), R = route();
    var idOf = function (z) { if (z.k !== 'appt') return ''; var hm = String(z.s || '').slice(0, 5), m = A.filter(function (a) { return a.nm === String(z.t || '') && (!a.hm || a.hm === hm); }); return m.length === 1 ? m[0].id : ''; };
    var rgOf = function (z) { var id = idOf(z), a = id ? A.filter(function (x) { return x.id === id; })[0] : null; return a && a.rg ? a.rg : ''; };
    var ev = '', gapDone = false;
    L.forEach(function (z, i) {
      if (i && !gapDone && near.length) {
        var gp = hmMin(z.s) - hmMin(L[i - 1].s);
        if (gp >= 120) { gapDone = true; ev += '<button type="button" class="gp' + (NEAR_F ? ' on' : '') + '" onclick="HOME_V2.tlNear()">빈 ' + Math.floor(gp / 60) + '시간<small>근처 ' + near.length + '분 ›</small></button>'; }
      }
      var id = idOf(z), rg = rgOf(z), nm = z.k === 'nv' ? '🟢 ' + String(z.t || '') : z.k === 'my' ? String(z.t || '') : nameOf({ t: z.t }) + '님';
      ev += '<button type="button" class="' + (z.k === 'appt' ? 'ap' : 'ot') + '"' + (id ? ' onclick="HOME_V2.crm(\'' + Q(id) + '\',\'\')"' : ' onclick="HOME_V2.tlWeek()"') + '>' +
        E(String(z.s || '').slice(0, 5)) + ' ' + E(z.k === 'appt' ? '약속' : WK_KO[z.k] || '일정') + '<small>' + E(rg ? '📍 ' + rg : nm) + '</small></button>';
    });
    if (!gapDone && near.length) ev += '<button type="button" class="gp' + (NEAR_F ? ' on' : '') + '" onclick="HOME_V2.tlNear()">가는 김에<small>근처 ' + near.length + '분 ›</small></button>';
    var sub = L.length ? '' : '<div class="tlx-e">오늘 시각이 잡힌 일정이 없어요 — 🗺 지도에서 동네를 고르면 하루를 묶어 드려요</div>';
    /* 🗜 판 X1064 안 B — 머리줄(📅 오늘 일정 · 동선 + 두 단추)을 따로 안 세우고 🗺 · 📆 를 일정 줄 끝에 */
    var mn = '<div class="tlx-m"><button type="button" aria-label="오늘 일정 · 동선 지도" title="' + E(R.km != null ? '오늘 동선 ' + kmTxt(R.km, R.real) : '오늘 동선 지도') + '" onclick="HOME_V2.route()">🗺<small>지도</small></button>' +
      '<button type="button" class="' + (wkOpen() ? 'on' : '') + '" aria-label="이번 주 일정" onclick="HOME_V2.tlWeek()">📆<small>' + (wkOpen() ? '접기' : '이번 주') + '</small></button></div>';
    /* 📅 2026-12-24 — 「내 일정」 문. 📅 오늘 내 일정 줄(my-day.js)은 다 체크한
       날엔 자리를 비켜 줍니다(판 X847·X1105 「창 줄이기」 · 그 줄이 78px 입니다).
       그럴 때 <b>고쳌 적을 길이 없으면 안 됩니다</b> — 알람이 바로 그렇게 막혔습니다 (6번).
       이 단추 줄은 가로라 <b>키가 안 늘어납니다</b>. 줄이 서 있는 날에는 줄이 문이라 안 섭니다
       — 「지금 할 일이 있나」 를 아는 곤 MY_DAY.hidden() 하나입니다 (5번). */
    var myd = T(function () { return !!(g.MY_DAY && g.MY_DAY.ready && g.MY_DAY.ready()); }, false)
      ? '<button type="button" class="' + (T(function () { return g.MY_DAY.todo(); }, false) ? 'on' : '') +
        '" aria-label="오늘 내 일정" onclick="MY_DAY.open()">📅<small>내 일정</small></button>' : '';
    /* 📅 오늘 내 일정 (판 X627) — <b>칸을 따로 안 세우고 여기 안에</b> 한 줄로.
       따로 세우니 카드 테두리·여백까지 78px 였고, check-lowtrim(「창 줄이기」 · 판 X847·X1105)의
       남은 여유는 11px 뿐이었습니다. 같은 「오늘 무엇을 하나」 를 말하는 칸이라 제자리기도 합니다 (5번).
       묻는 고은 my-day.js 하나입니다 — 서버가 없거나 내 줄이 아니면 빈 글을 돌려줍니다 (1번). */
    return '<div class="tlx" id="hv2Tl">' + sub + '<div class="tlx-b"><div class="tlx-r">' + ev + '</div>' + mn.replace('</div>', myd + '</div>') + '</div>' + (wkOpen() ? '<div class="tlx-w">' + part(weekHtml) + '</div>' : '') + '</div>';
  }
  /* 🗺 <b>오늘 줄 하나의 배정 줄을 찾는 곳은 여기 하나입니다</b> (판 X1119 · 5번).
     여태 whereHtml 안에만 있어서, 동네로 묶으려면 같은 네 줄을 또 적어야 했습니다 —
     그러면 한쪽만 고쳐져 「카드엔 수지구인데 묶을 땐 안 잡히는」 자리가 납니다.
     돌려주는 것 = { id: 배정 줄 id, r: 배정 줄, rg: 「용인시 수지구」 처럼 이어 붙인 동네 }. */
  function rowDbRow(x) {
    var id = x && (x.k === 'db' || x.k === 'appt') ? (x.id || x.db || '') : '';
    if (!id && cliOf(x)) id = T(function () { return g.olDbOf(x.id); }, '') || '';
    var r = id ? T(function () { return g.hdbRow(id); }, null) : null;
    var M = (!r && x && x.k === 'appt') ? metRow(x) : null;
    if (M) { id = M.id; r = T(function () { return g.hdbRow(id); }, null); }
    return { id: id, r: r, rg: r ? [r.region, r.dong].filter(Boolean).join(' ') : '' };
  }
  /* 🗺 그 줄들이 <b>어느 동네에 몇 분</b>인가 — 사람을 새로 고르지 않고 받은 줄을 세기만 합니다 (5번).
     ★ 동네가 안 적힌 분은 <b>빼지 않고</b> 따로 셉니다(no) — 「없는 사람」 으로 만들지 않습니다 (1번). */
  function rowRgs(rows) {
    var m = {}, out = [], no = 0;
    (rows || []).forEach(function (x) {
      var rg = T(function () { return rowDbRow(x).rg; }, '') || '';
      if (!rg) { no++; return; }
      if (!m[rg]) { m[rg] = { rg: rg, n: 0 }; out.push(m[rg]); }
      m[rg].n++;
    });
    out.sort(function (a, b) { return b.n - a.n || (a.rg < b.rg ? -1 : 1); });
    out.no = no;
    return out;
  }
  /* H — 언제 · 어디 한 줄. 동네 = 배정 줄(region · dong) · 거리 = 오늘 첫 약속 자리에서(같은 자 legs) · 약속이면 그 시각 */
  function whereHtml(x, why) {
    var W = rowDbRow(x), id = W.id, r = W.r, rg = W.rg;
    var bits = [], tm = x && x.k === 'appt' ? (String(x.s || '').match(/^\d{1,2}:\d{2}/) || [''])[0] : '';
    if (tm) bits.push('⏰ ' + tm + ' 약속');
    var A = T(function () { return g.hmRtAppts(); }, []) || [];
    if (rg && id && A.length && A[0].id !== id) {
      var p0 = ptOf(GEO[A[0].id]), p1 = ptOf(GEO[id]);
      if (!GEO[id] && !GEO_OFF) geoLoad([id]);
      if (p0 && p1) { var Lg = legs([p0, p1]); bits.push('약속에서 ' + kmTxt(Lg.km, Lg.real)); }
    }
    var w0 = strip(why || '');
    if (tm && w0.indexOf(tm) >= 0) bits = bits.filter(function (b) { return b.indexOf(tm) < 0; });   /* 「왜 지금」 이 이미 시각을 말하면 또 안 적음 */
    var rgIn = rg && w0.indexOf(rg) >= 0;
    if (rgIn && !bits.length) return '';
    return '<div class="qwhere">' + (rg ? (rgIn ? '' : '📍 ' + E(rg)) : '<button type="button" onclick="' + nmGo(x) + '">📍 동네 적기 ›</button>') + (bits.length ? (rg && rgIn ? '' : ' · ') + E(bits.join(' · ')) : '') + '</div>';
  }
  /* C — 🧭 상품전략 한 줄(꺼낼 한 줄 + 이번 달 1위) · 「더 보기」 = 상품전략기 그 걱정으로(hmDoorGo) — 말은 HM_DOOR 한 곳 */
  var PASS = {};   /* E — 카드의 「💬 이 말로 보내기」 가 고객 창 「💬 보낼 말」 로 넘기는 한 줄(이 화면이 떠 있는 동안만 · 저장 없음) */
  function doorLine(x) {
    var P = T(function () { return g.HM_DOOR.pick(x); }, null); if (!P) return null;
    var CK = T(function () { return g.hmChkSay(x); }, null);   /* 🩺 읽은 증권으로 꺼낼 한 가지가 있으면 「이 말로 보내기」 도 그 말 */
    var t = CK && CK.line ? strip(CK.line) : P.by === 'none' ? '' : (T(function () { return g.HM_DOOR.line(P); }, '') || ''), top = false;
    /* 걱정을 모르면 — 「이번 달 1위」(HM_DOOR_TOP.top) 가 맨 앞에 선 갈래의 여는 말(MK_TALK 에 적힌 그 글 · 새로 안 지음 · 1번) */
    if (!t) T(function () { var TP = g.HM_DOOR_TOP, id = TP.top.id; for (var c in TP.cats) if (TP.cats[c][0] && TP.cats[c][0].id === id) { t = g.HM_DOOR.line({ cat: c, band: P.band }) || ''; top = !!t; break; } return 1; }, 0);
    var D = doorOf(x);
    return { t: t, top: top, cat: P.by === 'none' ? '' : (P.cat || ''), band: D.band, lab: D.lab, prod: D.prod };
  }
  /* ══ 📋 판 X1114 — 「지금 이분」 에서 <b>오늘 뭐 할지</b> 와 <b>어느 칸을 열지</b> ════
     사장님 말씀 (2026-12-21) 「<b>상품전략만 지금띄우잖아 이러면 안되고, 선택할수 있도록 해야지</b>
     클릭하면, <b>오른쪽에 화면을 바로 띄우던가, 핸드폰이면 그쪽 칸으로 변경</b>되도록 바꾸고
     오늘 이분이 너무 비효율적이야. 여기서 <b>오늘 이분에게 뭐할지도</b> 띄워야지」.

     ⚠ 재어 보니 (PC 1440 · 카드 411px) 카드가 품은 글은 <b>🎣 꺼낼 한 줄(상품전략) 하나</b>였고,
       단추 일곱 중 그분 칸을 여는 것은 「✍ 결과만」(요약·연락) 하나뿐이라
       <b>보장 · 서류 · 정보는 카드에서 갈 길이 없었습니다.</b>
       「오늘 뭐 할지」 는 「왜 지금」 밑 <b>13px 꼬리글</b>로 한 줄에서 잘려 있었습니다.

     ★ <b>말도 창도 새로 안 짓습니다</b> (5번) —
       「무엇을」 는 hmTodoOf() 한 곣(= arTodoOf) · 여는 것은 cusGo() 하나입니다.
       넓은 화면은 오른쪽 칸, 폰은 아래에서 올라오는 판 — 그 갈림도 cusGo 안에 이미 있습니다.
     ★ 탭 이름은 본체 CUS_TABS 를 <b>가리킬 뿐</b>입니다 — 여기서 다시 적지 않습니다.
     ★ <b>빈 칸은 안 세웁니다</b> — 고객 줄이 없는 배정 분께 「🩺 보장」 을 내주면
       눌러도 요약으로 갑니다. 그건 거짓말입니다 (1번). */
  var QDO = [
    { k: 'cov', e: '\uD83E\uDE7A', t: '보장' },
    { k: 'doc', e: '\uD83D\uDCC4', t: '서류' },
    { k: 'info', e: '\uD83D\uDCC7', t: '정보' }
  ];
  /* 이 줄이 <b>고객 칸을 여는 분인가</b> — 아는 곣은 여기 하나 (5번) */
  function qdoCid(x) {
    var c = cliOf(x); if (c) return c;
    var id = x && (x.k === 'db' || x.k === 'appt') ? (x.id || x.db || '') : ((x && x.db) || '');
    if (!id) return '';
    return T(function () { var r = g.hdbRow(id); return (r && g.crmLinkOf(r)) || ''; }, '') || '';
  }
  function qdoHtml(x, key, why, dk) {
    if (!x) return '';
    var todo = T(function () { return g.hmTodoOf(x); }, '') || '';
    /* 「왜 지금」 이 이미 그 말을 했으면 또 안 적습니다 (한 화면 두 답 금지) */
    if (todo && strip(why || '').indexOf(todo) >= 0) todo = '';
    var cid = qdoCid(x), ch = '';
    /* ★ 판 X1114 — 「어디에 열리나」 는 <b>칩 자신이</b> 지고 갑니다(따로 한 줄 세우지 않습니다).
       아래쪽 키에 바닥이 있어(check-lowtrim [6]) 16장 카드마다 한 줄을 더 세우면 그 바닥을 넘습니다 —
       말을 지우는 대신 단추의 이름표로 옮겨 다습니다(눈 · 돋보기 · 소리 내어 읽는 기계 모두 읽습니다). */
    if (cid) ch = '<div class="qdo-r">' + QDO.map(function (o) {
      var lb = o.t + ' — 누르면 ' + (dk ? '오른쪽에' : '아래에서') + ' 바로 서요';
      return '<button type="button" title="' + E(lb) + '" aria-label="' + E(lb) + '" onclick="HOME_V2.qdo(\'' + Q(key) + '\',\'' + o.k + '\')"><i aria-hidden="true">' + o.e + '</i>' + E(o.t) + '</button>';
    }).join('') + '</div>';
    if (!todo && !ch) return '';
    return '<div class="qdo">' + (todo ? '<div class="qdo-t"><b>\uD83D\uDCCB 오늘 이분께</b> ' + E(todo) + '</div>' : '') +
      (ch || '') + '</div>';
  }
  function doorHtml(x, key, needBtn) {
    var D = doorLine(x); if (!D) return '';
    /* 판 X1061 의 HM_DOOR.html 자리 — 같은 hm-door.js(pick · line · prods)에서 고른 한 줄 · check-todaysync [3] 이 이 칸(.qdoor)을 상품전략기 내용으로 셉니다 */
    /* 🗜 판 X1064 안 B — 상품 이름 줄 · 「걱정을 몰라 …」 꼬리는 「더 보기 ›」(상품전략기) 안으로 · 꺼낼 한 줄은 그대로 */
    return '<div class="qdoor">🎣 <b>꺼낼 한 줄</b>' + (D.t ? ' — “' + E(D.t) + '”' : ' — 걱정을 아직 몰라요 · 이번 달 1위로 여는 말') +
    /* 💬 판 X1106 — 사장님 말씀 (2026-12-21) 「<b>꺼낼 한줄에서,, 내가 고객에게 전달할 메시지를 선택할수 있도록 하라구</b>」.
       큰 단추가 「📞 전화 걸기」 인 분은 여기가 <b>유일한 길</b>이라 그때만 세웁니다 — 둘 다 세우면 같은 일을 두 단추가 합니다 (5번).
       ★ 고르는 글은 있던 한 곳(cus-v2 sendItems · dbItems)에서만 — 여기서 목록을 다시 지지 않습니다.
       ⚠ check-todaysync [3] 이 이 칸(.qdoor)을 상품전략기 내용으로 셌니다 — 꺼낼 한 줄과 「더 보기」 는 그대로 둡니다. */
      '<small>' + (needBtn && key ? '<button type="button" class="qpick" onclick="HOME_V2.pick(\'' + Q(key) + '\')">💬 보낼 말 고르기 ›</button>' : '') +
      '<button type="button" title="' + E('🏆 ' + D.prod + ' · 이번 달 1위 (소식지 기준)') + '" onclick="hmDoorGo(\'' + Q(D.cat) + '\',\'' + Q(D.band) + '\')">더 보기 ›</button></small></div>';
  }
  /* I — 약속이 있는 날의 카드 차례 */
  function routeOrd(list) {
    var A = T(function () { return g.hmRtAppts(); }, []) || []; if (!A.length || list.length < 2) return null;
    var near = tlNearRows(), nrg = {}, used = {}, out = [];
    near.forEach(function (n) { if (n && n.id) nrg[n.id] = T(function () { return g.hmRtKey(n.sub || ''); }, n.sub || ''); });
    var idOf = function (x) { return x.k === 'db' ? x.id : x.k === 'appt' ? (x.id || x.db || (metRow(x) || {}).id || '') : ''; };
    A.forEach(function (a) {
      var ak = T(function () { return g.hmRtKey(a.rg || ''); }, a.rg || '');
      list.forEach(function (x, i) { if (!used[i] && idOf(x) === a.id) { used[i] = 1; out.push(x); } });
      list.forEach(function (x, i) { var id = idOf(x); if (!used[i] && id && nrg[id] && nrg[id] === ak) { used[i] = 1; out.push(x); } });
    });
    if (!out.length) return null;
    list.forEach(function (x, i) { if (!used[i]) out.push(x); });
    return out;
  }
  /* ══ 🙋 <b>오늘 따라가기</b> (판 X1088 · hfw*) ══════════════════════════════
     사장님 말씀 (2026-12-20) 「지금 이분 하고 애초에 내가 프롬프트 준거를 <b>합쳐서</b>
     따라만 가더라도 <b>다</b> 할 수 있도록 하고 <b>오른쪽엔 그 고객과 연관된 정보</b>를 띄우라구」.
     앞선 말씀 (2026-12-18) 「선택의 고민 없이 따라만 가면 하루를 해낼 수 있도록 복잡하지 않게」 ·
     (2026-12-20) 「오늘 영업 제가 도와드릴게요? 이런 느낌의 도움말과 오늘을 이어서」.

     ⚠ 재어 보니 「지금 이분」 은 <b>사람 줄만</b> 품었고(여덟 분 다 touch) 시작도 끝도 없었습니다.
       카드 단추는 넷이라 「선택의 고민 없이」 가 아니었습니다. 지시서의 따라가기는 목각에만 있어
       본체에 <b>한 줄도</b> 안 실려 있었습니다.

     ★ <b>차례를 새로 만들지 않습니다</b> (5번) — hmSteps() 가 낸 줄을 lightOrd · routeOrd 가
       세운 그대로 씁니다. bsQueue 를 본체로 옮기면 차례가 두 벌이 됩니다.
     ★ <b>「했어요」 는 hmQfin(key) 한 곳</b> — 끝 표시 · 토스트 · 다시 그리기 · 빈칸 묻기가 다 거기 있습니다.
       새 저장 코드 0줄.
     ★ <b>「몇 째인가 · 몇 남았나」 도 hmLeft() 한 곳</b>에 묻습니다. 여기서 또 세지 않습니다.
     ★ <b>시각을 지어내지 않습니다</b> (1번) — 약속처럼 시각이 <b>있는</b> 줄만 그 시각을 적습니다.
     ★ <b>길을 안 지웁니다</b> (6번) — 「그냥 볼게요」 로 지금 꼴 그대로 갑니다. 카드의 기존 단추도 그대로 남습니다.
     ★ 오른쪽 창은 카드가 바뀔 때 이미 따라옵니다(판 X1061) — <b>그 길을 그대로</b> 씁니다. */
  function railHtml(L) {
    var list = lightOrd((L && L.list) || []), all = (L && L.all) || list.length;   /* 🌱 가벼운 분부터 (판 X658) */
    /* 📋 판 X665 — <b>미션 이름을 누르면 그 단계 분들만</b> 섭니다 (사장님 말씀
       「오늘 미션 이름을 클릭하면 오늘 이분으로 넘어가서 디테일한 관리를」).
       ★ 수를 새로 세지 않습니다 — hmLeft 가 센 그 줄에서 <b>가르기만</b> 합니다 (5번).
       ★ 차례도 새로 안 정합니다 — 좁힌 뒤에도 <b>lightOrd 한 곳</b>(🌱 가벼운 분부터 ·
         판 X658)을 그대로 지납니다. 여기서 또 줄 세우면 전체와 좁힌 쪽의 차례가
         갈려, 같은 분이 자리를 옮겨 다닙니다 (5번).
       ★ 「✕ 전체」 로 언제든 풉니다 — 감추는 것이 아니라 좁히는 것입니다 (6번). */
    var fm = STM_F ? stmOf(STM_F) : null, off = [], gpL = [];
    if (fm) {
      off = T(function () { return stmOff(fm, L); }, []) || [];
      gpL = T(function () { return stmGap(fm.k); }, []) || [];   /* 판 X683 — 그 단계 고객 정보 빈칸 */
      list = lightOrd(T(function () { return stmRows(fm, L); }, []) || []);
      /* 🗺📋 판 X1119 — <b>단계 ∩ 동네</b>. 바로 위에서 그 단계로 좁힌 줄에서 <b>그 동네만 가릅니다</b>.
         ★ 차례를 새로 안 세웁니다 — lightOrd 가 세운 그 줄에서 <b>가르기만</b> 합니다 (5번).
         ★ 그 동네에 그 단계 분이 하나도 없으면 <b>조용히 전체로 돌아가지 않습니다</b> — 빈 줄 그대로 두고
           띠가 「수지구 0분」 이라 적습니다. 되돌아가면 사장님은 <b>수지구를 보고 있다고 믿은 채</b>
           전체를 보시게 됩니다 (1번). */
      if (RG_F) list = list.filter(function (x) { return T(function () { return rowDbRow(x).rg; }, '') === RG_F; });
    }
    /* 🧭 판 X1058 — G 「빈 시간 · 근처 N분」 을 누르면 그 분들만(가는 김에) · I 약속 있는 날은 동선 차례 */
    var nf = null, ro = null;
    if (!fm && NEAR_F) {
      var nid = {}; tlNearRows().forEach(function (n) { if (n && n.id) nid[n.id] = 1; });
      nf = list.filter(function (x) { return (x.k === 'db' || x.k === 'appt') && nid[x.id || x.db || '']; });
    }
    /* 🗺 판 X1113 — 사장님 말씀 (2026-12-21) 「1번 좋은데」: 동네를 고르고 「▶ 이 동네 분들만 차례로」 를
       누르면 「지금 이분」 이 <b>그 동네 분들로만</b> 됩니다. 단계별 한 판의 「▶ 이분들만 차례로」 와 같은 결입니다.
       ★ 사람을 새로 고르지 않습니다 — routeData().near <b>그 줄</b>에서 가르기만 합니다 (5번).
       ★ 차례도 새로 안 정합니다 — 바로 위 명단에 1·2·3 으로 서 있는 <b>그 차례 그대로</b> 섬니다 —
         여기서 또 줄 세우면 명단과 카드의 차례가 갈려 같은 분이 자리를 옮겨 다닙니다 (5번).
       ★ 「✕ 전체」 로 언제든 푼니다 — 감추는 것이 아니라 좁히는 것입니다 (6번). */
    var rf = null;
    if (!fm && !nf && RT_F) {
      var ord = {}, oi = 0;
      (T(function () { return routeData().near; }, []) || []).forEach(function (q) { if (q && q.id && !(q.id in ord)) ord[q.id] = oi++; });
      var rkey = function (x) { return x.id || x.db || ''; };
      rf = list.filter(function (x) { return (x.k === 'db' || x.k === 'appt') && (rkey(x) in ord); })
               .sort(function (p, q) { return ord[rkey(p)] - ord[rkey(q)]; });
      if (!rf.length) rf = null;
    }
    if (nf) list = nf; else if (rf) list = rf; else if (!fm) { ro = T(function () { return routeOrd(list); }, null); if (ro) list = ro; }
    /* 🙋 판 X1088 — <b>미룬 것은 맨 뒤로</b>. 차례를 새로 세우지 않고 lightOrd·routeOrd 가 세운 줄을 <b>가르기만</b> 합니다 (5번) */
    list = hfwOrd(list);
    var nav = list.length > 1 ? '<span class="qnv"><button type="button" aria-label="앞 분" onclick="HOME_V2.prev()">◀</button><button type="button" aria-label="다음 분" onclick="HOME_V2.nextNow()">▶</button></span>' : '';
    /* 🙋 판 X1088 — 좁혀 본 것(단계·근처)이 아닐 때만 따라가기 머리를 세웁니다.
       좁힌 줄은 「오늘 다」 가 아니라 그 단계만이라, 거기에 「오늘 할 일 끝!」 이라 적으면 거짓이 됩니다 (1번). */
    var hfwH = (!fm && !nf && !rf) ? hfwHeadHtml(L, list) : '';
    var h = hfwH + '<div class="qhd"><b>지금 이분</b><span>' +
      (nf ? '🟢 빈 시간 · 근처 ' + list.length + '분 <button type="button" class="stm-x" onclick="HOME_V2.tlNear()">✕ 전체</button>' :
       rf ? '🗺 ' + E(RT_PICK || '동선') + ' ' + list.length + '분 <button type="button" class="stm-x" onclick="HOME_V2.rtGo()">✕ 전체</button>' :
       fm ? fm.e + ' ' + E(fm.t) + ' ' + list.length + '분' + (off.length && !RG_F ? ' · 밀린 ' + off.length + '분' : '') +
            /* 🗺 판 X1119 — 동네로도 좁혔으면 <b>그 동네를 적고</b>, ✕ 는 동네만 풉니다(단계는 그대로) */
            (RG_F ? ' <span class="stm-rg">🗺 ' + E(RG_F) + '<button type="button" class="stm-x" title="동네만 풀기" onclick="HOME_V2.stmRg(\'' + Q(fm.k) + '\',\'\')">✕</button></span>' : '') +
            '<button type="button" class="stm-x stm-o" onclick="HOME_V2.stmPop(\'' + fm.k + '\')">📋 한눈에</button><button type="button" class="stm-x stm-o" onclick="HOME_V2.act(\'' + fm.k + '\')">📊 이번 달 명단</button><button type="button" class="stm-x" onclick="HOME_V2.stm(\'\')">✕ 전체</button>'
          /* 🤖 판 X1007 — 「0 / 6」 을 뺌: 오늘 몇 분인지는 인사 한 줄(「오늘 N분」)만 말함(목각 ① 「5번 → 1번」) · 여기는 지금 몇 번째 카드인가 */
          /* 📇 판 X1079 — 「몇 번째인가」 를 <b>한 곳</b>에서만 (0-1 · 5번).
             넓은 화면은 오른쪽 창 아래 띠(cusQBarHtml · data-ask="오늘몇분")가 「오늘 볼 분 N분 중 M번째」 를 말합니다.
             ⚠ 여기서 또 세면 <b>한 화면이 같은 물음에 두 답</b>입니다 — 재어 보니 「이분 끝」 을 두 번 누른 뒤
               왼쪽은 <b>1번째</b>(카드 띠 자리) · 오른쪽은 <b>3번째</b>(오늘 진도)로 갈렸습니다. 카드 띠 자리는 밑의 점이 말합니다.
             폰 · 1280 아래는 오른쪽 창이 없어 그대로 「N번째」 를 적습니다 (6번). */
          : (list.length ? (function () {
              /* 🙋 판 X1088 — 따라가는 중에는 <b>윗 띠가 이미</b> 「M / N장 · 누구 — 무엇」 을 말합니다.
                 여기서 또 적으면 한 화면이 같은 물음에 두 답입니다 (0-1 · 5번). ◀▶ 만 남깁니다. */
              if (hfwOn()) return '';
              var pt = [];
              if (!qlOn()) pt.push('<b id="hv2Nth">1</b>번째');
              if (list.length > 1) pt.push(ro ? '동선 차례' : '가벼운 분부터');
              if (qlOn()) pt.push('오른쪽에 그분 창');
              return pt.join(' · ');
            })() : '')) + nav + '</span></div>';
    if (!list.length) {
      if (nf) return h + '<div class="qempty"><b>🟢</b>근처 분이 오늘 목록엔 없어요 — 🗺 지도에서 그 동네 분들을 보세요</div>';
      h += '<div class="qempty"><b>' + (fm ? '👍' : '🎉') + '</b>' +
        (fm ? E(fm.t) + ' 는 오늘 목록에서 다 챙겼어요' : '오늘 볼 분을 다 챙겼어요') + '</div>';
      if (fm && gpL.length) h += T(function () { return stmGapHtml(fm, gpL); }, '');
    if (fm && off.length) h += T(function () { return stmOffHtml(fm, off); }, '');
      if (fm && fm.near) h += T(function () { return stmNearHtml(stmSeen(L)); }, '');
      return h;
    }
    if (qlOn()) qlInit();
    h += '<div class="qrail" id="hv2Rail" onscroll="HOME_V2.dots(1)" onwheel="HOME_V2.qh()" ontouchstart="HOME_V2.qh()" onpointerdown="HOME_V2.qh()" onkeydown="HOME_V2.qh()">' + list.map(cardHtml).join('') + '</div>';
    /* 점은 시안처럼 여덟 개까지 — 카드가 많으면(팀원 화면은 100장 넘음) 점 하나가 여러 장을 맡습니다.
       ⚠ 판 X511 전에는 카드 수만큼 점을 세워, 147장이면 점 147개(1,600px 넘는 줄)가 섰습니다. */
    if (list.length > 1) {
      var nd = Math.min(DOT_MAX, list.length), dh = '';
      for (var di = 0; di < nd; di++) dh += '<i class="' + (di === 0 ? 'on' : '') + '"></i>';
      h += '<div class="dots" id="hv2Dots">' + dh + '</div>';
    }
    if (fm && gpL.length) h += T(function () { return stmGapHtml(fm, gpL); }, '');
    if (fm && off.length) h += T(function () { return stmOffHtml(fm, off); }, '');
    if (fm && fm.near) h += T(function () { return stmNearHtml(stmSeen(L)); }, '');
    return h;
  }
  /* 🧭 이번 달 상품전략 — 상황별 1위 상품(HM_DOOR_TOP) · 오늘 볼 분 중 맞는 분 */
  var HFW_K = 'apex_hfw_';
  function hfwKey() { return HFW_K + (T(function () { return g.mcalToday(); }, '') || ''); }
  function hfwGet() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(hfwKey()) || 'null'); } catch (e) { o = null; }
    if (!o || typeof o !== 'object') o = {};
    if (!o.miss || !o.miss.length) o.miss = [];
    return { on: !!o.on, off: !!o.off, miss: o.miss };
  }
  function hfwSet(o) { try { localStorage.setItem(hfwKey(), JSON.stringify(o || {})); } catch (e) {} }
  function hfwMissed(key) { return hfwGet().miss.indexOf(String(key)) >= 0; }
  /* 못 한 것은 <b>맨 뒤로</b> — 지우지 않습니다. 내일 아침이면 다시 맨 앞에 섭니다. */
  function hfwOrd(list) {
    var M = hfwGet().miss; if (!M.length) return list;
    var a = [], b = [];
    list.forEach(function (x) { (M.indexOf(String(x.key)) >= 0 ? b : a).push(x); });
    return a.concat(b);
  }
  /* 이 줄에 적힌 시각 — <b>있을 때만</b>. 없으면 빈 글자 (1번) */
  function hfwAt(x) {
    var t = (x && (x.t || x.time || x.at)) || '';
    t = String(t).replace(/\s+/g, '');
    return /^\d{1,2}:\d{2}$/.test(t) ? t : '';
  }
  function hfwWhat(x) {
    var A = g.HM_ACT && g.HM_ACT[x.k];
    return (A && A.t) || '할 일';
  }
  /* 따라가는 중인가 — 시작했고, 아직 안 끈 날 */
  function hfwOn() { var o = hfwGet(); return o.on && !o.off; }
  /* 머리 세 판 — 시작 전 · 따라가는 중 · 끝 */
  function hfwHeadHtml(L, list) {
    var o = hfwGet(), done = (L && L.done) || 0, all = (L && L.all) || 0, n = list.length;
    var me = T(function () { return (g.OS.profile.name || '').split(' ')[0]; }, '') || '';
    /* ⓪ 「그냥 볼게요」 로 끄신 뒤 — <b>정말 꺼집니다.</b> 끄고도 또 「도와드릴게요?」 를 물으면
       끈 것이 아닙니다. 다만 <b>그날 다시 시작할 길</b>은 남깁니다 — 길을 지우지 않습니다 (6번). */
    if (o.off && n) {
      return '<div class="hfw re"><button type="button" onclick="HOME_V2.hfwGo()">🙋 따라가기</button>' +
        '<span>한 장씩 띄워 드릴까요 — <b data-ask="오늘몇분">' + n + '</b>가지 남았습니다</span></div>';
    }
    /* ③ 끝 — 오늘 줄이 비었습니다 */
    if (!n) {
      /* ★ 「못 한 것」 은 <b>정말 안 끝난 것</b>만 셉니다 — 미뤘다가 나중에 하신 것까지 세면 거짓입니다 (1번) */
      var mi = o.miss.filter(function (k) {
        return !T(function () { return g.hmQdone(k); }, false) && !T(function () { return g.hmIsDone(k); }, false);
      }).length;
      return '<div class="hfw end"><b>🎉 오늘 할 일 끝!</b>' +
        '<span data-ask="오늘몇분">한 것 <b>' + done + '</b>가지' + (mi ? ' · 못 한 것 <b>' + mi + '</b>가지' : '') + '</span>' +
        (mi ? '<small>못 한 것은 <b>내일 아침 맨 앞</b>에 섭니다 — 사라지지 않습니다</small>' : '') + '</div>';
    }
    /* ① 시작 전 */
    if (!hfwOn()) {
      return '<div class="hfw ask"><b>🙋 오늘 영업, 제가 도와드릴게요?</b>' +
        /* ✂ 판 X1105 — <b>한 줄로</b>. 여기에 세 줄을 적었더니 홈 아래쪽이 <b>209px</b> 길어져
           check-lowtrim 이 울었습니다. 「했어요 · 못 했어요」 는 <b>단추가 제 입으로</b> 말하고,
           「오른쪽에 그분 창」 은 바로 밑 「지금 이분」 줄이 이미 적습니다 — 두 벌이었습니다 (5번). */
        '<span>' + (me ? E(me) + '님, ' : '') + '오늘 <b data-ask="오늘몇분">' + n + '</b>가지를 <b>한 장씩</b> 띄워 드립니다</span>' +
        '<div class="hfw-b"><button type="button" class="go" onclick="HOME_V2.hfwGo()">네, 시작할게요 ›</button>' +
        '<button type="button" class="gr" onclick="HOME_V2.hfwOff()">그냥 볼게요</button></div></div>';
    }
    /* ② 따라가는 중 — 지금 장의 시각·갈래는 <b>그 줄에 적힌 것만</b> */
    var x = list[0] || {}, at = hfwAt(x), m = done + 1, who = T(function () { return nameOf(x); }, '') || '';
    /* ★ 단추를 <b>머리에</b> 둡니다 — 카드 안에 두었더니 카드가 길어 <b>화면 밖으로 잘렸습니다</b>.
       「따라만 가면」 이려면 누를 것이 늘 눈에 있어야 합니다. 카드가 길든 짧든 자리가 안 바뀝니다. */
    return '<div class="hfw run">' +
      '<div class="hfw-r1"><span class="hfw-n" data-ask="오늘몇분"><b>' + m + '</b> / ' + all + '장</span>' +
      '<b>' + (who ? E(who) + '님 — ' : '') + (at ? at + ' · ' : '') + E(hfwWhat(x)) + '</b>' +
      '<button type="button" class="hfw-x" onclick="HOME_V2.hfwOff()">그냥 볼게요</button></div>' +
      (o.miss.length ? '<em>미룬 것 ' + o.miss.length + '가지는 <b>맨 뒤</b>에 다시 섭니다</em>' : '') +
      '<div class="hfw-go">' +
      '<button type="button" class="y" onclick="HOME_V2.hfwYes(\'' + Q(x.key) + '\')">✅ 했어요</button>' +
      '<button type="button" class="n" onclick="HOME_V2.hfwNo(\'' + Q(x.key) + '\')">⏭ 못 했어요</button></div></div>';
  }
  /* ✅ 판 X1088 — <b>따라가는 중에는 그 칸을 「오늘」 맨 위로.</b>
     사장님 말씀 (2026-12-20) 「기존 오늘에서 <b>칸을 맨 위에</b> … 오늘을 이어서」.
     재어 보니 따라가기가 <b>900px</b> 아래에 있어 화면(980px)에 거의 안 걸렸습니다 —
     「따라만 가면」 이려면 열자마자 보여야 합니다. ★ <b>끄면 제자리</b>입니다 (6번) —
     다음 그리기에서 html() 이 원래 자리에 세웁니다. 옮기는 것은 <b>그 칸 하나</b>뿐이고
     「어제 돌아보기 · 단계별」 은 그대로 그 아래 섭니다. */
  var HFW_AT = '';   /* 마지막으로 오른쪽을 맞춘 장 */
  function hfwTop() {
    var hv = el('hv2'); if (!hv) return;
    var box = hv.querySelector('.mis .c6rail'); if (!box) return;
    var stm0 = hv.querySelector('.hv2-stm');
    if (!hfwOn()) {
      box.classList.remove('hfw-top'); HFW_AT = '';
      if (stm0) stm0.classList.remove('hfw-slim');     /* 끄면 단계별이 바로 다 돌아옵니다 */
      return;                                          /* 자리는 다음 paint() 가 제자리로 그립니다 */
    }
    /* 📋 판 X1090 — 따라가는 중에는 <b>인사 → 📋 단계별 → 🙋 따라가기</b> 차례로 둘을 같이 올립니다.
       사장님 두 말씀이 부딪힌 자리입니다 —
         (2026-12-19) 「<b>단계별 맨위로</b> 하고」(판 X1063)
         (2026-12-20) 「기존 오늘에서 <b>칸을 맨 위에</b> … 따라만 가면」(판 X1088)
       판 X1088 은 레일만 인사 뒤로 올려 단계별을 레일(746px) 밑으로 밀었고, 폰에서는 화면 밖으로
       나가 사장님이 「<b>사라져있고</b>」(2026-12-21) 라고 보셨습니다. 그렇다고 단계별만 위에 두면
       재어 보니 노트북(720)·폰에서 「✅ 했어요」 가 <b>화면 밖</b>이라 따라갈 수가 없었습니다.
       둘을 나란히 올리면 둘 다 섭니다 — 🤖 어제 돌아보기는 <b>지우지 않고</b> 그 밑으로 갑니다 (6번). */
    var i, kid = hv.children, hello = null, stm = null;
    for (i = 0; i < kid.length; i++) {
      var cn = String(kid[i].className || '');
      if (!hello && cn.indexOf('hello') >= 0) hello = kid[i];
      if (!stm && cn.indexOf('hv2-stm') >= 0) stm = kid[i];
    }
    var at = hello ? hello.nextSibling : (hv.firstChild || null);
    /* 📋 판 X1090 — 따라가는 중에는 단계별이 몸을 줄여 「✅ 했어요」 가 화면 안에 섭니다 (CSS 쪽 쪽지) */
    if (stm) stm.classList.add('hfw-slim');
    if (stm && stm !== at) { try { hv.insertBefore(stm, at); } catch (e0) {} }   /* ① 📋 단계별을 인사 바로 뒤로 */
    at = stm ? stm.nextSibling : at;                                             /* ② 🙋 따라가기는 그 바로 뒤 */
    if (!(box.parentNode === hv && box.nextSibling === at)) {
      try { hv.insertBefore(box, at); box.classList.add('hfw-top'); } catch (e) {}
    }
    /* ★ <b>레일을 따로 밀지 않습니다.</b> 칸을 옮기면(insertBefore) 레일이 DOM 에서 한 번
       떨어졌다 붙어 <b>저절로 지금 장(맨 앞)</b>에 섭니다 — 재어 보고 뺐습니다. 일부러 밀어 두면
       같은 것을 두 곳에서 묻는 셈이고(5번), 지워도 안 울어 알람 구실을 못 했습니다 (8번).
       「머리와 눈앞이 같은가」 는 자(check-hfw ②b · ②e · ⑦c · ⑦e)가 지킵니다. */
    /* ★ <b>장이 바뀌면 오른쪽도 그 분으로</b> — 넘긴 길이 무엇이든 여기 한 곳입니다 (5번).
       「✅ 했어요」 · 「⏭ 못 했어요」 뿐 아니라 <b>오른쪽 창에서 「남기기」</b> 를 누르셔도
       그 줄이 끝나 다음 장이 됩니다(판 X1087 cuwLog). 그때 오른쪽이 안 따라오면
       왼쪽은 「2/8장 홍길순님」 인데 창에는 홍길동이 떠 있습니다 — 한 화면에 두 답 (0-1). */
    var rk = el('hv2Rail'), ck = rk && rk.children[0], k = ck && ck.getAttribute('data-k');
    if (k && k !== HFW_AT) { HFW_AT = k; hfwSide(); }
  }
  /* ✅ 판 X1088 — <b>오른쪽을 그 카드의 그 분으로.</b>
     사장님 말씀 (2026-12-20) 「오른쪽엔 <b>그 고객과 연관된 정보</b>를 띄우라구」.
     ⚠ 재어 보니 카드가 변학도 · 심청으로 넘어가는 동안 <b>오른쪽은 홍길동 그대로</b>였습니다 —
       qlSync 는 창이 이미 열려 있으면 「손으로 넘긴 것」 이 아닌 한 창을 안 바꿉니다(판 X1061).
       따라가기의 「했어요 · 못 했어요」 는 <b>사장님이 손으로 누르신 것</b>이니 손이 맞습니다.
     ★ 창을 여는 자는 <b>qlSync 한 곳</b>입니다 — 새로 열지 않습니다 (5번).
     ★ 사람이 아닌 줄(내 일정 · 도와줄 것)은 띄울 분이 없어 <b>창을 그대로 둡니다</b> — 아무나 띄우지 않습니다 (1번). */
  function hfwSide() {
    if (!qlOn()) return;
    g.setTimeout(function () {
      try {
        var r = el('hv2Rail'); if (!r || !r.children.length) return;
        qh();                     /* 손이 닿았다고 적어 둡니다 — 사장님이 누르신 것입니다 */
        QL_AUTO = 0; QL_GO = 0;   /* 앞서 앱이 넘긴 자취는 지웁니다 */
        qlSync(0, true);
      } catch (e) {}
    }, 520);
  }
  /* ★ 「했어요 · 못 했어요」 를 누르는 곳은 <b>머리 한 곳</b>입니다 (5번).
     처음엔 카드 안에 두었는데 카드가 길어 <b>화면 밖으로 잘렸습니다</b> — 사진에서 보였습니다.
     두 곳에 두면 한 화면에 같은 단추가 두 벌 섭니다. */
  function hfwBtnHtml() { return ''; }

  function inscHtml() {
    var tops = T(function () { return g.HM_DOOR_TOP.cats; }, null), CATS = T(function () { return g.MK_TALK.CATS; }, {}) || {};
    if (!tops) return '';
    var by = {}, S = T(function () { return g.hmSteps(); }, []) || [];
    S.forEach(function (x) { var D = doorOf(x); if (D.cat) by[D.cat] = (by[D.cat] || 0) + 1; });
    var ks = Object.keys(tops).filter(function (k) { return (tops[k] || []).length && CATS[k]; });
    ks.sort(function (a, b) { return (by[b] || 0) - (by[a] || 0); });
    var mo = T(function () { return (+g.HM_DOOR_TOP.month.slice(5)) + '월'; }, '이번 달');
    return '<div class="insc"><div class="insc-h"><b>🧭 ' + E(mo) + ' 상품전략</b><button type="button" onclick="hmDoorGo(\'\',\'\')">상품전략기 열기 ›</button></div><div class="insc-r">' +
      ks.map(function (k) { var p = tops[k][0]; return '<button type="button" onclick="HOME_V2.insK(\'' + Q(k) + '\')"><b>' + E(CATS[k].label) + '</b><span>' + E(p.nm) + '</span><em>' + (by[k] ? '오늘 볼 분 ' + by[k] + '명' : E(p.co || '')) + '</em></button>'; }).join('') +
      '</div></div>';
  }
  /* 이번 주 — 날을 누르면 그날 일정 · 오늘이면 동선 */
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var WK_IT = null;
  var WK_MON = false;   /* 📅 판 X1015 — 「12월」 단추(이 달 남은 날 한 줄씩) · 화면이 떠 있는 동안만 */   /* 판 X658 — 이번 주 칸이 읽은 달력(접힌 줄 요약이 같은 것을 씀) */
  /* 🗓 판 X720 — <b>이번 주 · 이번 달 연락 계획을 미리 깔아 둡니다</b> (사장님 말씀 2026-12-03 「이번주에서, 왜 자꾸 월간 스케줄
     주간스케줄 정리가 미리 안되어있냐고 / 미리 먼저 해주고, 앞에서 정리하면 새로운 스케줄을 매일 아침마다 정리하는 방식으로」).
     ★ 계획은 <b>달력과 같은 한 곳</b>(cal-plan.js CAL_PLAN.plan · 판 X645 — 단계 규칙대로 다음 연락 날 · 하루 n분 · 안 닿으면 다시).
       달력 원본(mcalItems · WK_IT)은 안 건드리고 <b>그릴 때만</b> 더합니다 — 섞으면 오늘 목록이 두 겹이 됩니다(cal-plan 머리말).
     ★ 「매일 아침 정리」 = 저장해 둔 계획이 아니라 <b>열 때마다 어제 연락 결과(단계 · 연락일)로 다시 셈</b> — 누를 것 없음.
     ★ 날마다 몇 분인지 날짜 밑에 · 고른 날엔 계획 한 줄(첫 연락 · 다시). 오늘 계획은 위 「지금 이분」 과 같은 차례. 저장 없음. */
  function wkPlan(it) {
    if (!T(function () { return g.AR.loaded; }, false)) return it;   /* 배정 DB 를 아직 못 읽었으면 그대로(계획 쪽이 읽으러 가며 달력을 다시 그리지 않게) */
    /* plan() 만 — merge() 는 관리 마디(mstDueList)를 또 세서 한 번 그릴 때 마디가 한 번 늘어남(check-onestep 바닥값). 이번 주 칸의 마디는 달력 원본에 이미 있음 */
    var P = T(function () { return g.CAL_PLAN && typeof g.CAL_PLAN.plan === 'function' ? g.CAL_PLAN.plan() : null; }, null);
    if (!P || !P.ok) return it;
    var o = {};
    Object.keys(it).forEach(function (k) { o[k] = (it[k] || []).slice(); });
    Object.keys(P.days || {}).forEach(function (k) { o[k] = (o[k] || []).concat(P.days[k]); });
    return o;
  }
  function wkPlanN(it, keyOk) {
    var n = 0, a = 0;
    Object.keys(it || {}).forEach(function (k) { if (keyOk(k)) (it[k] || []).forEach(function (z) { if (z && z.k === 'plan') { if (z.again) a++; else n++; } }); });
    return { n: n, a: a };
  }
  function weekHtml() {
    var it = T(function () { return g.mcalItems(); }, null);
    WK_IT = it;
    if (!it) return '';
    var itP = wkPlan(it);
    var d = new Date(), dow = (d.getDay() + 6) % 7, mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - dow), W = '월화수목금토일', sel = (SEL == null) ? dow : SEL, i;
    var day = function (k) { return (T(function () { return g.mcalDay(itP, k); }, []) || []).filter(function (z) { return z && z.k !== 'rt'; }); };
    var wk0 = ymd(mon), wk6 = ymd(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6)), td = ymd(d), ym = td.slice(0, 7);
    var PW = wkPlanN(itP, function (k) { return k >= td && k >= wk0 && k <= wk6; }), PM = wkPlanN(itP, function (k) { return k >= td && k.slice(0, 7) === ym; });
    var h = '<div class="wkc" id="hv2Week">' + wkTabs(WK_MON ? 'mon' : SEL == null ? 'td' : 'wk', +td.slice(5, 7)) +
      (WK_MON ? '' : PM.n + PM.a ? '<div class="wkp">🗓 <b>연락 계획 미리 깔아 뒀어요</b> — 이번 주 ' + (PW.n + PW.a) + '분 · 이번 달 남은 ' + (PM.n + PM.a) + '분' +
        '<span>☀️ 매일 아침 어제 연락 결과(단계 · 연락일)대로 다시 짜요 — 누를 것 없음</span></div>' : '');
    if (WK_MON) return h + wkMonHtml(itP, td) + wkAlmNote() + wkFoot();
    h += '<div class="wkd">'; var selKey = '';
    for (i = 0; i < 7; i++) {
      var dd = new Date(mon); dd.setDate(mon.getDate() + i);
      var k = ymd(dd), L = day(k), ap = L.some(function (z) { return z.k === 'appt'; });
      var pn = k >= td ? L.filter(function (z) { return z.k === 'plan'; }).length : 0;
      if (i === sel) selKey = k;
      h += '<button type="button" class="' + (i === sel ? 'on' : '') + '" onclick="HOME_V2.day(' + i + ')">' + W.charAt(i) + '<b>' + dd.getDate() + '</b><i class="' + (ap ? 'y' : '') + '"></i>' +
        (pn ? '<small>' + pn + '분</small>' : '') + '</button>';
    }
    h += '</div>';
    var SL0 = day(selKey), PL = selKey >= td ? SL0.filter(function (z) { return z.k === 'plan'; }) : [];
    var SL = SL0.filter(function (z) { return z.k !== 'plan'; });
    /* 시안처럼 몇 줄만 — 약속이 먼저, 그 밖은 셋까지(나머지는 「외 N건」 · 달력 크게에서 다 봄) */
    SL = wkSort(SL);
    var SHOW = 4;   /* 판 X1015 — 🟢 네이버 · ✏️ 내 일정이 같이 서서 셋 → 넷 */
    h += SL.length ? SL.slice(0, SHOW).map(function (z) { return wkLine(z, selKey, td); }).join('') + (SL.length > SHOW ? '<div class="tl" style="color:var(--sub2)"><span class="t"></span><span class="x">외 ' + (SL.length - SHOW) + '건 — 달력 크게에서</span></div>' : '')
      : (PL.length ? '' : '<div class="tl" style="color:var(--sub2)">이날은 일정이 없어요</div>');
    if (PL.length) {
      var p1 = PL.filter(function (z) { return !z.again; }).length, p2 = PL.length - p1;
      h += '<div class="tl wkpl"><span class="t">계획</span><span class="x">🗓 ' + PL.length + '분 — ' + ['첫 연락 ' + p1, p2 ? '다시 ' + p2 : ''].filter(Boolean).join(' · ') +
        (selKey === td ? ' · 위 「지금 이분」 차례 그대로' : ' · ' + PL.slice(0, 2).map(function (z) { return nameOf({ t: z.t }) + '님'; }).join(' · ') + (PL.length > 2 ? ' 외 ' + (PL.length - 2) : '')) + '</span></div>';
    }
    /* 📍 동선은 이번 주 칸 밑 「오늘 동선」 카드(routeHtml) 한 곳에서 말합니다 — 판 X512 전에는 이 칸 맨 아래 한 줄이었고,
         카드를 세우면서 같은 수가 두 번 서게 되어 이 줄을 걷었습니다. 약속이 없는 날의 「추천 1~3」 줄은 그대로(오늘 어디 가는지) */
    if (sel === dow && !route().n) {
      var RR = recRoute();
      if (!RR.list.length) RR = { list: recAny() };   /* 동네가 적힌 분이 없어도 만날 분은 추천 (판 X512 · 「약속 없어도 추천 띄우고」) */
      if (RR.list.length) {
        if (!SL.length) h = h.replace('<div class="tl" style="color:var(--sub2)">이날은 일정이 없어요</div>', '<div class="tl" style="color:var(--sub2)">오늘은 약속이 없어요 — 이 동네를 묶어 보세요</div>');
        /* 💬 판 X1106 — 이번 주 칸의 「추천 1~3」 줄은 <b>글만</b> 있었습니다 — 오늘 누구를 만날지만 말하고
           그분께 연락할 길이 없었습니다. 줄마다 💬 를 두어 가는 길에 미리 한 통 보내시게 합니다.
           ★ 같은 한 곳(HOME_V2.pick)으로 갑니다 (5번). ★ id 를 모르는 줄에는 <b>안 세웁니다</b> — 없는 길을 세우지 않습니다 (1번). */
        h += RR.list.slice(0, 3).map(function (r, i) {
          return '<div class="tl">' + (r && r.id ? '<button type="button" class="qpick tl-m" title="보낼 말 고르기" onclick="HOME_V2.pick(\'\',\'' + Q(r.id) + '\')">💬</button>' : '') +
            '<span class="t">추천 ' + (i + 1) + '</span><span class="x">' + E([nameOf({ t: r.name }) + '님', r.stage || '첫 전화', [r.region, r.dong].filter(Boolean).join(' ')].filter(Boolean).join(' · ')) + '</span></div>';
        }).join('');
      }
    }
    return h + wkAlmNote() + wkFoot();
  }
  /* 📅 판 X1015 — 사장님 말씀 2026-12-17 「이번주 이건 월간 스케줄을 네이버캘린더에 모두 연동시켜서 각자 할일들을 알람을 미리 계속 띄어줘야만해」
     ★ 새 달력 없음 — 「내 캘린더」 원본(mcalItems · naver-cal.js 가 🟢 네이버 줄을 이미 감싸 넣음) 그대로. 단추 셋(오늘 · 이번 주 · 그 달)은 보는 범위만 바꿈.
     ★ 🔔 = 시각이 있고 아직 안 지난 일정 — 폰 알람이 서버에 담겼을 때만(almServerOn() === true) 달음. 모르면 안 달고, 꺼져 있으면 켜는 길을 한 줄로 (1번 · 6번).
       30분 전 알람을 보내는 곳: 약속 = promise-rule · 🟢 네이버 = app/naver-rule.js(팀원은 제목에 이름이 든 줄만) */
  var WK_KO = { appt: '약속', next: '할 일', bd: '생일', touch: '연락', sig: '구실', madi: '마디', nv: '네이버', my: '내 일정' };
  var WK_ALM = { appt: 1, nv: 1 };   /* 서버가 30분 전에 울리는 종류(약속 · 네이버) — 나머지는 안 단다(울린다고 거짓말 안 함) */
  function wkTabs(cur, mo) {
    var b = function (k, t, go) { return '<button type="button" class="' + (cur === k ? 'on' : '') + '" onclick="' + go + '">' + t + '</button>'; };
    return '<div class="wkt">' + b('td', '오늘', 'HOME_V2.wkGo(\'td\')') + b('wk', '이번 주', 'HOME_V2.wkGo(\'wk\')') + b('mon', mo + '월', 'HOME_V2.wkGo(\'mon\')') + '</div>';
  }
  function wkSort(L) {
    var hm = function (z) { var m = String(z.s || '').match(/^(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : 9999; };
    return L.slice().sort(function (a, b) { return ((a.k === 'appt' ? 0 : 1) - (b.k === 'appt' ? 0 : 1)) || (hm(a) - hm(b)); });
  }
  function wkBell(z, day, td) {
    if (!WK_ALM[z.k] || T(function () { return g.almServerOn(); }, null) !== true) return '';
    var m = String(z.s || '').match(/^(\d{1,2}):(\d{2})/); if (!m || day < td) return '';
    if (day === td) { var nm0 = c6Min(c6Now()); if (nm0 != null && (+m[1]) * 60 + (+m[2]) <= nm0) return ''; }   /* 지금 시각 = 600클럽 시간표와 같은 자(c6Now · 한국 시각) */
    return ' <i class="wkb" title="30분 전에 폰 알람">🔔</i>';
  }
  /* 💬 판 X1099 — 사장님 말씀 (2026-12-21) 「이번주 스케줄 … 어떻게 <b>활용</b>할지」.
     이번 주 일정 줄은 <b>글만</b> 있었습니다 — 모레 2시에 누구를 만나는지는 알려 주는데
     그분께 <b>전날 확인 한 통</b> 보낼 길이 없었습니다. 「추천 1~3」 줄과 같은 💬 를 답니다.
     ★ 같은 한 곳(HOME_V2.pick)으로 갑니다 (5번) — 여기는 <b>고객 번호</b>(z.id)로 엽니다.
     ★ 🟢 네이버 · ✏️ 내 일정처럼 <b>그분이 누군지 모르는 줄</b>에는 안 세웁니다 — 없는 길을 세우지 않습니다 (1번). */
  var WK_WHO = { appt: 1, touch: 1, bd: 1, next: 1, sig: 1, madi: 1 };   /* 사람이 걸린 종류 — 네이버(nv) · 내 일정(my) 은 아님 */
  /* ══ 🗺 판 X1132 — <b>이번 주 일정 줄에 그 동네를 붙입니다</b> ══
     사장님 말씀 (2026-12-22) 「지도 이번 주 동선」 · 앞서 (2026-12-21) 「오늘에서, 이번주 스케줄 /
     지역동선 추천 잘 되어 있는거, <b>어떻게 활용할지 계획짜서</b> 해주고」.

     둘 다 잘 서 있었는데 <b>서로를 몰랐습니다</b> — 모레 분당구에 약속이 있어도 이번 주 칸은
     그 줄만 적었고, 그쪽에 들를 분이 더 있는지는 🗺 칸을 따로 열어 봐야 알았습니다.
     한 번 나가서 한 건만 하고 돌아오던 자리입니다.

     ★ <b>사람을 새로 고르지 않습니다</b> (5번) — 동네로 묶는 것은 recBy() 한 곳이고,
       누르면 이미 있는 HOME_V2.rtPick(동네) 이 그 동네 다섯 분과 「▶ 이 동네 분들만 차례로」 를 세웁니다.
     ★ <b>지난 날엔 안 붙입니다</b> — 이미 지난 약속 옆에 「들를 분」 은 할 일이 아닙니다.
     ★ 동네가 안 적힌 분껜 <b>아무 말도 안 짓습니다</b> (1번). 그쪽에 더 갈 분이 없으면 줄도 안 섭니다. */
  function wkNear(z, day, td) {
    /* ★ <b>오늘은 안 붙입니다</b> — 오늘 그쪽에 누가 있는지는 🗺 「오늘 어디로?」 와 시간 줄의
         「가는 김에」 가 이미 말합니다. 여기서 또 적으면 한 화면이 같은 말을 두 번 합니다 (5번 · 0-1번).
         이 줄이 메우는 자리는 <b>내일 뒤</b> — 그때는 아무도 말해 주지 않았습니다. */
    if (!day || !td || day <= td) return null;
    if (!z || z.k !== 'appt') return null;                    /* 약속 줄만 */
    var W = T(function () { return rowDbRow(z); }, null);
    if (!W || !W.r || !W.r.region) return null;               /* 동네를 모르면 안 적습니다 */
    var k = recKey(W.r.region), B = T(function () { return recBy().by[k]; }, null) || [];
    var n = 0;
    B.forEach(function (r) { if (r.id !== W.id) n++; });
    return n ? { k: k, rg: [W.r.region, W.r.dong].filter(Boolean).join(' '), n: n } : null;
  }
  function wkNearLine(z, day, td) {
    var N = wkNear(z, day, td);
    if (!N) return '';
    /* ⚠ 말에 「이분 말고」 를 꼭 둡니다 — 눌러서 열리는 동네 명단에는 <b>이 약속 당사자도 들어</b> 있어
       수가 하나 더 큽니다. 둘은 서로 다른 물음에 답하는 수입니다 (0-1번). */
    return '<div class="tl wknr"><span class="t"></span><span class="x">' +
      '<button type="button" class="wknr-b" onclick="HOME_V2.rtPick(\'' + Q(N.k) + '\',1)">' +
      '🗺 ' + E(N.rg) + ' — 이분 말고 <b>' + N.n + '분</b> 더 있어요 <i>명단 보기 ›</i></button></span></div>';
  }
  function wkLine(z, day, td) {
    var s = String(z.s || ''), tm = (s.match(/^\d{1,2}:\d{2}/) || [''])[0];
    var who = (z && WK_WHO[z.k] && z.id) ? ('<button type="button" class="qpick tl-m" title="\ubcf4\ub0bc \ub9d0 \uace0\ub974\uae30" onclick="HOME_V2.pick(\'\',\'\',\'' + Q(z.id) + '\')">\ud83d\udcac</button>') : '';
    var nm = z.k === 'nv' ? '🟢 ' + String(z.t || '') : z.k === 'my' ? String(z.t || '') : z.t ? nameOf({ t: z.t }) + '님' : '';
    var rest = s.replace(/^\d{1,2}:\d{2}\s*·?\s*/, '').replace(/^네이버( · 종일)?$/, '');
    return wkLineOne(z, day, td, who, nm, tm, rest) + wkNearLine(z, day, td);
  }
  function wkLineOne(z, day, td, who, nm, tm, rest) {
    return '<div class="tl' + (z.k === 'nv' ? ' nv' : '') + '">' + who + '<span class="t">' + E(tm || (z.k === 'nv' ? '종일' : WK_KO[z.k]) || '일정') + '</span><span class="x">' + E([nm, rest].filter(Boolean).join(' · ')) + wkBell(z, day, td) + '</span></div>';
  }
  /* 그 달 남은 날 — 날마다 한 줄 머리 + 일정 셋까지 · 여덟 날까지(나머지는 달력 크게) */
  function wkMonHtml(it, td) {
    var ym = td.slice(0, 7), W = '일월화수목금토', days = Object.keys(it || {}).filter(function (k) { return k >= td && k.slice(0, 7) === ym; }).sort(), h = '', shown = 0, more = 0;
    days.forEach(function (k) {
      var L = wkSort((T(function () { return g.mcalDay(it, k); }, []) || []).filter(function (z) { return z && z.k !== 'rt' && z.k !== 'plan'; }));
      if (!L.length) return;
      if (shown >= 8) { more++; return; }
      shown++;
      var d = new Date(k + 'T00:00:00');
      h += '<div class="wkm-d">' + (+k.slice(5, 7)) + '/' + (+k.slice(8, 10)) + ' (' + W.charAt(d.getDay()) + ')' + (k === td ? ' · 오늘' : '') + '<small>' + L.length + '건</small></div>' +
        L.slice(0, 3).map(function (z) { return wkLine(z, k, td); }).join('') + (L.length > 3 ? '<div class="tl" style="color:var(--sub2)"><span class="t"></span><span class="x">외 ' + (L.length - 3) + '건</span></div>' : '');
    });
    if (!shown) return '<div class="tl" style="color:var(--sub2)">이 달 남은 날엔 적힌 일정이 없어요</div>';
    return h + (more ? '<div class="tl" style="color:var(--sub2)"><span class="t"></span><span class="x">일정 있는 날 ' + more + '일 더 — 달력 크게에서</span></div>' : '');
  }
  function wkAlmNote() {
    var on = T(function () { return g.almServerOn(); }, null);
    var nv = T(function () { return g.NAVER_CAL.status(); }, '') || '';
    var a = on === false ? '<button type="button" class="wka" onclick="go(\'mycal\')">🔕 폰 알람이 꺼져 있어요 — 켜면 약속 · 네이버 일정 30분 전에 울려요 ›</button>' :
      on === true ? '<div class="wka on">🔔 약속 · 🟢 네이버 일정은 30분 전 · 아침 8시에 폰으로 알려 드려요</div>' : '';
    return a + (nv ? '<div class="wka s">' + E(nv) + '</div>' : '');
  }
  function wkFoot() {
    return '<div class="row2"><button type="button" class="btn g sm" onclick="HOME_V2.sched()">＋ 일정</button><button type="button" class="btn g sm" onclick="go(\'mycal\')">📅 달력 크게</button></div></div>';
  }
  /* 영업 한 바퀴 — 배정 DB 단계별 몇 분(arStageN) · 오늘 볼 분이 있는 칸은 빨간 점 */
  /* 판 X950 — 만남·보장분석 = AP · 제안·청약 = PC(옛 「CS」 로 적힌 분 포함) · 관리·청구 = CS(계약완료 · 증권전달 · 소개완료) */
  var ROAD = [['첫 전화', ['미접촉', '부재']], ['약속 TA', ['TA']], ['만남·보장분석', ['AP']], ['제안·청약 PC', ['PC', 'CS']], ['관리 CS', ['계약완료', '증권전달', '소개완료']]];
  function roadHtml() {
    var N = T(function () { return g.arStageN(who()); }, null);
    if (!N) return '';
    var S = T(function () { return g.hmSteps(); }, []) || [];
    return '<div class="sec"><b>영업 한 바퀴</b><small>' + (newOn() ? '🌱 칸을 누르면 할 일 · 하는 법' : '칸을 누르면 그 단계 분들') + '</small></div><div class="road2">' + ROAD.map(function (r, i) {
      var n = 0, hot = false;
      r[1].forEach(function (k) { n += (N.c[k] || 0); });
      S.forEach(function (x) { if (x.k === 'db' && r[1].indexOf(String(x.tk || '')) >= 0) hot = true; });
      return '<button type="button" class="' + (hot ? 'hot' : '') + '" onclick="HOME_V2.stage(' + i + ')"><b>' + n + '</b><span>' + r[0] + '</span></button>';
    }).join('') + '</div>';
  }
  /* 🌱 신입 도움말 (판 X551 · 단순화 순서 ⑤ 「신입 / 설계사 / 지점장 보기」 · 시안 9차 role 'new' 의 「이 칸에서 할 일 — …」).
     사장님이 고르신 길(2026-11-24) 「🙋 나 시트에 스위치」 — 앱엔 「신입」 직급이 없어 <b>켜는 사람이 정합니다</b>.
     ★ 켜면: 영업 한 바퀴 머리 「🌱 칸을 누르면 할 일 · 하는 법」 · 단계 시트 맨 위 「🌱 이 칸에서 할 일 / 어떻게」.
       글은 <b>APEX_STAGE.aimText · wayText 그대로</b>(화법 시트 · TA 스크립트와 같은 원본 · 지어낸 말 없음).
     ★ 이 기기에 · 사람마다(apex_newhelp_<navWho> · 즐겨찾기와 같은 자리) · 서버 안 나감. 기본은 꺼짐.
     ★ 지점장 쪽(팀 동그라미 · 📊 우리 팀 한눈에)은 판 X528 그대로 — 아래 탭 띠는 그대로. */
  var NEW_KEY = 'apex_newhelp_';
  function newKey() { return NEW_KEY + (T(function () { return g.navWho(); }, '') || 'local'); }
  function newOn() { return T(function () { return g.localStorage.getItem(newKey()); }, null) === '1'; }
  function newSet(v) { try { if (v) g.localStorage.setItem(newKey(), '1'); else g.localStorage.removeItem(newKey()); } catch (e) {} prefPush(); }

  /* 🔁 영업 한 바퀴 칸 → 그 단계 분들 + 이 단계에서 쓰는 것 (시안 9차 openStage · 판 X513)
     ★ 분들 = 배정 DB(AR.db) — 칸 숫자를 센 자(arStageN)와 <b>같은 거름</b>(지금 보는 분 · 단계)이라 숫자와 줄 수가 같습니다.
     ★ 한 분을 누르면 자비스 · 추천 동선과 같은 길(hmRtPerson → 그분 한 장). 쓰는 것 = APEX_STAGE.tools(단계) 그대로.
     ★ 예전 길(DB 통합 CRM 명단)은 맨 아래 단추로 남깁니다 — 지우지 않습니다. */
  var ROAD_KEY = ['미접촉', 'TA', 'AP', 'PC', '계약완료'];
  function stageRows(i) {
    var R = ROAD[i], w = who();
    return (T(function () { return g.AR.db; }, []) || []).filter(function (r) {
      return r && r.id && R[1].indexOf(String(r.stage || '미접촉')) >= 0 && (!w || r.who === w);
    }).sort(function (a, b) { return (+(b.days === 9999 ? -1 : b.days) || 0) - (+(a.days === 9999 ? -1 : a.days) || 0); });
  }
  function stageSheet(i) {
    var R = ROAD[i]; if (!R) return;
    var L = stageRows(i), K = ROAD_KEY[i], MAX = 30;
    var aim = strip(T(function () { return g.APEX_STAGE.aimText(K); }, '') || '');
    var tools = (T(function () { return g.APEX_STAGE.tools(K); }, []) || []).filter(function (x) { return x && x.id && can(x.id); });
    var dTxt = function (d) { return d == null || d === 9999 ? '연락 기록 없음' : (d === 0 ? '오늘 연락' : d + '일 전 연락'); };
    var nw = newOn(), way = nw ? strip(T(function () { return g.APEX_STAGE.wayText(K); }, '') || '') : '';
    var h = '<h1>' + E(R[0]) + ' <span style="color:var(--sub2);font-size:17px">' + E(R[1].join(' · ')) + '</span></h1>' +
      '<div class="sub">' + E([nw ? '' : aim, '모두 ' + L.length + '명'].filter(Boolean).join(' · ')) + '</div>' +
      (nw && (aim || way) ? '<div class="nwh">' + (aim ? '<div><b>🌱 이 칸에서 할 일</b>' + E(aim) + '</div>' : '') + (way ? '<div><b>어떻게</b>' + E(way) + '</div>' : '') + '</div>' : '');
    h += '<div class="list" style="margin-top:12px">' + (L.length ? L.slice(0, MAX).map(function (r) {
      return '<button type="button" class="li" onclick="HOME_V2.crm(\'' + Q(r.id) + '\',\'\')"><div class="tile">' + E(String(nameOf({ t: r.name || '' })).replace(/^\s*\[[^\]]*\]\s*/, '').charAt(0) || '·') + '</div><div class="tx"><div class="t1">' + E(nameOf({ t: r.name || '' })) + '님</div>' +
        '<div class="t2">' + E([r.stage || '미접촉', [r.region, r.dong].filter(Boolean).join(' '), r.appt ? '약속 ' + String(r.appt).slice(5, 16).replace('T', ' ') : dTxt(r.days)].filter(Boolean).join(' · ')) + '</div></div><span class="ar">›</span></button>';
    }).join('') : '<div class="li"><div class="tx"><div class="t2">이 단계에 계신 분이 없어요</div></div></div>') +
      (L.length > MAX ? '<button type="button" class="li" onclick="HOME_V2.close();go(\'crm\')"><div class="tx"><div class="t1" style="color:var(--blue)">나머지 ' + (L.length - MAX) + '명은 DB 통합 CRM 에서 ›</div></div></button>' : '') + '</div>';
    if (tools.length) h += '<h2>이 단계에서 쓰는 것</h2><div class="list">' + tools.map(function (x) {
      return '<button type="button" class="li" onclick="HOME_V2.close();go(\'' + Q(x.id) + '\')"><span class="e">' + E(x.e || '•') + '</span><div class="tx"><div class="t1">' + E(x.t || x.id) + '</div></div><span class="ar">›</span></button>';
    }).join('') + '</div>';
    h += '<button type="button" class="btn g" onclick="HOME_V2.close();go(\'crm\')">📋 DB 통합 CRM 에서 전부 보기</button>';
    sheet(h);
  }
  /* 🎯 목표 시트 (시안 9차 openGoal · 판 X513) — 금액 · 건수 → 고객 한 분당 목표가 저절로.
     ★ 저장은 있던 pfSave 하나(monthly_perf 같은 줄 · DB · 업적관리 표와 「내 업적」 이 쓰는 그 칸) — 새 저장 코드 없음.
       건수만 바꿔도 금액을 같이 보냅니다(DB · 업적관리와 같은 까닭 — 금액이 0 으로 깔리지 않게).
     ★ 늘 「내」 목표만 적습니다. 팀원 목표는 리더가 DB · 업적관리에서(그쪽 단추). */
  function goalSheet() {
    var PF = g.PF || {};
    if (!PF.loaded) { goalLoad(); sheet('<h1>🎯 이번 달 목표</h1><div class="sub">목표를 읽는 중이에요 — 잠시 뒤 다시 눌러 주세요</div>'); return; }
    var r = PF.mine || {}, gv = +r.goal_prem || 0, cv = +r.goal_case || 0, av = +r.act_prem || 0, ac = +r.act_case || 0;
    var ym = T(function () { return g.pfYmLabel(g.pfYm()); }, '') || ((new Date().getMonth() + 1) + '월');
    var me = T(function () { return g.arMyId(); }, ''), w = who();
    var lead = !!T(function () { return g.pfIsLead(); }, false);
    var h = '<h1>🎯 ' + E(ym) + ' 내 목표</h1><div class="sub">월초 보험료 기준 · DB · 업적관리 표와 같은 칸이에요</div>' +
      (w && me && w !== me ? '<div class="hint">지금 보고 있는 팀원 것이 아니라 <b>내</b> 목표를 적어요</div>' : '') +
      (r.from_team ? '<div class="hint">팀 사업계획서에서 내려온 목표예요 — 여기서 고치면 내 칸만 바뀌어요</div>' : '') +
      '<h2>이번 달 목표 금액</h2><label class="numin"><input id="hv2GoalP" type="number" inputmode="numeric" min="0" value="' + (gv || '') + '" placeholder="0" oninput="HOME_V2.goalPer()"><span>만원</span></label>' +
      '<div class="chipr" style="margin-top:6px">' + [100, 150, 200, 300].map(function (q) { return '<button type="button" onclick="HOME_V2.goalQ(' + q + ')">' + q + '<small>만원</small></button>'; }).join('') + '</div>' +
      '<h2>목표 건수</h2><label class="numin"><input id="hv2GoalC" type="number" inputmode="numeric" min="0" value="' + (cv || '') + '" placeholder="0" oninput="HOME_V2.goalPer()"><span>건</span></label>' +
      '<div class="say" id="hv2GoalPer"></div>' +
      ((av || ac) ? '<div class="sub" style="margin:8px 2px 0">지금 실적 ' + av + '만 · ' + ac + '건</div>' : '') +
      '<button type="button" class="btn p" onclick="HOME_V2.goalPut()">저장</button>' + amtMissHtml() +
      (lead ? '<button type="button" class="btn g" onclick="HOME_V2.close();arGoCat(\'dbperf\');go(\'airep\')">👥 팀원 목표는 DB · 업적관리에서</button>' : '') +
      '<button type="button" class="btn g" onclick="HOME_V2.goalOld()">업적 · 월간보고 자세히</button>';
    sheet(h);
    goalPer();
  }
  /* 💰 예상 월납 · ✓ 계약됐어요 — 시안 9차 openAmt · openClose (판 X526 · 사장님 말씀 「5번 해」 · 고르신 것 「같은 서버 문 한 줄」).
     ★ 저장은 「DB · 업적관리」 가 쓰는 <b>그 서버 문 하나</b>(pipeline_save — 진행 칸만 고치는 문)입니다. 본체엔 이 칸을 적는 함수가 없어
       그 문을 부르는 자리를 <b>여기 한 곳</b>(pexSave)만 둡니다. 같은 칸 · 같은 권한이라 표 · EM 상담 보드 · 업적 합계가 그대로 따라옵니다.
     ★ 단위 — 칸(expect_premium · contract_premium)은 <b>원</b>, 손으로 치는 것은 <b>만원</b>. 만 배 하는 자리는 toWon 한 곳.
     ★ 「계약됐어요」 는 DB · 업적관리 queueSave 의 「계약완료」 규칙 그대로 — 체결일(contracted_at) 지금 · 증권 전달일 비움 · 계약 업적.
       고친 뒤 손에 든 줄은 있던 자로 맞춥니다(hmPexPut · hdbLocal · hmPexRow — 끼운 업적판이 쓰는 그 길). 내 고객이 아니면 안 고칩니다(hdbCan). */
  var PEX_Q = [5, 10, 20, 30], WON_Q = [10, 20, 30, 50];
  function dbr(id) { return T(function () { return g.hdbRow(id); }, null) || (T(function () { return g.AR.db; }, []) || []).filter(function (r) { return r && String(r.id) === String(id); })[0] || null; }
  function manOf(won) { var n = +won || 0; return n > 0 ? Math.round(n / 10000) : 0; }
  function toWon(man) { return Math.round(man) * 10000; }
  function amtChip(id) { var m = manOf((dbr(id) || {}).expect); return '<button type="button" class="amt' + (m ? '' : ' miss') + '" onclick="event.stopPropagation();HOME_V2.amt(\'' + Q(id) + '\')">' + (m ? '💰 목표 계약금액 ' + m + '만원' : '💰 목표 계약금액 ?') + '</button>'; }
  function amtMiss() {
    var w = who();
    return (T(function () { return g.AR.db; }, []) || []).filter(function (r) { return r && r.id && (!w || r.who === w) && /^(AP|PC|CS)$/.test(String(r.stage || '')) && !(+r.expect > 0); });
  }
  function amtMissHtml() {
    var M = amtMiss(); if (!M.length) return '';
    return '<button type="button" class="btn g" onclick="HOME_V2.amt(\'' + Q(M[0].id) + '\')">💰 목표 계약금액 안 적힌 ' + M.length + '분 — ' + E(nameOf({ t: M[0].name || '' })) + '님부터 적기</button>';
  }
  function numSheet(o) {
    sheet('<h1>' + E(o.h1) + '</h1><div class="sub">' + E(o.sub) + '</div>' +
      '<label class="numin" style="margin-top:12px"><input id="hv2Num" type="number" inputmode="numeric" min="0" value="' + (o.val || '') + '" placeholder="0"><span>만원</span></label>' +
      '<div class="chipr" style="margin-top:6px">' + o.q.map(function (q) { return '<button type="button" onclick="HOME_V2.numQ(' + q + ')">' + q + '<small>만원</small></button>'; }).join('') + '</div>' +
      (o.note ? '<div class="sub" style="margin-top:8px">' + E(o.note) + '</div>' : '') +
      '<button type="button" class="btn p" onclick="' + o.put + '">저장</button><button type="button" class="btn g" onclick="HOME_V2.close()">닫기</button>');
  }
  function numVal() { var i = el('hv2Num'); return Math.max(0, Math.round(+((i && i.value) || 0) || 0)); }
  function amtSheet(id) {
    var r = dbr(id); if (!r) { try { g.toast('그분 줄을 아직 못 읽었어요 — 잠시 뒤 다시'); } catch (e) {} return; }
    numSheet({ h1: nameOf({ t: r.name || '' }) + '님 목표 계약금액', sub: '이분과 목표로 잡은 계약의 월 보험료예요. 어림값이어도 괜찮아요.', val: manOf(r.expect), q: PEX_Q,
      note: 'DB · 업적관리 · EM 상담 보드와 같은 칸에 적혀요', put: 'HOME_V2.amtPut(\'' + Q(id) + '\')' });
  }
  function wonSheet(id) {
    var r = dbr(id); if (!r) { try { g.toast('그분 줄을 아직 못 읽었어요 — 잠시 뒤 다시'); } catch (e) {} return; }
    numSheet({ h1: nameOf({ t: r.name || '' }) + '님 계약 축하해요 🎉', sub: '계약된 월 보험료를 적어 주세요. 계약 업적에 적고 「계약완료」 로 옮겨요.', val: manOf(r.contract) || manOf(r.expect), q: WON_Q,
      note: '체결일은 오늘로 적혀요 · 다음은 증권 전달이에요', put: 'HOME_V2.wonPut(\'' + Q(id) + '\')' });
  }
  function pexSave(id, patch, ok) {
    var r = dbr(id), say = function (t) { try { g.toast(t); } catch (e) {} };
    if (!r) { say('그분 줄을 아직 못 읽었어요'); return; }
    if (typeof g.hdbCan === 'function' && !g.hdbCan(r)) { say('내 고객이 아니면 바꿀 수 없어요'); return; }
    var sb = T(function () { return g.osClient(); }, null);
    if (!sb || typeof sb.rpc !== 'function') { say('서버에 연결되어 있지 않아요'); return; }
    close();
    sb.rpc('pipeline_save', { p_id: id, p: patch }).then(function (res) {
      if (res && res.error) { say('저장하지 못했어요 — ' + (res.error.message || '')); return; }
      try { ok(r); } catch (e) {}
    }, function (e) { say('저장하지 못했어요 — ' + ((e && e.message) || '네트워크 오류')); });
  }
  function cusSync(id, p) {
    try { var d = g.CUS && g.CUS.db; if (d && String(d.id) === String(id)) { for (var k in p) if (p.hasOwnProperty(k)) d[k] = p[k]; if (typeof g.cusV2Paint === 'function') g.cusV2Paint(); } } catch (e) {}
  }
  function amtPut(id) {
    var v = numVal(); if (!v) { try { g.toast('금액을 적어 주세요'); } catch (e) {} return; }
    var won = toWon(v);
    pexSave(id, { expect_premium: String(won) }, function () {
      try { g.hmPexPut(id, won); } catch (e) {}
      cusSync(id, { expect_premium: won });
      try { g.toast('목표 계약금액 ' + v + '만원 — DB · 업적관리 · EM 상담 보드와 같은 칸에 적었어요'); } catch (e2) {}
      paint();
    });
  }
  function wonPut(id) {
    var v = numVal(); if (!v) { try { g.toast('금액을 적어 주세요'); } catch (e) {} return; }
    var won = toWon(v), td = ymdPlus(0);
    pexSave(id, { stage: '계약완료', contracted_at: new Date().toISOString(), policy_sent_at: '', contract_premium: String(won) }, function () {
      try { g.hdbLocal(id, { stage: '계약완료', contract: won, cAt: td }); } catch (e) {}
      try { g.hmPexRow(); } catch (e1) {}
      cusSync(id, { stage: '계약완료', contract_premium: won });
      try { g.toast('🎉 계약완료로 옮기고 계약 업적 ' + v + '만원을 적었어요 · 다음은 증권 전달이에요'); } catch (e2) {}
      paint();
      try { var t = g.document.getElementById('cusTodo'); if (t && typeof g.cusTodoHtml === 'function') t.outerHTML = g.cusTodoHtml(); } catch (e3) {}   /* 📋 판 X1039 — 할 일 띠의 ✓ 계약됐어요 */
    });
  }
  function goalVal(id) { var i = el(id); return Math.max(0, Math.round(+((i && i.value) || 0) || 0)); }
  function goalPer() {
    var p = goalVal('hv2GoalP'), c = goalVal('hv2GoalC'), o = el('hv2GoalPer'); if (!o) return;
    o.innerHTML = (p && c) ? '고객 한 분당 목표 <b>' + (Math.round(p / c * 10) / 10) + '만원</b> — 저절로 나와요' : '금액과 건수를 적으면 고객 한 분당 목표가 나와요';
  }
  function goalPut() {
    var p = goalVal('hv2GoalP'), c = goalVal('hv2GoalC');
    if (!p) { try { g.toast('목표 금액을 적어 주세요'); } catch (e) {} return; }
    if (typeof g.pfSave !== 'function') { API.goalOld(); return; }
    close();
    var done = function () { if (g.PF && !g.PF.loaded) { try { g.toast('목표를 ' + p + '만원' + (c ? ' · ' + c + '건' : '') + '으로 정했어요'); } catch (e) {} goalLoad(); } };
    try { var q = g.pfSave({ goal_prem: p, goal_case: c }, true); if (q && q.then) q.then(done); } catch (e) {}
  }
  /* ══ 🤖 <b>어제 돌아보기</b> — 판 X1007 · 사장님 말씀 (2026-12-17) 「자비스가 알려주는데 어제 리뷰부터 시작할수 있도록 하는거지
     매일매일 어제를 보고 다듬을 수 있도록」 → 목각 docs/mokgak/오늘_흐름정리.html 「응 목각대로 만들어줘」.
     ★ <b>새로 세는 칸이 없습니다</b> — 어제 점수는 600클럽 점수표(C6_PT) 한 곳 · 재료도 이미 남은 기록뿐:
       📞 통화 = 배정 줄 통화(AR.calls) · 🤝 만남 = 고객 창 기록(mlogRows · 이번 달 600클럽과 같은 자) ·
       ✍️ 계약 · 📄 증권 = 배정 줄 cAt · pAt · 📣 SNS · 미션 = 체크판 하루치(mrtLoad · 이 기기) · 권유 = 600클럽 하루 장부(c6Ld).
     ★ 못 읽으면 지어내지 않습니다 — 배정 DB 를 아직 못 읽었으면 「읽는 중」, 어제 남은 것이 하나도 없으면
       「어제 기록이 없어요 — 오늘부터 쌓여요」 (1번 · 모름 ≠ 0).
     ★ 「✏️ 오늘 다듬을 한 가지」 = 🌙 돌아보기에서 고른 것(apex_hv2_tune · 이 기기) · 안 골랐으면 어제 기록에서 제일 모자란 것 하나.
     ★ 🛰 챙기는 중은 이 카드 맨 아래 한 줄(jvHtml 그대로 · 정보 빈칸 경고도 거기 한 곳) — 따로 서던 칸은 거둠.
     ★ 「✓ 봤어요」 는 그날만 한 줄로 접힘(apex_hv2_yrv_seen · 이 기기 · 서버 안 감) — 다음 날 아침엔 다시 펴짐. */
  var YRV_MS = { call: '전화 · 카톡', rec: '기록', prep: '내일 자료', sns: 'SNS' };   /* 미션 짧은 이름 — 「못 함」 줄에만 */
  var YRV_LS = 'apex_hv2_yrv_seen', TUNE_LS = 'apex_hv2_tune', YRV_OPEN = false;
  var TUNE = [
    ['c6', '🎯', '600클럽 권유 먼저', '아침에 권유 드린 분부터 걸어 볼까요?'],
    ['call', '📞', '통화 더', '오전에 통화를 몇 통 더 걸어 볼까요?'],
    ['rec', '✍️', '만난 분 바로 기록', '만나고 나오면 그 자리에서 한 줄 적어 볼까요?'],
    ['prep', '🩺', '내일 자료 미리', '퇴근 전에 내일 상담 자료를 챙겨 볼까요?'],
    ['sns', '📣', 'SNS 한 건', '점심 전에 SNS 한 건 올려 볼까요?'],
    ['gap', '⚠', '고객 정보 정리', '정보 빈칸부터 채워 볼까요? 그래야 제가 챙겨요']
  ];
  function tuneOf(k) { return TUNE.filter(function (t) { return t[0] === k; })[0] || null; }
  function tuneGet() { var o = T(function () { return JSON.parse(g.localStorage.getItem(TUNE_LS) || 'null'); }, null); return o && o.d && tuneOf(o.k) ? o : null; }
  function tuneSet(k) { try { if (k) g.localStorage.setItem(TUNE_LS, JSON.stringify({ d: ymdPlus(0), k: k })); else g.localStorage.removeItem(TUNE_LS); } catch (e) {} }
  /* 오늘 다듬을 것 — 오늘 고른 것 > 어제 퇴근할 때 고른 것 > (없으면 '') — 자동 고름은 yrvTune 이 */
  function tuneMine() { var o = tuneGet(); return o && (o.d === ymdPlus(0) || o.d === ymdPlus(-1)) ? o : null; }
  function yrvDay(ds) {
    if (!T(function () { return g.AR.loaded; }, false)) return null;
    var me = T(function () { return g.arMyId(); }, '') || '', w = who() || me, mine = !who() || who() === me;
    var n = c6CallsOn(ds) || 0, met = null, con = 0, pol = 0;   /* 📞 판 X1078 — 오늘과 <b>같은 자</b>(c6CallsOn) · 여기서 또 안 셈 (5번) */
    (T(function () { return g.AR.db; }, []) || []).forEach(function (r) {
      if (!r || (w && r.who !== w)) return;
      if (String(r.cAt || '').slice(0, 10) === ds) con++;
      if (String(r.pAt || '').slice(0, 10) === ds) pol++;
    });
    var ML = T(function () { return g.mlogRows(ds.slice(0, 7)); }, null);
    if (ML) { met = 0; ML.forEach(function (x) { if (x && x.src === 'cli' && x.d === ds && T(function () { return g.mlogKg(x.how); }, '') === '만남') met++; }); }
    var ck = mine ? (T(function () { return g.mrtLoad(ds); }, {}) || {}) : {}, o = mine ? c6Ld(ds) : null;
    var plan = (o && o.plan) || [], man = (o && o.man) || {}, pd = 0, miss = 0;
    plan.forEach(function (it) { if (!it) return; if (it.dn || man[it.key]) pd++; else miss++; });
    var sns = ck.d10 ? 1 : 0, ep = o ? (+o.ep || 0) : 0, goal = (o && +o.goal) || c6Goal();
    var p = n * C6_PT.ta + (met || 0) * C6_PT.meet + con * C6_PT.con + pol * C6_PT.pol + sns * C6_PT.sns + ep;
    var mk = MIS.filter(function (m) { return m.ck; }), mx = mine ? mk.filter(function (m) { return !m.ck.every(function (id) { return ck[id]; }); }) : [];
    var anyCk = false; for (var k in ck) if (Object.prototype.hasOwnProperty.call(ck, k) && ck[k]) anyCk = true;
    return { ds: ds, n: n, met: met, con: con, pol: pol, sns: sns, ep: ep, p: p, goal: goal, plan: plan.length, pd: pd, miss: miss,
      mine: mine, mk: mk.length, md: mk.length - mx.length, mx: mx, any: !!(p > 0 || plan.length || anyCk) };
  }
  /* 어제 기록에서 제일 모자란 것 하나 — 차례: 권유 → 미션(기록 · 자료 · SNS) → 점수 → 정보 빈칸 */
  function yrvTune(D) {
    if (D && D.any) {
      if (D.plan && D.miss) return { k: 'c6', why: '어제 권유가 ' + D.miss + '분 남았어요' };
      var mx = (D.mx || []).map(function (m) { return m.j; });
      if (mx.indexOf('rec') >= 0) return { k: 'rec', why: '어제 통화 결과 · 만난 분 기록을 못 했어요' };
      if (mx.indexOf('prep') >= 0) return { k: 'prep', why: '어제 내일 자료 준비를 못 했어요' };
      if (D.p < D.goal) return { k: 'call', why: '어제 ' + D.goal + 'P에 ' + (D.goal - D.p) + 'P 모자랐어요' };
    }
    /* ⚠ 정보 빈칸은 바로 밑 🛰 챙기는 중 줄이 이미 적음 — 여기서 또 고르면 한 카드에 같은 말이 둘 (5번). 손으로는 고를 수 있음 */
    return null;
  }
  function yrvMd(ds) { var d = new Date(ds + 'T00:00:00Z'); return (d.getUTCMonth() + 1) + '월 ' + d.getUTCDate() + '일(' + '일월화수목금토'.charAt(d.getUTCDay()) + ')'; }
  function yrvDots() {
    var h = '', any = false;
    for (var b = 7; b >= 1; b--) {
      var ds = ymdPlus(-b), D = T(function () { return yrvDay(ds); }, null);
      var c = !D ? '' : D.p >= D.goal ? 'f' : D.p > 0 ? 'h' : '';
      if (D && D.any) any = true;
      h += '<i class="' + c + '" title="' + E(yrvMd(ds) + (D ? ' · ' + D.p + 'P' : '')) + '"></i>';
    }
    if (!any) return '';   /* 일주일 다 비었으면 빈 점 일곱은 안 세움 */
    return '<div class="yrv-d"><span>지난 7일</span>' + h + '<small>● 목표 · ◐ 조금</small></div>';
  }
  function yrvSeen() { return T(function () { return g.localStorage.getItem(YRV_LS); }, '') === ymdPlus(0) && !YRV_OPEN; }
  function yrvSum() { var D = T(function () { return yrvDay(ymdPlus(-1)); }, null); return !D ? '어제 …' : !D.any ? '어제 기록 없음' : '어제 ' + D.p + 'P'; }   /* 「N / 30P」 꼴은 오늘 점수(🏆 줄) 한 곳만 (판 X1007 · 5번) */
  function yrvHtml() {
    var yd = ymdPlus(-1), td = ymdPlus(0), D = T(function () { return yrvDay(yd); }, null);
    var tm = tuneMine(), tn = tm ? { k: tm.k, why: tm.d === td ? '오늘 고른 것' : '어제 퇴근할 때 고른 것' } : yrvTune(D), TU = tn ? tuneOf(tn.k) : null;
    var seen = yrvSeen();
    var jv = part(jvHtml);   /* 🛰 챙기는 중은 이 카드 맨 아래 한 줄(오른쪽 칸 표에서 뺌 · LAY_OLD) */
    /* 🗜 판 X1063 A — 어제 돌아보기 · 🛰 자비스 챙기는 중을 <b>한 칸</b>으로(사장님 말씀 2026-12-19 「어제 돌아보기 / 자비스챙기기를 하나로해」).
       「✓ 봤어요」 는 머리 오른쪽 작은 단추 하나(큰 파란 단추 뺌) · 기록이 없으면 머리 한 줄로 끝(빈 상자 안 세움) · 챙기는 중은 맨 아래 한 줄 */
    var st = !D ? ' · 읽는 중' : !D.any ? ' · 기록 없음' : '';
    var head = '<div class="yrv-h"><span class="yrv-a">🤖</span><span class="yrv-t"><b>어제 돌아보기</b><small>자비스 · ' + E(yrvMd(yd)) + E(st) + '</small></span>' +
      '<button type="button" class="yrv-ok" onclick="HOME_V2.yrvSeen()">✓ 봤어요</button>';
    /* 🧭 판 X1058 — A 봤으면 「🤖 어제 nP ›」 는 인사 줄 단추(helloHtml) · 여기는 🛰 챙기는 중 한 줄만(없으면 아무것도 안 섬).
       ✏️ 오늘 다듬을 것은 「지금 할 일」 한 줄(nowHtml)이 이미 말함 · 🛰 챙기는 중은 단추를 눌러 펴면 그 안에(빈칸이 있으면 단추에 ⚠) — 같은 말을 두 곳에 안 세움 (5번) */
    if (seen) return '';
    var h = '<div class="yrv">' + head + '</div>';
    if (D && D.any) {
      var bits = [];
      if (D.plan) bits.push('🎯 권유 ' + D.pd + '/' + D.plan);
      bits.push('📞 통화 ' + D.n);
      if (D.met !== null) bits.push('🤝 만남 ' + D.met);
      if (D.con) bits.push('✍️ 계약 ' + D.con);
      if (D.pol) bits.push('📄 증권 ' + D.pol);
      if (D.mine) bits.push('📣 SNS ' + (D.sns ? '✓' : '—'));
      h += '<div class="yrv-l">' +
        '<div><span>🏆 ' + c6Club().nm + '</span><b class="' + (D.p >= D.goal ? 'ok' : 'no') + '">' + D.p + 'P / ' + D.goal + 'P</b></div>' +
        '<div class="yrv-s">' + E(bits.join(' · ')) + '</div>' +
        (D.mine && D.mk ? '<div><span>🎯 체크 미션</span><b>' + D.md + ' / ' + D.mk + (D.mx.length ? ' <em>— ' + E(D.mx.map(function (m) { return YRV_MS[m.j] || m.t; }).join(' · ')) + ' 못 함</em>' : ' ✓') + '</b></div>' : '') +
        (D.miss ? '<div><span>↩ 어제 못 한 분</span><b>' + D.miss + '명 <em>— 오늘 600클럽 권유 맨 앞으로 이어져요</em></b></div>' : '') +
        '</div>';
    }
    if (TU) h += '<div class="yrv-f"><b>✏️ 오늘 다듬을 한 가지 — ' + TU[1] + ' ' + E(TU[2]) + '</b><span>' + E(tn.why) + '. ' + E(TU[3]) + '</span>' +
      '<button type="button" onclick="HOME_V2.tune()">바꾸기</button></div>';
    else if (D && D.any) h += '<div class="yrv-f ok"><b>👏 어제 잘하셨어요</b><span>오늘도 그대로 가요</span></div>';
    if (D && D.any) h += T(yrvDots, '');
    return h + jv + '</div>';
  }
  /* ✏️ 고르는 판 — 🌙 돌아보기(내일 것)와 어제 돌아보기 「바꾸기」(오늘 것)가 같이 씀 (5번) */
  function tuneRows(tom) {
    var cur = (tuneGet() || {}).d === ymdPlus(0) ? tuneGet().k : '';
    return '<div class="list">' + TUNE.map(function (t) {
      return '<button type="button" class="li' + (cur === t[0] ? ' on' : '') + '" onclick="HOME_V2.tunePick(\'' + t[0] + '\',' + (tom ? 1 : 0) + ')"><span class="e">' + t[1] + '</span><div class="tx"><div class="t1">' + E(t[2]) + (cur === t[0] ? ' ✓' : '') + '</div><div class="t2">' + E(t[3]) + '</div></div></button>';
    }).join('') + '</div>' + (cur ? '<button type="button" class="btn g" onclick="HOME_V2.tunePick(\'\',' + (tom ? 1 : 0) + ')">고른 것 지우기 — 자비스가 어제 기록에서 고름</button>' : '');
  }
  function tuneSheet() {
    sheet('<h1>✏️ 오늘 다듬을 한 가지</h1><div class="sub">하나만 고르세요 — 「지금 할 일」 맨 위에 같이 적혀요 · 이 기기에 남아요</div>' + tuneRows(0));
  }
  function eveHtml(L) {
    var sub = T(function () { return g.hmNightSub(); }, '');
    var done = L ? ((L.all || 0) - ((L.list || []).length)) : 0;
    return '<button type="button" class="eve" onclick="HOME_V2.night()"><div class="tile">🌙</div><div class="tx"><div class="t1">오늘 돌아보기</div><div class="t2">' +
      E(strip(sub)) + ' · 끝낸 분 ' + done + '</div></div><span class="ar">›</span></button>';
  }
  /* ☰ 다른 메뉴 — 열 수 있는 것만 */
  function can(id) { return T(function () { return (typeof g.osTabAllowed !== 'function') || g.osTabAllowed(id); }, true); }
  /* 🗂 판 X531 — 사장님 말씀 「그 다음거 진행해 · 서랍에서는 숨기지마」(2026-11-24) · 단순화 순서 ④ 나머지(TA · 교육 · 고지 각 하나로).
     이 화면의 「다른 메뉴」 를 <b>시안 9차 PLACE · moreMenus 묶음</b>(쓰는 때 · 목적별)으로 세웁니다 —
       TA 대본 · 문자 · 화법서 · 거절 연습은 💬 화법 한 갈래, 교육 · 아카데미 · 신입 TA 연습은 📚 공부 한 갈래,
       고지 · 인수(알릴의무 · 인수 가능 여부)는 영업 한 바퀴 「청약」 칸 한 자리.
     ★ 표는 시안 PLACE 를 node 로 그대로 옮긴 것(손으로 안 적음) · 이름 · 그림은 메뉴 표(TABS) 한 곳에서.
     ★ 메뉴 표 · ☰ 서랍 · 화면은 안 건드림(서랍은 예전 묶음 그대로) · 표에 없는 화면(새로 생긴 것)은 <b>예전 묶음 이름 그대로</b> 맨 아래에 — 잃는 화면 없음.
     ★ AI 일곱은 판 X530 의 자비스 묶음(aiItems) 그대로. */
  /* 💬 판 X863 — 상담 도구 묶음 넷(cs_deck · cs_say · cs_ai · cs_calc)은 묶인 도구가 선 갈래 맨 앞에 — 누르면 고르는 판 */
  var PLACE_G = {
    st_ta: ['ref_hidden'],
    st_ap: ['fact_find', 'cs_deck', 'fp_deck', 'kijun', 'sangdam', 'utphoto', 'cs_needs'],
    st_an: ['an_hub', 'frmake', 'bapd', 'interpret'],   /* 판 X787 — 보장분석은 컨설팅 자료 한 곳 + 그 안의 🧠 두뇌 · 📄 요약 · 💬 카톡(bapd) */
    st_pc: ['cs_calc', 'finance', 'compare', 'calc'],
    st_cs: ['ref_underwrite', 'med_disclosure', 'cs_gso'],   /* 판 X854 — 보험사 전산은 🔎 찾아보기 한 칸으로(아래 find) */
    st_cm: ['cc_hub', 'pdel', 'claims', 'keep4', 'med_silbi', 'endorse', 'contracts', 'car_fault', 'med_checkup'],
    prod: ['insight', 'mikki_talk', 'mikki', 'biz_news'],
    talk: ['talkbook', 'cs_say', 'silson5', 'ta_script', 'ta_say', 'saybook', 'fp_talk', 'rej_gym'],
    study: ['sinip', 'manual', 'apexmaster', 'bohum', 'academy', 'ta_train', 'jiin_grow', 'mycoach', 'bcd_lec', 'academy_notion', 'growboard', 'dz_guide'],
    grow: ['content', 'news_live', 'blog', 'threads', 'insta', 'video', 'calendar', 'simui', 'mkt_hub', 'mkt_meta', 'mkt_volume', 'mkt_combine', 'mkt_landing', 'mkt_card', 'ext_reply', 'ext_thread', 'ext_naver'],
    cust: ['clients', 'c600', 'cust_hub', 'crm', 'rjnews', 'home', 'day_hub', 'ckboard', 'myperf', 'mytodo', 'mycal'],
    find: ['ref_find'],   /* 판 X854 — 질병코드 · 수술명 · 심평원 · 보험사 전산 넷이 한 칸 */
    money: ['biz_diag', 'biz_fund', 'biz_tax', 'biz_ins', 'biz_retire', 'biz_staff', 'inv_stock', 'inv_fund', 'inv_perf', 'inv_econ'],
    team: ['airep', 'org_hub', 'org', 'banner3w', 'awards_ppt', 'attend', 'audit', 'teamhub', 'daily', 'report', 'branch_coach', 'hq', 'emcenter', 'educal'],
    me: ['me', 'notice', 'sys_hub', 'settings', 'pricing', 'terms', 'ready', 'health', 'phone_app', 'voice'],
    ai: ['assistant', 'voiceasst', 'brain', 'cs_ai', 'cs_assist', 'ins_asst', 'apexmap', 'helpme']
  };
  var PLACE_T = [['st', '🛠 영업 한 바퀴 도구'], ['prod', '🧭 상품전략'], ['talk', '💬 화법'], ['study', '📚 공부'], ['grow', '📣 알리기'], ['cust', '👥 고객'],
    ['find', '🔎 찾아보기'], ['money', '🏢 법인 · 투자'], ['team', '👥 팀 관리'], ['me', '🙋 나 · 설정']];
  var STG_T = { st_ta: '첫 전화', st_ap: '첫 만남', st_an: '보장분석', st_pc: '제안', st_cs: '청약', st_cm: '관리' };
  function menuGroups() {
    var by = {}, seen = {}, G = [];
    (T(function () { return g.TABS; }, []) || []).forEach(function (gr) { (gr.items || []).forEach(function (it) { if (it && it.id && !by[it.id]) by[it.id] = { it: it, gt: gr.group || '' }; }); });
    /* 판 X787 — 걷은 칸(TAB_MOVED · app/ba-pd.js)은 「다른 메뉴」 어디에도 안 세운다(사장님 말씀 「다른 보장분석도구는 필요없어」) */
    var gone = function (id) { return !!T(function () { return g.TAB_MOVED && g.TAB_MOVED[id]; }, false); };
    var take = function (id) { var x = by[id]; if (!x || seen[id] || !can(id) || gone(id) || AI_IDS.indexOf(id) >= 0) return null; seen[id] = 1; return x.it; };
    PLACE_T.forEach(function (p) {
      var items = [];
      if (p[0] === 'st') ['st_ta', 'st_ap', 'st_an', 'st_pc', 'st_cs', 'st_cm'].forEach(function (k) { PLACE_G[k].forEach(function (id) { var it = take(id); if (it) items.push({ it: it, sub: STG_T[k] }); }); });
      else PLACE_G[p[0]].forEach(function (id) { var it = take(id); if (it) items.push({ it: it }); });
      if (items.length) G.push({ t: p[1], items: items });
    });
    var AIG = aiItems().filter(function (it) { if (seen[it.id]) return false; seen[it.id] = 1; return true; });
    if (AIG.length) G.push({ t: '🤖 자비스로 합친 AI', items: AIG.map(function (it) { return { it: it }; }) });
    /* 표에 없는 화면 — 예전 묶음 이름 그대로 */
    var rest = {}, rk = [];
    Object.keys(by).forEach(function (id) { var x = by[id]; if (seen[id] || !can(id) || gone(id)) return; seen[id] = 1; if (!rest[x.gt]) { rest[x.gt] = []; rk.push(x.gt); } rest[x.gt].push({ it: x.it }); });
    rk.forEach(function (t) { G.push({ t: t, items: rest[t] }); });
    return G;
  }
  function menuHtml() {
    var G = menuGroups();
    var n = G.reduce(function (a, gr) { return a + gr.items.length; }, 0);
    var h = '<button type="button" class="mm" onclick="HOME_V2.menu()"><span>☰ 다른 메뉴 펼쳐 보기</span><small>' + n + '개</small><span class="ar" style="transform:rotate(' + (MOPEN ? 90 : 0) + 'deg)">›</span></button>';
    if (!MOPEN) return h;
    h += '<div class="mmb"><button type="button" class="mmg' + (OLD ? ' on' : '') + '" onclick="HOME_V2.old()"><b>📋 예전 오늘 칸 ' + (OLD ? '접기' : '아래에 펼치기') + '</b><small>아침 미션 · 30일 약속 · 상담현황 …</small><span class="ar">›</span></button>';
    G.forEach(function (gr, gi) {
      var o = !!MG[gi];
      h += '<button type="button" class="mmg' + (o ? ' on' : '') + '" onclick="HOME_V2.mg(' + gi + ')"><b>' + E(gr.t) + '</b><small>' + gr.items.length + '</small><span class="ar">›</span></button>';
      if (o) h += '<div class="list" style="margin:0 0 8px">' + gr.items.map(function (x) {
        var it = x.it;
        return '<button type="button" class="li" onclick="go(\'' + Q(it.id) + '\')"><span class="e">' + E(it.icon || '•') + '</span><div class="tx"><div class="t1">' + E(it.title || it.id) + '</div>' + (x.sub ? '<div class="t2">' + E(x.sub) + '</div>' : '') + '</div><span class="ar">›</span></button>';
      }).join('') + '</div>';
    });
    return h + '</div>';
  }

  /* 🗂 <b>접힌 줄</b> — 판 X658 · 사장님 말씀 (2026-12-01) 「쓸데 없는 칸을 최소화, 또는 안봐도 되는것들은 접어줘」 → 12차 시안.
     ★ 늘 펴 둠 = 인사 · 🎯 미션(지금 이분) · 목표 한 줄 · 챙기는 중 한 줄 · 돌아보기 한 줄 · 다른 메뉴 한 줄(이미 한 줄짜리).
     ★ 접음 = 키가 큰 다섯 칸 — 👣 다섯 걸음 · 🧭 상품전략 · 📆 이번 주 · 🗺 오늘 어디로? · 📇 내 고객 한눈에(영업 한 바퀴).
       접힌 줄에도 <b>한 줄 요약</b>(수 · 오늘 동네)이 서서, 안 펴도 무엇이 있는지 압니다.
     ★ 지우는 것이 아니라 접는 것 — 칸 차례 · 칸 안 모양은 그대로이고 겉에 문 하나만 둡니다(그래서 칸 안 점검자가 그대로 봅니다).
     ★ 편 것은 이 기기에 남습니다(apex_hv2_open · 서버 안 감). 처음엔 다 접힘.
     ★ 판 X676 — 사장님 말씀 (2026-12-02) 「우선은 다 펼쳐놔줘」. 이제 <b>처음엔 다 펴짐</b> — 이 기기에 남기는 것은
       거꾸로 <b>접은 줄</b>입니다(apex_hv2_shut · 서버 안 감). 예전 「편 줄」 표(apex_hv2_open)는 안 읽습니다 —
       읽으면 예전에 안 편 줄이 다시 접힌 채로 서서 「다 펼쳐 놔」 가 안 됩니다 (1번). 접기 문은 그대로라 필요하면 접습니다. */
  /* 📂 판 X819 — 사장님 말씀 (2026-12-11) 「3개는 펼치기 버튼을 제대로 만든뒤」 → 이제 <b>처음엔 접힘</b>.
     이 기기에 남기는 것은 다시 <b>편 줄</b>(apex_hv2_open3 · 서버 안 감). 예전 두 표(apex_hv2_open · apex_hv2_shut)는 안 읽습니다 —
     읽으면 「다 펴 놔」 시절 값 때문에 처음부터 펴진 채로 섭니다 (1번). */
  var FOLD_KEY = 'apex_hv2_open3';
  var FOLD_T = { steps: ['👣', '다섯 걸음'], insc: ['🧭', '이번 달 상품전략'], week: ['📆', '이번 주'], route: ['🗺', '오늘 어디로?'], road: ['📇', '내 고객 한눈에'], plan: ['📅', '오늘 일정 · 동선'] };
  function foldOpen() { return T(function () { return JSON.parse(g.localStorage.getItem(FOLD_KEY) || '{}') || {}; }, {}) || {}; }
  function foldSet(k, v) { var o = foldOpen(); if (v) o[k] = 1; else delete o[k]; try { g.localStorage.setItem(FOLD_KEY, JSON.stringify(o)); } catch (e) {} }
  function foldBtn(on) { return on ? '접기 ▴' : '펼치기 ▾'; }
  function foldSum(k) {
    if (k === 'steps') {
      return WAY.map(function (w) { var v = T(function () { return g[w[2]](); }, null); return w[1] + ' ' + (v == null ? '—' : v); }).join(' · ') + ' · 알리기 ' + (promoDone() ? '1/1' : '0/1');
    }
    if (k === 'insc') {
      var tops = T(function () { return g.HM_DOOR_TOP.cats; }, null) || {}, ks = Object.keys(tops).filter(function (c) { return (tops[c] || []).length; });
      var p = ks.length ? tops[ks[0]][0] : null;
      return ks.length + '갈래' + (p && p.nm ? ' · ' + p.nm : '') + ' — 고객에게 꺼낼 한 줄';
    }
    if (k === 'week') {
      var it = WK_IT;   /* ⚡ 이번 주 칸이 방금 읽은 달력 그대로 — 한 번 그릴 때 달력을 또 훑지 않음(check-onestep) */
      var L = it ? (T(function () { return g.mcalDay(it, ymd(new Date())); }, []) || []).filter(function (z) { return z && z.k !== 'rt'; }) : [];
      var ap = L.filter(function (z) { return z.k === 'appt'; }).length;
      return L.length ? '오늘 ' + L.length + '건' + (ap ? ' · 약속 ' + ap : '') + ' — 날을 누르면 그날 일정' : '오늘은 일정이 없어요 — ＋ 일정 · 달력 크게';
    }
    if (k === 'route') {
      var D = routeData();
      if (D.kind === 'appt') return '약속 ' + D.A.length + '곳' + (D.near.length ? ' · 가는 김에 들를 분 ' + D.near.length + '명' : '') + (D.km != null ? ' · ' + kmTxt(D.km, D.real) : '');
      if (D.kind === 'rec') return (D.rg ? D.rg + ' ' : '') + D.near.length + '분 · 가까운 차례로 묶었어요' + (D.km != null ? ' · ' + kmTxt(D.km, D.real) : '');
      if (D.kind === 'any') return '동네 적힌 분이 없어요 · 만날 분 ' + D.near.length + '명';
      return '동네를 골라 하루를 묶어요';
    }
    if (k === 'plan') {   /* 🤖 판 X1007 — 이번 주 · 오늘 어디로? 두 줄을 한 줄로(목각 ① 「3번 → 1번」) — 요약도 두 칸 것을 그대로 이어 붙임 */
      var a1 = part(function () { return foldSum('week'); }), a2 = part(function () { return foldSum('route'); });
      return [a1.replace(/ — .*$/, ''), a2].filter(Boolean).join(' · ');
    }
    if (k === 'road') {
      var N = T(function () { return g.arStageN(who()); }, null);
      if (!N) return '';
      return ROAD.map(function (r) { var n = 0; r[1].forEach(function (s) { n += (N.c[s] || 0); }); return r[0] + ' ' + n; }).join(' · ');
    }
    return '';
  }
  function fold(k, inner) {
    if (!inner) return '';
    var FO = foldOpen(), on = !!FO[k] || (k === 'plan' && !!(FO.week || FO.route)), F = FOLD_T[k] || ['', k];   /* 안쪽 칸을 편 채면 겉도 펴 둠 */
    return '<div class="hv2-f' + (on ? ' on' : '') + '" data-f="' + k + '"><button type="button" class="hv2-fh" aria-expanded="' + on + '" onclick="HOME_V2.fold(\'' + k + '\')">' +
      '<span class="ic">' + F[0] + '</span><span class="tx"><b>' + E(F[1]) + '</b><small>' + E(part(function () { return foldSum(k); })) + '</small></span><span class="ar">' + foldBtn(on) + '</span></button>' +
      '<div class="hv2-fb">' + inner + '</div></div>';
  }
  function foldTo(k, v) {
    foldSet(k, v);
    var e = g.document && g.document.querySelector && g.document.querySelector('#hv2 [data-f="' + k + '"]');
    if (!e) return;
    if (v) e.classList.add('on'); else e.classList.remove('on');
    var b = e.querySelector('.hv2-fh'); if (b) { b.setAttribute('aria-expanded', v ? 'true' : 'false'); var a = b.querySelector('.ar'); if (a) a.textContent = foldBtn(v); }
    T(function () { return bal(); }, 0);
  }
  /* 🗺 <b>어느 동네로 가세요?</b> — 판 X658 · 사장님 말씀 (2026-12-01) 「지역 동선은, 지역을 선택하게끔 만들고, 그 지역을 선택하면
     추천 5명을 띄워보는건 어때? 동선까지해서」.
     ★ 새 엔진 없음 — 추천 동선(recRoute)이 이미 세던 동네 묶음(같은 동네를 하나로 · 좌표 · 단계 차례 · 가까운 차례)에
       <b>고른 동네(RT_PICK)</b> 하나를 받게 하고, 들를 분을 다섯으로.
     ★ 동네 단추 = 지금 보고 있는 분의 배정 DB 에 실제로 있는 동네 · 사람 수(지어낸 동네 없음) · 여덟까지.
     ★ 오늘 약속이 있으면 맨 앞 「📅 약속 동선」 — 누르면 예전처럼 약속 동선으로 돌아옴.
     ★ 고른 동네는 이 화면이 떠 있는 동안만(저장 안 함 — 내일은 다시 오늘 약속 · 오늘 볼 분 기준). */
  function rtChips(inSheet) {
    var RR = recRoute(), R = RR.rgs || [];
    var hasA = (T(function () { return g.hmRtAppts(); }, []) || []).length;
    if (!R.length || (R.length < 2 && !hasA)) return '';
    var cur = RT_PICK || (hasA ? '' : RR.k);
    var b = function (k, t) { return '<button type="button" class="' + (cur === k ? 'on' : '') + '" onclick="HOME_V2.rtPick(\'' + Q(k) + '\',' + (inSheet ? 1 : 0) + ')">' + E(t) + '</button>'; };
    return '<div class="rtpk"><div class="rtpk-q">어느 동네로 가세요? <small>내 고객이 있는 동네 · 사람 수</small></div><div class="rtpk-r">' +
      (hasA ? b('', '📅 약속 동선') : '') + R.map(function (r) { return b(r.k, r.k + ' ' + r.n); }).join('') + '</div></div>';
  }
  /* 🗺 판 X1107 — 동네를 누르면 <b>그 명단으로 데려갑니다.</b>
     재어 보니 명단은 나오고 있었는데 <b>화면 밖</b>에 섬습니다 — 폰에서 첫 줄이 y1110,
     창은 1100 이었고 PC 도 y1056 로 바닥에 걸쳌습니다. 누른 자리에서는 아무 일도 안 일어나 보였습니다.
     ★ 비켜 세우는 키(떠 있는 말풍선)는 jvbFit 한 곳에서 재고, 여기는 그것을 읽는 CSS 변수만 타고 갑니다 (5번). */
  /* 🗺 진짜 굴러가는 칸을 찾는다 — 창이 아니라 안쪽 칸이 굴러가는 화면이 있습니다. */
  function rtScOf(e) {
    var n = e && e.parentNode;
    while (n && n.nodeType === 1) {
      var oy = '';
      try { oy = g.getComputedStyle(n).overflowY || ''; } catch (x) { oy = ''; }
      if (/(auto|scroll|overlay)/.test(oy) && n.scrollHeight > n.clientHeight + 4) return n;
      n = n.parentNode;
    }
    return null;
  }
  function rtSee() {
    /* ★ scrollIntoView 에 맡기지 않고 <b>직접 재서</b> 옮깁니다.
       scroll-margin 은 그리기 전의 값으로 계산되어, 글꼴이 늦게 바뀜거나 말풍선이
       한 줄 더 접히면 그만큼 어꺋나고, 그때 다시 덮였습니다(CI 에서 두 줄).
       그래서 <b>그때그때 말풍선의 진짜 자리를 재서</b> 세 번 맞춥니다 (8번). */
    var tr = 0;
    var go = function () {
      var L = null;
      try { L = g.document.querySelector('.hv2 .list.rt5'); } catch (e) { L = null; }
      if (!L || !L.getBoundingClientRect) return;
      if (!tr) { try { L.scrollIntoView({ block: 'end', inline: 'nearest' }); } catch (e0) { try { L.scrollIntoView(false); } catch (e1) {} } }
      T(function () { jvbFit(); return 0; }, 0);   /* 말풍선이 늦게 떠면 비울 자리도 그때 다시 재니다 (5번) */
      var vh = g.innerHeight || (g.document.documentElement && g.document.documentElement.clientHeight) || 800;
      var fl = vh, jv = el('hv2Jvb');
      if (jv && jv.offsetHeight) { var jr = jv.getBoundingClientRect(); if (jr.top > 40 && jr.top < fl) fl = jr.top; }
      var r = L.getBoundingClientRect(), d = 0;
      if (r.bottom > fl - 10) d = r.bottom - (fl - 10);
      else if (r.top < 8) d = r.top - 8;
      /* 위로 너무 밀어 머리가 잘리지 않게 */
      if (d > 0 && r.top - d < 8) d = Math.max(0, r.top - 8);
      if (Math.abs(d) > 2) {
        var sc = rtScOf(L);
        if (sc) sc.scrollTop += d;
        else { try { g.scrollBy(0, d); } catch (e2) { try { g.scrollTo(0, (g.pageYOffset || 0) + d); } catch (e3) {} } }
      }
      tr++; if (tr < 4) g.setTimeout(go, tr === 1 ? 240 : 420);
    };
    if (typeof g.requestAnimationFrame === 'function') g.requestAnimationFrame(function () { g.setTimeout(go, 60); });
    else g.setTimeout(go, 80);
  }
  /* 🗺 펼친 「오늘 어디로?」 안에 다섯 분을 바로 — 그림의 번호와 같은 차례 · 누르면 그분 고객 창(시트를 안 열어도 됨) */
  function rtList() {
    var D = routeData();
    if (D.kind !== 'rec' || !D.near.length) return '';
    /* 💬 판 X1106 — 사장님 말씀 (2026-12-21) 「오늘에서, 이번주 스케줄 / 지역동선 추천
       잘 되어 있는거, <b>어떻게 활용할지 계획짜서</b> 해주고」.
       동네를 고르면 그 동네 분들이 서는데, 그다음이 없었습니다 — 누르면 창만 열렸습니다.
       가는 길에 <b>미리 한 통</b> 보내는 것이 동선의 일입니다 — 줄마다 💬 를 둡니다.
       ★ 그 💬 는 카드의 「보낼 말 고르기」 와 <b>같은 한 곳</b>(HOME_V2.pick)으로 갑니다 (5번).
       ★ 단추 안에 단추를 넣지 않습니다 — 줄을 .li-w 로 감싸고 나란히 둡니다(HTML 이 깨집니다). */
    return '<div class="list rt5">' + D.near.slice(0, 5).map(function (n, i) {
      return '<div class="li-w"><button type="button" class="li" onclick="HOME_V2.crm(\'' + Q(n.id) + '\',\'\')"><div class="tile no">' + (i + 1) + '</div><div class="tx"><div class="t1">' + E(nameOf({ t: n.nm }) + '님') + '</div><div class="t2">' + E(n.why) + '</div></div><span class="ar">›</span></button>' +
        '<button type="button" class="qpick li-m" title="보낼 말 고르기" onclick="HOME_V2.pick(\'\',\'' + Q(n.id) + '\')">💬</button></div>';
    }).join('') +
      /* 🗺 판 X1113 — 명단에서 바로 <b>따라가기로</b>. 이름을 한 분씩 누르는 것만 있었습니다. */
      '<button type="button" class="rt-go' + (RT_F ? ' on' : '') + '" onclick="HOME_V2.rtGo()">' +
        (RT_F ? '✕ 동네로 좁힌 것 풀기' : '▶ 이 동네 분들만 차례로 <i>' + D.near.slice(0, 5).length + '분</i>') + '</button>' +
      '</div>';
  }
  /* ══ 📋 <b>단계 칸을 누르면 그 단계 분들 한 판</b> (판 X825) ══
     사장님 말씀 (2026-12-11) 「단계별 누르면, 팝업으로 띄우고 여기에 해당되는 고객들 정리해서 띄어줘야지 완료되신분들」.
     여태 칸을 누르면 「지금 이분」 만 그 단계로 좁혀져 <b>한 분씩</b> 넘겨 봐야 했고, 오늘 끝낸 분은 아예 안 보였습니다.
     ★ 사람을 새로 고르지 않습니다 (5번) — 남은 분 = stmRows(오늘 목록에서 가르기) · 밀린 분 = stmOff · 빈칸 = stmGap ·
       <b>오늘 마친 분</b> = hmSteps 의 같은 줄 가운데 ✅ 끝낸 분(hmIsDone · hmQdone — hmLeft 가 「마침」 으로 세는 그 자).
     ★ 이름을 누르면 그분 고객 창(nmGo → HOME_V2.crm · 넓은 화면이면 오른쪽 칸 자리). 「지금 이분에서 차례로」 는 예전 좁히기(HOME_V2.stm) 그대로.
     ★ 저장 없음 · 서버 안 부름. */
  function stmDone(m) {
    var S = T(function () { return g.hmSteps(); }, []) || [], out = [];
    S.forEach(function (x) {
      if (!x || x.k !== 'db' || m.st.indexOf(String(x.tk || '')) < 0) return;
      if (!T(function () { return g.HM_ACT[x.k].ba; }, false)) return;
      if (T(function () { return g.hmIsDone(x.key) || g.hmQdone(x.key); }, false)) out.push(x);
    });
    return out;
  }
  /* 🧭 판 X1002 — 사장님 말씀 (2026-12-17) 「머지되면 오늘 화면에도 연결흐름 만들어줘」: 단계 칸을 누르면 그분들 위에
     <b>그 단계에서 여는 메뉴 셋</b>(①②③ — 도구 「상담 흐름」 의 그 칸 앞 셋) + 「도구에서 흐름 전체 보기」.
     칸과 메뉴는 TOOLS_GUIDE.col 한 곳에서 받습니다 — 여기서 다시 고르지 않습니다(5번). 못 받으면 안 섬. */
  function stmFlowHtml(m) {
    var c = m && m.fl ? T(function () { return g.TOOLS_GUIDE.col(m.fl); }, null) : null;
    if (!c || !c.items || !c.items.length) return '';
    return '<div class="spl sfl"><div class="lb">🧭 ' + E(c.label) + ' — 이 단계에서 여는 메뉴</div><div class="sfl-r">' +
      c.items.slice(0, 3).map(function (it, k) {
        return '<button type="button" onclick="HOME_V2.close();go(\'' + Q(it.id) + '\')"><span class="k">' + (k + 1) + '</span><span class="e">' + it.icon + '</span><span class="n">' + E(it.title) + '</span></button>';
      }).join('') + '</div>' +
      '<button type="button" class="sfl-all" onclick="HOME_V2.close();tgFocus(\'' + Q(m.fl) + '\')">🧭 도구에서 흐름 전체 보기 · 이 칸 메뉴 ' + c.items.length + '개 <i>›</i></button></div>';
  }
  function stmPopHtml(k) {
    var m = stmOf(k); if (!m) return '';
    var L = T(function () { return g.hmLeft(); }, { list: [] }) || { list: [] };
    var left = lightOrd(T(function () { return stmRows(m, L); }, []) || []), done = T(function () { return stmDone(m); }, []) || [];
    var off = T(function () { return stmOff(m, L); }, []) || [], gp = T(function () { return stmGap(m.k); }, []) || [];
    var row = function (x, ok) {
      var s = strip(x.s || '');
      return '<button type="button" class="spr' + (ok ? ' ok' : '') + '" onclick="HOME_V2.close();' + nmGo(x) + '"><b>' + (ok ? '✅ ' : '') + E(nameOf(x)) + '님</b>' +
        (s ? '<small>' + E(s) + '</small>' : '') + '<i>›</i></button>';
    };
    /* 📌 판 X1103 — 맨 위는 <b>총 현재현황</b>(지금 이 단계에 계신 분 전체), 그 밑이 오늘입니다.
       사장님 말씀 「총 현재현황 / 이번달현황 그냥 분리해」 — 셋을 <b>또렷이 갈라</b> 적습니다 (0-1번). */
    var AD = T(function () { return actData(); }, null);
    var bk = (AD && AD.now && AD.now[m.k]) ? AD.now[m.k] : null;
    var monN = !AD ? null : T(function () { return m.k === 'ta' ? AD.taN : m.k === 'ap' ? AD.ap.length : m.k === 'pc' ? AD.pc.length : m.k === 'pdel' ? AD.pdel.length : m.k === 'cs' ? AD.cs.length : null; }, null);
    var h = '<h1>' + m.e + ' ' + E(m.t) + (bk ? ' — 지금 ' + bk.length + '명' : ' — 오늘 ' + (left.length + done.length + off.length) + '분') + '</h1>' +
      '<div class="sub">' + m.aim + '</div>' +
      '<div class="spn"><span><b>' + left.length + '</b>남은 분</span><span class="ok"><b>' + done.length + '</b>마친 분</span>' +
      (m.all ? '<span class="late"><b>' + off.length + '</b>밀린 분</span>' : '') + (gp.length ? '<span class="gp"><b>' + gp.length + '</b>정보 빈칸</span>' : '') + '</div>';
    h += T(function () { return stmFlowHtml(m); }, '');   /* 🧭 판 X1002 — 이 단계에서 여는 메뉴 · 흐름 전체로 */
    /* 📌 총 현재현황 — 지금 이 단계에 계신 분 전체 (배정 줄 그대로 · 새로 세지 않음) */
    if (bk) {
      var SB = 60;
      h += '<div class="spl"><div class="lb">📌 지금 이 단계에 계신 분 — 모두 ' + bk.length + '명' +
        (monN != null ? ' <span class="mo">· 📊 ' + E((AD.ym ? (+AD.ym.slice(5)) + '월' : '이번 달')) + ' ' + monN + '건</span>' : '') + '</div>' +
        (bk.length ? bk.slice(0, SB).map(function (r) {
          return '<button type="button" class="spr" onclick="HOME_V2.close();HOME_V2.crm(\'' + Q(r.id) + '\',\'\')"><b>' + E(nameOf({ t: r.name || '' })) + '님</b>' +
            '<small>' + E([r.stage || '', r.region || '', r.appt ? '약속 있음' : ''].filter(Boolean).join(' · ') || '단계만 적혀 있어요') + '</small><i>›</i></button>';
        }).join('') : '<div class="spe">지금 이 단계에 계신 분이 없어요</div>') +
        (bk.length > SB ? '<div class="mo">외 ' + (bk.length - SB) + '명 — DB 통합 CRM 에서 다 봐요</div>' : '') + '</div>';
      if (monN != null) h += '<button type="button" class="btn g" onclick="HOME_V2.close();HOME_V2.act(\'' + m.k + '\')">📊 ' + E((AD.ym ? (+AD.ym.slice(5)) + '월' : '이번 달')) + ' 한 일 ' + monN + '건 명단</button>';
    }
    /* 🗺📋 판 X1119 — 사장님 말씀 (2026-12-22) 「<b>지도와 단계별 활용</b>」.
       명단은 「홍길동님 미접촉 · <b>수지구</b>」 라고 동네를 <b>이미 적고 있었는데</b> 그것으로 묶을 길이
       없었습니다 — 「TA 3명 중 수지구 2분」 을 못 골랐습니다. 칩을 누르면 그 단계 · 그 동네만 섭니다.
       ★ 세는 줄은 <b>바로 아래 「오늘 남은 분」 그 줄</b>(left)입니다 — 「수지구 2」 를 눌렀는데 2분이
         아니면 그 수는 거짓말입니다 (1번). 배정 줄 전체(bk)로 세면 그렇게 갈립니다.
       ★ 동네가 둘 이상일 때만 세웁니다 — 하나뿐이면 고를 것이 없어 누를 데가 없는 단추가 됩니다. */
    var RG = T(function () { return rowRgs(left); }, []) || [];
    if (RG.length > 1) h += '<div class="spl srg"><div class="lb">🗺 이 단계 · 동네별 — 누르면 그 동네 분들만 차례로</div><div class="srg-r">' +
      RG.map(function (q) {
        return '<button type="button" class="srg-c' + (RG_F === q.rg && STM_F === m.k ? ' on' : '') + '" onclick="HOME_V2.stmRg(\'' + Q(m.k) + '\',\'' + Q(q.rg) + '\')">' +
          E(q.rg) + ' <i>' + q.n + '</i></button>';
      }).join('') + '</div>' +
      (RG.no ? '<div class="mo">동네가 안 적힌 분 ' + RG.no + '명 — 고객 창에서 채우면 동선에 묶입니다</div>' : '') + '</div>';
    h += '<div class="spl"><div class="lb">📞 오늘 남은 분 ' + left.length + '</div>' +
      (left.length ? left.map(function (x) { return row(x, 0); }).join('') : '<div class="spe">오늘 목록에서는 다 챙겼어요 👍</div>') + '</div>';
    h += '<div class="spl"><div class="lb">✅ 오늘 마친 분 ' + done.length + '</div>' +
      (done.length ? done.map(function (x) { return row(x, 1); }).join('') : '<div class="spe">아직 오늘 끝낸 분이 없어요</div>') + '</div>';
    if (off.length) h += T(function () { return stmOffHtml(m, off); }, '');
    if (gp.length) h += T(function () { return stmGapHtml(m, gp); }, '');
    if (m.near) h += T(function () { return stmNearHtml(stmSeen(L)); }, '');
    if (left.length) h += '<button type="button" class="btn p" onclick="HOME_V2.close();HOME_V2.stm(\'' + m.k + '\',1)">▶ 지금 이분에서 이분들만 차례로</button>';
    return h + '<button type="button" class="btn g" onclick="HOME_V2.close()">닫기</button>';
  }

  /* ══ 💬 <b>카톡 문구 고치기</b> (판 X825) ══
     사장님 말씀 (2026-12-11) 「카톡 내용도 수정할수 있도록 하고」.
     「지금 이분」 카드의 보낼 문구(TA 카톡 · 안부 카톡)를 그 자리에서 고칩니다.
     ★ 두 가지로 담습니다 — 「이분께만」(이 화면이 떠 있는 동안 · 그분 줄에만) · 「다음부터 이 문구로」(그 문구 갈래 k × 카톡/문자 · 내 설정).
     ★ 내 설정은 이 기기(localStorage) + 계정 한 줄(user_prefs · prefPut 'hv2_msg') — 폰 · 컴퓨터가 같음(판 X572 그 자리 · 새 표 없음).
     ★ 원래 문구는 안 지웁니다 — 「↺ 원래 문구」 로 언제든 돌아갑니다(6번). 복사 · 「복사하고 보냈어요」 · 💬 카톡처럼 보고 보내기가 모두 고친 글을 씁니다(msgText 한 곳 · 5번).
     ★ 고객 이름은 문구에 원래 안 들어갑니다(「고객님」) — 담는 글에 실명을 새로 넣지 않습니다(3번). */
  var MSG_LS = 'apex_hv2_msg1', MSG_ONE = {}, MSG_ED = '', MSG_DR = '';
  function msgTpl() {
    var o = PREF.more.hv2_msg;
    if (!o || typeof o !== 'object') { try { o = JSON.parse(g.localStorage.getItem(MSG_LS) || '{}'); } catch (e) { o = {}; } }
    return (o && typeof o === 'object') ? o : {};
  }
  function msgTplSet(o) {
    try { g.localStorage.setItem(MSG_LS, JSON.stringify(o)); } catch (e) {}
    prefPut('hv2_msg', o);
  }
  function msgOrig(k, x, ch) { return k ? String(T(function () { return g.HM_TAMSG.text(k, x, ch || CH); }, '') || '') : ''; }
  function msgEdHtml(key, k, x) {
    var dr = MSG_DR, mine = !!msgTpl()[k + '|' + CH];
    return '<div class="qmsg med"><div class="lb">✏️ 문구 고치기 · ' + (CH === 'sms' ? '문자' : '카톡') + '</div>' +
      '<textarea class="medt" id="hv2MsgEd" oninput="HOME_V2.msgDr(this.value)">' + E(dr) + '</textarea>' +
      '<div class="medb"><button type="button" class="p" onclick="HOME_V2.msgSave(\'' + Q(key) + '\',\'' + Q(k) + '\',1)">이분께만</button>' +
      '<button type="button" class="p" onclick="HOME_V2.msgSave(\'' + Q(key) + '\',\'' + Q(k) + '\',2)">다음부터 이 문구로</button>' +
      (mine ? '<button type="button" onclick="HOME_V2.msgSave(\'' + Q(key) + '\',\'' + Q(k) + '\',0)">↺ 원래 문구</button>' : '') +
      '<button type="button" onclick="HOME_V2.msgEd(\'\',\'\')">취소</button></div>' +
      '<div class="medn">「다음부터」 는 이 갈래 문구(' + E(msgTitle(k) || k) + ')를 모든 분께 이 글로 · 폰 · 컴퓨터 같이</div></div>';
  }

  /* ══ ✏️ <b>오늘 꾸미기</b> — 칸 순서 · 왼쪽/오른쪽 · 숨기기 (판 X825) ══
     사장님 말씀 (2026-12-11) 「오늘을 내 마음대로 위치와 자료를 구성하고 수정할수 있도록 만들면 어떄?」 → 「응 그렇게 만들어줘」.
     ★ 칸 표는 여기 한 곳(LAY_C) · 그리는 함수는 그대로(misHtml · monHtml · fold …) — 차례만 바꿔 끼웁니다 (5번).
     ★ 🎯 오늘의 미션(📊 영업활동 네 칸이 그 안)은 숨길 수 없습니다 — 사장님 말씀 「영업활동 네칸은 빼지마」.
     ★ 판 X819 에 걷은 셋(👣 다섯 걸음 · 📇 내 고객 한눈에 · ☰ 다른 메뉴)은 「숨긴 칸」 으로 — 원하면 다시 켬.
     ★ 안 고친 분은 지금 화면 그대로(LAY_DEF) — 점검들이 보는 차례도 그대로.
     ★ 담는 곳 = 이 기기 + 계정 한 줄(user_prefs · prefPut 'hv2_lay') — 폰 · 컴퓨터 같음. 고쳤으면 bal() 이 칸을 안 옮김(내가 둔 자리 그대로). */
  var LAY_LS = 'apex_hv2_lay1';
  var LAY_C = {
    mis: ['🎯', '오늘의 미션 · 📊 영업활동', 1], mon: ['📅', '이번 달 목표'], jv: ['🛰', '자비스가 챙기는 중'],
    insc: ['🧭', '이번 달 상품전략'], plan: ['📅', '오늘 일정 · 동선'],
    steps: ['👣', '다섯 걸음'], road: ['📇', '내 고객 한눈에'], menu: ['☰', '다른 메뉴']
  };
  /* 🤖 판 X1007 — 🛰 챙기는 중(jv)은 맨 위 「어제 돌아보기」 카드 안으로 · 📆 이번 주 + 🗺 오늘 어디로? = 📅 오늘 일정 · 동선(plan) 한 칸.
     예전에 고쳐 둔 차례(week · route)는 그 자리에 plan 하나로 읽음(layNorm) — 고친 분 차례가 안 흐트러짐 */
  var LAY_DEF = { L: ['mis'], R: ['plan'], off: ['mon', 'insc', 'steps', 'road', 'menu'] };   /* 🗜 판 X1063 C·E — 목표 카드 · 상품전략 펼치기는 숨긴 칸으로(오늘 꾸미기 「＋ 보이기」 로 다시 섬) */
  var LAY_OLD = { week: 'plan', route: 'plan', jv: '' };
  function layNorm(o) {
    var seen = {}, out = { L: [], R: [], off: [] };
    ['L', 'R', 'off'].forEach(function (c) {
      ((o && o[c] && o[c].push) ? o[c] : []).forEach(function (k) { if (k in LAY_OLD) k = LAY_OLD[k]; if (LAY_C[k] && !seen[k]) { seen[k] = 1; out[c].push(k); } });
    });
    ['L', 'R', 'off'].forEach(function (c) { LAY_DEF[c].forEach(function (k) { if (!seen[k]) { seen[k] = 1; out[c].push(k); } }); });
    var i = out.off.indexOf('mis'); if (i >= 0) { out.off.splice(i, 1); out.L.unshift('mis'); }   /* 🔒 미션은 늘 보임 */
    return out;
  }
  function layRaw() {
    var o = PREF.more.hv2_lay;
    if (!o || typeof o !== 'object') { try { o = JSON.parse(g.localStorage.getItem(LAY_LS) || 'null'); } catch (e) { o = null; } }
    return (o && typeof o === 'object') ? o : null;
  }
  function layGet() { return layNorm(layRaw() || LAY_DEF); }
  function layMine() { var o = layRaw(); return !!o && JSON.stringify(layNorm(o)) !== JSON.stringify(layNorm(LAY_DEF)); }
  function laySet(o) {
    o = o ? layNorm(o) : null;
    try { if (o) g.localStorage.setItem(LAY_LS, JSON.stringify(o)); else g.localStorage.removeItem(LAY_LS); } catch (e) {}
    prefPut('hv2_lay', o || '');
  }
  /* 칸 하나 — 그리는 함수는 예전 그대로 부르기만 */
  /* html() 안의 mb 와 같은 꼴(칸 상자 · data-mv) — html 밖에서도 쓰려고 */
  function layStm(x) { return x ? '<div class="hv2-stm">' + x + '</div>' : ''; }
  function layMb(x) { return x ? '<div class="hv2-b" data-mv="1">' + x + '</div>' : ''; }
  function layCard(k, L, sh) {
    if (k === 'mis') return part(function () { return misHtml(L); }) || railHtml(L);
    if (sh) return '';
    if (k === 'mon') return layMb(monHtml());
    if (k === 'insc') return fold('insc', inscHtml());
    /* 🗺 판 X1090 — 사장님 말씀 (2026-12-21) 「지역동선 해서, <b>지역별로 추천하는 고객들</b> 띄웠는데 그것도 지금 사라져있고」.
       판 X1058 이 📅 오늘 일정 · 동선(tlHtml)을 🎯 미션 카드에 세우며 이 칸을 <b>통째로</b> 껐는데, tlHtml 이 대신한 것은
       「오늘 일정」 뿐이고 <b>🗺 지역별 추천 고객</b>(rtChips · routeHtml · rtList)은 그 뒤로 <b>어디에도 안 섰습니다</b>.
       재어 보니 「오늘 꾸미기」 에는 R 칸에 그대로 켜져 있는데 화면에만 없었습니다 — 켠 칸이 안 서면 거짓말입니다 (1번).
       그래서 겹치는 「📆 이번 주 일정」 만 tlHtml 에 맡기고 <b>지역동선은 여기 그대로</b> 세웁니다 (5번 · 6번). */
    if (k === 'plan') {
      var rt = fold('route', part(function () { return rtChips(0); }) + part(routeHtml) + part(rtList));
      return TL_ON ? rt : fold('plan', fold('week', weekHtml()) + rt);
    }
    if (k === 'steps') return layMb(fold('steps', T(stepsHtml, '')));
    if (k === 'road') return fold('road', T(roadHtml, ''));
    if (k === 'menu') return T(menuHtml, '');
    return '';
  }
  function layCol(ks, L, sh) { return ks.map(function (k) { return layCard(k, L, sh); }).join(''); }
  function myRow(k, c, i, n) {
    var C = LAY_C[k], lock = !!C[2];
    var btn = (c !== 'off' ? '<button type="button" aria-label="위로" ' + (i ? '' : 'disabled ') + 'onclick="HOME_V2.myMv(\'' + k + '\',-1)">▲</button>' +
        '<button type="button" aria-label="아래로" ' + (i < n - 1 ? '' : 'disabled ') + 'onclick="HOME_V2.myMv(\'' + k + '\',1)">▼</button>' +
        '<button type="button" onclick="HOME_V2.myCol(\'' + k + '\')">' + (c === 'L' ? '오른쪽 →' : '← 왼쪽') + '</button>' : '') +
      (lock ? '' : '<button type="button" class="' + (c === 'off' ? 'on' : '') + '" onclick="HOME_V2.myOff(\'' + k + '\')">' + (c === 'off' ? '＋ 보이기' : '숨기기') + '</button>');
    /* 🗺 판 X1058 → X1090 — 📅 오늘 일정 · 동선 중 <b>「오늘 일정」 만</b> 🎯 미션 카드 안에 섰습니다.
       이 칸에는 🗺 지역동선 · 추천 고객이 그대로 서므로 <b>단추도 그대로</b> 세웁니다 — 예전엔 안 세워,
       눌러 숨길 길이 없었습니다 (6번). 무엇이 어디 서는지는 적어 드립니다 (1번). */
    if (k === 'plan' && TL_ON) return '<div class="myr' + (c === 'off' ? ' off' : '') + '"><span class="mic">🗺</span><span class="mnm">지역동선 · 추천 고객<small>📅 오늘 일정은 🎯 미션 카드 안</small></span>' + btn + '</div>';
    return '<div class="myr' + (c === 'off' ? ' off' : '') + '"><span class="mic">' + C[0] + '</span><span class="mnm">' + E(C[1]) + (lock ? '<small>🔒 늘 보임</small>' : '') + '</span>' + btn + '</div>';
  }
  function myHtml() {
    var o = layGet(), grp = function (c, t) {
      return '<div class="myg"><div class="myh">' + t + '</div>' + (o[c].length ? o[c].map(function (k, i) { return myRow(k, c, i, o[c].length); }).join('') : '<div class="mye">비어 있어요</div>') + '</div>';
    };
    return '<h1>✏️ 오늘 꾸미기</h1><div class="sub">칸 순서 · 왼쪽/오른쪽 · 숨기기 — 바로 바뀌어요 · 폰과 컴퓨터가 같이 (폰은 왼쪽 → 오른쪽 차례로 위에서 아래)</div>' +
      grp('L', '왼쪽 칸') + grp('R', '오른쪽 칸') + grp('off', '숨긴 칸') +
      (layMine() ? '<button type="button" class="btn g" onclick="HOME_V2.myReset()">↺ 처음대로</button>' : '') +
      '<button type="button" class="btn p" onclick="HOME_V2.close()">다 했어요</button>';
  }
  function myEdit(fn) { var o = layGet(); fn(o); laySet(o); paint(); sheet(myHtml()); }

  function html() {
    TL_ON = false;
    jvFresh();                                   /* ⚡ 이번 그리기는 처음부터 — jvData · misItems (7번) */
    T(function () { return g.hmStepsFresh(); }, 0);   /* ⚡ 오늘 할 일도 — 판 X600 (7번) */
    var L = T(function () { return g.hmLeft(); }, { list: [], all: 0 });
    /* 판 X592 — 인사까지는 위 한 줄(두 칸이 같은 높이에서 시작) · 왼쪽 = 🎯 미션 카드(영업활동 · 지금 이분) ·
       오른쪽 = 목표 · 다섯 걸음 · 챙기는 중(data-mv — 넓은 화면에선 bal() 이 높이를 보고 왼쪽으로 옮길 수 있음) → 🧭 상품전략 ~ 다른 메뉴.
       미션을 못 세우는 판이면 예전처럼 「지금 이분」 만. 폰은 위에서 아래로 같은 차례. */
    var mb = function (x) { return x ? '<div class="hv2-b" data-mv="1">' + x + '</div>' : ''; };
    /* 🗜 판 X597 — <b>짧게 보기를 이 화면이 알아듣습니다</b> (사장님 말씀 2026-11-28
       「조금 더 쉽게 … 50대가 봐도 할 수 있을 정도로」).
       ⚠ <b>재어 보니 짧게 보기가 이 화면에서 아무 일도 안 했습니다.</b> 눌러도
         높이가 2,708px 그대로인데, 화면은 「감춘 것: 📇 고객 띠 · 🌅 아침 미션 ·
         🚗 동선 · 📅 약속 · 📊 기록 · 📆 이번 주 …」 라고 <b>일곱을 감췄다고</b>
         적었습니다. 까닭은 그 옷이 <code>#hmTossHost</code>(옛 홈 틀) 밑만 감추는데
         이 화면은 <code>#hv2</code> 라 <b>한 규칙에도 안 걸린 것</b>입니다 (1번·6번).
       ★ <b>묻는 곳은 hmShortOn 하나</b>입니다 (5번) — 켜짐을 여기서 또 담지 않습니다.
       ★ <b>지우는 것이 아니라 접는 것</b>입니다 — 다시 누르면 그대로 돌아옵니다 (6번).
       ★ 남기는 것은 옛 약속 그대로 — <b>「지금 할 것」(🎯 미션 · 지금 이분)과
         다섯 걸음</b>, 그리고 사장님이 바로 앞 판에서 고치라 하신 <b>🛰 챙기는 중</b>.
       ★ <b>짓는 줄은 아래 한 줄 그대로</b>입니다 — 짧게 쓰는 줄을 따로 두었다가
         칸 차례가 섞였습니다(<code>whoHtml</code> 이 <code>stepsHtml</code> 뒤로 갔습니다).
         접는 자리에만 문(<code>sh ? '' : …</code>)을 세웁니다 — <b>차례는 한 곳</b>(5번).
       ★ 접힌 칸은 <b>부르지도 않습니다</b> — 동선처럼 길찾기를 묻는 칸이 있어서입니다 (7번). */
    var sh = shortOn(), LY = layGet();
    return topHtml() + T(function () { return g.fstHtml('home'); }, '') +   /* 👋 판 X948 — 첫 시작(index.html fst* · 내 고객이 한 분도 없다고 확실할 때만) */
      (sh ? '' : whoHtml()) + helloHtml(L) + jvbHtml() + (sh ? shortNote() : '') +   /* 🤖 판 X1137 — 인사 바로 밑(떠 있지 않음) */
      (sh ? layMb(part(jvHtml)) : (part(yrvHtml) || (yrvSeen() ? '' : layMb(part(jvHtml))))) +   /* 🗜 판 X1063 — 짧게 보기는 어제 돌아보기를 접고 🛰 챙기는 중만 */   /* 🤖 판 X1007 — 어제 돌아보기(자비스 · 맨 위) · 🧭 판 X1058 봤으면 인사 줄 「🤖 어제 ›」 단추 하나(챙기는 중도 그 안) */
      layStm(part(function () { return stmHtml(L); }) || part(stmGoalHtml)) +   /* 배정 줄을 못 읽은 판에도 🎯 목표 칩은 섬(목표를 잃지 않음) */   /* 📋 판 X1063 — 단계별 맨 위 · 600클럽 카드 바로 위(어제 돌아보기는 ✓ 봤어요 누르면 접혀 인사 줄 단추로 → 그때부터 단계별이 인사 바로 밑) */
      '<div class="hv2-g"><div class="hv2-c">' + layCol(LY.L, L, sh) +   /* ✏️ 판 X825 — 칸 차례는 오늘 꾸미기(layGet) · 안 고쳤으면 아래 옛 차례 그대로 */
      /* ☀ 판 X1150 · 2026-12-24 모아 붙이며 — <b>단계별·600클럽 아래로 내렸습니다.</b>
         인사 바로 밑에 두었더니 단계별 위 칸이 <b>여섯</b>이 되어 사장님 규칙 셋이 한꺼번에
         깨졌습니다 — check-todaytop(단계별 위엔 다섯까지 · 판 X1113) · check-jvbflow(단계별
         다섯 수가 폰 첫 화면에 · 판 X1137) · check-easy(짧게 보기를 되돌리면 말풍선이 제자리).
         ★ <b>접기만 해서는 칸 수가 그대로</b>라 안 됩니다. 내리면 셋 다 맞고, 카드는 한 번
         스크롤하면 서기 때문에 「작은거 부터 터치」 는 그대로입니다.
         ★ 단계별과 600클럽 <b>사이</b>에는 못 둡니다 — 그 틈이 60px 안이어야 합니다
           (check-todaytop [1]). 그래서 왼쪽 칸 끝에 둡니다. */
      T(function () { return g.TSTEP ? g.TSTEP.html() : ''; }, '') +   /* ☀ 판 X1150 — 오늘의 한 걸음(today-step.js · 한 줄 · 받은 한마디 · 업적 사다리 · 지점장 팀 한마디) */
      /* ✂ 판 X819 — 사장님 말씀 (2026-12-11) 「4번은 … 뺄후보 3개 빼고, 3개는 펼치기 버튼을 제대로 만든뒤」.
       뺀 셋 = 👣 다섯 걸음(📊 영업활동 · 600클럽과 겹침) · 📇 내 고객 한눈에(고객관리 명단과 겹침) · ☰ 다른 메뉴(🧰 도구 한 곳과 겹침).
       함수(stepsHtml · roadHtml · menuHtml)는 그대로 둡니다 — 부르지만 않습니다(다른 화면 · 점검이 읽음). 📊 영업활동 네 칸은 미션 카드 안 그대로.
       남은 셋(🧭 상품전략 · 📆 이번 주 · 🗺 오늘 어디로?)은 <b>처음엔 접힘</b> + 오른쪽 「펼치기 ▾」 단추(fold). */
      '</div><div class="hv2-c">' + layCol(LY.R, L, sh) +
      (sh ? '' : (MIS_ALL === null ? eveHtml(L) : '') + '<button type="button" class="hv2-my" onclick="HOME_V2.my()">✏️ 오늘 꾸미기 <small>칸 순서 · 왼쪽/오른쪽 · 숨기기</small></button>') + '</div></div>' +
      '';   /* 🤖 판 X1137 — 말풍선은 위(인사 밑)로 옮겼습니다 · 판 X1004 — 떠 있는 바(dockHtml · 🧭 상품전략 · 💬 화법 · 📚 공부)는 거둠: 아래 🧰 도구 · 🌱 배움 탭과 같은 곳(목각 ②). 함수 · 시트는 그대로(HOME_V2.dock) */
    /* ⚠ 판 X511 — 맨 아래 「새 오늘 화면 (시험) · 시안 9차 디자인 · …」 설명 줄을 거뒀습니다
         (시안에 없음 · 토스 원칙 ③ 화면에 설명 문장 금지). 예전 화면으로 가는 길은 맨 위 「↩ 예전 화면」 단추 하나. */
  }
  /* 늘 떠 있는 세 칸 — 시안 .dock (🧭 상품전략 · 💬 화법 · 📚 공부). 가는 곳은 앱 메뉴 그대로:
     상품전략기(insight) · 미끼상품&접촉전략(mikki_talk · 대본) · 성장 과정(edu). 열 수 없는 칸은 안 세웁니다.
     ⚠ 오른쪽 아래 🎙·? 단추를 가리지 않게 오른쪽을 비워 둡니다. */
  /* 사장님 말씀 (2026-11-20) 「화법에는 재무설계 실전화법서 등이며, 보험마스터아카데미도 있어」 —
     칸 하나가 화면 하나로 가지 않고 <b>그 갈래 화면을 다 모은 판</b>을 엽니다(시안 openProd 처럼 아래에서 올라옴).
     ① 먼저 세울 것(손으로 고른 차례) ② 그 밖에 메뉴 표(TABS)에서 이름이 그 갈래인 것 — 새 화면이 생겨도 저절로 들어옵니다.
     열 수 없는 화면은 안 세웁니다. 이름·그림은 메뉴 표 그대로(여기 안 적음 · 5번). */
  var DOCK = {
    prod:  { e: '🧭', t: '상품전략', h: '이번 달 무엇을 들고 갈지', ids: ['insight', 'mikki_talk', 'mikki'], re: /상품전략|미끼|보험사 전산|상품 비교|보험료비교/ },
    talk:  { e: '💬', t: '화법', h: '전화 · 만남 · 거절 · 재무설계에서 할 말', ids: ['talkbook', 'mikki_talk', 'fp_talk', 'ta_script', 'ta_say', 'rej_gym'], re: /화법|대본|거절|스크립트|멘트|상담자료/ },
    study: { e: '📚', t: '공부', h: '배우고 익히는 곳', ids: ['bohum', 'sinip', 'academy', 'ta_train', 'bcd_lec', 'jiin_grow', 'educal', 'growboard'], re: /아카데미|교육|강의|공부|성장|교재|시험|사전/ }
  };
  function dockItems(k) {
    var D = DOCK[k], out = [], seen = {}, it;
    var add = function (it) { if (it && it.id && !seen[it.id] && can(it.id)) { seen[it.id] = 1; out.push(it); } };
    var of = function (id) { return T(function () { return g.navItemOf(id); }, null); };
    D.ids.forEach(function (id) { add(of(id)); });
    (T(function () { return g.TABS; }, []) || []).forEach(function (gr) { (gr.items || []).forEach(function (x) { if (D.re.test(String(x.title || ''))) add(x); }); });
    return out;
  }
  /* 그 갈래 화면 목록(판 X513 까지 아래 칸을 누르면 뜨던 것) — 시트 맨 아래 「모든 화면」 과 dockAll */
  function dockRows(L) {
    var desc = function (id) { return strip(T(function () { var m = g.TAB_META[id]; return m && (m.desc || m.d || m.s); }, '') || ''); };
    return '<div class="list">' + L.map(function (it) {
      var d = desc(it.id);
      return '<button type="button" class="li" onclick="HOME_V2.close();go(\'' + Q(it.id) + '\')"><span class="e">' + E(it.icon || '•') + '</span><div class="tx"><div class="t1">' + E(it.title || it.id) + '</div>' +
        (d ? '<div class="t2">' + E(d) + '</div>' : '') + '</div><span class="ar">›</span></button>';
    }).join('') + '</div>';
  }
  function dockAll(k) {
    var D = DOCK[k]; if (!D) return;
    var L = dockItems(k);
    sheet('<h1>' + D.e + ' ' + E(D.t) + '</h1><div class="sub">' + E(D.h) + ' · ' + L.length + '곳</div><div style="margin-top:12px">' + dockRows(L) + '</div>');
  }
  function allBtn(k, n) { return n ? '<button type="button" class="btn g" onclick="HOME_V2.dockAll(\'' + k + '\')">' + DOCK[k].e + ' ' + DOCK[k].t + ' 모든 화면 ' + n + '곳 ›</button>' : ''; }

  /* 💬 화법 시트 (시안 9차 openTalk · 판 X514) — 단계 칩 → 그대로 말할 문장 · 복사 → 전체 대본.
     ★ 글은 라이브 원본에서 읽기만 — 첫 전화 · 부재 = APEX_STAGE.script(TA 대본 첫 마디 · SAY),
       거절 = APEX_STAGE.objList(TA 스크립트 거절 28가지), 만남 · 제안 · 청약 = 그 단계 할 일(aim · way · q) + TA_MSG 카톡,
       관리 = APEX_STAGE.pdel(증권 전달 차례). 시안의 예시 문장은 쓰지 않습니다(지어낸 말 없음).
     ★ 이름은 넣지 않고 「고객님」 — 오늘 화면엔 고른 고객이 없습니다(TA 대본과 같은 약속). */
  /* 판 X950 — 만남 · 보장분석 = AP · 제안 · 청약 = PC 한 칸(APEX_STAGE NEW_MEANING 이 합침) */
  var TALK_TAB = [['ta', '📞 첫 전화'], ['miss', '📵 부재'], ['rej', '🙅 거절'], ['ap', '🤝 만남·보장분석'], ['pc', '✍️ 제안·청약'], ['cm', '💌 관리']];
  var TALK_ST = { ta: 'TA', miss: '부재', ap: 'AP', pc: 'PC', cm: '계약완료' };
  var TALK_KK = { miss: ['miss'], ap: ['eve', 'go', 'thanks', 'report', 'later'], pc: ['signed'] };
  var TALKK = 'ta', REJ_ALL = 0, STUDY_ALL = 0, TXT = [];
  function sayBox(t, q2, tip) {
    if (!t) return '';
    var i = TXT.push(String(t)) - 1;
    return '<div class="say">' + (q2 ? '<div class="q">' + E(q2) + '</div>' : '') + E(t) +
      (tip ? '<div class="tp">' + E(strip(tip)) + '</div>' : '') + '<button type="button" class="cp" onclick="HOME_V2.talkCp(' + i + ')">📋 복사</button></div>';
  }
  function kakaoOf(k) {
    var f = { c: '고객', me: T(function () { return g.OS.profile.name; }, '') || '', area: T(function () { return g.HM_TAMSG.area(); }, '') || '' };
    return String(T(function () { return g.TA_MSG.textFor(k, f, 'kakao'); }, '') || '');
  }
  function talkSheet() {
    var A = T(function () { return g.APEX_STAGE; }, null);
    TXT = [];
    /* 📖 판 X643 — 맨 위에 「화법 한 권」(첫 연락 → 소개 · 니즈환기 · 질문 · 거절 · 심화 · 연습을 한 권에). 열 수 없으면 안 섬 */
    var tbBtn = can('talkbook') ? '<button type="button" class="btn p" style="margin-top:10px" onclick="HOME_V2.close();go(\'talkbook\')">📖 화법 한 권 펴기 — 첫 연락부터 소개까지 · 심화 · 연습</button>' : '';
    var h = '<h1>💬 화법</h1><div class="sub">단계를 고르면 그대로 말할 문장이 나와요</div>' + tbBtn +
      '<div class="tseg">' + TALK_TAB.map(function (x) { return '<button type="button" class="' + (TALKK === x[0] ? 'on' : '') + '" onclick="HOME_V2.talk(\'' + x[0] + '\')">' + x[1] + '</button>'; }).join('') + '</div>';
    var st = TALK_ST[TALKK], M = st && A ? T(function () { return A.of(st); }, null) : null;
    if (M && TALKK !== 'miss') {
      h += '<div class="hint"><b>' + E(strip(A.aimText(st))) + '</b> — ' + E(strip(A.wayText(st))) + '</div>';
      if (M.note) h += '<div class="hint" style="color:var(--warn);background:var(--warn-l)">' + E(strip(M.note)) + '</div>';
    }
    if (TALKK === 'ta' || TALKK === 'miss') {
      var S = A ? T(function () { return A.script(st); }, null) : null;
      if (S) h += '<h2>' + E(TALKK === 'ta' ? '첫 마디 — ' + (S.t || '') : S.t || '') + '</h2>' + sayBox(S.say, '', S.tip);
    }
    if (TALKK === 'rej') {
      var O = A ? (T(function () { return A.objList(); }, []) || []) : [], n = REJ_ALL ? O.length : 6;
      h += '<h2>이 말이 나오면 <small>' + O.length + '가지 · TA 스크립트 거절 처리</small></h2>' +
        O.slice(0, n).map(function (o) { return sayBox(strip(o.one || o.text || ''), '「' + strip(o.title || '') + '」', o.tone); }).join('') +
        (O.length > n ? '<button type="button" class="btn g" onclick="HOME_V2.talkMore()">나머지 ' + (O.length - n) + '가지 더 보기</button>' : '');
    }
    if (M && M.q && M.q.length && TALKK !== 'miss') h += '<h2>이 자리에서 가릴 것</h2><div class="say">' + M.q.map(function (x) { return '· ' + E(strip(x)); }).join('<br>') + '</div>';
    if (TALKK === 'cm') {
      var P = A ? (T(function () { return A.pdel; }, []) || []) : [];
      if (P.length) h += '<h2>증권 전할 때 — 말하는 차례</h2>' + P.map(function (p) { return sayBox(p.say, (p.n ? p.n + '. ' : '') + strip(p.t || ''), p.no); }).join('');
    }
    (TALK_KK[TALKK] || []).forEach(function (k) {
      var t = kakaoOf(k); if (t) h += '<h2>💬 카톡 — ' + E(msgTitle(k) || k) + '</h2>' + sayBox(t);
    });
    var L = dockItems('talk');
    h += '<h2>전체 대본 · 화법서</h2>' + dockRows(L.slice(0, 5)) + allBtn('talk', L.length > 5 ? L.length : 0);
    sheet(h);
  }

  /* 🧭 상품전략 시트 (시안 9차 openProd · 판 X514) — 이번 달 상황별 1위 상품 → 오늘 볼 분 중 맞는 분 → 그 상황 구실.
     ★ 상품 = HM_DOOR_TOP(상품전략기와 같은 순위) · 구실 = MK_TALK hook · 맞는 분 = 오늘 할 일(hmSteps) 중 HM_DOOR.pick 이 그 상황을 고른 분.
       오늘 화면 「상품전략」 줄과 같은 자(doorOf)라 숫자가 같습니다. 새로 세는 것 없음. */
  function prodSheet() {
    var tops = T(function () { return g.HM_DOOR_TOP.cats; }, null) || {}, CATS = T(function () { return g.MK_TALK.CATS; }, {}) || {};
    var by = {}, S = T(function () { return g.hmSteps(); }, []) || [];
    S.forEach(function (x) { var D = doorOf(x); if (D.cat) (by[D.cat] = by[D.cat] || []).push(x); });
    var ks = Object.keys(tops).filter(function (k) { return (tops[k] || []).length && CATS[k]; });
    ks.sort(function (a, b) { return ((by[b] || []).length - (by[a] || []).length); });
    var mo = T(function () { return (+g.HM_DOOR_TOP.month.slice(5)) + '월'; }, '이번 달');
    var h = '<h1>🧭 ' + E(mo) + ' 상품전략</h1><div class="sub">이번 달 상품을 내 고객에게 맞춰, 연락할 구실로 바꿔 드려요</div>';
    if (!ks.length) h += '<div class="say">이번 달 상품이 아직 안 들어왔어요 — 상품전략기에서 소식지를 넣으면 여기 서요</div>';
    ks.forEach(function (k) {
      var C = CATS[k], P = tops[k][0] || {}, L = by[k] || [];
      h += '<div class="pcard"><div class="ph"><b>' + E(C.label || k) + '</b><span>' + (L.length ? '오늘 볼 분 ' + L.length + '명' : '') + '</span></div>' +
        (C.hook ? '<div class="hk">「' + E(strip(C.hook)) + '」</div>' : '') +
        '<div class="p1">이번 달 1위 · ' + E([P.co, P.nm].filter(Boolean).join(' · ')) + '</div>' +
        L.slice(0, 3).map(function (x) {
          return '<button type="button" class="mini" onclick="' + nmGo(x) + '"><span class="av">' + E(String(nameOf(x)).replace(/^\s*\[[^\]]*\]\s*/, '').charAt(0) || '·') + '</span><span class="tx"><b>' + E(nameOf(x)) + '님</b><small>' + E(strip(T(function () { return g.hmWhy(x); }, '') || x.s || '')) + '</small></span><span class="go">이분 ›</span></button>';
        }).join('') +
        '<button type="button" class="door" onclick="HOME_V2.close();hmDoorGo(\'' + Q(k) + '\',\'\')">🎣 이 구실로 문 열기 ›</button></div>';
    });
    var L2 = dockItems('prod').filter(function (it) { return it.id !== 'insight'; });
    h += '<button type="button" class="btn p" onclick="HOME_V2.close();hmDoorGo(\'\',\'\')">상품전략기 전체 열기</button>' +
      (L2.length ? '<h2>연락 거리 · 비교</h2>' + dockRows(L2.slice(0, 4)) + allBtn('prod', L2.length > 4 ? L2.length + 1 : 0) : '');
    sheet(h);
  }

  /* 🧭 상황 하나 (시안 9차 openInsK · 판 X529) — 오늘 「상품전략」 칸에서 상황을 누르면 앱 안 시트 먼저:
     구실(MK_TALK hook) → 이번 달 상품 순위(HM_DOOR_TOP — 상품전략기와 같은 순위) → 이 이야기로 연락할 오늘 볼 분(doorOf — 위 시트와 같은 자) → 맨 아래에서 상품전략기 「🎣 문 열기」.
     시안은 「내 고객」 전부를 세지만 라이브는 오늘 볼 분(hmSteps)만 압니다 — 그렇게 적습니다. */
  function insKSheet(k) {
    var tops = T(function () { return g.HM_DOOR_TOP.cats; }, null) || {}, C = T(function () { return g.MK_TALK.CATS[k]; }, null), P = tops[k] || [];
    if (!C || !P.length) { try { g.hmDoorGo(k, ''); } catch (e) {} return; }
    var L = (T(function () { return g.hmSteps(); }, []) || []).filter(function (x) { return doorOf(x).cat === k; });
    var h = '<div class="who2">이번 달 상품전략</div><h1>🧭 ' + E(C.label || k) + '</h1>' +
      (C.hook ? '<div class="say">「' + E(strip(C.hook)) + '」</div>' : '') +
      '<div class="rprod">' + P.map(function (p, i) { return (i + 1) + '. ' + E([p.co, p.nm].filter(Boolean).join(' · ')); }).join('<br>') + '<small>설계사용 · 소식지 기준 · 상품전략기와 같은 순위</small></div>' +
      '<h2>이 이야기로 연락할 오늘 볼 분 <small>' + L.length + '명</small></h2>' +
      (L.length ? '<div class="pcard">' + L.map(function (x) {
        return '<button type="button" class="mini" onclick="' + nmGo(x) + '"><span class="av">' + E(String(nameOf(x)).replace(/^\s*\[[^\]]*\]\s*/, '').charAt(0) || '·') + '</span><span class="tx"><b>' + E(nameOf(x)) + '님</b><small>' + E(strip(T(function () { return g.hmWhy(x); }, '') || x.s || '')) + '</small></span><span class="ar">›</span></button>';
      }).join('') + '</div>' : '<div class="sub">오늘 볼 분 가운데 이 상황인 분은 없어요</div>') +
      '<button type="button" class="btn p" onclick="HOME_V2.close();hmDoorGo(\'' + Q(k) + '\',\'\')">상품전략기 「🎣 문 열기」 로 이어 보기</button>';
    sheet(h);
  }

  /* 📚 공부 시트 (시안 9차 openStudy · 판 X514) — 오늘의 공부 하나 → 내 길 → 과정.
     ★ 판 X888 — 「오늘의 공부」 = app/apex-grow.js 의 grNow() 그대로 (판 X939 — 내 길 = 🎓 정착 4주 교과서 대표 칸) — 정착 4주 교과서의 다음 과제,
       그것을 마치면 📈 변액 과정의 다음 걸음. 진도는 그 화면이 남긴 요약을 읽기만(이 시트는 세지 않음 · 5번).
       성장 화면이 없는 판이면 이 칸만 빠집니다. */
  function studyNow() { return T(function () { return g.grNow(); }, null); }
  function studySheet() {
    var N = studyNow(), h = '<h1>📚 공부</h1><div class="sub">오늘 하나만 하면 돼요</div>';
    if (N) {
      h += '<div class="scard"><div class="k">오늘의 공부 · ' + E(N.done ? '다 걸었어요 🎉' : (N.e + ' ' + N.t)) + '</div><div class="n">' + E(N.n || '') + '</div>' +
        (N.d ? '<div class="d">' + E(strip(N.d)) + '</div>' : '') +
        (N.open ? '<button type="button" class="btn p" onclick="HOME_V2.close();' + E(N.open) + '">' + (N.done ? '다시 보기' : '시작하기') + '</button>' : '') + '</div>';
    }
    if (N && can('sinip')) h += '<h2>내 길</h2><div class="list"><button type="button" class="li" onclick="HOME_V2.close();go(\'sinip\')"><span class="e">🎓</span><div class="tx"><div class="t1">정착 4주 교과서 → 변액 과정</div>' +
      '<div class="t2">' + E(N.done ? '두 길을 다 걸었어요' : ((N.i + 1) + '번째 길 · ' + N.t)) + '</div></div><span class="ar">›</span></button></div>';
    var L = dockItems('study').filter(function (it) { return it.id !== 'sinip'; }), n = STUDY_ALL ? L.length : 5;
    if (L.length) h += '<h2>과정 <small>' + L.length + '개</small></h2>' + dockRows(L.slice(0, n)) +
      (L.length > 5 ? '<button type="button" class="btn g" onclick="HOME_V2.studyMore()">' + (STUDY_ALL ? '접기' : '더 보기 ' + (L.length - 5) + '개') + '</button>' : '');
    sheet(h);
  }
  /* 💬 자비스 말풍선 (판 X564 · 사장님 말씀 2026-11-25 「추천 메뉴와 자비스는 어디있어 자비스가 알아서 말풍선을 띄워서 추천할수 있게 해줘」).
     아래 세 칸 위 왼쪽에 🤖 + 말풍선 하나 — <b>지금 보고 있는 카드</b>가 바뀌면(옆으로 넘기면) 말도 그 분 것으로 바뀝니다.
     ① 그 분께 맞는 도구가 있으면 — 「○○님 · 「결혼 준비」 — 「8가지 통장 진단」 부터 열어 볼까요?」 → 「열기」 = 그 화면(go)
        고르는 자는 카드 🧰 와 같은 toolsOf(맨 앞 하나 = 사장님이 정한 차례의 첫째) — 새로 고르지 않음.
     ② 없으면 오늘의 미션 중 안 끝낸 첫 칸 — 「오늘 미션 n / 5 — 다음은 「…」」 → 「보기」 = 그 미션 시트
     ③ 다 끝났으면 「오늘 미션 완료 🎉」 (단추 없음)
     ★ 오른쪽 🎙 · ? 단추와 아래 탭은 안 가림(오른쪽 70px 비움 · 아래 세 칸 위) · ✕ 로 닫으면 이 화면을 다시 열 때까지 안 뜸(저장 없음 · 기억은 이 창 안에서만).
     ★ 🤖 를 누르면 자비스 시트(HOME_V2.ai) — 인사 줄 🤖 와 같은 곳. */
  var JVB = { off: false, i: 0, sec: 'card', watch: false };
  /* 💬 판 X584 — 사장님 말씀 「말풍선 크기가 너무 큰데, 텍스트에 맞춰서 해야 될 것들을 칸 별로 따라다니면서 알려 줄 수 있는지」.
     ★ 크기는 글만큼(.jvb-b flex 0 1 auto · 최대 300px) · 빈 자리는 누름을 막지 않음.
     ★ 화면을 내리면 지금 보는 칸(미션 · 고객 카드 · 동선 · 챙기는 중)에 맞춰 말이 바뀜 — 고르는 자는 있던 것(misState · routeData · jvData · toolsOf).
       고객 카드를 보고 있을 때는 예전 그대로 그 분 추천 도구. */
  var JVB_SEC = [['mis', '.hv2 .mis'], ['card', '#hv2Rail'], ['route', '.hv2 .rtc'], ['jv', '.hv2 .jv']];
  /* 🗜 판 X1063 B — 풍선이 미션 말을 하던 jvbMis 는 뺌(☀️ 지금 할 일 nowHtml 한 곳이 말함 · 5번) */
  function jvbSecData(k) {
    if (k === 'mis') return null;   /* 🗜 판 X1063 B — 미션 칸 앞에선 ☀️ 지금 할 일이 바로 그 말 · 풍선은 이분 말로 */
    if (k === 'route') {
      var D = routeData();
      if (D.kind === 'appt') return { t: '오늘 약속 ' + D.A.length + '곳' + (D.near.length ? ' · 가는 김에 들를 분 ' + D.near.length + '명' : '') + ' — 그림을 누르면 크게 봐요', go: 'HOME_V2.route()', lab: '동선' };
      if (D.kind === 'rec') return { t: '약속 없는 날 — ' + (D.rg ? D.rg + ' ' : '') + '들를 분 ' + D.near.length + '명을 묶어 뒀어요', go: 'HOME_V2.route()', lab: '동선' };
      return null;
    }
    if (k === 'jv') {
      /* ⚠ 판 X599 — 여기가 <b>화면을 내릴 때마다</b> jvData 를 통째로 다시 돌렸습니다
         (달력까지 매번 · 7번). 그리고 미션으로 간 줄까지 세어 <b>카드와 다른 수</b>를
         말하게 됐습니다 — 한 화면이 같은 물음에 두 답을 하면 안 됩니다 (1번·5번).
         이제 카드와 <b>같은 자(jvOnce · jvLeft)</b>를 봅니다. */
      var n = jvLeft(jvOnce()).length;
      return n ? { t: '챙길 자리 ' + n + '곳 남았어요 — 하나씩 열어 ✓ 완료', go: 'HOME_V2.jv()', lab: '보기' } : { t: '오늘 챙길 자리를 다 마쳤어요 👏', go: '', lab: '' };
    }
    return null;
  }
  function jvbSec() {
    if (JVB.off || !g.document || !g.document.querySelector) return;
    var H = g.innerHeight || 800, best = 'card', bd = 1e9;
    JVB_SEC.forEach(function (p) {
      var e = g.document.querySelector(p[1]); if (!e || !e.getBoundingClientRect) return;
      var r = e.getBoundingClientRect(); if (r.bottom < 60 || r.top > H - 140) return;
      var c = Math.abs((r.top + r.bottom) / 2 - H * 0.42); if (c < bd) { bd = c; best = p[0]; }
    });
    if (best === JVB.sec) return; JVB.sec = best; jvbRe();
  }
  function jvbWatch() {
    if (JVB.watch || typeof g.addEventListener !== 'function') return; JVB.watch = true;
    var t = 0; g.addEventListener('scroll', function () { if (t) return; t = setTimeout(function () { t = 0; jvbSec(); }, 150); }, true);
  }
  /* 🤖 판 X1107 — 떠 있는 말풍선이 밑의 글을 덮지 않게, 그 키만큼 아래를 비웁니다.
     사장님 말씀 (2026-12-21) 「눌러서 명단이 안나와서 너무 답답해. 그리고 지도도 그렇고」 —
     명단은 나오고 있었는데 폰에서 말풍선이 그 위에 떠 <b>두 줄을 통째로 덮고</b> 있었습니다.
     ★ 말풍선은 안 지웁니다 — 사장님이 「절대 안사라지게 고정값으로」 하셨습니다(판 X823). 글이 비켜 섭니다.
     ★ 키를 아는 곳은 여기 하나 — CSS 는 var(--jvb-h) 만 읽습니다 (5번). */
  function jvbFit() {
    /* 🤖 판 X1137 — 말풍선이 더는 떠 있지 않으므로 <b>비워 둘 자리가 없습니다</b>.
       예전에는 맨 아래를 말풍선 키만큼 비웠는데(--jvb-h), 이제 흐름 안에 서므로
       그만큼 비우면 아무것도 없는 빈 바닥이 생깁니다. 0 으로 둡니다.
       ★ 변수는 <b>그대로 둡니다</b> — CSS 세 자리가 읽습니다 (5번). */
    var r = el('hv2'); if (!r || !r.style || !r.style.setProperty) return;
    r.style.setProperty('--jvb-h', '0px');
  }
  function jvbRe() {
    var b = el('hv2Jvb'); if (!b) return;
    var h = jvbHtml(), t = g.document.createElement('div'); t.innerHTML = h;
    if (t.firstChild) b.parentNode.replaceChild(t.firstChild, b); else b.parentNode.removeChild(b);
    T(function () { jvbFit(); return 0; }, 0);
  }
  /* ⚠ 판 X676 — 자비스 알람: 고객 정보가 비어 자비스가 못 챙기는 분이 있으면 말풍선이 <b>먼저</b> 알립니다.
     「정리하기」 를 누르면 시트 맨 위 정리 칸으로 가고, 그 뒤로는 말풍선이 예전 말(지금 칸 따라)로 돌아갑니다(이 화면 동안 · 저장 안 함). */
  function jvbGap() {
    if (JVB.gapSeen) return null;
    var Gp = jvGaps();
    if (Gp.st === 'err') return { t: '⚠ 고객 정보를 못 읽었어요 — 그래서 오늘 챙길 분을 못 모았어요', go: 'HOME_V2.jvGap()', lab: '확인' };
    /* 🤖 판 X1007 — 정보 빈칸은 맨 위 「어제 돌아보기」 카드의 🛰 챙기는 중 줄 한 곳에만(목각 ① 「4번 → 1번」).
       말풍선은 칸을 따라 한 줄만 — 같은 경고를 떠 있는 풍선이 또 덮지 않게. 못 읽은 것(err)만은 그대로 알림 (1번) */
    return null;
  }
  function jvbData(i) {
    var ga = T(jvbGap, null); if (ga) return ga;
    var d = JVB.sec !== 'card' ? T(function () { return jvbSecData(JVB.sec); }, null) : null; if (d) return d;
    var L = (T(function () { return g.hmLeft(); }, { list: [] }) || { list: [] }).list || [], x = L[i] || L[0];
    if (x) {
      var R = toolsOf(x), a = R && R.A && R.A[0];
      if (a) return { t: nameOf(x) + '님' + (R.why ? ' · ' + R.why : '') + ' — 「' + strip(a.t) + '」 부터 열어 볼까요?', go: 'go(\'' + Q(a.tab) + '\')', lab: '열기' };
    }
    /* 🗜 판 X1063 B — 미션 말(jvbMis)은 ☀️ 지금 할 일 한 줄이 이미 함 · 떠 있는 풍선이 같은 말을 또 하지 않음(말할 게 없으면 안 뜸) */
    return null;
  }
  function jvbHtml() {
    if (JVB.off) return '';
    /* 🤖 판 X1090 — <b>따라가는 중에는 말풍선을 안 띄웁니다.</b> 말풍선은 「지금 무엇을 할까요」 를
       말하는 자인데, 따라가기 칸이 바로 위에서 「M / N장 · 누구님 — 무엇」 을 이미 말합니다 —
       한 화면이 같은 물음에 두 답입니다 (0-1 · 5번). 재어 보니 자리까지 겹쳐, 노트북에서는
       「✅ 했어요」 를, 폰에서는 「지금 이분」 카드 이름줄을 <b>덮고</b> 있었습니다.
       ★ 「그냥 볼게요」 로 따라가기를 끄면 <b>바로 다시 뜹니다</b> — 끄는 것이 아닙니다 (6번). */
    if (hfwOn()) return '';
    var d = T(function () { return jvbData(JVB.i); }, null); if (!d) return '';
    return '<div class="jvb" id="hv2Jvb"><button type="button" class="jvb-a" onclick="HOME_V2.ai()" aria-label="자비스">🤖</button>' +
      '<div class="jvb-b"><small>자비스</small><span>' + E(d.t) + '</span>' + (d.go ? '<button type="button" class="jvb-go" onclick="' + d.go + '">' + E(d.lab) + ' ›</button>' : '') + '</div>' +
      '<button type="button" class="jvb-x" onclick="HOME_V2.jvbOff()" aria-label="말풍선 닫기">✕</button></div>';
  }
  function jvbAt(i) {
    if (JVB.off || JVB.i === i) return; JVB.i = i; JVB.sec = 'card';
    jvbRe();
  }
  function dockHtml() {
    var K = ['prod', 'talk', 'study'].filter(function (k) { return dockItems(k).length; });
    if (!K.length) return '';
    return '<div class="dock" style="grid-template-columns:repeat(' + K.length + ',1fr)">' + K.map(function (k) {
      return '<button type="button" onclick="HOME_V2.dock(\'' + k + '\')"><span class="e">' + DOCK[k].e + '</span>' + DOCK[k].t + '</button>';
    }).join('') + '</div>';
  }

  /* 📍 <b>오늘 동선 거리</b> — 사장님 말씀 (2026-11-20) 「동선거리는 재지않고 있다면 해결해야지」.
     ★ 자리(좌표)는 지역 동선(apex-route.js)이 서버 dbs 에 적어 둔 그것 — 약속 장소(next_appt_lat/lng)가
       있으면 그것, 없으면 주소(lat/lng). 홈의 AR.db 에는 좌표 칸이 없어 <b>오늘 약속인 분만</b> 한 번 읽습니다.
     ★ 거리는 지역 동선과 <b>같은 자</b> — 카카오 길찾기로 재 둔 구간(이 기기 apexRouteKmV1)이 있으면 그것,
       없는 구간은 그 화면이 쓰는 서버 길찾기(/.netlify/functions/route-km)에 한 번 묻고 같은 곳에 적습니다.
       길찾기를 못 쓰면 지역 동선과 같은 어림(직선 × 1.35)이고 화면에 「(어림)」 이라고 적습니다 (1번).
     ★ 좌표가 없는 곳은 지어내지 않고 「주소 모르는 곳 N」 으로 적습니다. 약속이 시간 차례로 둘 이상일 때만 잽니다. */
  var GEO = {}, GEO_ASKED = {}, GEO_OFF = false, RK_ASKED = {}, RK_OFF = false;
  function rkKey(a, b) { return [a.lat, a.lng, b.lat, b.lng].map(function (v) { return (+v).toFixed(4); }).join(','); }
  function rkCache() { try { return JSON.parse(g.localStorage.getItem('apexRouteKmV1') || '{}') || {}; } catch (e) { return {}; } }
  function hav(a, b) {
    var R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r;
    var x = Math.sin(dLa / 2) * Math.sin(dLa / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }
  function ptOf(d) {
    if (!d) return null;
    if (d.next_appt_lat && d.next_appt_lng) return { lat: +d.next_appt_lat, lng: +d.next_appt_lng };
    if (d.lat && d.lng) return { lat: +d.lat, lng: +d.lng };
    return null;
  }
  function geoLoad(ids) {
    var need = ids.filter(function (id) { return !GEO_ASKED[id]; });
    if (GEO_OFF || !need.length) return;
    need.forEach(function (id) { GEO_ASKED[id] = 1; });
    var sb = T(function () { return g.osClient(); }, null);
    if (!sb) return;
    /* 한 번에 80분씩 — 주소 줄이 너무 길어지지 않게 (판 X510 · 추천 동선이 한 분의 배정 DB 를 다 봄) */
    for (var c = 0; c < need.length; c += 80) (function (part) {
      try {
        sb.from('dbs').select('id,lat,lng,next_appt_lat,next_appt_lng,next_appt_place').in('id', part).then(function (r) {
          if (r && r.error) { GEO_OFF = true; return; }       /* 좌표 칸이 없는 서버(migration_46 전) — 조용히 물러남 */
          ((r && r.data) || []).forEach(function (d) { GEO[d.id] = d; });
          paint();
        }, function () { GEO_OFF = true; });
      } catch (e) { GEO_OFF = true; }
    })(need.slice(c, c + 80));
  }
  function rkAsk(pairs) {
    var key = pairs.map(function (p) { return rkKey(p.a, p.b); }).join('|');
    if (RK_OFF || RK_ASKED[key] || typeof g.fetch !== 'function') return;
    RK_ASKED[key] = 1;
    g.fetch('/.netlify/functions/route-km', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ legs: pairs.map(function (p) { return { ox: p.a.lng, oy: p.a.lat, dx: p.b.lng, dy: p.b.lat }; }) }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) { RK_OFF = true; return; }
        var C = rkCache();
        (j.legs || []).forEach(function (v, i) { if (v && v.km != null) C[rkKey(pairs[i].a, pairs[i].b)] = { km: v.km, min: v.min }; });
        try { g.localStorage.setItem('apexRouteKmV1', JSON.stringify(C)); } catch (e) {}
        paint();
      }).catch(function () { RK_OFF = true; });
  }
  function route() {
    var A = T(function () { return g.hmRtAppts(); }, []) || [];
    var out = { n: A.length, miss: 0, km: null, real: false };
    if (!A.length) return out;
    geoLoad(A.map(function (a) { return a.id; }));
    var P = [];
    A.forEach(function (a) { var p = ptOf(GEO[a.id]); if (p) P.push(p); else if (GEO[a.id] || GEO_OFF) out.miss++; });
    if (P.length < 2) return out;
    var L = legs(P); out.km = L.km; out.real = L.real;
    return out;
  }
  /* 차례대로 놓인 점들의 거리 — 길찾기로 재 둔 구간은 그 값, 아니면 어림(직선 × 1.35) + 길찾기에 묻기 */
  function legs(P) {
    var C = rkCache(), km = 0, real = true, ask = [];
    for (var i = 1; i < P.length; i++) {
      var w = C[rkKey(P[i - 1], P[i])], st = hav(P[i - 1], P[i]);
      /* ⚠ 같은 건물·같은 주소(50m 안)는 길찾기가 답을 안 줍니다(라이브에서 null 로 옴) — 0km 로 치고 안 묻습니다.
           안 그러면 그 한 구간 때문에 전체가 늘 「(어림)」 으로 남았습니다. */
      if (st < 0.05) continue;
      if (w && w.km != null) km += +w.km;
      else { km += st * 1.35; real = false; ask.push({ a: P[i - 1], b: P[i] }); }
    }
    if (ask.length) rkAsk(ask);
    return { km: km, real: real };
  }

  /* 📍 <b>약속이 없는 날의 추천 동선</b> — 사장님 말씀 (2026-11-20) 「약속이 없어도 목각처럼 띄울수 있도록
     해결할 방법을 찾아서 띄어줘」.
     ⚠ 라이브의 「권한 동네」(hmRtWhere · hmRtMeet)는 <b>늘 로그인한 본인 기준</b>(hmTmMe)이라, 배정 DB 가
       거의 없는 대표 계정이나 팀원 화면에서는 비었습니다. 그래서 <b>지금 보고 있는 분(hwhoFor)</b>의 배정 DB 로 셉니다.
     ★ 동네 — 오늘 볼 분(hmSteps)이 있는 동네가 먼저, 없으면 만날 분이 가장 많은 동네(hmRtKey 로 같은 동네를 묶음).
     ★ 들를 분 — 그 동네의 만남·보장분석(AP) → 제안·청약(PC · 옛 뜻 CS) → 연락(TA) → 첫 전화(미접촉·부재) 차례로 다섯 분까지(판 X658 전엔 여섯).
       거절·계약 끝난 분은 안 넣습니다.
     ★ 길 — 좌표(지역 동선이 적어 둔 dbs 칸)가 있는 분만, 첫 분에서 가장 가까운 분을 차례로 잇습니다.
       거리는 약속 동선과 같은 자(길찾기 · 어림). 좌표가 없는 분은 「주소 모르는 곳 N」.
     ★ 동네가 적힌 분이 하나도 없으면 <b>지어내지 않고</b> 지역 동선에서 동네를 고르게 안내합니다. */
  var REC_ORD = { AP: 1, PC: 2, CS: 3, TA: 4, '미접촉': 5, '부재': 6 };
  /* 🗺 판 X1132 — <b>동네로 묶는 자는 여기 한 곳</b>입니다 (5번).
     여태 recRoute() 안에만 있어, 이번 주 일정에서 「이 약속이 어느 동네인가」 를 물으려면
     같은 셈을 한 벌 더 써야 했습니다. 두 벌이 되면 「광양」·「광양시」 가 갈라집니다(판 X510). */
  function recKey(v) { return String(v == null ? '' : v).replace(/\s+/g, '').replace(/(특별자치시|특별자치도|특별시|광역시|시|군)$/, ''); }
  /* ⚠ <b>쓰다 남은 값을 두지 않습니다.</b> 처음엔 AR.db 배열이 그대로면 지난 묶음을 돌려줬는데,
     배열은 그대로 두고 <b>그 안의 동네·단계만 바뀌는</b> 자리가 있어(자도, 라이브의 단계 고치기도)
     옛 묶음이 그대로 나왔습니다 — CI 에서 「동네 모름 추천이 안 선다」 로 걸렸습니다.
     한 번 부를 때마다 셉니다. 배정 DB 몇백 줄을 한 번 훑는 것뿐이라 눈에 안 띕니다. */
  function recBy() {
    var rows0 = T(function () { return g.AR.db; }, []) || [];
    var who = T(function () { return g.hwhoFor(); }, '') || '', all = T(function () { return g.hwhoIsAll(); }, false);
    var by = {}, rows = [];
    rows0.forEach(function (r) {
      if (!(r && r.id && r.region && REC_ORD[String(r.stage || '미접촉')] && (all || !who || r.who === who))) return;
      rows.push(r);
      var k = recKey(r.region); (by[k] = by[k] || []).push(r);
    });
    return { by: by, rows: rows };
  }
  function recRoute() {
    var who = T(function () { return g.hwhoFor(); }, '') || '', all = T(function () { return g.hwhoIsAll(); }, false);
    /* 같은 동네를 하나로 — 「광양」·「광양시」·「광양 시」 (판 X510 · 라이브에서 좌표 있는 분이 「광양시」 쪽에 따로 있었음) */
    var key = recKey;
    var B = recBy(), rows = B.rows, by = B.by, today = {};   /* 🗺 판 X1132 — 묶는 자는 recBy 한 곳 (5번) */
    if (!rows.length) return { rg: '', list: [], km: null, miss: 0, rgs: [], k: '' };
    (T(function () { return g.hmSteps(); }, []) || []).forEach(function (x) { if (x && x.region) today[key(x.region)] = 1; });
    /* ★ 판 X510 — 좌표가 있는 분을 먼저. 라이브에서 팀원 화면을 차례로 열어 보니 단계 차례 앞 여섯 분이
         모두 좌표가 없어 「주소 모르는 곳 6」 만 서고 거리가 빈 경우가 셋이었습니다.
         ① 이분의 배정 DB 좌표를 한 번 읽고(80분씩 · 처음 한 번만) ② 동네는 「오늘 볼 분이 있는 곳」 다음
         「좌표 있는 분이 많은 곳」 다음 「분이 많은 곳」 ③ 그 동네에서 단계 차례는 지키되 <b>좌표가 있는 분부터</b>
         여섯. 모자라면 좌표 없는 분으로 채우고 「주소 모르는 곳」 으로 적습니다(지어내지 않음). */
    var ord0 = function (a, b) { return (REC_ORD[a.stage || '미접촉'] - REC_ORD[b.stage || '미접촉']) || ((b.days || 0) - (a.days || 0)); };
    geoLoad(rows.slice().sort(ord0).slice(0, 400).map(function (r) { return r.id; }));
    var geoN = function (k) { return by[k].filter(function (r) { return !!ptOf(GEO[r.id]); }).length; };
    var ks = Object.keys(by).sort(function (a, b) {
      return ((today[b] ? 1 : 0) - (today[a] ? 1 : 0)) || (geoN(b) - geoN(a)) || (by[b].length - by[a].length);
    });
    /* 🗺 판 X658 — 고른 동네가 있으면 그 동네(없어진 동네면 예전처럼 맨 앞) */
    var k0 = (RT_PICK && by[RT_PICK]) ? RT_PICK : ks[0];
    var pool = by[k0].slice().sort(ord0);
    var has = pool.filter(function (r) { return !!ptOf(GEO[r.id]); });
    var pick = has.slice(0, 5);   /* 판 X658 — 다섯 분(사장님 말씀 「추천 5명」) */
    pool.forEach(function (r) { if (pick.length < 5 && pick.indexOf(r) < 0 && !ptOf(GEO[r.id])) pick.push(r); });
    var pts = [], miss = 0;
    pick.forEach(function (r) { var p = ptOf(GEO[r.id]); if (p) pts.push({ p: p, r: r }); else if (GEO[r.id] || GEO_OFF) miss++; });
    /* 가장 가까운 분을 차례로 — 첫 분은 단계가 가장 앞선 분 */
    var ord = [];
    if (pts.length) {
      var left = pts.slice(1); ord.push(pts[0]);
      while (left.length) {
        var last = ord[ord.length - 1].p, bi = 0, bd = Infinity;
        left.forEach(function (q, i) { var dd = hav(last, q.p); if (dd < bd) { bd = dd; bi = i; } });
        ord.push(left.splice(bi, 1)[0]);
      }
    }
    var L = ord.length >= 2 ? legs(ord.map(function (o) { return o.p; })) : null;
    var list = ord.map(function (o) { return o.r; }).concat(pick.filter(function (r) { return !ord.some(function (o) { return o.r === r; }); }));
    return { rg: by[k0][0].region, list: list, km: L ? L.km : null, real: L ? L.real : false, miss: miss, k: k0,
      rgs: ks.slice(0, 8).map(function (k) { return { k: k, n: by[k].length }; }) };
  }

  /* 📍 <b>오늘 동선 카드</b> — 사장님 말씀 (2026-11-21) 「오늘 어디가는지랑 지역동선 다 어디갔는데 없잖아」.
     예전 오늘 화면에는 「🗺️ 지역 동선 →」 카드와 「오늘 약속」 목록이 따로 섰는데, 새 화면에서는 이번 주 칸 맨 아래
     한 줄로만 남아 거의 안 보였습니다. 시안 4차 routeCard 그대로 카드 한 장을 늘 세우고, 누르면 시안 openRoute 시트.
     ★ 약속 = hmRtAppts(라이브 「오늘 약속」 그대로) · 장소 = dbs.next_appt_place · 거리 = route()/recRoute() 와 같은 자
     ★ 들를 분 = 약속이 있으면 hmRtNear(라이브 「가는 김에 걸 분」) · 없으면 추천 동선(recRoute)
     ★ 그림은 <b>실제 좌표를 줄여 그린 것</b> — 좌표 없는 분은 그리지 않고 「주소 모르는 곳」 으로만. 크게는 지역 동선(hmRtOpen · 카카오맵) */
  function part(fn) { try { return fn() || ''; } catch (e) { return ''; } }
  function kmTxt(km, real) { return km == null ? '' : ((km < 1 ? Math.round(km * 1000) + 'm' : km.toFixed(1) + 'km') + (real ? '' : '(어림)')); }
  /* ══ 📅 <b>오늘 한 판</b> — 시간표 · 빈 시간 → 근처 걸 분 · 💬 오늘 보낼 카톡 (판 X893) ═══════════════════
     사장님 말씀 (2026-12-14) 「오늘 600클럽 한판앱에 넣어줘」 — 목각 docs/mokgak/오늘600.html 을 600클럽 화면(c6PageHtml)에.
     (2026-12-12 「600클럽 통해서 고객도 한번에 관리 … 지역동선하고, 네이버캘린더 연동해서 스케줄 한번에 띄워주고 …
      고객에게 전달할 말도 자동으로 보낼수 있도록 … 카카오톡으로」 → 「알림톡이랑 반자동으로 진행해」)
     ★ <b>새로 세는 곳이 없습니다</b> (5번) —
       시간표 = 달력과 같은 한 곳(mcalItems → mcalDay · 약속 · 🟢 네이버 · 내 일정 · 할 일 · 연락 · 생일),
       근처 걸 분 = 「오늘 동선」 카드와 같은 한 곳(routeData — 약속 있으면 가는 김에 걸 분 · 없으면 추천 동선),
       보낼 말 = 고객 창 「약속 안내 문자」 와 같은 한 곳(APEX_STAGE.apptOf + cusApptText · 보내는 사람은 내 소개 cusMeOf).
     ★ 약속은 <b>시작 시각만</b> 압니다 — 끝나는 시각을 지어 「11:50 부터 빈 시간」 이라 적지 않고 「11:00 약속 뒤 · 14:00 전까지」 로 (1번).
     ★ 동네가 적힌 분이 없으면 「근처」 라고 부르지 않습니다 — 동네를 고르는 길(지역 동선)만 안내 (1번).
     ★ 오늘 약속 = 「당일 아침 인사」(글이 「좋은 아침입니다」 라 <b>정오 전</b>에만 · 이미 지난 약속은 빼고) · 내일 약속 = 「전날 확인」.
     ★ 카톡은 <b>반자동</b> — 앱은 글을 채워 폰의 보내기 창(카카오톡 고르기)을 열 뿐, 보내는 것은 사람이 누릅니다.
       글 속에 고객 이름은 안 들어갑니다(「고객님」). 보낸 표시는 이 기기에 오늘 하루만(배정 줄 번호만 · 이름 없음).
     ★ <b>알림톡(저절로)은 아직 안 켜졌습니다</b> — 카카오톡 채널 · 보내는 업체(솔라피) 키 · 틀 검수가 서버에 있어야 합니다.
       켜지기 전엔 보낸 것처럼 적지 않고, 무엇이 있어야 하는지만 말합니다 (1번). */
  var C6KK_LS = 'apex_c6kk_v1';
  function c6Td() { return T(function () { return g.mcalToday(); }, '') || ''; }
  function c6Tm() { var t = c6Td(); if (!t) return ''; var d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); }
  function c6Now() { return T(function () { return g.mcalNow().toISOString().slice(11, 16); }, '') || ''; }
  function c6Hm(z) { var m = String((z && z.s) || '').match(/^(\d{1,2}):(\d{2})/); return m ? ('0' + m[1]).slice(-2) + ':' + m[2] : ''; }
  function c6Min(hm) { var m = String(hm || '').match(/^(\d{2}):(\d{2})$/); return m ? (+m[1]) * 60 + (+m[2]) : null; }
  function c6Day(ds) {
    var it = T(function () { return g.mcalItems(); }, null);
    if (!it || !ds) return null;
    return (T(function () { return g.mcalDay(it, ds); }, []) || []).filter(function (z) { return z && z.k !== 'rt'; });
  }
  var C6_KIND = { appt: '📌 약속', my: '✏️ 내 일정', nv: '🟢 네이버', touch: '☎️ 연락', next: '▶ 할 일', bd: '🎂 생일', help: '🤝 도와줄 것', plan: '🗓 계획' };
  function c6TlLine(z, hm) {
    var nm = (z.k === 'appt' && z.t) ? nameOf({ t: z.t }) + '님' : (z.k === 'nv' || z.k === 'my') ? String(z.t || '') : (z.t ? nameOf({ t: z.t }) + '님' : '');
    var rest = String(z.s || '').replace(/^\d{1,2}:\d{2}\s*·?\s*/, '');
    var go = z.k === 'appt' && z.db ? ' role="button" onclick="HOME_V2.crm(\'' + Q(z.db) + '\',\'\')"' : '';
    return '<div class="c6tl-i k-' + E(z.k) + '"' + go + '><span class="hm">' + E(hm) + '</span><b>' + E(nm || (C6_KIND[z.k] || '일정')) + '</b>' +
      '<span class="s">' + E([C6_KIND[z.k] || '', rest].filter(Boolean).join(' · ')) + '</span></div>';
  }
  /* 근처 걸 분 — 「오늘 동선」 카드와 같은 자(routeData). 동네를 모르면 null */
  function c6Near() {
    var D = T(function () { return routeData(); }, null);
    if (!D || D.kind === 'any' || D.kind === 'none' || !D.near.length) return null;
    return { kind: D.kind, rg: D.rg || '', near: D.near.slice(0, 3) };
  }
  function c6NearHtml(N, a, b) {
    var head = a && b ? (a + ' 일정 뒤 · ' + b + ' 전까지 비어 있어요') : (a ? a + ' 일정 뒤로 비어 있어요' : '오늘 시각이 잡힌 일정이 없어요');
    if (!N) return '<div class="c6gap"><b>' + E(head) + '</b><span>동네가 적힌 분이 없어 「근처」 는 못 골라요 — 지역 동선에서 동네를 고르면 같은 동네 분이 섭니다</span>' +
      '<button type="button" class="mini" onclick="hmRtOpen()">🗺 지역 동선</button></div>';
    return '<div class="c6gap"><b>' + E(head) + '</b><span>' + E((N.kind === 'appt' ? '가는 김에 걸 분' : '추천 동선 ' + N.rg + ' · 들를 분') + ' ' + N.near.length + '명 — 만나면 +' + C6_PT.meet + 'P씩') + '</span>' +
      '<div class="who">' + N.near.map(function (n) {
        return '<button type="button" class="mini b" onclick="HOME_V2.crm(\'' + Q(n.id) + '\',\'\')">' + E(nameOf({ t: n.nm }) + '님') + '</button>';
      }).join('') + '<button type="button" class="mini" onclick="HOME_V2.route()">🗺 동선 크게</button></div></div>';
  }
  function c6TlHtml() {
    var L = c6Day(c6Td());
    if (!L) return '<div class="c6tl"><div class="c6tl-none">달력을 아직 못 읽었어요 — 다 읽으면 저절로 섭니다</div></div>';
    var timed = L.map(function (z) { return { z: z, hm: c6Hm(z) }; }).filter(function (o) { return !!o.hm; })
      .sort(function (a, b) { return a.hm < b.hm ? -1 : a.hm > b.hm ? 1 : 0; });
    var un = L.filter(function (z) { return !c6Hm(z); }), cnt = {}, N = c6Near(), gapDone = false, h = '<div class="c6tl">', i;
    un.forEach(function (z) { var k = C6_KIND[z.k] ? z.k : 'etc'; cnt[k] = (cnt[k] || 0) + 1; });
    for (i = 0; i < timed.length; i++) {
      h += c6TlLine(timed[i].z, timed[i].hm);
      var nx = timed[i + 1], a = c6Min(timed[i].hm), b = nx ? c6Min(nx.hm) : null;
      /* 빈 시간 = 다음 일정까지 두 시간 넘게 · 근처 분은 <b>첫 빈 시간에 한 번만</b>(같은 분을 두 번 안 세움) */
      if (!gapDone && nx && a != null && b != null && b - a >= 120) { h += c6NearHtml(N, timed[i].hm, nx.hm); gapDone = true; }
    }
    if (!timed.length) { h += c6NearHtml(N, '', ''); gapDone = true; }
    else if (!gapDone) { var last = timed[timed.length - 1].hm; if (c6Min(last) != null && c6Min(last) <= 17 * 60) { h += c6NearHtml(N, last, ''); gapDone = true; } }
    var ks = Object.keys(cnt);
    if (ks.length) h += '<div class="c6tl-un"><b>시각 없는 것</b> ' + E(ks.map(function (k) { return (C6_KIND[k] || '그 밖') + ' ' + cnt[k]; }).join(' · ')) +
      '<button type="button" class="mini" onclick="go(\'mycal\')">📅 달력 크게</button></div>';
    var nvS = T(function () { return g.NAVER_CAL.status(); }, '');
    h += '<div class="c6tl-ft">' + E(nvS ? nvS : '🟢 네이버 일정은 연동된 계정만 섭니다') + ' · 일정 넣기는 <button type="button" class="lnk" onclick="HOME_V2.sched()">＋ 일정 넣기</button></div>';
    return h + '</div>';
  }
  /* 💬 오늘 보낼 카톡 — 오늘 약속(당일 아침 인사) · 내일 약속(전날 확인) 두 가지만. 글은 고객 창 「약속 안내 문자」 그 표 */
  function c6KkSent() {
    var o = null; try { o = JSON.parse(g.localStorage.getItem(C6KK_LS) || 'null'); } catch (e) { o = null; }
    return (o && o.d === c6Td() && o.s) ? o.s : {};
  }
  function c6KkMark(key) {
    var s = c6KkSent(); s[key] = 1;
    try { g.localStorage.setItem(C6KK_LS, JSON.stringify({ d: c6Td(), s: s })); } catch (e) {}
  }
  function c6KkList() {
    var out = [], now = c6Now(), S = g.APEX_STAGE;
    if (!S || typeof S.apptOf !== 'function' || typeof g.cusApptText !== 'function') return null;
    var me = T(function () { return g.cusMeOf(g.OS.profile && g.OS.profile.id, g.OS.profile && g.OS.profile.name); }, {}) || {};
    var add = function (ds, tk, why) {
      var L = c6Day(ds); if (!L) return;
      L.forEach(function (z) {
        if (z.k !== 'appt' || !z.db) return;
        var row = T(function () { return g.hdbRow(z.db); }, null), st = String((row && row.stage) || ''), hm = c6Hm(z);
        var A = S.apptOf(st), i = -1, j;
        for (j = 0; j < A.length; j++) if (A[j].k === tk) i = j;
        if (i < 0) return;   /* 약속 글이 안 서는 단계(미접촉 · 부재 · 거절 · 계약 뒤)는 넣지 않음 */
        if (tk === 'day' && now && (now >= '12:00' || (hm && hm <= now))) return;   /* 「당일 <b>아침</b> 인사」 글이라 정오까지만 · 이미 지난 약속엔 안 보냄 */
        if (tk === 'eve' || tk === 'day') geoLoad([z.db]);
        var pl = (GEO[z.db] && GEO[z.db].next_appt_place) || '';
        var R = g.cusApptText(st, i, me, ds, hm, pl);
        out.push({ key: z.db + ':' + tk, db: z.db, ds: ds, hm: hm, nm: z.t || '', why: why + (hm ? ' ' + hm : ''), t: A[i].t, text: R.text, ok: R.ok,
          ph: String((row && row.phone) || '').replace(/[^0-9+]/g, '') });
      });
    };
    add(c6Td(), 'day', '오늘 약속');
    add(c6Tm(), 'eve', '내일 약속');
    return out;
  }
  /* ══ 🤖 알림톡 저절로 보내기 칸 (판 X898 · 사장님 말씀 2026-12-14 「알림톡 자동발송 서버도 만들어줘」) ══
     보내는 것은 서버의 저녁 6시 예약 함수(alimtalk-cron) 하나뿐 — 이 화면은 <b>켜고 끄기 · 고객 빼기 · 지금 어떤가</b>만.
     ★ 상태는 화면이 열릴 때 <b>한 번만</b> 묻습니다(ALIM.asked · 되풀이 없음 · 7번). 규칙은 scripts/alim-core.js 한 곳.
     ★ 켜짐 · 뺀 분은 내 설정 한 줄(user_prefs kv.alim · 그 사람만 읽고 씀 · 판 X572 자리) — 서버가 그 칸만 읽어 보냅니다.
     ★ 서버가 덜 갖춰졌으면 「아직 안 켜졌어요」 와 <b>모자란 것의 이름</b>을 그대로 — 켠 척 · 보낸 척 안 함 (1번). */
  var ALIM = { asked: false, st: null, fail: false };
  function c6AlimAsk() {
    if (ALIM.asked) return; ALIM.asked = true;
    var tk = T(function () { return g.OS.session.access_token; }, '') || '';
    try {
      g.fetch('/.netlify/functions/alimtalk', { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bearer ' + tk }, body: '{}' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { if (j && j.ok) ALIM.st = j; else ALIM.fail = true; T(function () { c6PgPaint(); return 0; }, 0); },
              function () { ALIM.fail = true; T(function () { c6PgPaint(); return 0; }, 0); });
    } catch (e) { ALIM.fail = true; }
  }
  function c6AlimPref() {
    var a = PREF.more.alim; a = (a && typeof a === 'object') ? a : {};
    return { on: a.on === 1 ? 1 : 0, off: Array.isArray(a.off) ? a.off.slice(0, 500) : [] };
  }
  function c6Alim(what, db) {
    var a = c6AlimPref();
    if (what === 'on') a.on = a.on ? 0 : 1;
    else if (what === 'off' && db) { var k = a.off.indexOf(String(db)); if (k >= 0) a.off.splice(k, 1); else a.off.push(String(db)); }
    prefPut('alim', a);
    T(function () { c6PgPaint(); return 0; }, 0);
  }
  /* 이 줄이 저녁 6시 알림톡으로 저절로 가나 — 다 갖춰졌고 · 켰고 · 내일 약속 줄이고 · 안 뺐을 때만 */
  function c6AlimAuto(x, a) { return !!(ALIM.st && ALIM.st.ready && a.on && /:eve$/.test(x.key) && a.off.indexOf(String(x.db)) < 0); }
  function c6AlimHtml(a) {
    var S = ALIM.st, h = '<div class="c6kk-al">';
    if (!S && !ALIM.fail) return h + '<b>🤖 알림톡 — 서버에 지금 어떤지 묻는 중이에요</b><span>그동안은 아래에서 직접 보내 주세요.</span></div>';
    if (!S) return h + '<b>🤖 알림톡 — 서버 상태를 못 읽었어요</b><span>저절로 보내기는 서버가 다 갖춰졌을 때만 나갑니다. 그동안은 아래에서 직접 보내 주세요.</span></div>';
    var sw = '<button type="button" class="mini ' + (a.on ? 'on' : 'k') + ' c6al-sw" aria-pressed="' + (a.on ? 'true' : 'false') + '" onclick="HOME_V2.c6Alim(\'on\')">' + (a.on ? '켜짐 · 끄기' : '켜기') + '</button>';
    var n = S.plan && S.plan.go ? S.plan.go.length : null;
    if (!S.ready) {
      return h + '<b>🤖 알림톡 — 저절로 보내기는 아직 안 켜졌어요</b>' +
        '<span>내일 약속이 있는 분께 저녁 ' + E(String(S.hourKst || 18)) + '시에 「내일 약속 안내」 를 저절로 보내는 서버는 섰어요. 아래 <b>' + S.miss.length + '가지</b>가 갖춰지면 그날부터 나갑니다 — 그 전까지는 한 통도 안 가요.</span>' +
        '<ul class="c6al-miss">' + (S.miss || []).map(function (m) { return '<li>' + E(m) + '</li>'; }).join('') + '</ul>' +
        '<div class="c6al-row"><span>' + (a.on ? '미리 켜 두셨어요 — 갖춰지면 바로 나가요' : '미리 켜 두실 수 있어요') + '</span>' + sw + '</div></div>';
    }
    return h + '<b>🤖 알림톡 — 내일 약속 안내를 저녁 ' + E(String(S.hourKst || 18)) + '시에 저절로</b>' +
      '<span>' + (a.on ? (n == null ? '켜져 있어요' : '오늘 저녁 <b>' + n + '분</b>께 갑니다') : (n == null ? '꺼져 있어요' : '꺼져 있어요 — 켜면 오늘 저녁 <b>' + n + '분</b>께 갑니다')) +
      (S.sentToday ? ' · 오늘 ' + S.sentToday + '통 갔어요' : '') + ' · 고객 이름은 안 들어가요(「고객님」) · 빼고 싶은 분은 아래 「빼기」</span>' +
      '<div class="c6al-row"><span>' + (S.name === false ? '⚠ 내 이름이 비어 있어 안 나가요 — 🙋 나에서 이름을 적어 주세요' : '내 고객 중 내일 약속인 분께만') + '</span>' + sw + '</div></div>';
  }
  function c6KkHtml() {
    var L = c6KkList(), sent = c6KkSent(), a = c6AlimPref();
    c6AlimAsk();
    var h = '<div class="c6kk">' + c6AlimHtml(a);
    if (!L) return h + '<div class="c6tl-none">보낼 말 표를 아직 못 읽었어요</div></div>';
    if (!L.length) return h + '<div class="c6tl-none">오늘 · 내일 약속 안내로 보낼 분이 없어요 — 그 밖 상황별 글은 고객 창 「보낼 말」 에 있어요</div></div>';
    var mine = L.filter(function (x) { return !c6AlimAuto(x, a); });
    var left = mine.filter(function (x) { return !sent[x.key]; }).length;
    h += '<div class="c6kk-hd">✋ 내가 보내는 것 <b>' + left + ' / ' + mine.length + '건</b> 남음</div>';
    h += L.map(function (x, i) {
      var done = !!sent[x.key], auto = c6AlimAuto(x, a), canAuto = !!(ALIM.st && ALIM.st.ready && a.on && /:eve$/.test(x.key));
      var btn = auto
        ? '<button type="button" class="mini b" onclick="HOME_V2.c6Alim(\'off\',\'' + Q(x.db) + '\')">빼기</button>'
        : '<button type="button" class="mini ' + (done ? 'ok' : 'k') + '" onclick="HOME_V2.c6Kk(' + i + ')">' + (done ? '✓ 보냄' : '💬 보내기') + '</button>';
      var tag = auto ? ' · 🤖 저녁 알림톡' : (canAuto ? ' · 알림톡에서 뺌' : '');
      return '<div class="c6kk-r' + (done ? ' done' : '') + (auto ? ' auto' : '') + '"><div class="tx"><b>' + E(nameOf({ t: x.nm }) + '님') + '</b><span>' + E(x.why + ' · ' + x.t + tag) + '</span>' +
        (canAuto && !auto ? '<button type="button" class="c6al-back" onclick="HOME_V2.c6Alim(\'off\',\'' + Q(x.db) + '\')">알림톡으로 되돌리기</button>' : '') + '</div>' + btn + '</div>';
    }).join('');
    if (left) h += '<button type="button" class="btn k c6kk-all" onclick="HOME_V2.c6KkNext()">💬 한 분씩 차례로 보내기 (' + left + '건)</button>';
    h += '<div class="c6kk-ft">글 속에 고객 이름은 안 들어가요(「고객님」) · 보낸 표시는 이 폰에 오늘만 남아요</div>';
    return h + '</div>';
  }
  var C6KK_CUR = null;
  function c6KkOpen(i) {
    var L = c6KkList() || [], x = L[i]; if (!x) return;
    C6KK_CUR = x;
    var canShare = !!(g.navigator && g.navigator.share);
    sheet('<div id="c6kkSh"><h1>💬 ' + E(nameOf({ t: x.nm }) + '님') + '께</h1><div class="sub">' + E(x.why + ' · ' + x.t) + ' — 고쳐서 보내셔도 돼요. 보이는 그대로 나갑니다.</div>' +
      '<textarea id="c6kkTx" rows="12" style="margin-top:10px">' + E(x.text) + '</textarea>' +
      (x.ok ? '' : '<div class="sub" style="color:var(--t-neg)">약속 날짜 · 시간을 못 읽어 【 】 칸이 남았어요 — 채워서 보내 주세요</div>') +
      '<button type="button" class="btn k" style="margin-top:12px" onclick="HOME_V2.c6KkSend(\'share\')">' + (canShare ? '💬 카톡으로 보내기 (보내기 창에서 카카오톡)' : '📋 복사하기 (카톡에 붙여 넣기)') + '</button>' +
      (x.ph ? '<button type="button" class="btn g" style="margin-top:8px" onclick="HOME_V2.c6KkSend(\'sms\')">✉️ 문자로 열기</button>' : '') +
      '<div class="sub" style="margin-top:8px">앱은 글만 채워요 — 보내는 것은 카카오톡에서 직접 누르세요</div></div>');
  }
  function c6KkNext() {
    var L = c6KkList() || [], sent = c6KkSent(), a = c6AlimPref(), i;
    for (i = 0; i < L.length; i++) if (!sent[L[i].key] && !c6AlimAuto(L[i], a)) { c6KkOpen(i); return; }   /* 저녁 알림톡으로 가는 분은 건너뜀 */
  }
  function c6KkDone(x) {
    c6KkMark(x.key);
    T(function () { c6PgPaint(); return 0; }, 0);
    var L = c6KkList() || [], sent = c6KkSent(), a = c6AlimPref(), more = L.some(function (y) { return !sent[y.key] && !c6AlimAuto(y, a); });
    if (more) c6KkNext(); else close();
  }
  function c6KkSend(how) {
    var x = C6KK_CUR; if (!x) return;
    var tx = el('c6kkTx'), t = tx ? tx.value : x.text;
    if (how === 'sms') { if (x.ph) { try { g.location.href = 'sms:' + x.ph + '?&body=' + encodeURIComponent(t); } catch (e) {} c6KkDone(x); } return; }
    if (g.navigator && g.navigator.share) {
      g.navigator.share({ text: t }).then(function () { c6KkDone(x); }, function () {});   /* 닫으면(취소) 보낸 것으로 안 칩니다 */
      return;
    }
    try {
      g.navigator.clipboard.writeText(t).then(function () { T(function () { g.toast('복사했어요 — 카카오톡에 붙여 넣어 보내 주세요'); return 0; }, 0); c6KkDone(x); },
        function () { T(function () { g.toast('복사하지 못했어요 — 글을 손으로 골라 복사해 주세요'); return 0; }, 0); });
    } catch (e) { T(function () { g.toast('복사하지 못했어요 — 글을 손으로 골라 복사해 주세요'); return 0; }, 0); }
  }
  function routeData() {
    var A = T(function () { return g.hmRtAppts(); }, []) || [], R = route();
    if (A.length && !RT_PICK) {   /* 판 X658 — 동네를 고르면 그 동네 다섯 분 */
      var near = T(function () { return g.hmRtNear(); }, []) || [];
      return { kind: 'appt', A: A, km: R.km, real: R.real, miss: R.miss, rg: (A[0] && A[0].rg) || '', near: near.map(function (x) { return { id: x.id, nm: x.t || x.name || x.nm || '', why: [x.sub, x.s].filter(Boolean).join(' · ') }; }) };
    }
    var RR = recRoute();
    if (RR.list.length) return { kind: 'rec', A: [], km: RR.km, real: RR.real, miss: RR.miss, rg: RR.rg,
      near: RR.list.map(function (r) { return { id: r.id, nm: r.name || '', why: [r.stage || '첫 전화', [r.region, r.dong].filter(Boolean).join(' ')].join(' · '), tel: r.phone || '' }; }) };
    var AN = recAny();
    if (AN.length) return { kind: 'any', A: [], km: null, near: AN.map(function (r) { return { id: r.id, nm: r.name || '', why: [r.stage || '첫 전화', '동네 모름'].join(' · ') }; }) };
    return { kind: 'none', A: [], near: [] };
  }
  /* 📍 동네가 적힌 분이 하나도 없을 때 — 길은 못 짜도 <b>오늘 만나면 좋을 분</b>은 추천합니다 (사장님 말씀 2026-11-21
     「약속 없어도 추천 띄우고」). 지금 보고 있는 분(hwhoFor)의 배정 DB 에서 추천 동선과 같은 차례(AP → PC → CS → TA → 첫 전화),
     오래 연락 못 한 분 먼저, 셋까지. 동네는 지어내지 않고 「동네 모름」. */
  function recAny() {
    var who = T(function () { return g.hwhoFor(); }, '') || '', all = T(function () { return g.hwhoIsAll(); }, false);
    var rows = (T(function () { return g.AR.db; }, []) || []).filter(function (r) {
      return r && r.id && REC_ORD[String(r.stage || '미접촉')] && (all || !who || r.who === who);
    });
    return rows.sort(function (a, b) { return (REC_ORD[a.stage || '미접촉'] - REC_ORD[b.stage || '미접촉']) || ((b.days || 0) - (a.days || 0)); }).slice(0, 3);
  }
  function routeHtml() {
    var D = routeData(), t1, t2;
    if (D.kind === 'appt') { t1 = '오늘 동선' + (D.km != null ? ' ' + kmTxt(D.km, D.real) : '') + ' · 약속 ' + D.A.length + '곳'; t2 = [D.rg, '가는 김에 들를 분 ' + D.near.length + '명', D.miss ? '주소 모르는 곳 ' + D.miss : ''].filter(Boolean).join(' · '); }
    else if (D.kind === 'rec') { t1 = '오늘은 약속이 없어요 · 추천 동선 ' + D.rg; t2 = ['들를 분 ' + D.near.length + '명', D.km != null ? kmTxt(D.km, D.real) : '', D.miss ? '주소 모르는 곳 ' + D.miss : ''].filter(Boolean).join(' · '); }
    else if (D.kind === 'any') { t1 = '오늘은 약속이 없어요 · 만날 분 추천 ' + D.near.length + '명'; t2 = '동네가 적힌 고객이 아직 없어요 — 지역 동선에서 동네를 고르면 길까지 짜 드려요'; }
    else { t1 = '🗺️ 지역 동선'; t2 = '동네가 적힌 고객이 아직 없어요 — 동네를 골라 하루를 묶어요'; }
    var btn = '<button type="button" class="rtc" onclick="HOME_V2.route()"><div class="tile">📍</div><div class="tx"><div class="t1">' + E(t1) + '</div><div class="t2">' + E(t2) + '</div></div><span class="ar">›</span></button>';
    /* 📍 판 X584 — 사장님 말씀 「지역 동선에서 오늘 바로 이미지 띄워줄 수 있는지」: 시트의 그 그림(mapSvg)을 오늘 칸에도 바로.
       좌표를 아는 곳이 하나도 없으면 그림 없이 예전 한 줄 그대로. 누르면 시트(크게 · 카카오맵) */
    var mp = D.kind === 'appt' ? T(function () { return mapSvg(D.A, D.near); }, '') : D.kind === 'rec' ? T(function () { return mapSvg(D.near, []); }, '') : '';
    if (!mp) return btn;
    return '<div class="rtw">' + btn + '<div class="rtmap" role="button" onclick="HOME_V2.route()">' + mp + '</div></div>';
  }
  /* 실제 좌표를 340×190 에 줄여 그림 — 약속은 파란 번호, 들를 분은 주황 동그라미 */
  function mapSvg(stops, near) {
    var P = [];
    stops.forEach(function (s, i) { var p = ptOf(GEO[s.id]); if (p) P.push({ p: p, k: 's', n: i + 1 }); });
    near.forEach(function (s) { var p = ptOf(GEO[s.id]); if (p) P.push({ p: p, k: 'n' }); });
    if (!P.length) return '';
    var la = P.map(function (o) { return o.p.lat; }), ln = P.map(function (o) { return o.p.lng; });
    var a0 = Math.min.apply(null, la), a1 = Math.max.apply(null, la), n0 = Math.min.apply(null, ln), n1 = Math.max.apply(null, ln);
    var sx = function (v) { return n1 === n0 ? 170 : 30 + (v - n0) / (n1 - n0) * 280; }, sy = function (v) { return a1 === a0 ? 95 : 160 - (v - a0) / (a1 - a0) * 130; };
    var h = '<svg viewBox="0 0 340 190" class="mapsvg" role="img" aria-label="오늘 동선 그림"><rect width="340" height="190" rx="16" fill="#EEF2F6"/>';
    var S = P.filter(function (o) { return o.k === 's'; });
    if (S.length > 1) h += '<path d="' + S.map(function (o, i) { return (i ? 'L' : 'M') + sx(o.p.lng).toFixed(1) + ' ' + sy(o.p.lat).toFixed(1); }).join(' ') + '" stroke="#1A56DB" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/>';
    P.filter(function (o) { return o.k === 'n'; }).forEach(function (o) { h += '<circle cx="' + sx(o.p.lng).toFixed(1) + '" cy="' + sy(o.p.lat).toFixed(1) + '" r="7" fill="#fff" stroke="#C2410C" stroke-width="3"/>'; });
    /* 같은 건물처럼 거의 같은 자리(12px 안)는 한 점으로 묶어 「1·2·3」 — 겹쳐서 번호가 사라지지 않게 */
    var G = [];
    S.forEach(function (o) { var x = sx(o.p.lng), y = sy(o.p.lat), q = G.filter(function (k) { return Math.abs(k.x - x) < 12 && Math.abs(k.y - y) < 12; })[0]; if (q) q.n.push(o.n); else G.push({ x: x, y: y, n: [o.n] }); });
    G.forEach(function (k) { var t = k.n.join('·'), r = t.length > 2 ? 9 + t.length * 3.6 : 13; h += (t.length > 2 ? '<rect x="' + (k.x - r).toFixed(1) + '" y="' + (k.y - 13).toFixed(1) + '" width="' + (2 * r).toFixed(1) + '" height="26" rx="13" fill="#1A56DB"/>' : '<circle cx="' + k.x.toFixed(1) + '" cy="' + k.y.toFixed(1) + '" r="13" fill="#1A56DB"/>') + '<text x="' + k.x.toFixed(1) + '" y="' + (k.y + 5).toFixed(1) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">' + t + '</text>'; });
    return h + '</svg><div class="mapnote">실제 위치를 줄여 그린 그림이에요 · 크게는 카카오맵에서</div>';
  }
  function routeSheet() {
    var D = routeData();
    var lead = D.kind === 'none' ? '오늘 약속도, 동네가 적힌 고객도 아직 없어요' : D.kind === 'any' ? '동네가 적힌 분이 없어 길은 못 짜요 — 만날 분만 추천해요' : [D.rg, D.km != null ? '약 ' + kmTxt(D.km, D.real) : '', D.miss ? '주소 모르는 곳 ' + D.miss : ''].filter(Boolean).join(' · ');
    var h = '<h1>📍 ' + (D.kind === 'rec' ? '추천 동선' : D.kind === 'any' ? '오늘 만날 분 추천' : '오늘 동선') + '</h1><div class="sub">' + E(lead) + '</div>' + part(function () { return rtChips(1); });
    h += (D.kind === 'none' || D.kind === 'any') ? '' : (D.kind === 'rec' ? mapSvg(D.near, []) : mapSvg(D.A, D.near));
    if (D.A.length) h += '<h2>약속</h2><div class="list">' + D.A.map(function (a, i) {
      var pl = (GEO[a.id] && GEO[a.id].next_appt_place) || '';
      return '<button type="button" class="li" onclick="HOME_V2.crm(\'' + Q(a.id) + '\',\'\')"><div class="tile no">' + (i + 1) + '</div><div class="tx"><div class="t1">' + E((a.hm || '시간 미정') + ' · ' + nameOf({ t: a.nm }) + '님') + '</div>' +
        '<div class="t2">' + E([pl || '장소 미정', a.st].filter(Boolean).join(' · ')) + '</div></div><span class="ar">›</span></button>';
    }).join('') + '</div>';
    /* 🗺 판 X1119 — 사장님 말씀 (2026-12-22) 「지도와 단계별 활용」.
       재어 보니 <b>시트가 접힌 칸보다 적게 주고 있었습니다</b> — 접힌 「🗺 오늘 어디로?」 안에는 줄마다
       💬 보낼 말이 있고 「▶ 이 동네 분들만 차례로」 가 서는데, 🗺 지도 단추로 연 <b>이 시트</b>에는
       둘 다 없어 한 분씩 창을 열고 돌아와야 했습니다. 눈에 더 잘 띄는 길이 할 수 있는 일이 더 적었습니다.
       ★ 같은 것을 두 벌 만들지 않습니다 (5번) — 접힌 칸이 쓰는 <b>rtList() 그 한 곳</b>을 시트도 부릅니다. */
    if (D.kind === 'rec' && D.near.length) h += '<h2>들를 분 <small>같은 동네 · 가까운 차례로</small></h2>' + part(rtList);
    else if (D.near.length) h += '<h2>' + (D.kind === 'any' ? '만날 분' : '가는 김에 들를 분') + ' <small>' + (D.kind === 'any' ? '만남 → 제안 → 청약 → 연락 차례' : '같은 동네 · 연락 주기가 된 분') + '</small></h2><div class="list">' + D.near.slice(0, 8).map(function (n) {
      return '<button type="button" class="li" onclick="HOME_V2.crm(\'' + Q(n.id) + '\',\'\')">' + (D.kind === 'rec' ? '<div class="tile no">' + (D.near.indexOf(n) + 1) + '</div>' : '<div class="tile w">📞</div>') + '<div class="tx"><div class="t1">' + E(nameOf({ t: n.nm }) + '님') + '</div><div class="t2">' + E(n.why) + '</div></div><span class="ar">›</span></button>';
    }).join('') + '</div>';
    /* 🗺 판 X1119 — 「▶ 이 동네 분들만 차례로」 가 바로 위에 서면서 <b>파란 단추가 둘</b>이 되어
       어느 것이 오늘 할 일인지 한 박자 늦게 읽혔습니다. 할 일은 ▶ 쪽이고 카카오맵은 <b>보는 것</b>이라
       뒤 단추를 옅게 둡니다 — 길은 그대로 있습니다(감추지 않습니다 · 6번). */
    h += '<button type="button" class="btn ' + (D.kind === 'rec' && D.near.length ? 'g' : 'p') + '" style="margin-top:14px" onclick="HOME_V2.close();hmRtOpen()">🗺 지역 동선 · 카카오맵으로 크게 보기</button>';
    sheet(h);
  }
  /* 📅 <b>일정 넣기</b> — 사장님 말씀 (2026-11-21) 「캘린더 입력이 편해야 하는데 갤럭시든 아이폰 이든」. 시안 6차 「＋ 일정 넣기」.
     ★ 날짜 · 시각은 <b>단추 한 번</b>(오늘 · 내일 · 모레 / 10시 · 14시 · 19시)이 먼저, 그 밖은 폰 기본 고르개(input date · time —
       갤럭시 · 아이폰이 저마다 제 달력 휠을 띄움).
     ★ <b>저장 코드를 새로 짜지 않습니다</b> — 내 일정은 mcalMyPut(내 캘린더와 같은 칸 · 같은 id), 고객 일정은 mcalCusPut
       (앞날은 다음 할 일 · 지난날은 접촉 기록 — 고객 365일과 같은 자리). 고르는 날은 MCAL.sel 한 곳.
     ★ 넣은 뒤 「📲 폰 달력에 넣기」 = 라이브 icsBuild 로 그 일정 한 건 .ics(아이폰 · 갤럭시 달력이 받음 · 알림 포함),
       「Google 캘린더」 는 구글 달력 추가 화면을 엶(갤럭시에서 구글 달력 쓰실 때). 고객 이름은 폰 달력으로 나갈 때 mcalOutName 으로 가림.
     ★ 판 X516 — 달력 탭의 「📲 폰 달력에도 담기」 스위치(CAL_V2.icsOn · 이 기기에만)가 켜져 있으면 「넣기」 를 누른 그 순간 그 한 건의 .ics 를 바로 받습니다
       (같은 schedIcs · 누르는 손길 안이라 폰이 막지 않음). 웹앱은 폰 달력에 저절로 넣을 권한이 없어 이것이 「담기」 의 전부입니다. */
  var SCH = { tab: 'me', ds: '', hm: '', cid: '', done: null, what: '' };
  /* 📅 판 X584 — 사장님 말씀 「무엇도 업무 전화 / 상담 / 계약 / 청구 / 소개요청 / 증권전달로 나누어」 ·
     「일정 넣기에서 누구에 고객 추가 칸을 연동」. 무엇은 이 여섯 갈래 단추(내 일정 · 고객 일정 같이).
     ★ 저장은 그대로 mcalMyPut · mcalCusPut — 고객 일정은 갈래가 「방법」 칸(mcalCusHow)으로 들어가 다음 할 일 · 접촉 기록에 「상담 — …」 처럼 남음,
       내 일정은 「상담 · 한 줄」 로 제목 앞에 붙음. 새 고객은 있던 「➕ 고객 추가」 흐름(cregOpen) 그대로. */
  var WHAT = [['📞', '업무 전화'], ['🤝', '상담'], ['✍️', '계약'], ['💰', '청구'], ['🙌', '소개요청'], ['📄', '증권전달']];
  function whatHtml() {
    return '<div class="whatr">' + WHAT.map(function (w) { return '<button type="button" class="' + (SCH.what === w[1] ? 'on' : '') + '" onclick="HOME_V2.schedSet(\'what\',\'' + w[1] + '\')">' + w[0] + ' ' + w[1] + '</button>'; }).join('') + '</div>';
  }
  function ymdAdd(n) { var t = T(function () { return g.mcalToday(); }, '') || new Date().toISOString().slice(0, 10); var d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function schedHtml() {
    var cs = T(function () { return g.mcalCusList(); }, []) || [];
    var dayB = [[0, '오늘'], [1, '내일'], [2, '모레']].map(function (x) { var d = ymdAdd(x[0]); return '<button type="button" class="' + (SCH.ds === d ? 'on' : '') + '" onclick="HOME_V2.schedSet(\'ds\',\'' + d + '\')">' + x[1] + '<small>' + (+d.slice(5, 7)) + '/' + (+d.slice(8, 10)) + '</small></button>'; }).join('');
    var tmB = ['10:00', '14:00', '19:00'].map(function (t) { return '<button type="button" class="' + (SCH.hm === t ? 'on' : '') + '" onclick="HOME_V2.schedSet(\'hm\',\'' + t + '\')">' + t + '</button>'; }).join('') +
      '<button type="button" class="' + (!SCH.hm ? 'on' : '') + '" onclick="HOME_V2.schedSet(\'hm\',\'\')">시각 없이</button>';
    var h = '<h1>📅 일정 넣기</h1>';
    if (SCH.done) {
      var D = SCH.done;
      return h + '<div class="sch-ok"><b>✓ 넣었어요</b><span>' + E(D.label) + '</span></div>' +
        (D.ics ? '<div class="sub" style="margin-top:8px">📲 폰 달력 파일도 받았어요 — 끄려면 달력 탭 맨 아래 「폰 달력에도 담기」</div>' : '') +
        '<button type="button" class="btn p" style="margin-top:12px" onclick="HOME_V2.schedIcs()">📲 폰 달력에 ' + (D.ics ? '다시 받기' : '넣기') + ' <small style="font-weight:600;opacity:.85">아이폰 · 갤럭시</small></button>' +
        '<a class="btn g" style="margin-top:8px" target="_blank" rel="noopener" href="' + E(D.gcal) + '">Google 캘린더로</a>' +
        '<div class="sub" style="margin-top:8px">받은 파일을 누르면 폰 달력이 「추가」 를 물어요 · 알림은 그 시각에 울려요</div>' +
        '<button type="button" class="btn g" style="margin-top:12px" onclick="HOME_V2.sched()">＋ 하나 더 넣기</button>';
    }
    h += '<div class="seg2"><button type="button" class="' + (SCH.tab === 'me' ? 'on' : '') + '" onclick="HOME_V2.schedSet(\'tab\',\'me\')">📌 내 일정</button>' +
      '<button type="button" class="' + (SCH.tab === 'cus' ? 'on' : '') + '" onclick="HOME_V2.schedSet(\'tab\',\'cus\')">👤 고객 일정</button></div>';
    h += '<h2>언제</h2><div class="chipr">' + dayB + '<label class="pick">📆 다른 날<input type="date" value="' + E(SCH.ds) + '" onchange="HOME_V2.schedSet(\'ds\',this.value)"></label></div>';
    h += '<div class="chipr" style="margin-top:6px">' + tmB + '<label class="pick">🕘 시각<input type="time" value="' + E(SCH.hm) + '" onchange="HOME_V2.schedSet(\'hm\',this.value)"></label></div>';
    h += '<div class="sub" style="margin-top:6px">' + E(SCH.ds ? (+SCH.ds.slice(5, 7)) + '월 ' + (+SCH.ds.slice(8, 10)) + '일' + (SCH.hm ? ' ' + SCH.hm : ' · 시각 없음') : '날짜를 골라 주세요') + '</div>';
    if (SCH.tab === 'me') {
      h += '<h2>무엇</h2>' + whatHtml() + '<input id="mcalMyT" class="sch-in" style="margin-top:6px" type="text" maxlength="80" placeholder="한 줄로 (예: 지점 회의 · 홍○동님 보장분석)">' +
        '<input id="mcalMyH" type="hidden" value="' + E(SCH.hm) + '">' +
        '<button type="button" class="btn p" style="margin-top:12px" onclick="HOME_V2.schedPut()">넣기</button>';
    } else {
      if (!SCH.what) SCH.what = WHAT[0][1];
      h += '<h2>누구</h2>' + (cs.length ? '<select id="mcalCusId" class="sch-in">' + cs.map(function (c) { var nm = T(function () { return g.mcalName(c); }, '') || c.name_masked || '고객'; return '<option value="' + E(c.id) + '"' + (c.id === SCH.cid ? ' selected' : '') + '>' + E(nm) + '</option>'; }).join('') + '</select>'
        : '<div class="sub">고객 명단을 아직 못 읽었어요 — 고객 탭을 한 번 열면 여기서 고를 수 있어요</div>') +
        (typeof g.cregOpen === 'function' ? '<button type="button" class="sch-add" onclick="HOME_V2.close();cregOpen()">➕ 명단에 없으면 — 새 고객 추가</button>' : '') +
        '<h2>무엇</h2>' + whatHtml() + '<input id="mcalCusHow" type="hidden" value="' + E(SCH.what) + '">' +
        '<input id="mcalCusNote" class="sch-in" style="margin-top:6px" type="text" maxlength="140" placeholder="무엇을 할지 한 줄 (예: 보장분석 설명)">' +
        (cs.length ? '<button type="button" class="btn p" style="margin-top:12px" onclick="HOME_V2.schedPut()">넣기</button>' : '');
    }
    return h;
  }
  function schedOpen(o) {
    o = o || {};
    SCH.done = null; SCH.tab = o.cid ? 'cus' : (SCH.tab || 'me'); SCH.cid = o.cid || ''; SCH.what = ''; if (!SCH.ds) SCH.ds = ymdAdd(0);
    sheet('<div id="hv2Sch">' + schedHtml() + '</div>');
  }
  function schedPaint() {
    var b = el('hv2Sch'); if (b && b.parentNode) { b.innerHTML = schedHtml(); return; }
    var sh = el('hv2Sheet'); if (sh) sh.innerHTML = '<div class="grab"></div><div id="hv2Sch">' + schedHtml() + '</div>';   /* 칸을 못 찾으면 시트째 */
  }
  function schedSet(k, v) {
    var keep = { t: (el('mcalMyT') || {}).value, n: (el('mcalCusNote') || {}).value, c: (el('mcalCusId') || {}).value };
    SCH[k] = v || '';
    if (keep.c) SCH.cid = keep.c;
    schedPaint();
    if (keep.t && el('mcalMyT')) el('mcalMyT').value = keep.t;
    if (keep.n && el('mcalCusNote')) el('mcalCusNote').value = keep.n;
  }
  function schedPut() {
    if (!SCH.ds) { try { g.toast('날짜를 먼저 골라 주세요'); } catch (e) {} return; }
    try { g.MCAL.sel = SCH.ds; } catch (e0) {}
    var title = '', label = '', ok = false;
    if (SCH.tab === 'me') {
      var t = ((el('mcalMyT') || {}).value || '').trim(); if (el('mcalMyH')) el('mcalMyH').value = SCH.hm;
      if (SCH.what) { t = t ? SCH.what + ' · ' + t : SCH.what; if (el('mcalMyT')) el('mcalMyT').value = t; }
      if (!t) { try { g.toast('무엇을 하는 일정인지 한 줄만 적어 주세요'); } catch (e1) {} return; }
      try { g.mcalMyPut(); ok = true; } catch (e2) { ok = false; }
      title = t; label = t;
    } else {
      var id = (el('mcalCusId') || {}).value || '', how = (el('mcalCusHow') || {}).value || '', note = ((el('mcalCusNote') || {}).value || '').trim();
      if (!id) { try { g.toast('고객을 먼저 골라 주세요'); } catch (e3) {} return; }
      var c = (T(function () { return g.mcalCusList(); }, []) || []).filter(function (x) { return x.id === id; })[0];
      try { g.mcalCusPut(); ok = true; } catch (e4) { ok = false; }
      title = (T(function () { return g.mcalOutName(c); }, '') || '고객') + ' · ' + how + (note ? ' — ' + note : '');
      label = (T(function () { return g.mcalName(c); }, '') || '고객') + '님 · ' + how + (note ? ' — ' + note : '');
    }
    if (!ok) return;
    var hh = SCH.hm ? +SCH.hm.slice(0, 2) : 9, mm = SCH.hm ? +SCH.hm.slice(3, 5) : 0;
    var st = SCH.ds.replace(/-/g, '') + (SCH.hm ? 'T' + SCH.hm.replace(':', '') + '00' : ''), en = '';
    if (SCH.hm) { var e = new Date(Date.UTC(2000, 0, 1, hh, mm + 30)); en = SCH.ds.replace(/-/g, '') + 'T' + ('0' + e.getUTCHours()).slice(-2) + ('0' + e.getUTCMinutes()).slice(-2) + '00'; }
    else { var d2 = new Date(SCH.ds + 'T00:00:00Z'); d2.setUTCDate(d2.getUTCDate() + 1); en = d2.toISOString().slice(0, 10).replace(/-/g, ''); }
    SCH.done = { ds: SCH.ds, h: hh, m: mm, title: title, label: (+SCH.ds.slice(5, 7)) + '/' + (+SCH.ds.slice(8, 10)) + (SCH.hm ? ' ' + SCH.hm : '') + ' · ' + label,
      gcal: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + st + '/' + en + '&ctz=Asia/Seoul' };
    /* 📲 달력 탭 스위치가 켜져 있으면 그 자리에서 폰 달력 파일까지 (판 X516) */
    try { if (g.CAL_V2 && g.CAL_V2.icsOn()) { SCH.done.ics = true; schedIcs(); } } catch (eI) {}
    schedPaint(); paint();
  }
  function schedIcs() {
    var D = SCH.done; if (!D) return;
    var txt = T(function () { return g.icsBuild('APEX 일정', [{ ds: D.ds, h: D.h, m: D.m, dur: 30, title: D.title, body: '', go: 'mycal' }]); }, '');
    if (!txt) { try { g.toast('폰 달력 파일을 못 만들었어요'); } catch (e) {} return; }
    try {
      var b = new Blob([txt], { type: 'text/calendar;charset=utf-8' }), a = g.document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = 'apex-일정-' + D.ds + '.ics';
      g.document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
      g.toast('달력 파일을 받았어요 — 누르면 폰 달력이 추가를 물어요');
    } catch (e2) { try { g.copyText(txt); } catch (e3) {} }
  }

  /* 💬 보내기 화면 — 오늘 화면 카드의 글(HM_TAMSG.list · text) 그대로. 「보냈어요」 = 이분 끝(hmQfin) */
  function sayOpen(key) {
    var x = rowOf(key); if (!x || !g.MSG_V2) return;
    var items = (T(function () { return g.HM_TAMSG.list(x); }, []) || []).map(function (k) {
      var m = /^m\d+$/.test(k) ? T(function () { return g.MST_TOUCH[+k.slice(1)]; }, null) : null;
      var M = m ? null : (T(function () { return g.TA_MSG.MSG; }, []) || []).filter(function (o) { return o.k === k; })[0];
      return { k: k, lb: m ? m.ic + ' ' + m.t : '📜 ' + ((M && M.t) || k), note: m ? m.why : strip((M && M.note) || ''), text: function (ch) { return msgText(k, x, ch); } };
    });
    g.MSG_V2.open({ who: nameOf(x), tel: T(function () { return g.hmTelOf(x); }, ''), title: T(function () { return g.HM_TAMSG.tag(x); }, '') || '💬 보낼 글', ch: CH, items: items,
      onSent: function () { try { g.hmQfin(key); } catch (e) {} paint(); } });
  }

  /* ── 그리기 ─────────────────────────────────────────────────────── */
  /* 🎯 판 X768 — <b>600클럽 권유를 한 분씩 · 그 일은 「지금 이분」 에서</b>
     (사장님 말씀 2026-12-07 「총 점수만 확인 하도록 — 활동량 점수랑 · 600클럽 각자 점수가 있는데 그 점수에 맞게 하나씩 권유하도록
      분류 하라고 가망 고객들을」 → 시안 3_수정안 「오우 너무 좋은데, 이렇게 권유하게 해주고, 그 디테일을, 오늘 이분에서 할수있도록」).
     ★ 분류표는 <b>한 곳</b>(C6_ACT · c6ActOf) — 고객 단계(stmKeyOf 그대로)마다 600클럽 활동 하나 + 포스터 점수:
       미접촉 · TA · 부재 → 📞 TA 1P · AP · 오늘 첫 약속 → 🧾 초회 4P · 기고객 · 다시 만나는 약속 → 🤝 얼찍 3P ·
       PC(청약 · 옛 CS 포함) → ✍️ 계약 5P · 계약완료 · 증권전달 → 📄 증권 3P · 소개완료 · 기고객 → 🤝 얼찍 3P · 계약 마디 → 🎁 소개 2P (판 X858 — 👥 동행은 「더 하면」 에만).
     ★ <b>아침에 한 번 고정</b> — 그날 처음 그릴 때 권유 명단을 이 기기에 적어 둡니다(apex_c6_day_<누구>_<날짜>).
       예전 「오늘 걸 분」 은 남은 점수만큼 뽑아 낮에 점수가 차면 명단이 줄어, 아침 권유를 했는지 맞춰 볼 수가 없었습니다.
     ★ <b>했나</b> = 기록 먼저 — 통화 장부(그 줄 · 오늘) · 계약일 · 증권 전달일 · 오늘 약속 챙김 · 「지금 이분」 통화 결과 단추 → 저절로 ✓.
       앱이 모르는 건 그 줄 [했어요] 한 번(다시 누르면 취소). 기록이 나중에 생기면 [했어요] 점수는 빠집니다(두 번 안 셈).
     ★ 하루가 끝나도 ✓ 없는 분 = 안 한 것 → 다음 날 맨 앞(한 번만 · 두 번 밀리면 원래 계획대로 — 명단이 안 쌓이게).
     ★ 권유 밖에서 한 것은 ＋ − 만(글자 칸 없음). 점수는 오늘 · 이번 달 <b>총점에만</b> 더해 보입니다(내역 표 없음).
     ★ <b>이 기기에만</b> 담습니다 — 서버 · DB 안 건드림. 팀원 화면을 볼 땐 권유만 보이고 단추는 없습니다. */
  var C6_ACT = {
    ta: { e: '📞', t: 'TA 전화', p: 1, how: '만날 날짜만 잡고 끊기' },
    cho: { e: '🧾', t: '초회상담', p: 4, how: '만나서 펴 놓고 다음 자리 잡기' },
    eol: { e: '🤝', t: '얼찍', p: 3, how: '얼굴 보고 안부 · 보장 점검' },
    dong: { e: '👥', t: '동행상담', p: 10, how: '지점장과 같이 — 일정 될 때만' },
    con: { e: '✍️', t: '계약체결', p: 5, how: '청약 서류 받고 마무리' },
    pol: { e: '📄', t: '증권전달', p: 3, how: '잘 받으셨는지 확인' },
    ref: { e: '🎁', t: '소개 여쭙기', p: 2, how: '소개 한 분 여쭙기' },
    myn: { e: '🗣', t: '지점원 면담', p: 5, how: '' },
    rec: { e: '🧑‍💼', t: '채용미팅', p: 20, how: '' },
    /* 🎓 판 X979 — 사장님 결정 (2026-12-16) 「교육 1번 참석 = 10P」 · 교육 일정은 600클럽 화면에서 직접 적음(c6Ed*) */
    edu: { e: '🎓', t: '교육 참석', p: 10, how: '' }
  };
  var C6_XK = ['ta', 'cho', 'eol', 'dong', 'ref', 'con', 'pol', 'myn', 'rec'];   /* ＋ − 칸 차례 */
  /* 🌈 판 X778 · 사장님 말씀 (2026-12-07) 「600클럽을 다양하게 권유해주고」
     ★ 예전엔 목록 차례대로 다 넣어 한 가지(초회만 · 증권만)로 몰리거나 TA 로만 찼습니다.
       이제 <b>종류를 돌아가며</b> 하나씩(계약 → 초회 → 증권 → 얼찍 → 소개 → 다시 계약 …) — 종류마다 상한 · 권유 몫은 목표 − SNS − TA 5통까지.
     ★ 같은 활동이라도 <b>권하는 말이 분마다 · 날마다 다름</b>(C6_HOW · 고객 키 + 날짜로 고정 — 다시 그려도 안 바뀜).
     ★ 맨 끝 「💡 오늘 한 가지 더」 — 고객 목록에 없는 활동(소개 · 채용 · 얼찍 · 면담)을 날마다 하나씩 돌려 권함. 30P 셈엔 안 넣고 누르면 ＋ − 시트. */
  var C6_CAP = { con: 3, cho: 3, pol: 2, eol: 2, ref: 2 };                        /* 권유에 넣는 수 — 종류마다 */
  var C6_RR = ['con', 'cho', 'pol', 'eol', 'ref'];                                 /* 돌려 고르는 차례 — 돈에 가까운 것부터 */
  var C6_TAMIN = 5;                                                                 /* TA 는 적어도 5통 남김 */
  var C6_HOW = {
    ta: ['만날 날짜만 잡고 끊기', '길게 말고 — 만날 날 두 개 드리고 고르시게', '「잠깐 통화 괜찮으세요?」 로 시작해 날짜만'],
    cho: ['만나서 펴 놓고 다음 자리 잡기', '지금 가진 증권부터 같이 펴 보기', '질문 세 개 먼저 — 설명은 다음 자리에서'],
    eol: ['얼굴 보고 안부 · 보장 점검', '지나는 길에 커피 한 잔 — 요즘 병원 일 여쭙기', '받을 보험금 있는지 같이 보기'],
    con: ['청약 서류 받고 마무리', '서명 전에 보장 세 줄 다시 읽어 드리기', '첫 회 이체일 같이 정하고 마무리'],
    pol: ['잘 받으셨는지 확인', '증권 펴 놓고 보장 세 줄 짚어 드리기', '청구하는 법 한 번 알려 드리기'],
    ref: ['소개 한 분 여쭙기', '「주변에 보험 고민하시는 분 한 분만」', '가족 보장도 같이 봐 드릴지 여쭙기']
  };
  function c6How(a, key) {
    var L = C6_HOW[a]; if (!L || !L.length) return (C6_ACT[a] && C6_ACT[a].how) || '';
    var z = String(key || '') + ymdPlus(0), h = 0, i; for (i = 0; i < z.length; i++) h = (h * 31 + z.charCodeAt(i)) % 9973;
    return L[h % L.length];
  }
  /* 💡 오늘 한 가지 더 — 날마다 하나 · 권유에 이미 있는 종류는 건너뜀 · 면담은 지점장만 */
  var C6_MORE = [
    { a: 'ref', how: '최근 만난 고객 한 분께 「주변에 한 분만」 여쭙기' },
    { a: 'rec', how: '아는 분 한 명께 이 일 이야기 꺼내 보기' },
    { a: 'eol', how: '오래 연락 못 한 기고객 한 분 얼굴 보기' },
    { a: 'myn', how: '팀원 한 명과 10분 — 막힌 것 하나 듣기', lead: 1 }
  ];
  function c6More(P) {
    var lead = c6Goal() === 40, has = {}, L, d = +String(P.td || '').slice(8, 10) || 0;
    (P.items || []).forEach(function (it) { if (!it.opt) has[it.a] = 1; });
    L = C6_MORE.filter(function (m) { return (!m.lead || lead) && !has[m.a]; });
    if (!L.length) L = C6_MORE.filter(function (m) { return !m.lead || lead; });
    return L[d % L.length];
  }
  function c6ActOf(x) {
    if (!x) return '';
    if (x.k === 'db') {
      var s = String(x.tk || '').trim() || '미접촉', sk = stmKeyOf(s);
      return sk === 'ta' ? 'ta' : sk === 'ap' ? 'cho' : sk === 'pc' ? 'con' : sk === 'pdel' ? 'pol' : sk === 'cs' ? 'eol' : '';   /* 판 X858 — PC(청약) = 계약체결 */
    }
    if (x.k === 'appt') { var M = T(function () { return metRow(x); }, null); return !M || MET_PRE.indexOf(M.st) >= 0 ? 'cho' : 'eol'; }
    if (x.k === 'madi') return 'ref';
    if (x.k === 'bd' || x.k === 'sig' || x.k === 'touch' || x.k === 'next') return 'eol';
    return '';
  }
  /* 내 화면일 때만 담고 단추를 냄 — 팀 전체(who 빈 글) · 팀원 화면은 보기만 */
  function c6Me() { var me = T(function () { return g.arMyId(); }, '') || ''; return me ? who() === me : true; }
  function c6Key(ds) { return 'apex_c6_day_' + (who() || T(function () { return g.arMyId(); }, '') || 'me') + '_' + ds; }
  function c6Ld(ds) { var o = T(function () { return JSON.parse(g.localStorage.getItem(c6Key(ds)) || 'null'); }, null); return o && typeof o === 'object' ? o : null; }
  function c6Sv(ds, o, noUp) {
    try { g.localStorage.setItem(c6Key(ds), JSON.stringify(o)); } catch (e) {}
    if (!noUp) c6Up(ds);
  }
  /* ☁️ 판 X770 — 사장님 말씀 「전체 다 공유 되도록! 해야지」: 폰 · PC 가 같은 오늘 권유 · [했어요] · ＋ − 를 봄.
     새 표 없이 체크판이 쓰는 daily_checks(내 줄만 읽고 쓰기 · RLS member_id = auth.uid())에 scope 'c600' 하루 한 줄.
     합치기 — 아침 권유는 <b>먼저 짠 쪽</b>(고정이 안 흔들림) · [했어요] · ＋ − 는 <b>고객 · 항목마다 나중에 누른 쪽</b>(mu · xu 시각) */
  var C6S = { at: 0, busy: false, t: {}, tm: 0 }, C6_SC = 'c600';
  function c6SyncMe() { var me = T(function () { return g.arMyId(); }, '') || ''; return me && who() === me ? me : ''; }
  function c6Mg(l, s) {
    if (!s || typeof s !== 'object' || !s.plan) return l;
    if (!l || typeof l !== 'object' || !l.plan) return JSON.parse(JSON.stringify(s));
    var sp = String(s.at || '99') <= String(l.at || '99'), r = JSON.parse(JSON.stringify(sp ? s : l)), o = sp ? l : s;
    var dn = {}; (o.plan || []).concat(o.opt ? [o.opt] : []).forEach(function (it) { if (it && it.dn) dn[it.key] = 1; });
    (r.plan || []).concat(r.opt ? [r.opt] : []).forEach(function (it) { if (it && dn[it.key]) it.dn = 1; });
    var lm = l.man || {}, sm = s.man || {}, lu = l.mu || {}, su = s.mu || {}, man = {}, mu = {}, k;
    var ks = {}; [lm, sm, lu, su].forEach(function (m) { for (k in m) if (Object.prototype.hasOwnProperty.call(m, k)) ks[k] = 1; });
    Object.keys(ks).forEach(function (k2) {
      var a = +lu[k2] || 0, b = +su[k2] || 0, v = a === b ? (sm[k2] || lm[k2]) : b > a ? sm[k2] : lm[k2];
      if (v) man[k2] = v; if (a || b) mu[k2] = Math.max(a, b);
    });
    var lx = l.x || {}, sx = s.x || {}, lxu = l.xu || {}, sxu = s.xu || {}, x = {}, xu = {};
    C6_XK.forEach(function (k3) {
      var a = +lxu[k3] || 0, b = +sxu[k3] || 0, v = a === b ? Math.max(+lx[k3] || 0, +sx[k3] || 0) : b > a ? +sx[k3] || 0 : +lx[k3] || 0;
      if (v > 0) x[k3] = v; if (a || b) xu[k3] = Math.max(a, b);
    });
    var tp = {}; [l.tp || {}, s.tp || {}].forEach(function (m) { for (var d in m) if (Object.prototype.hasOwnProperty.call(m, d) && m[d] && (!tp[d] || +m[d][1] > +tp[d][1])) tp[d] = m[d]; });
    r.tp = tp;   /* 🏆 판 X780 — 기기마다 나중 것 */
    var ed = {}; [l.ed || {}, s.ed || {}].forEach(function (m) { for (var q in m) if (Object.prototype.hasOwnProperty.call(m, q) && m[q] && (!ed[q] || +m[q][1] > +ed[q][1])) ed[q] = m[q]; });
    r.ed = ed;   /* 🎓 판 X979 — 교육 ✓ 는 교육마다 나중에 누른 쪽 */
    r.man = man; r.mu = mu; r.x = x; r.xu = xu; r.ep = +l.ep || 0;   /* 점수는 이 기기가 다시 셈(오늘) — 받은 날만 서버 것 */
    return r;
  }
  /* 같은가 — 사람이 정한 것만 견줌(점수 ep 는 기기마다 다시 세므로 빼야 서로 밀고 당기지 않음) */
  function c6Sig(o) {
    if (!o || !o.plan) return '';
    return JSON.stringify([o.at, (o.plan || []).map(function (it) { return it.key + (it.dn ? '+' : ''); }), o.opt ? o.opt.key + (o.opt.dn ? '+' : '') : '', o.man || {}, o.mu || {}, o.x || {}, o.xu || {}, o.tp || {}, o.ed || {}]);
  }
  function c6Up(ds) {   /* 0.8초 모아 한 번 */
    if (!c6SyncMe()) return;
    C6S.t[ds] = 1;
    try { g.clearTimeout(C6S.tm); } catch (e) {}
    try { C6S.tm = g.setTimeout(c6Flush, 800); } catch (e2) { c6Flush(); }
  }
  function c6Flush() {
    var me = c6SyncMe(), sb = prefSb(), L = Object.keys(C6S.t); C6S.t = {};
    if (!me || !sb) return;
    L.forEach(function (ds) {
      try {
        /* 올리기 전에 서버 것을 한 번 읽어 합침 — 다른 기기가 먼저 누른 것을 덮지 않게. 못 읽으면 안 올림 */
        sb.from('daily_checks').select('items').eq('member_id', me).eq('scope', C6_SC).eq('check_date', ds).maybeSingle().then(function (r) {
          if (!r || r.error) return;
          var l = c6Ld(ds), m = c6Mg(l, r.data && r.data.items); if (!m || !m.plan) return;
          if (c6Sig(m) !== c6Sig(l)) { c6Sv(ds, m, 1); paint(); }
          sb.from('daily_checks').upsert({ member_id: me, check_date: ds, scope: C6_SC, items: m, updated_at: new Date().toISOString() },
            { onConflict: 'member_id,check_date,scope' }).then(function () {}, function () {});
        }, function () {});
      } catch (e) {}
    });
  }
  function c6Pull(force) {   /* 그릴 때 — 1분에 한 번만 다른 기기 것을 받아 합침(이번 달 · 어제 못 한 분까지 40일) */
    var me = c6SyncMe(), sb = prefSb(), now = Date.now();
    if (!me || !sb || C6S.busy || (!force && now - C6S.at < 60000)) return;
    C6S.busy = true; C6S.at = now;
    try {
      sb.from('daily_checks').select('check_date,items').eq('member_id', me).eq('scope', C6_SC).gte('check_date', ymdPlus(-40)).then(function (r) {
        C6S.busy = false;
        if (!r || r.error || c6SyncMe() !== me) return;
        var ch = false, seen = {}, td = ymdPlus(0);
        (r.data || []).forEach(function (row) {
          var ds = String((row && row.check_date) || '').slice(0, 10); if (!ds) return; seen[ds] = 1;
          var l = c6Ld(ds), m = c6Mg(l, row.items); if (!m || !m.plan) return;
          if (c6Sig(m) !== c6Sig(l)) { c6Sv(ds, m, 1); ch = true; }
          if (c6Sig(m) !== c6Sig(row.items)) c6Up(ds);
        });
        if (!seen[td] && c6Ld(td)) c6Up(td);   /* 이 기기에만 있는 오늘 → 올림 */
        if (ch) paint();
      }, function () { C6S.busy = false; });
    } catch (e) { C6S.busy = false; }
  }
  function c6Gc() {   /* 두 달 넘은 날 지움 */
    var old = ymdPlus(-70), pre = 'apex_c6_day_', dead = [];
    try { for (var i = 0; i < g.localStorage.length; i++) { var k = g.localStorage.key(i); if (k && k.indexOf(pre) === 0 && k.slice(-10) < old) dead.push(k); } } catch (e) {}
    dead.forEach(function (k) { try { g.localStorage.removeItem(k); } catch (e) {} });
  }
  /* 🏆 판 X780 — 오늘 총점(tp)을 내 c600 줄에 <b>기기마다</b> [점수, 시각]으로 — 팀장 아침 점검 카톡이 읽음(am-v2).
     창(앱을 연 한 번)마다 제 칸만 쓰므로 폰 · PC 가 서로 덮지 않고, 읽을 땐 가장 나중에 적힌 것. 바뀔 때만 담고 칸은 최근 6개만 남김. */
  var C6_DEV = 'd' + Math.random().toString(36).slice(2, 9);
  function c6Dev() { return C6_DEV; }
  function c6Tp(p) {
    if (!c6SyncMe()) return;
    var td = ymdPlus(0), o = c6Ld(td); if (!o || !o.plan) return;
    var d = c6Dev(); o.tp = o.tp || {};
    if (o.tp[d] && +o.tp[d][0] === +p) return;
    o.tp[d] = [+p || 0, Date.now()];
    var ks = Object.keys(o.tp).sort(function (x, y) { return (+o.tp[y][1] || 0) - (+o.tp[x][1] || 0); });
    ks.slice(6).forEach(function (k) { delete o.tp[k]; });
    c6Sv(td, o);
  }
  function c6DbRow(id) { var L = T(function () { return g.AR.db; }, []) || [], i; for (i = 0; i < L.length; i++) if (L[i] && L[i].id === id) return L[i]; return null; }
  /* 🌱 판 X1092 — 300클럽 · 600클럽 기준 한 곳 (설명은 C6_PT 위) */
  var C6_START_LS = 'apex_c6_start_v1';
  var C6_CLUBS = { c300: { id: 'c300', nm: '300클럽', day: 15, mon: 300 }, c600: { id: 'c600', nm: '600클럽', day: 30, mon: 600 }, bm: { id: 'bm', nm: '600클럽', day: 40, mon: 800 } };
  var C6_NEW_MON = 6;   /* 위촉 뒤 몇 달까지 300클럽 — 사장님 말씀 「6개월이내」 */
  function c6Start() {
    var v = T(function () { return g.localStorage.getItem(C6_START_LS); }, '') || '';
    return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : '';
  }
  function c6NewEnd(st) {   /* 위촉일 + 6개월 (그날부터 600클럽) */
    if (!st) return '';
    var y = +st.slice(0, 4), m = +st.slice(5, 7) - 1 + C6_NEW_MON, d = +st.slice(8, 10);
    y += Math.floor(m / 12); m = m % 12;
    var last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); if (d > last) d = last;
    return y + '-' + (m < 9 ? '0' : '') + (m + 1) + '-' + (d < 10 ? '0' : '') + d;
  }
  function c6Club(td) {
    if (T(function () { return g.OS.profile.role; }, '') === 'branch_manager') return C6_CLUBS.bm;
    var st = c6Start(); td = td || ymdPlus(0);
    return st && st <= td && td < c6NewEnd(st) ? C6_CLUBS.c300 : C6_CLUBS.c600;
  }
  function c6StartSet(v) {
    v = String(v || '').trim();
    if (v && (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v > ymdPlus(0))) return;   /* 앞날 위촉일은 안 받음 */
    try { if (v) g.localStorage.setItem(C6_START_LS, v); else g.localStorage.removeItem(C6_START_LS); } catch (e) {}
    paint(); T(function () { c6PgPaint(); return 1; }, 0);
  }
  /* 펼친 칸 · 600클럽 화면 맨 위 한 줄 — 지금 어느 기준으로 세는지 + 위촉일 넣는 칸 */
  function c6ClubHtml() {
    var C = c6Club(), st = c6Start(), end = c6NewEnd(st), td = ymdPlus(0);
    if (C.id === 'bm') return '';
    var say = C.id === 'c300' ? '🌱 <b>300클럽</b>으로 셉니다 — 하루 ' + C.day + 'P · 한 달 ' + C.mon + 'P · <b>' + end + '</b>부터 600클럽'
      : st && st > td ? '위촉일이 앞날이에요 — 다시 넣어 주세요'
      : st ? '🏆 <b>600클럽</b>으로 셉니다 — 위촉 6개월이 지났어요 (' + st + ' 위촉)'
      : '입사 6개월 안이세요? 위촉일을 넣으면 <b>300클럽</b>(하루 15P · 한 달 300P)으로 셉니다';
    return '<div class="c6club' + (C.id === 'c300' ? ' new' : '') + '" data-c6club="' + C.id + '"><span>' + say + '</span>' +
      '<label>위촉일 <input type="date" max="' + td + '" value="' + st + '" onchange="HOME_V2.c6Start(this.value)"></label></div>';
  }
  function c6Goal() { return c6Club().day; }
  function c6SnsDay(td) { var wd = new Date(td + 'T00:00:00Z').getUTCDay(); return [1, 2, 4, 5].indexOf(wd) >= 0; }
  /* 이 줄은 오늘 했나 — rec = 기록으로 앎(이미 기본 점수에 듦) · fin = 「지금 이분」 통화 결과로 끝냄 · man = [했어요] · '' = 아직 */
  function c6St(it, td, man) {
    if (it.k === 'appt') { if (T(function () { return g.hmIsDone(it.key) || g.hmQdone(it.key); }, false)) return 'rec'; }
    else if (it.k === 'db' && it.id) {
      if (it.a === 'ta' && (T(function () { return g.AR.calls; }, []) || []).some(function (c) { return c && c.b === it.id && c.d === td; })) return 'rec';
      if (it.a === 'con' || it.a === 'pol') { var r = c6DbRow(it.id); if (r && String(r[it.a === 'con' ? 'cAt' : 'pAt'] || '').slice(0, 10) === td) return 'rec'; }
      if (it.a === 'ta' && T(function () { return g.hmQdone(it.key); }, false)) return 'fin';
    }
    return man ? 'man' : '';
  }
  function c6Item(x, a, c) { return { key: x.key, id: x.id || '', k: x.k, a: a, t: x.t || '', s: x.kt || x.tk || '', c: c || 0 }; }
  /* 오늘 권유 — 처음이면 짜서 적어 두고, 있으면 읽어서 했나만 다시 봄 */
  var C6_PAINT = false, C6_MEMO = null;   /* 한 번 그릴 때 카드마다 다시 읽지 않게 — 그리는 동안만 */
  function c6Plan() {
    if (C6_PAINT && C6_MEMO) return C6_MEMO;
    if (!T(function () { return g.AR.loaded; }, false)) return null;
    var td = ymdPlus(0), o = c6Ld(td), dirty = false;
    /* 🌱 판 X1092 — 아침에 짠 권유는 그날 고정이지만, 목표가 바뀌면(위촉일을 넣어 300클럽 ↔ 600클럽) 다시 짬 — 「30P = …」 가 15P 목표 옆에 남지 않게(0-1번).
       이미 한 것([했어요] · ＋ −)은 그대로 들고 감 */
    var keep = o && o.plan && +o.goal && +o.goal !== c6Goal() ? o : null; if (keep) o = null;
    if (!o || !o.plan) {
      var S = T(function () { return g.hmSteps(); }, []) || [], have = {}, plan = [], carry = [], prev = null;
      for (var b = 1; b <= 5 && !prev; b++) { var po = c6Ld(ymdPlus(-b)); if (po && po.plan) prev = po; }
      /* ↩ 어제 못 한 분 — 한 번만 밀어 줌 */
      if (prev) prev.plan.forEach(function (it) { if (it && !it.dn && !(prev.man || {})[it.key] && !(it.c > 0)) carry.push(it); });
      var byKey = {}, byId = {};
      S.forEach(function (x) { if (x && x.key) byKey[x.key] = x; if (x && x.id) byId[x.k + ':' + x.id] = x; });
      carry.forEach(function (it) {
        var x = byKey[it.key] || byId[it.k + ':' + it.id], a = x ? c6ActOf(x) : '';
        if (x && a && !have[x.key]) { have[x.key] = 1; plan.push(c6Item(x, a, 1)); }
      });
      var cnt = {}, opt = null, ta = [], Q6 = {};
      lightOrd(S).forEach(function (x) {
        if (!x || !x.key || have[x.key]) return;
        var a = c6ActOf(x); if (!a) return;
        if (a === 'ta') { ta.push(x); return; }
        if (a === 'dong') { if (!opt) opt = c6Item(x, a); return; }
        (Q6[a] = Q6[a] || []).push(x);
      });
      var goal = c6Goal(), sns = c6SnsDay(td), sum = 0;
      plan.forEach(function (it) { if (it.a !== 'ta') { sum += C6_ACT[it.a].p; cnt[it.a] = (cnt[it.a] || 0) + 1; } });
      /* 🌈 돌려 고르기 — 한 바퀴에 종류마다 한 분 · 권유 몫(목표 − SNS − TA 5통)을 넘기 전까지 (2P 까지는 넘어도 됨) */
      var bud = goal - (sns ? 5 : 0) - C6_TAMIN, took = true;
      while (took) {
        took = false;
        C6_RR.forEach(function (a) {
          var q = Q6[a]; if (!q || !q.length || (cnt[a] || 0) >= (C6_CAP[a] || 9)) return;
          if (sum && sum + C6_ACT[a].p > bud + 2) return;
          var x = q.shift(); cnt[a] = (cnt[a] || 0) + 1; have[x.key] = 1; plan.push(c6Item(x, a)); sum += C6_ACT[a].p; took = true;
        });
      }
      /* 👥 판 X858 — 동행은 예전엔 그때 뜻 「PC = 제안」 분이었습니다. 이제 PC 는 청약이라 그분들은 ✍️ 계약 권유로 서고,
         권유에 못 든 청약 분이 남으면 그 첫 분을 「더 하면 · 지점장과 같이」 로 — 같은 분을 두 줄에 세우지 않습니다 */
      if (!opt && Q6.con && Q6.con.length) opt = c6Item(Q6.con[0], 'dong');
      var tc = Math.max(0, goal - sum - (sns ? 5 : 0)), had = plan.filter(function (it) { return it.a === 'ta'; }).length;
      ta.slice(0, Math.max(0, tc - had)).forEach(function (x) { have[x.key] = 1; plan.push(c6Item(x, 'ta')); });
      var nw = new Date();
      o = { at: ('0' + nw.getHours()).slice(-2) + ':' + ('0' + nw.getMinutes()).slice(-2), goal: goal, sns: sns, tc: tc, plan: plan, opt: opt, man: {}, x: {}, ep: 0 };
      /* 🌱 판 X1122 — 다시 짤 때 이미 한 것은 <b>다</b> 들고 감([했어요] man · ＋ − x · 교육 ✓ ed · 고친 때 mu · xu …) — 짠 것(권유 명단 · 목표)만 새로 */
      if (keep) for (var kk in keep) if (Object.prototype.hasOwnProperty.call(keep, kk) && !/^(at|goal|sns|tc|plan|opt)$/.test(kk)) o[kk] = keep[kk];
      dirty = true; c6Gc();
    }
    o.man = o.man || {}; o.x = o.x || {};
    var inPlan = {}, items = (o.plan || []).concat(o.opt ? [o.opt] : []).map(function (it) {
      inPlan[it.key] = 1;
      var st = c6St(it, td, o.man[it.key]);
      if (st && !it.dn && st !== 'man') { it.dn = 1; dirty = true; }
      return { key: it.key, id: it.id, k: it.k, a: it.a, t: it.t, s: it.s, c: it.c || 0, st: st, opt: o.opt && it.key === o.opt.key };
    });
    var extra = Object.keys(o.man).filter(function (k) { return !inPlan[k]; }).map(function (k) {
      var m = o.man[k] || {}; return { key: k, id: m.id || '', k: m.k || '', a: m.a, t: m.t || '', s: '', c: 0, st: c6St({ key: k, id: m.id, k: m.k, a: m.a }, td, 1), opt: false };
    });
    /* 점수 — 기본(기록)에 더할 몫만: 약속 초회는 만남 3P 와의 차 · 끝냄 · [했어요] 는 그 활동 점수 · ＋ − 는 개수 × 점수 */
    var ep = 0, pend = [];
    items.concat(extra).forEach(function (it) {
      var A = C6_ACT[it.a]; if (!A || (it.opt && !it.st)) return;
      if (it.st === 'rec') { if (it.k === 'appt' && it.a === 'cho') ep += A.p - C6_PT.meet; }
      else if (it.st === 'fin' || it.st === 'man') ep += A.p;
      else if (it.a !== 'ta' && !it.opt) pend.push(it);
    });
    C6_XK.forEach(function (k) { ep += (C6_ACT[k].p) * Math.max(0, +o.x[k] || 0); });
    var edOn = c6EdOn(o, td); ep += c6EdPs(edOn.map(function (id) { return c6EdById(id, td); }));   /* 🎓 판 X979 — 오늘 교육 ✓ 하나에 10P */
    if (o.ep !== ep) { o.ep = ep; dirty = true; }
    if (dirty && c6Me()) c6Sv(td, o);
    var R = { td: td, at: o.at, goal: o.goal || c6Goal(), sns: !!o.sns, tc: o.tc || 0, items: items, extra: extra, ep: ep, pend: pend, x: o.x, me: c6Me(), ed: edOn };
    if (C6_PAINT) C6_MEMO = R;
    return R;
  }
  function c6Find(P, key) { var L = P ? P.items.concat(P.extra) : [], i; for (i = 0; i < L.length; i++) if (L[i].key === key) return L[i]; return null; }
  /* 「지금 이분」 카드 맨 위 한 줄 — 이분께 할 600클럽 활동 · 점수 · [했어요] */
  function c6StripHtml(x) {
    var a = c6ActOf(x); if (!a) return '';
    var A = C6_ACT[a], P = T(function () { return c6Plan(); }, null), it = c6Find(P, x.key), st = it ? it.st : '';
    var btn = !P || !P.me ? '' : st === 'rec' || st === 'fin' ? '<span class="c6x-ok">✓ ' + (st === 'rec' ? '기록' : '끝냄') + '</span>'
      : '<button type="button" class="c6x-b' + (st === 'man' ? ' on' : '') + '" onclick="HOME_V2.c6Did(\'' + Q(x.key) + '\')">' + (st === 'man' ? '✓ 했어요' : '했어요') + '</button>';
    var tag = it && !it.opt && P.items.indexOf(it) >= 0 ? (it.c ? ' · ↩ 어제 못 한 분' : ' · 🎯 오늘 권유') : it && it.opt ? ' · 👥 더 하면' : '';
    /* 🤖 판 X1007 — 카드 줄이기: 「🏆 600클럽 · 🎯 오늘 권유」 머리 줄을 따로 안 세우고 아래 한 줄(small) 맨 앞에 — 한 줄 + [했어요] */
    var how = A.how ? (it && it.opt ? A.how : c6How(a, x.key)) : '';
    return '<div class="c6x' + (st ? ' done' : '') + '" data-k="' + E(x.key) + '"><span class="c6x-e">' + A.e + '</span><div class="c6x-t"><b>🏆 ' + E(A.t) + ' <em>' + A.p + 'P</em></b>' +
      '<small><i class="c6x-l">' + c6Club().nm + E(tag) + '</i>' + (how ? ' · ' + E(how) : '') + '</small></div>' + btn + '</div>';
  }
  /* 🎯 오늘 권유 — 한 분에 하나씩. 판 X772 부터 「🏆 고객관리 [600클럽]」 머리 줄을 펴면 그 밑에 섬. 이름을 누르면 그분 「지금 이분」 카드로.
     줄마다 같은 틀 — 그림 36 · 이름 · 활동 · 점수 한 줄 · 어떻게 한 줄 · 오른쪽 단추 폭 76 (사장님 말씀 「각 자간들 맞춰서」) */
  function c6RecHtml() {
    var P = T(function () { return c6Plan(); }, null); if (!P) return '';
    var non = P.items.filter(function (it) { return it.a !== 'ta' && !it.opt; }), ta = P.items.filter(function (it) { return it.a === 'ta'; }), op = P.items.filter(function (it) { return it.opt; })[0];
    if (!non.length && !ta.length && !P.sns && !op) return '';
    var sns = !!(T(function () { return g.hmMsCk(); }, {}) || {}).d10, sum = 0, tot = non.length + ta.length, ok = P.items.filter(function (it) { return it.st && !it.opt; }).length;
    non.forEach(function (it) { sum += C6_ACT[it.a].p; });
    var go = function (it) { return 'HOME_V2.c6Go(\'' + Q(it.key) + '\',\'' + Q(it.id) + '\')'; };
    var btn = function (it) {
      if (!P.me) return '';
      if (it.st === 'rec' || it.st === 'fin') return '<span class="c6r-ok">✓ ' + (it.st === 'rec' ? '기록' : '끝냄') + '</span>';
      return '<button type="button" class="c6r-b' + (it.st === 'man' ? ' on' : '') + '" onclick="HOME_V2.c6Did(\'' + Q(it.key) + '\')">' + (it.st === 'man' ? '✓ 했어요' : '했어요') + '</button>';
    };
    var line = function (cls, on, ic, b, p, sm, right, below) {
      return '<div class="c6r-i' + cls + '"><' + (on ? 'button type="button" class="c6r-n" onclick="' + on + '"' : 'div class="c6r-n"') + '><span class="ic">' + ic + '</span>' +
        '<span class="tx"><b><span>' + b + '</span><em>' + p + '</em></b><small>' + sm + '</small></span></' + (on ? 'button' : 'div') + '>' + (right || '') + (below || '') + '</div>';
    };
    var row = function (it, tag) {
      var A = C6_ACT[it.a];
      return line((it.st ? ' done' : '') + (it.c ? ' carry' : '') + (it.opt ? ' opt' : ''), go(it), A.e, E(nameOf({ t: it.t })) + '님 · ' + E(A.t), (it.st ? '+' : '') + A.p + 'P',
        E(tag || (it.c ? '↩ 어제 못 한 분 · ' : '') + (it.s ? it.s + ' · ' : '') + c6How(it.a, it.key)), btn(it), c6StgHtml(it));
    };
    var taOk = ta.filter(function (it) { return it.st; }).length, calls = misCalls() || 0;
    var h = '<div class="c6r"><div class="c6r-q"><span><b>' + (sum + (P.sns ? 5 : 0) + P.tc) + 'P</b> = ' + [non.length ? '권유 ' + sum : '', P.sns ? 'SNS 5' : '', 'TA ' + P.tc].filter(Boolean).join(' · ') + '</span><i>' + E(P.at) + ' 고정' + (ok ? ' · ' + ok + ' / ' + tot + ' ✓' : '') + '</i></div>' +
      non.map(function (it) { return row(it); }).join('');
    if (P.sns) h += line(sns ? ' done' : '', 'HOME_V2.mis(4)', '📣', 'SNS 1건', (sns ? '+' : '') + '5P', '오늘 올리는 날 · 체크판 SNS ✓ 하면 저절로', sns ? '<span class="c6r-ok">✓ 체크판</span>' : '');
    /* 📞 판 X780 — 「TA 이름 조그맣게 띄워줬는데 그 부분도 다시 확인」: 작은 이름 칩 대신 위와 같은 줄 틀(이름 · 권하는 말 · [했어요] · 단계 칩) ·
       네 분까지 보이고 나머지는 「더 보기」(이 화면 동안만) */
    if (P.tc) {
      h += line(taOk >= ta.length && ta.length ? ' done' : '', '', '📞', 'TA 전화 ' + P.tc + '통', P.tc + 'P', '오늘 건 통화 ' + calls + '통' + (ta.length ? ' · 아래 ' + ta.length + '분부터' : '') + ' · 통화 기록으로 저절로 셈', '');
      var tv = C6_TAALL ? ta : ta.slice(0, C6_TAN);
      h += tv.map(function (it) { return row(it); }).join('');
      if (ta.length > C6_TAN) h += '<button type="button" class="c6r-more" onclick="HOME_V2.c6TaAll()" aria-expanded="' + (C6_TAALL ? 'true' : 'false') + '">' + (C6_TAALL ? '접기 ⌃' : '📞 TA ' + (ta.length - C6_TAN) + '분 더 보기 ⌄') + '</button>';
    }
    if (op) h += row(op, '👥 더 하면 · ' + (op.s ? op.s + ' · ' : '') + C6_ACT.dong.how);
    var mo = c6More(P), MA = mo && C6_ACT[mo.a], mx = mo && P.x ? Math.max(0, +P.x[mo.a] || 0) : 0;
    if (MA && P.me) h += line(' more' + (mx ? ' done' : ''), 'HOME_V2.c6Ex()', MA.e, '💡 오늘 한 가지 더 · ' + E(MA.t), '+' + MA.p + 'P', E(mo.how) + ' · 했으면 ＋', mx ? '<span class="c6r-ok">✓ ' + mx + '번</span>' : '');
    if (P.me) h += '<button type="button" class="c6r-x" onclick="HOME_V2.c6Ex()"><span>＋ 권유 밖에서 한 것' + (P.ep && C6_XK.some(function (k) { return +P.x[k] > 0; }) ? ' · 더함' : '') + '</span><span>›</span></button>';
    return h + '</div>';
  }
  /* 🔀 판 X780 · 사장님 말씀 (2026-12-08) 「600클럽 추천해주는거에서 여기서 한번에 TA-CS 도 선택해서 넘길수 있도록」
     ★ 권유 줄 밑에 TA · AP · PC · CS 네 칸 — 지금 단계가 켜져 있고, 다른 칸을 누르면 그 자리에서 단계가 넘어감.
     ★ 저장은 있던 hdbTo 한 곳(DB 통합 CRM 단계 올리기와 같은 자 · 내 고객만 · 서버가 막음) — 새 저장 코드 없음.
     ★ 배정 DB 고객(k db)이고 지금 단계가 미접촉 ~ CS 일 때만(계약완료 · 증권전달 뒤로는 날짜가 필요해 여기서 안 넘김).
     👥 판 X782 · 사장님 말씀 (2026-12-08) 「팀원 화면에서도 넘기게」 — 팀원 화면을 볼 때도 섬. 단, 있던 hdbCan 이 <b>참</b>이라고 할 때만
        (대표 · 관리자 = 모두 · 지점장 = 같은 팀 · 서버도 같은 자 migration_87). hdbCan 을 못 읽으면 팀원 화면엔 안 섬(1번). */
  /* 판 X858 — 넘길 수 있는 칸은 TA · AP · PC(청약) 셋. CS(증권 · 소개 · 관리)는 계약일 · 전달일이 있어야 해 여기서 안 넘김(DB 통합 CRM 창) */
  /* 📜 판 X979 — 사장님 말씀 (2026-12-16) 「600클럽 띄어주는거에서 증권전달 칸이 없었어」 → 넷째 칸 증권전달.
     증권 전달일이 아직 없으면 바로 안 넘기고 <b>DB 통합 CRM 의 고치기 창</b>(hdbOpen · 날짜 칸)을 엽니다 —
     날짜 없이 단계만 바꾸면 600클럽 증권 3P 가 안 셈(전달일로 셈) · 새 저장 코드 없음 (5번) */
  var C6_STG = ['TA', 'AP', 'PC', '증권전달'], C6_STG_OK = ['미접촉', '부재', '거절', 'TA', 'AP', 'PC', 'CS', '계약완료', '증권전달'];
  var C6_TAN = 4, C6_TAALL = false;
  function c6StgHtml(it) {
    if (!it || it.k !== 'db' || !it.id) return '';
    var r = c6DbRow(it.id), cur = r ? String(r.stage || '').trim() || '미접촉' : '';
    if (!r || C6_STG_OK.indexOf(cur) < 0 || !c6StgCan(r)) return '';
    var on = cur === 'CS' ? 'PC' : cur;   /* 판 X858 — 옛 뜻 「CS」(청약 중)는 PC 칸이 켜짐 · 누르면 PC 로 바로잡힘 */
    return '<div class="c6r-st"><i>단계</i>' + C6_STG.map(function (st) {
      return '<button type="button" class="' + (st === on ? 'on' : '') + '" onclick="HOME_V2.c6Stg(\'' + Q(it.id) + '\',\'' + st + '\')"' + (st === on ? ' aria-pressed="true"' : '') + '>' + st + '</button>';
    }).join('') + '</div>';
  }
  function c6StgCan(r) { return c6Me() ? T(function () { return g.hdbCan(r) !== false; }, true) : T(function () { return g.hdbCan(r) === true; }, false); }
  function c6Stg(id, st) {
    if (C6_STG.indexOf(st) < 0) return;
    var r = c6DbRow(id); if (!r || String(r.stage || '') === st || !c6StgCan(r)) return;
    if (st === '증권전달' && !r.pAt) { try { g.hdbOpen(id, st); } catch (e) {} return; }
    try { g.hdbTo(id, st); } catch (e) { return; }
    paint();
    try { g.setTimeout(paint, 1200); } catch (e2) {}
  }
  /* 🎓 판 X979 — 600클럽 맨 위 「교육」 (사장님 말씀 2026-12-16 「교육 일정도 만들어서 교육 점수도 넣어줘야 하는데
     교육을 맨 위에 올리고 체크할 수 있도록 해줘」 → 고르신 것 「교육 1번 참석 = 10P」 · 「600클럽에서 새로 적기」).
     ★ 일정 = 이 화면에서 적는 목록 하나(apex_c6edu_v1 · apex_ 라 내 계정의 다른 기기에도 같이 섬 — apex-kv-sync).
       교육 캘린더(edu-cal.html)와는 따로 둡니다(사장님 고르심).
     ★ 참석 ✓ = 오늘 권유가 담기는 그날 한 줄(apex_c6_day_ · daily_checks c600)의 ed — 폰 · PC 가 같은 ✓ 를 봄.
       점수는 C6_ACT.edu 한 곳에서만 · 오늘 총점 · 이번 달에 같이 더해짐(ep).
     ★ 오늘 교육만 ✓ 가 섭니다 — 지난 날 · 다가올 날은 볼 수만(지난 날 ✓ 를 나중에 넣어 점수를 만들지 않게). 팀원 화면에선 안 섬(내 목록). */
  var C6_ED_KEY = 'apex_c6edu_v1';
  /* 🌱 판 X1122 — 사장님 고르심(2026-12-22 「포스터대로 바꾸기」): <b>300클럽</b>일 때 교육 점수는 성장포인트 300클럽 포스터 그대로 —
     반나절 5P · 종일 15P · 행사(CIS) 15P. 일정마다 무엇인지 고릅니다(k). 600클럽 · 지점장은 예전대로 한 번 10P(C6_ACT.edu).
     ★ 점수를 묻는 곳은 c6EdP 하나 — 권유 · 총점 · 머리 · 알림이 다 그것을 부릅니다(5번). 값은 교과서 300클럽 장(data-c3)과 같아야 합니다(check-homev2). */
  var C6_EDU300 = { half: { t: '반나절', p: 5 }, full: { t: '종일', p: 15 }, event: { t: '행사 · CIS', p: 15 } };
  function c6EdK(e) { return e && C6_EDU300[e.k] ? e.k : 'half'; }   /* 고르지 않은 예전 일정은 반나절(작은 쪽 — 점수를 부풀리지 않음) */
  function c6EdP(e) { return c6Club().id === 'c300' ? C6_EDU300[c6EdK(e)].p : C6_ACT.edu.p; }
  function c6EdTxt() { return Object.keys(C6_EDU300).map(function (k) { return C6_EDU300[k].t + ' ' + C6_EDU300[k].p + 'P'; }).join(' · '); }
  function c6EdPs(L) { var n = 0; (L || []).forEach(function (e) { n += c6EdP(e); }); return n; }
  function c6EdById(id, ds) { var L = c6EdDay(ds), i; for (i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function c6EdAll() {
    var L = T(function () { return JSON.parse(g.localStorage.getItem(C6_ED_KEY) || '[]'); }, []);
    return Array.isArray(L) ? L.filter(function (e) { return e && e.id && /^\d{4}-\d{2}-\d{2}$/.test(String(e.d || '')) && String(e.t || '').trim(); }) : [];
  }
  function c6EdSort(a, b) { return (a.d + (a.tm || '99')) < (b.d + (b.tm || '99')) ? -1 : 1; }
  function c6EdDay(ds) { return c6EdAll().filter(function (e) { return e.d === ds; }).sort(c6EdSort); }
  function c6EdOn(o, ds) { var m = (o && o.ed) || {}; return c6EdDay(ds).filter(function (e) { return m[e.id] && +m[e.id][0] === 1; }).map(function (e) { return e.id; }); }
  function c6EdSv(L) {
    var cut = ymdPlus(-62);   /* 두 달 지난 것은 치움 — 목록이 쌓이지 않게 */
    try { g.localStorage.setItem(C6_ED_KEY, JSON.stringify(L.filter(function (e) { return e.d >= cut; }).sort(c6EdSort))); } catch (e) {}
  }
  function c6EdAdd() {
    if (!c6Me()) return;
    var v = function (id) { return T(function () { return String(g.document.getElementById(id).value || '').trim(); }, ''); };
    var d = v('c6edD'), tm = v('c6edT'), t = v('c6edN'), k = v('c6edK');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !t) { try { g.toast('날짜와 교육 이름을 적어 주세요'); } catch (e) {} return; }
    var L = c6EdAll(); L.push({ id: 'e' + Date.now().toString(36), d: d, tm: /^\d{2}:\d{2}$/.test(tm) ? tm : '', t: t.slice(0, 60), k: C6_EDU300[k] ? k : '' });
    c6EdSv(L); paint();
  }
  function c6EdDel(id) {
    if (!c6Me()) return;
    c6EdSv(c6EdAll().filter(function (e) { return e.id !== id; })); paint();
  }
  function c6EdCk(id) {
    if (!c6Me()) return;
    var td = ymdPlus(0), ok = c6EdDay(td).some(function (e) { return e.id === id; }); if (!ok) return;
    var o = c6Ld(td); if (!o || !o.plan) { c6Plan(); o = c6Ld(td); } if (!o || !o.plan) return;
    o.ed = o.ed || {};
    var on = !(o.ed[id] && +o.ed[id][0] === 1);
    o.ed[id] = [on ? 1 : 0, Date.now()];
    if (on) try { g.toast('🎓 +' + c6EdP(c6EdById(id, td)) + 'P — ' + C6_ACT.edu.t); } catch (e) {}
    c6Sv(td, o); paint();
  }
  function c6EdHtml(P) {
    if (!c6Me()) return '';
    var td = ymdPlus(0), on = {}, Td = c6EdDay(td), up = c6EdAll().filter(function (e) { return e.d > td; }).sort(c6EdSort).slice(0, 5);
    ((P && P.ed) || []).forEach(function (id) { on[id] = 1; });
    var can = !!(P && P.me), n = 0, np = 0, c3 = c6Club().id === 'c300';
    var row = function (e, today) {
      var ck = !!on[e.id]; if (ck) { n++; np += c6EdP(e); }
      return '<div class="c6ed-r' + (ck ? ' done' : '') + '"><span class="hm">' + E(today ? (e.tm || '—') : c6Md(e.d) + (e.tm ? ' ' + e.tm : '')) + '</span><b>' + E(e.t) + (c3 ? '<small class="c6ed-k">' + C6_EDU300[c6EdK(e)].t + ' ' + c6EdP(e) + 'P</small>' : '') + '</b>' +
        (today && can ? '<button type="button" class="mini' + (ck ? ' ok' : ' b') + '" onclick="HOME_V2.c6EdCk(\'' + Q(e.id) + '\')"' + (ck ? ' aria-pressed="true"' : '') + '>' + (ck ? '✓ 참석' : '참석 ✓') + '</button>' : '') +
        '<button type="button" class="mini x" aria-label="지우기" onclick="HOME_V2.c6EdDel(\'' + Q(e.id) + '\')">✕</button></div>';
    };
    var h = Td.length ? Td.map(function (e) { return row(e, 1); }).join('') : '<div class="c6ed-none">오늘 적힌 교육이 없어요 — 아래에서 넣으면 참석 ✓ 하나에 ' + (c3 ? c6EdTxt() : C6_ACT.edu.p + 'P') + '</div>';
    var head = '<div class="c6ed-h"><b>🎓 오늘 교육</b><span data-ask="교육600">' + (Td.length ? '참석 ' + n + ' / ' + Td.length + ' · +' + np + 'P' : c3 ? '참석 ✓ 하나에 ' + C6_EDU300.half.p + '~' + C6_EDU300.full.p + 'P' : '참석 1번 ' + C6_ACT.edu.p + 'P') + '</span></div>';
    if (Td.length && !can) h += '<div class="c6ed-none">팀 명단을 다 읽으면 ✓ 가 섭니다</div>';
    if (up.length) h += '<div class="c6ed-up"><small>다가오는 교육</small>' + up.map(function (e) { return row(e, 0); }).join('') + '</div>';
    h += '<div class="c6ed-add"><input id="c6edD" type="date" value="' + td + '" aria-label="교육 날짜"><input id="c6edT" type="time" aria-label="시작 시각">' +
      '<input id="c6edN" type="text" maxlength="60" placeholder="교육 이름 (예: 손해보험 트렌드)" aria-label="교육 이름">' +
      (c3 ? '<select id="c6edK" aria-label="교육 길이">' + Object.keys(C6_EDU300).map(function (k) { return '<option value="' + k + '">' + C6_EDU300[k].t + ' ' + C6_EDU300[k].p + 'P</option>'; }).join('') + '</select>' : '') + '<button type="button" class="mini b" onclick="HOME_V2.c6EdAdd()">＋ 일정 넣기</button></div>';
    return '<div class="c6ed">' + head + h + '</div>';
  }
  function c6Did(key) {
    if (!c6Me()) return;
    var td = ymdPlus(0), o = c6Ld(td); if (!o) { c6Plan(); o = c6Ld(td); } if (!o) return;
    o.man = o.man || {};
    o.mu = o.mu || {}; o.mu[key] = Date.now();
    if (o.man[key]) delete o.man[key];
    else {
      var x = rowOf(key), it = null, L = (o.plan || []).concat(o.opt ? [o.opt] : []), i;
      for (i = 0; i < L.length; i++) if (L[i].key === key) it = L[i];
      var a = it ? it.a : c6ActOf(x); if (!a) return;
      o.man[key] = { id: (it && it.id) || (x && x.id) || '', k: (it && it.k) || (x && x.k) || '', a: a, t: (it && it.t) || (x && x.t) || '' };
      try { if (typeof g.toast === 'function') g.toast('🏆 +' + C6_ACT[a].p + 'P — ' + C6_ACT[a].t); } catch (e) {}
    }
    c6Sv(td, o); paint();
  }
  function c6Go(key, id) {
    close();
    var r = el('hv2Rail'), c = null, i;
    if (r) for (i = 0; i < r.children.length; i++) { var k6 = r.children[i].querySelector('.c6x[data-k]'); if (k6 && k6.getAttribute('data-k') === key) c = r.children[i]; }
    if (c) {
      try { r.scrollTo({ left: c.offsetLeft - r.offsetLeft, behavior: 'smooth' }); } catch (e) { r.scrollLeft = c.offsetLeft - r.offsetLeft; }
      try { r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e2) {}
      return;
    }
    /* 「지금 이분」 에 없는 분(끝냈거나 단계로 좁힘) — 그분 고객 창 */
    try { g.HOME_V2.crm(id, key); } catch (e3) {}
  }
  function c6ExHtml() {
    var o = c6Ld(ymdPlus(0)) || {}, X = o.x || {}, n = 0;
    return '<div class="sub">600클럽 · 오늘</div><h1>＋ 권유 밖에서 한 것</h1><div class="hint">권유에 없던 분께 한 것만 · 내 폰 · 카톡으로 한 통화도 여기 — 누르면 바로 총점에 들어가요</div>' +
      '<div class="c6e">' + C6_XK.map(function (k) {
        var A = C6_ACT[k], v = Math.max(0, +X[k] || 0); n += v * A.p;
        return '<div class="c6e-r' + (v ? ' on' : '') + '"><span>' + A.e + ' ' + E(A.t) + ' <small>' + A.p + 'P</small></span>' +
          '<button type="button" onclick="HOME_V2.c6X(\'' + k + '\',-1)">−</button><b>' + v + '</b><button type="button" class="p" onclick="HOME_V2.c6X(\'' + k + '\',1)">＋</button></div>';
      }).join('') + '</div><div class="c6e-t">권유 밖 합계 <b>+' + n + 'P</b></div>' +
      '<div class="hint">통화 · 계약 · 증권 · 만남 기록 · SNS 는 저절로 세니 여기서 또 누르지 마세요 (두 번 세지 않게)</div>' +
      '<button type="button" class="btn p" onclick="HOME_V2.close()">다 했어요</button>';
  }
  function c6Ex() { if (!c6Me()) return; c6Plan(); sheet(c6ExHtml()); }
  /* 📣 판 X895 — 사장님 말씀 2026-12-14 「보낸 한 장 → 600클럽 활동에 저절로 · TA 1P로 저절로」.
     고객에게 보낼 한 장(apex-insight-news.js)에서 보낸 고객을 적으면 오늘 c600 줄의 ＋ − 칸(x)에 조용히 더함 — 시트를 안 띄움.
     ★ 같은 열쇠(고객)는 하루 한 번만(o.xs) — 같은 분께 두 번 보내도 1P · 내 화면일 때만 · 오늘 줄을 못 짜면 false(안 셈). */
  g.c6Act = function (k, d, key) {
    return T(function () {
      if (!C6_ACT[k] || !c6Me()) return false;
      var td = ymdPlus(0), o = c6Ld(td); if (!o) { c6Plan(); o = c6Ld(td); } if (!o) return false;
      o.xs = o.xs || {}; if (key && o.xs[key]) return 'dup';
      o.x = o.x || {}; o.x[k] = Math.max(0, (+o.x[k] || 0) + (d || 1)); o.xu = o.xu || {}; o.xu[k] = Date.now(); if (key) o.xs[key] = 1;
      c6Sv(td, o); paint(); return true;
    }, false);
  };
  function c6X(k, d) {
    if (!c6Me() || !C6_ACT[k]) return;
    var td = ymdPlus(0), o = c6Ld(td); if (!o) { c6Plan(); o = c6Ld(td); } if (!o) return;
    o.x = o.x || {}; o.x[k] = Math.max(0, (+o.x[k] || 0) + d); o.xu = o.xu || {}; o.xu[k] = Date.now();
    c6Sv(td, o); paint(); sheet(c6ExHtml());
  }
  function paint() {
    T(function () { c6PgPaint(); return 0; }, 0);   /* 🏆 판 X884 — 메뉴의 600클럽 화면이 열려 있으면 같이 */
    var box = el('hv2'); if (!box) return;
    /* 🔎 판 X597 — 큰 글씨는 <b>그릴 때마다</b> 몸에 얹습니다. 한 번만 얹으면
       화면을 떠났다 오거나 다시 그릴 때 조용히 풀립니다 (6번). */
    bigApply();
    var r = el('hv2Rail'), l = r ? r.scrollLeft : 0;
    T(function () { c6Pull(); return 0; }, 0);   /* ☁️ 판 X770 — 1분에 한 번 다른 기기 것 */
    C6_MEMO = null; C6_PAINT = true;   /* 🎯 판 X768 — 그리는 동안만 오늘 권유를 한 번 읽음 */
    try { box.innerHTML = html(); }
    catch (e) { C6_PAINT = false; C6_MEMO = null; fallback(e); return; }
    C6_PAINT = false; C6_MEMO = null;
    if (RAIL_TO && Date.now() - RAIL_TO.at < 1500) l = RAIL_TO.l;   /* 🧭 판 X1058 — ◀ ▶ 로 넘기던 중이면 그 목적지(멈춘 반쯤 자리 → 스냅이 앞 카드로 되돌리던 것) */
    var r2 = el('hv2Rail'); if (r2 && l) r2.scrollLeft = l;
    dots();
    try { if (g.cusSideLay) g.cusSideLay(); } catch (e3) {}
    qlAfter();   /* 📇 판 X824 — 넓은 화면이면 오른쪽에 고객 창 칸(index.html cusSide*) · 자리가 모자라면 오늘을 한 줄로 */
    try { bal(); } catch (e2) {}
    try { jvbFit(); } catch (e5) {}   /* 🤖 판 X1107 — 떠 있는 말풍선 키만큼 아래를 비움 */
    try { hfwTop(); } catch (e4) {}   /* 🙋 판 X1088 — 따라가는 중이면 그 칸을 맨 위로 (bal 뒤) */
  }
  /* ⚖️ 판 X592 — 사장님 말씀 「좌우 칸 대칭 맞추고」. 넓은 화면(두 칸)에서만:
     ① 오른쪽 맨 위 data-mv 칸(목표 · 다섯 걸음 · 챙기는 중)을 차례 그대로 왼쪽 끝으로 옮겨 두 칸 높이 차를 가장 작게
     ② 남은 차로 바닥을 맞춤 — 왼쪽이 짧으면 「지금 이분」 띠(.mis-now)를 늘리고, 오른쪽이 짧으면 카드 사이를 고르게 벌림(.sp). 화면 크기가 바뀌면 다시. 저장 없음. */
  var BAL_T = 0, BAL_ON = false;
  function bal() {
    var d = g.document, G = d.querySelector('#hv2 .hv2-g'); if (!G || G.children.length < 2) return;
    var A = G.children[0], B = G.children[1], all = G.querySelectorAll('.hv2-c > *, .mis-now'), i;
    for (i = 0; i < all.length; i++) all[i].style.minHeight = '';
    A.style.minHeight = B.style.minHeight = ''; B.classList.remove('sp');
    if (layMine()) return;   /* ✏️ 판 X825 — 오늘 꾸미기로 칸을 직접 두셨으면 옮기지 않음(내가 둔 자리 그대로) */
    var mv = [].slice.call(A.children).filter(function (n) { return n.hasAttribute && n.hasAttribute('data-mv'); });
    for (i = mv.length - 1; i >= 0; i--) B.insertBefore(mv[i], B.firstChild);
    if (!BAL_ON) { BAL_ON = true; try { g.addEventListener('resize', function () { g.clearTimeout(BAL_T); BAL_T = g.setTimeout(function () { try { bal(); } catch (e) {} }, 150); }); } catch (e0) {} }
    if (!(g.innerWidth >= 1101) || g.getComputedStyle(G).display !== 'grid') return;
    if (!A.offsetHeight || !B.offsetHeight) return;
    for (;;) {
      var f = B.firstElementChild; if (!f || !f.hasAttribute('data-mv')) break;
      var d0 = Math.abs(A.offsetHeight - B.offsetHeight);
      A.appendChild(f);
      if (Math.abs(A.offsetHeight - B.offsetHeight) >= d0) { B.insertBefore(f, B.firstChild); break; }
    }
    var df = A.offsetHeight - B.offsetHeight;
    /* 📇 판 X824 — 사장님 말씀 (2026-12-11) 「컴퓨터로 보면 너무 붕 떠버려」 → 오른쪽이 짧을 때 카드 사이를 벌리던 것(.sp)을 걷었습니다.
       판 X819 로 세 칸이 접혀 오른쪽이 짧아지자 카드가 화면 가득 흩어져 떠 보였습니다. 이제 위에서부터 차곡차곡. */
    if (df < -2) { var t = A.querySelector('.mis-now') || A.lastElementChild; if (t) t.style.minHeight = (t.offsetHeight - df) + 'px'; }   /* 왼쪽이 짧으면 「지금 이분」 띠를 늘림 */
  }
  function fallback() {
    try { var p = g.document.querySelector('.tab-pane.hm-toss'); if (p) p.classList.remove('hm-v2', 'hm-v2-old'); var b = el('hv2'); if (b) b.parentNode.removeChild(b); } catch (e2) {}
    try { if (typeof g.toast === 'function') g.toast('새 오늘 화면을 못 세워 예전 화면으로 보여 드립니다'); } catch (e3) {}
  }
  /* 홈을 그린 바로 뒤 — go('home') 이 부릅니다. 꺼져 있으면 아무것도 안 합니다. */
  /* ☁️ 내 설정을 계정에 (판 X572 · 사장님 말씀 2026-11-26 「기기마다 따로가 아니도록 해줘야지」).
     🤖 자비스 「내가 더한 메뉴」 · 🌱 신입 도움말이 이 기기에만 남아 폰 · PC 가 따로 놀았습니다 →
     서버 표 user_prefs(사람마다 한 줄 · 그 사람만 읽고 씀 · migration_85) 에도 같이 담습니다.
     ★ 이 기기 칸(localStorage)은 그대로 — 빠르게 그리는 몫(먼저 그리고, 서버 것을 받으면 다시 그림).
     ★ 처음 여는 기기: 서버에 줄이 있으면 서버 것을 이 기기에 내려받고, 없으면 이 기기 것을 올림.
     ★ 표가 아직 없거나 로그인 전 · 서버가 안 되면 조용히 예전처럼 이 기기에만(화면은 안 깨짐).
     ★ 「↩ 예전 화면」 은 기기마다 그대로(그 기기가 깨졌을 때 빠져나가는 문이라). */
  /* more = 같은 한 줄에 다른 칸이 담은 것(📱 폰 확인 결과 pchk 등 · 판 X576) — 올릴 때 지우지 않고 같이 올림 */
  var PREF = { done: false, busy: false, more: {} };
  function prefMe() { return T(function () { return g.arMyId(); }, '') || ''; }
  function prefSb() { return T(function () { return g.osClient(); }, null); }
  function prefKv() {
    var o = { ai_mine: aiMine(), newhelp: newOn() ? 1 : 0 };
    Object.keys(PREF.more).forEach(function (k) { if (!(k in o)) o[k] = PREF.more[k]; });
    return o;
  }
  /* 판 X585 — 실명 한 번에 적기는 cmRealSet 을 여러 번 부름 → 계정 올리기는 0.4초 모아 한 번 */
  var PREF_T = 0;
  function prefSoon() { try { g.clearTimeout(PREF_T); } catch (e) {} try { PREF_T = g.setTimeout(prefPush, 400); } catch (e2) { prefPush(); } }
  function prefPut(k, v) { if (k === 'ai_mine' || k === 'newhelp') return false; PREF.more[k] = v; prefSoon(); return PREF.done; }
  function prefPush() {
    var sb = prefSb(), me = prefMe(); if (!sb || !me || !PREF.done) return;
    try { sb.from('user_prefs').upsert({ owner_id: me, kv: prefKv(), updated_at: new Date().toISOString() }, { onConflict: 'owner_id' }).then(function () {}, function () {}); } catch (e) {}
  }
  function prefLoad() {
    if (PREF.done || PREF.busy) return;
    var sb = prefSb(), me = prefMe(); if (!sb || !me) return;
    PREF.busy = true;
    try {
      sb.from('user_prefs').select('kv').eq('owner_id', me).maybeSingle().then(function (r) {
        PREF.busy = false;
        if (!r || r.error) return;                       /* 표가 아직 없음 등 — 이 기기에만, 다음에 다시 */
        PREF.done = true;
        var kv = r.data && r.data.kv;
        if (!kv || typeof kv !== 'object') { prefPush(); return; }   /* 처음 — 이 기기 것을 올림 */
        Object.keys(kv).forEach(function (k) { if (k !== 'ai_mine' && k !== 'newhelp' && !(k in PREF.more)) PREF.more[k] = kv[k]; });
        /* 👤 판 X584 — 고객 실명표(이 기기 cmReal)를 계정 것과 합침: 이 기기에 없는 이름만 받아 오고, 이 기기에만 있던 이름은 올림.
           사장님 말씀 「누구도 고객 365도 모든 고객 이름을 * 로 가리지 마 — 자기 고객만 뜨니까」 · 고름 「내 설정 한 줄에」(그 사람 줄만 · 남은 못 봄) */
        try {
          var mine = g.cmReal(), got = kv.real && typeof kv.real === 'object' ? kv.real : {}, mg = {}, k2;
          for (k2 in got) if (Object.prototype.hasOwnProperty.call(got, k2) && typeof got[k2] === 'string' && got[k2]) mg[k2] = got[k2].slice(0, 20);
          for (k2 in mine) if (Object.prototype.hasOwnProperty.call(mine, k2) && mine[k2]) mg[k2] = mine[k2];
          if (Object.keys(mg).length) {
            if (JSON.stringify(mg) !== JSON.stringify(mine)) { g.cmLSSet('apex_cli_real_' + g.cmWho(), mg); try { g.MCAL_REAL.src = null; } catch (e3) {} }
            PREF.more.real = mg;
          }
        } catch (e4) {}
        try {
          if (kv.ai_mine && kv.ai_mine.push) g.localStorage.setItem(aiKey(), JSON.stringify(kv.ai_mine.slice(0, 30)));
          if (kv.newhelp) g.localStorage.setItem(newKey(), '1'); else g.localStorage.removeItem(newKey());
        } catch (e) {}
        /* 받기 전에 이 기기에서 얹은 몫(폰 확인 등)이 서버와 다르면 한 번 올림 */
        if (Object.keys(PREF.more).some(function (k) { return JSON.stringify(PREF.more[k]) !== JSON.stringify(kv[k]); })) prefPush();
        try { paint(); } catch (e2) {}
      }, function () { PREF.busy = false; });
    } catch (e) { PREF.busy = false; }
  }
  function apply(dyn) {
    fromUrl();
    if (!on()) return false;
    var d = g.document, p = (dyn || d).querySelector('.tab-pane.hm-toss');
    if (!p || !d.getElementById('hmJobHost')) return false;       /* 로그인 전·어긋난 판 — 예전 화면 그대로 */
    try {
      css();
      var box = d.createElement('div'); box.id = 'hv2'; box.className = 'hv2';
      p.insertBefore(box, p.firstChild);
      p.classList.add('hm-v2');
      p.classList.toggle('hm-v2-old', OLD);
      box.innerHTML = html();
      dots();
      /* 📇 판 X824 — 처음 세울 때도 오른쪽 고객 창 칸(화면 이름이 바뀐 뒤에 재도록 한 박자 뒤) */
      try { if (g.cusSideLay && g.setTimeout) g.setTimeout(function () { try { g.cusSideLay(); } catch (e1) {} }, 0); } catch (e0) {}
      goalLoad();
      prefLoad();
      jvbWatch();
      return true;
    } catch (e) { fallback(e); return false; }
  }
  /* 목표 — 기존 읽기(pfLoad) 를 한 번만 부르고, 다 읽으면 그 칸을 다시 그립니다 */
  function goalLoad() {
    var PF = g.PF; if (!PF || PF.loaded || typeof g.pfLoad !== 'function') return;
    if (!PF.loading) { try { g.pfLoad(); } catch (e) { return; } }
    if (GOAL_TRY) return;
    GOAL_TRY = 1;
    var n = 0, t = setInterval(function () { n++; if ((g.PF && g.PF.loaded) || n > 40) { clearInterval(t); GOAL_TRY = 0; paint(); } }, 500);
  }

  /* ── 시트 ───────────────────────────────────────────────────────── */
  function sheet(inner) {
    var d = g.document; css();
    var dim = el('hv2Dim'), sh = el('hv2Sheet');
    if (!dim) { dim = d.createElement('div'); dim.id = 'hv2Dim'; dim.onclick = close; d.body.appendChild(dim); }
    if (!sh) { sh = d.createElement('div'); sh.id = 'hv2Sheet'; sh.className = 'hv2'; d.body.appendChild(sh); }
    sh.innerHTML = '<div class="grab"></div>' + inner;
    sh.scrollTop = 0;
    setTimeout(function () { dim.classList.add('on'); sh.classList.add('on'); }, 10);
  }
  function close() { var a = el('hv2Dim'), b = el('hv2Sheet'); if (a) a.classList.remove('on'); if (b) b.classList.remove('on'); }

  /* ── 누르면 — 기존 함수를 부르기만 ─────────────────────────────────── */
  function rowOf(key) { return T(function () { return g.hmStepOf(key); }, null); }
  function copyT(t) { if (!t) return; try { if (typeof g.copyText === 'function') g.copyText(t); } catch (e) {} }
  var RES = { ok: '🤝 약속 잡음', hold: '🤔 생각해 볼게요', miss: '📵 안 받음', soft: '🙅 거절' };
  var API = {
    on: on, set: set, use: use, chip: chip, apply: apply, paint: paint, close: close, sheet: sheet,
    insK: insKSheet,
    /* 🙋 답 단추를 누른 뒤 — 저장이 끝날 즈음 이 화면만 다시 그림(답한 물음이 빠지고 다음 것이 섬) */
    askAfter: function () { setTimeout(function () { paint(); }, 900); }, allowed: function () { return ALLOWED; }, KEY: KEY,
    nm: function () { try { g.hmNmToggle(); } catch (e) {} paint(); },
    goal: goalSheet, goalPer: goalPer, goalPut: goalPut,
    goalQ: function (q) { var i = el('hv2GoalP'); if (i) i.value = q; goalPer(); },
    /* 판 X512 까지 목표 칸이 하던 일 — 「내 업적 · 월간보고」 로. 이제 시트 맨 아래 단추 */
    goalOld: function () { close(); try { g.arGoCat('perf'); } catch (e) {} try { g.go('airep'); } catch (e2) {} },
    stage: stageSheet,
    /* 📋 판 X665 — 단계 이름을 누르면 「지금 이분」 이 그 단계로 좁혀지고 그 자리로 갑니다.
       같은 칸을 다시 누르면 풀립니다(✕ 전체와 같은 길 · 6번). */
    infoGapOf: infoGapOf,   /* 판 X691 — 지점장 팀 명단 줄(team-v2 · am-v2 가 부름) */
    /* 판 X683 — 자비스 시트 단계별 칩: 시트를 닫고 그 단계로 좁힌 뒤 빈칸 묶음으로 */
    stmGo: function (k) {
      close(); stmSet(k); paint();
      try { var r = el('hv2StmGap') || el('hv2Rail') || el('hv2'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    },
    /* 판 X825 — 📋 단계 칸 한 판 · 💬 문구 고치기 · ✏️ 오늘 꾸미기 */
    stmPop: function (k) { var h = T(function () { return stmPopHtml(k); }, ''); if (h) sheet(h); },
    /* 🗺📋 판 X1119 — 사장님 말씀 (2026-12-22) 「지도와 단계별 활용」.
       단계별 한 판에서 <b>동네를 고르면</b> 「지금 이분」 이 <b>그 단계 · 그 동네</b> 분들만 됩니다.
       rg 가 빈 글이면 동네만 풀고 단계는 그대로 둡니다. 사람을 새로 고르지 않습니다 (5번) —
       레일이 이미 세운 줄에서 rowDbRow 로 <b>가르기만</b> 합니다. */
    stmRg: function (k, rg) {
      close(); RT_F = false; NEAR_F = false; stmSet(k, rg); paint();
      try { var r = el('hv2Rail') || el('hv2'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    },
    msgEd: function (key, k) {
      if (!key) { MSG_ED = ''; paint(); return; }
      var x = rowOf(key); MSG_ED = key + '|' + k; MSG_DR = msgText(k, x); paint();
      try { var t = el('hv2MsgEd'); if (t) t.focus(); } catch (e) {}
    },
    msgDr: function (v) { MSG_DR = String(v == null ? '' : v).slice(0, 1000); },
    msgSave: function (key, k, how) {
      var c = CH, o = msgTpl(), t = String(MSG_DR || '').trim(), oneK = key + '|' + k + '|' + c, say = '';
      if (how === 0) { delete o[k + '|' + c]; delete MSG_ONE[oneK]; msgTplSet(o); say = '원래 문구로 돌렸어요'; }
      else if (!t) { T(function () { g.toast('문구가 비었어요 — 글을 적거나 취소를 누르세요'); return 0; }, 0); return; }
      else if (how === 1) { MSG_ONE[oneK] = t; say = '이분께만 고친 글로 — 복사하면 이 글이 나가요'; }
      else { o[k + '|' + c] = t; delete MSG_ONE[oneK]; msgTplSet(o); say = '다음부터 이 문구로 — 폰 · 컴퓨터 같이'; }
      MSG_ED = ''; MSG_DR = ''; paint(); T(function () { g.toast('💬 ' + say); return 0; }, 0);
    },
    my: function () { sheet(myHtml()); },
    myMv: function (k, d) { myEdit(function (o) { ['L', 'R'].forEach(function (c) { var a = o[c], i = a.indexOf(k), j = i + d; if (i >= 0 && j >= 0 && j < a.length) { a[i] = a[j]; a[j] = k; } }); }); },
    myCol: function (k) { myEdit(function (o) { var i = o.L.indexOf(k); if (i >= 0) { o.L.splice(i, 1); o.R.push(k); return; } i = o.R.indexOf(k); if (i >= 0) { o.R.splice(i, 1); o.L.push(k); } }); },
    myOff: function (k) {
      if (!LAY_C[k] || LAY_C[k][2]) return;
      myEdit(function (o) { var i = o.off.indexOf(k); if (i >= 0) { o.off.splice(i, 1); o.R.push(k); return; } ['L', 'R'].forEach(function (c) { var j = o[c].indexOf(k); if (j >= 0) o[c].splice(j, 1); }); o.off.push(k); });
    },
    myReset: function () { laySet(null); paint(); sheet(myHtml()); },
    myGet: function () { return layGet(); },
    stm: function (k, keep) {
      /* keep — 한 판의 「이분들만 차례로」: 칸을 눌러 이미 그 단계로 좁혀 둔 채 왔으면 풀지 않고 그대로 (판 X1058 · 칸 = 좁히기) */
      /* 🗺 판 X1119 — 고른 동네는 <b>같은 단계에 머무를 때만</b> 지킵니다. 재어 보니 TA 에서 고른
         「수지구」 가 CS 한 판의 「▶ 이분들만 차례로」 를 타고 따라와, <b>고르지도 않은 동네로 좁힌 채</b>
         「CS 1분」 이 섰습니다 (check-mapstm [6] 이 잡았습니다). */
      stmSet((k && STM_F === k && !keep) ? '' : (k || ''), (keep && STM_F === k) ? RG_F : '');
      paint();
      try { var r = el('hv2Rail') || el('hv2'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    },
    step: function (i) {
      if (i === 0) { cmOpen(); var r = el('hv2Rail') || el('hv2'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      if (i === 1) { foldTo('week', true); var w = el('hv2Week'); if (w) w.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      if (i === 2) { API.jv(); return; }
      if (i === 3) { try { g.go('clients'); } catch (e) {} return; }
      API.promo();
    },
    /* 📣 알리기 — 아침 미션 ⑤ 와 같은 체크(hmMsDid) · 만드는 곳은 콘텐츠 허브 */
    promo: function () {
      var pd = promoDone();
      sheet('<h1>📣 오늘 나를 알리기</h1><div class="sub">아침 미션 ⑤ 「오늘 올릴 SNS 캐러셀」 과 같은 체크예요</div>' +
        '<div class="say">' + (pd ? '오늘은 올렸어요 👏' : '오늘의 뉴스로 카드 한 장 만들어 올리기') + '</div>' +
        '<button type="button" class="btn p" onclick="HOME_V2.close();go(\'content\')">🖼 카드 만들러 가기</button>' +
        (pd ? '' : '<button type="button" class="btn g" onclick="HOME_V2.promoOk()">✓ 올렸어요</button>'));
    },
    promoOk: function () { try { g.hmMsDid(PROMO_CK); } catch (e) {} close(); paint(); },
    /* 아래 세 칸 — 그 갈래 화면을 다 모은 판 */
    /* 아래 세 칸 — 판 X514 부터 시안 9차 openTalk · openProd · openStudy 시트. 예전 「그 갈래 화면 목록」 은 각 시트 맨 아래 「모든 화면」 */
    dock: function (k) { if (k === 'talk') return talkSheet(); if (k === 'prod') return prodSheet(); if (k === 'study') return studySheet(); dockAll(k); },
    dockAll: dockAll,
    talk: function (k) { TALKK = k; REJ_ALL = 0; talkSheet(); },
    talkMore: function () { REJ_ALL = 1; talkSheet(); },
    talkCp: function (i) { copyT(TXT[i]); },
    studyMore: function () { STUDY_ALL = STUDY_ALL ? 0 : 1; studySheet(); },
    jv: jvSheet, jvDo: jvDo,
    yrvSeen: function () { YRV_OPEN = false; try { g.localStorage.setItem(YRV_LS, ymdPlus(0)); } catch (e) {} paint(); },
    yrvOpen: function () { YRV_OPEN = true; paint(); },
    tune: tuneSheet,
    tunePick: function (k, tom) { tuneSet(k); if (tom) { var nt = el('hv2Tune'); if (nt) nt.innerHTML = tuneRows(1); } else close(); paint(); },
    jvGap: function () { JVB.gapSeen = true; jvbRe(); jvSheet(); var b = el('hv2Gap'); if (b && b.scrollIntoView) { try { b.scrollIntoView({ block: 'start' }); } catch (e) {} } },
    gaps: function () { GPC = null; return jvGaps(); },
    ai: aiSheet,
    aiAdd: aiAddSheet,
    met: metSheet, metGo: metGo,
    sit: sitSheet, sitPut: sitPut, help: helpSheet, tools: toolsSheet, rec: recGo,
    careEdit: function (care) { careEditSheet(care == null ? '' : care); },
    careTo: function (i) { CE.care = careList()[i] || CE.care; CE.q = ''; careEditSheet(); },
    careQ: function (v) { CE.q = String(v || ''); var b = el('hv2CareL'); if (b) b.innerHTML = carePick(); },
    /* 기본(🔒)은 빼지 못함 — 자리만 옮김 */
    carePut: careEdit(function (L, id, B) { if (B.indexOf(id) >= 0) return; var i = L.indexOf(id); if (i >= 0) L.splice(i, 1); else L.push(id); }),
    careDel: careEdit(function (L, i, B) { if (L[i] && B.indexOf(L[i]) < 0) L.splice(i, 1); }),
    careUp: careEdit(function (L, i) { if (i > 0) { var t = L[i]; L.splice(i, 1); L.splice(i - 1, 0, t); } }),
    jvbOff: function () { JVB.off = true; var b = el('hv2Jvb'); if (b && b.parentNode) b.parentNode.removeChild(b); },
    misSay: function (i) { return MIS[i] ? misSay(MIS[i]) : null; }, misPlan: function (i) { return MIS[i] ? misPlan(MIS[i]) : []; },
    misRail: function () { close(); var A = apptRows(); if (A.left[0]) misRail(A.left[0].key); },
    crm: crmGo, qh: qh, act: actSheet, actData: actData, bal: bal,
    c6Pool: function () { return c6Pool(); }, c6Mon: function () { return c6Mon(); },
    /* 🙋 판 X1120 — 🤖 비서 화면 「따라가기」(app/biseo-follow.js) 가 <b>600클럽을 그대로 부르도록</b> 낸 문입니다.
       사장님 말씀 (2026-12-20) 「본체 crm과 협업해서 만들어봐 지금 기능들 다 만들어놓았단 말이야」.
       ★ <b>새로 세는 자를 만들지 않습니다</b> (5번) — 점수도 목표도 하루 줄도 여기 있는 그 함수가 답합니다.
         따라가기는 한 톨도 따로 세지 않고, 「했어요」 는 c6Did · c6EdCk 를 부릅니다.
       ★ 함수를 옮기거나 베끼지 않았습니다 — <b>부르는 문만</b> 냈습니다.
       ⚠ c6Ld · c6Sv 의 열쇠는 「apex_c6_day_<b>누구</b>_날짜」 라 밖에서 흉내 내면 <b>다른 줄에 적습니다</b>.
         그래서 반드시 이 문으로 들어와야 합니다 (5번). */
    c6Data: function () { return c6Data(); }, c6Td: function () { return c6Td(); },
    c6Day: function (ds) { return c6Day(ds); }, c6EdDay: function (ds) { return c6EdDay(ds); },
    c6SnsDay: function (ds) { return c6SnsDay(ds); }, c6How: function (a, k) { return c6How(a, k); },
    c6Ld: function (ds) { return c6Ld(ds); }, c6Sv: function (ds, o, nu) { return c6Sv(ds, o, nu); },
    c6Tamin: function () { return C6_TAMIN; }, c6ActAll: function () { return C6_ACT; },
    c6Plan: function () { return c6Plan(); }, c6Act: function (x) { return c6ActOf(x); }, c6Did: c6Did, c6EdCk: c6EdCk, c6EdAdd: c6EdAdd, c6EdDel: c6EdDel, c6Go: c6Go, c6Ex: c6Ex, c6Kk: c6KkOpen, c6KkNext: c6KkNext, c6KkSend: c6KkSend, c6Alim: c6Alim, c6AlimState: function () { return { st: ALIM.st, fail: ALIM.fail, asked: ALIM.asked, pref: c6AlimPref() }; }, c6KkData: function () { return c6KkList() || []; }, c6NearIds: function () { var N = c6Near(); return N ? N.near.map(function (n) { return n.id; }) : []; }, c6X: c6X, c6Fold: function () { C6_OPEN = !C6_OPEN; paint(); }, c6Start: c6StartSet, c6Club: function (td) { return c6Club(td); }, c6Page: function () { return c6PageHtml(); }, c6PgPaint: c6PgPaint,   /* 🏆 판 X884 */ c6How: c6How, C6_HOW: C6_HOW, c6Stg: c6Stg, c6TaAll: function () { C6_TAALL = !C6_TAALL; paint(); }, c6More: function () { var P = c6Plan(); return P ? c6More(P) : null; }, whoQ: function (v) { WHO.q = String(v || ''); if (!whoF()) paint(); }, whoT: function (k) { WHO.t = String(k || '*'); WHO.q = ''; paint(); },   /* 🏷 판 X778 */ c6Mg: c6Mg, c6Pull: function () { c6Pull(1); }, c6Flush: c6Flush,   /* 🎯 판 X768 · ☁️ X770 */   /* 판 X733 — 재는 자(check-homev2)가 읽음 */
    mis: misSheet, misDid: function (i, ck) { misDid(i, ck, 0); }, misUndo: function (i, ck) { misDid(i, ck, 1); },
    misApt: misApt,
    /* ▶ 판 X708 — 고객관리 시작 · 했어요 → 다음은? · 📞 끝 한 번에(d4 · d5) */
    cmStart: function () {
      cmOpen();
      try { var r = el('hv2Rail') || el('hv2'); if (r) { r.scrollIntoView({ behavior: 'smooth', block: 'center' }); r.scrollTo({ left: 0, behavior: 'smooth' }); } } catch (e) {}
    },
    misNext: misNext, misNextGo: misNextGo,
    /* 🙋 판 X709 — 카드 안 네 칸 바꾸기(그 카드만) · 모두 보기 · 도구 화면에서 고치기 · 🎁 멘트 카톡 */
    need: function (i, st) {
      var b = el('hv2Need' + i); if (!b) return;
      var x = rowOf(b.getAttribute('data-key') || ''); if (!x) return;
      b.innerHTML = needInner(x, i, st); dots();
    },
    needAll: needAll, needPick: needPick, view: viewSheet,
    needEdit: function (bi) {
      close();
      try { g.tbGo('tools'); } catch (e) { try { g.go('tools'); } catch (e2) {} }
      setTimeout(function () { try { g.tgPick(bi); g.tgEdit(); } catch (e3) {} }, 300);
    },
    prodSend: prodSend, c6: function () { return c6Data(); },
    misAll: function (i, undo) {
      var m = MIS[i]; if (!m || !m.ck) return;
      m.ck.forEach(function (id) { try { if (undo) g.hmMsUndo(id); else g.hmMsDid(id); } catch (e) {} });
      paint(); misSheet(i);
    },
    newOn: newOn,
    /* 🔎 큰 글씨 — 누르면 바로 보이고, 다시 누르면 돌아옵니다 (6번) */
    big: function () { bigSet(!bigOn()); paint();
      try { g.toast(bigOn() ? '🔎 글씨를 크게 했어요 — 이 기기에만 담겨요' : '🔎 글씨를 원래대로 했어요'); } catch (e) {} },
    bigOn: bigOn, bigApply: bigApply, shortOn: shortOn,
    msgAll: msgAll,
    /* 같은 내 설정 한 줄(user_prefs)에 다른 칸이 얹는 몫 — 📱 폰 확인(pchk-v2.js) · 새로 서버 부름을 만들지 않으려고 */
    prefPut: function (k, v) { return prefPut(k, v); },
    prefGet: function (k) { return PREF.more[k]; },
    prefOk: function () { return PREF.done; },
    newHelp: function () { var v = !newOn(); newSet(v); try { if (typeof g.toast === 'function') g.toast(v ? '🌱 신입 도움말을 켰어요 — 영업 한 바퀴 칸을 눌러 보세요' : '신입 도움말을 껐어요'); } catch (e) {} try { paint(); } catch (e2) {} return v; },
    aiQ: function (v) { AIQ = String(v || ''); var b = el('hv2AiL'); if (b) b.innerHTML = aiPickList(); },
    aiPut: function (id) {
      var L = aiMine(), i = L.indexOf(id);
      if (i >= 0) L.splice(i, 1); else L.push(id);
      aiMineSet(L);
      var b = el('hv2AiL'); if (b) b.innerHTML = aiPickList();
      try { if (typeof g.toast === 'function') g.toast(i >= 0 ? '자비스에서 뺐어요' : '🤖 자비스에 넣었어요'); } catch (e) {}
    },
    aiDel: function (id) { aiMineSet(aiMine().filter(function (x) { return x !== id; })); aiSheet(); },
    aiUp: function (id) { var L = aiMine(), i = L.indexOf(id); if (i > 0) { L.splice(i, 1); L.splice(i - 1, 0, id); aiMineSet(L); } aiSheet(); },
    amt: amtSheet, won: wonSheet, amtPut: amtPut, wonPut: wonPut,
    pcBoard: pcBoard, pcEdit: pcEdit, pcCf: pcCf, pcPut: pcPut, pcRun: pcRun, pcGo: pcGo,   /* 📝 판 X1039 */
    numQ: function (q) { var i = el('hv2Num'); if (i) i.value = q; },
    ta: function (key) { try { g.HM_TAMSG.openTa(key); } catch (e) { try { g.go('ta_script'); } catch (e2) {} } },
    /* 📰 판 X1165 — 뉴스 창을 여는 길. 아직 못 읽었으면 그렇다고 말합니다 (1번). */
    news: function (cid) {
      if (typeof g.inwNwsOpen === 'function') { try { g.inwNwsOpen('', cid || ''); return; } catch (e) {} }
      try { g.toast('뉴스를 아직 읽는 중이에요 — 잠시 뒤에 다시 눌러 주세요'); } catch (e) {}
    },
    res: function (key, k) {
      var x = rowOf(key); if (!x) return;
      var t = msgText(k, x, 'kakao'), M = (T(function () { return g.TA_MSG.MSG; }, []) || []).filter(function (m) { return m.k === k; })[0] || {};
      sheet('<div class="sub">' + E(nameOf(x)) + '님 통화 결과</div><h1>' + E(RES[k] || M.t || '') + '</h1>' +
        (M.note ? '<div class="hint">' + E(strip(M.note)) + '</div>' : '') +
        (k === 'ok' ? '<div class="hint" style="color:#C2410C;background:#FFF1E6">📅 날짜·시간·장소는 「이분 한 장」 에서 약속을 적은 뒤 맞춰 보내세요 — 아래 글의 날짜는 아직 정해지지 않은 자리예요</div>' : '') +
        /* 「○○지역」 이 남으면 그 자리에서 담당 지역을 적습니다 — TA 스크립트와 같은 칸(HM_TAMSG.setArea · 이 기기) */
        (t && t.indexOf('○○지역') >= 0 ? '<div class="hint">📍 담당 지역이 비어 「○○지역」 으로 나가요 — <input id="hv2Area" maxlength="30" placeholder="예: 순천" style="width:110px;height:36px;border:1px solid #D1D6DB;border-radius:8px;padding:0 8px;font-size:16px">' +
          ' <button type="button" style="height:36px;padding:0 10px;border-radius:8px;background:#1A56DB;color:#fff;font-weight:700" onclick="HOME_V2.area(\'' + Q(key) + '\',\'' + Q(k) + '\')">적기</button></div>' : '') +
        (t ? '<div class="say">' + E(t) + '</div>' : '<div class="say">TA 스크립트에 이 결과의 카톡이 없어요</div>') +
        (t ? '<button type="button" class="btn g" onclick="HOME_V2.copyRaw(\'' + Q(key) + '\',\'' + Q(k) + '\')">📋 카톡 복사</button>' : '') +
        (k === 'ok' ? '<button type="button" class="btn p" onclick="HOME_V2.copyRaw(\'' + Q(key) + '\',\'ok\');HOME_V2.close();hmOpen(\'' + Q(key) + '\')">복사하고 약속 날짜 적으러 (이분 한 장)</button>' :
          '<button type="button" class="btn p" onclick="HOME_V2.copyRaw(\'' + Q(key) + '\',\'' + Q(k) + '\');HOME_V2.close();hmQfin(\'' + Q(key) + '\')">' + (t ? '복사하고 ' : '') + '이분 끝 · 다음 분으로</button>'));
    },
    area: function (key, k) {
      var i = el('hv2Area'), v = i ? String(i.value || '').trim() : '';
      if (!v) return;
      try { g.HM_TAMSG.setArea(v); } catch (e) {}
      API.res(key, k);
    },
    copyRaw: function (key, k) { var x = rowOf(key); if (x) copyT(msgText(k, x, 'kakao')); },
    copy: function (key, k) { var x = rowOf(key); if (x) copyT(msgText(k, x)); },
    say: sayOpen,
    recPick: recPick,
    sched: schedOpen, schedSet: schedSet, schedPut: schedPut, schedIcs: schedIcs,
    route: routeSheet,
    /* 🗂 판 X658 — 접힌 줄 펴기 · 접기(이 기기에 남음) */
    fold: function (k) { foldTo(k, !foldOpen()[k]); },
    /* 🗺 판 X658 — 동네 고르기(''=약속 동선으로) · 시트에서 누르면 시트도 다시 */
    rtPick: function (k, inSheet) { RT_PICK = k || null; foldSet('route', 1); paint(); if (inSheet) routeSheet(); else T(function () { rtSee(); return 0; }, 0); },
    sent: function (key, k) { API.copy(key, k); try { g.hmQfin(key); } catch (e) {} },
    ch: function (c) { CH = c; try { g.HM_TAMSG.setCh(c); } catch (e) {} paint(); },
    next: function (i) { var r = el('hv2Rail'); if (!r || !r.children.length) return; var n = r.children[(i + 1) % r.children.length]; r.scrollTo({ left: n.offsetLeft - r.offsetLeft, behavior: 'smooth' }); },
    /* 🧭 판 X1058 — D ◀ ▶ (· PC ← → 키) · 지금 보는 카드에서 한 장씩 — 넘기면 오른쪽 창도 따라감(dots → qlSync) */
      /* 🙋 판 X1088 — 오늘 따라가기 (hfw*) */
      /* ★ 「따라가는 중인가」 를 묻는 곳 — 바깥(오른쪽 띠)도 여기에 묻습니다 (5번) */
      hfwOn: function () { return hfwOn(); },
      hfwGo: function () {
        var o = hfwGet(); o.on = true; o.off = false; hfwSet(o);
        paint();
        try { if (typeof g.hmPaint === 'function') g.hmPaint(); } catch (e) {}
        /* ★ 오른쪽은 hfwTop 한 곳이 맞춥니다 (5번) — 시작하는 순간에도 「장이 바뀐 것」 이라
           거기서 첫 장의 그 분으로 엽니다. 여기서 또 부르면 같은 것을 두 곳에서 묻습니다. */
        try { if (typeof g.cusQBarPaint === 'function') g.cusQBarPaint(); } catch (e2) {}
      },
      hfwOff: function () {
        var o = hfwGet(); o.off = true; hfwSet(o);
        paint();
        /* 끄면 아래 띠가 <b>다시 섭니다</b> — 그 길이 유일한 길이 되므로 (6번) */
        try { if (typeof g.cusQBarPaint === 'function') g.cusQBarPaint(); } catch (e) {}
      },
/* ★ 「했어요」 는 hmQfin 한 곳 — 끝 표시 · 토스트 · 다시 그리기 · 빈칸 묻기가 다 거기 있습니다 (5번) */
hfwYes: function (k) {
  if (!k) return;
  /* 미뤘던 줄을 끝냈으면 <b>미룬 목록에서 뺍니다</b> — 안 빼면 끝 판이 「못 한 것 1가지」 라고 <b>거짓</b>을 적습니다 (1번) */
  var o = hfwGet(), j = o.miss.indexOf(String(k));
  if (j >= 0) { o.miss.splice(j, 1); hfwSet(o); }
  try { g.hmQfin(k); } catch (e) { try { g.hmQdoneSet(k); g.hmPaint(); } catch (e2) {} }
  /* 오른쪽은 hfwTop 한 곳이 맞춥니다 (5번) */
},
/* ★ 「못 했어요」 는 <b>미루기</b>입니다 — 지우지 않습니다. 내일 아침이면 다시 맨 앞에 섭니다 (1번 · 6번) */
hfwNo: function (k) {
  if (!k) return;
  var o = hfwGet(), s = String(k);
  if (o.miss.indexOf(s) < 0) o.miss.push(s);
  hfwSet(o); paint();
  try { if (typeof g.toast === 'function') g.toast('미뤘습니다 — 맨 뒤에 다시 섭니다. 오늘 못 하시면 내일 아침 맨 앞입니다', 4200); } catch (e) {}
  /* 오른쪽은 hfwTop 한 곳이 맞춥니다 (5번) */
},
nextNow: function () { railStep(1); },
    prev: function () { railStep(-1); },
    /* 🗺 판 X1113 — 그 동네 분들만 차례로 (tlNear 와 같은 결 · 좁히기지 감추기가 아닙니다) */
    rtGo: function () {
      /* 🗺 판 X1119 — 이 단추는 이제 접힌 칸과 <b>🗺 지도 시트 두 곳</b>에 섭니다. 시트에서 누르면
         시트가 떠 있는 채 뒤에서만 좁혀져 아무 일도 안 난 것처럼 보였습니다 — 닫고 레일로 갑니다.
         접힌 칸에서 누를 때는 열린 시트가 없어 close() 가 아무 일도 안 합니다. */
      close(); RT_F = !RT_F; stmSet(''); NEAR_F = false; paint();
      try { var r = el('hv2Rail') || el('hv2'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    },
    tlNear: function () { NEAR_F = !NEAR_F; stmSet(''); paint(); try { var r = el('hv2Rail') || el('hv2Tl'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} },
    tlWeek: function () { TL_WK = !TL_WK; paint(); },
    /* 🗜 판 X1207 — 짧게가 진짜로 접은 칸의 이름(읽기만). 점검(check-short)이 안내 줄과
       <b>같은 자</b>를 보게 하려고 내줍니다 — 점검이 표를 또 들고 있으면 한쪽만 닭습니다 (5번). */
    shortFolded: function () { return shortFolded(); },
    /* 칸 하나의 이름(읽기만) — 점검이 「꺼 둔 칸을 접었다고 말하나」 를 따로 재도록. 표는 LAY_C 하나입니다 (5번). */
    layLabel: function (k) { return (LAY_C[k] ? String(LAY_C[k][1]).replace(/\s*·\s*/g, ' ') : ''); },


    /* E — 「💬 이 말로 보내기」: 이 카드의 🎣 한 줄을 고객 창 「💬 보낼 말」 맨 위로 넘기고 그분 창을 엶(넓은 화면이면 오른쪽 창 그대로) */
    pass: function (key) {
      var x = rowOf(key); if (!x) return;
      var D = doorLine(x), t = D && D.t ? D.t : '';
      var id = x.k === 'db' || x.k === 'appt' ? (x.id || x.db || (metRow(x) || {}).id || '') : '', cid = cliOf(x);
      if (t) { PASS.t = t; PASS.db = id; PASS.cid = cid; g.HV2_PASS = PASS; }
      crmGo(x.k === 'db' || x.k === 'appt' ? (x.id || (x.k === 'appt' ? x.db || '' : '')) : '', x.key || '');   /* 이름을 누른 것과 같은 길(nmGo · crmGo) — 고객 창 · 배정 DB 창 둘 다 그 글을 「💬 보낼 말」 맨 위에 */
      try { g.setTimeout(function () { T(function () { var b = el('cv2Send'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'center' }); return 1; }, 0); }, 700); } catch (e) {}
    },
    /* 💬 판 X1106 — 사장님 말씀 (2026-12-21)
       「꺼낼 한줄에서,, 내가 고객에게 전달할 <b>메시지를 선택</b>할수 있도록 하라구」
       「기존 프로그램을 통해서 연동시켜서 카톡 메시지를 클릭하면 <b>예쁘게 짜서</b> 보낼수 있도록하고,, <b>수정할수 있도록</b>해」
       「그 <b>기록을 오른쪽 고객칸에 기입</b>할수 있도록 하고」

       ★ <b>새로 짠 것이 없습니다</b> — 있던 셋을 이어 부르기만 합니다 (5번 · 「기존 화면·기존 함수를 부르기만」):
         ① pass(key)   — 꺼낼 한 줄을 넘기고 그분 창을 엽니다(넓은 화면 = 오른쪽 · 폰 = 아래에서 올라오는 판)
         ② cusV2SendAny — 그 창이 제 <b>보낼 말 목록</b>으로 보내기 화면(MSG_V2)을 엽니다
         ③ 보내면 그 창의 onSent 가 <b>접촉 기록</b>을 남깁니다(cmTouchAdd)
       ★ 글을 여기서 지지 않고 목록도 안 만듭니다 — 그러면 두 벌이 됩니다 (5번).
       ★ 창이 그려지는 데 시간이 걸려 두 번 더 두드립니다 — 떠면 그만둡니다(보내기 화면이 두 번 뜨지 않게). */
    /* 📋 판 X1114 — 카드에서 고른 칸을 그분 창에서 엽니다.
       넓은 화면 = 오른쪽 칸 · 폰 = 아래에서 올라오는 판 — 그 갈림은 <b>cusGo 안에 이미</b> 있습니다 (5번).
       고객 줄이 없으면 칩을 안 세우므로 여기까지 오지 않지만, 혼시 비면 <b>이름과 같은 길</b>로 보냅니다. */
    qdo: function (key, tab) {
      var x = rowOf(key); if (!x) return;
      var cid = qdoCid(x);
      close();
      if (cid) { try { g.cusGo({ cli: cid, tab: tab }); return; } catch (e0) {} }
      crmGo(x.k === 'db' || x.k === 'appt' ? (x.id || (x.k === 'appt' ? x.db || '' : '')) : '', x.key || '');
    },
    pick: function (key, dbid, cid) {
      if (key) this.pass(key);
      else if (dbid) { this.crm(dbid, ''); }   /* 🗺 지역동선 추천 줄 — 카드가 아니라 배정 DB id 로 엽니다 */
      else if (cid) { try { g.cusGo({ cli: cid }); } catch (e0) { return; } }   /* 📅 이번 주 일정 줄 — 고객 번호로 (판 X1099) */
      else return;
      var tries = 0;
      var go = function () {
        if (++tries > 3) return;
        var ok = T(function () { return g.cusV2SendAny ? g.cusV2SendAny('kakao') : 0; }, 0);
        if (!ok) { try { g.setTimeout(go, 700); } catch (e) {} }
      };
      try { g.setTimeout(go, 900); } catch (e) {}
    },
    dots: dots,
    day: function (i) { SEL = i; WK_MON = false; paint(); },
    recPic: function (k) { recPic(k); },
    recPicGo: function (s) { recPicGo(s); },
    wkGo: function (m) { WK_MON = m === 'mon'; if (m === 'td') SEL = null; else if (m === 'wk' && SEL == null) SEL = (new Date().getDay() + 6) % 7; paint(); },
    night: function () { var h = T(function () { return g.hmNightHtml(); }, ''); sheet('<h1>🌙 오늘 돌아보기</h1><div class="sub">' + E(strip(T(function () { return g.hmNightSub(); }, ''))) + '</div><div style="margin-top:12px">' + (h || '<div class="say">아직 적을 것이 없어요</div>') + '</div>' +
      '<h2>✏️ 내일 다듬을 한 가지</h2><div class="sub">하나 고르면 내일 아침 자비스가 「어제 돌아보기」 에서 먼저 말해요</div><div id="hv2Tune">' + tuneRows(1) + '</div>'); },
    menu: function () { MOPEN = !MOPEN; paint(); },
    /* 판 X819 — 「☰ 다른 메뉴」 는 오늘에서 안 그림. 묶음(menuGroups)은 🧰 도구 판이 같이 쓰므로 점검이 여기로 봅니다 */
    menuHtml: function () { return menuHtml(); },
    mg: function (i) { MG[i] = !MG[i]; paint(); },
    old: function () {
      OLD = !OLD;
      var p = g.document.querySelector('.tab-pane.hm-toss.hm-v2'); if (p) p.classList.toggle('hm-v2-old', OLD);
      paint();
      if (OLD) { var b = el('hv2'); if (b && b.nextElementSibling) b.nextElementSibling.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
  };
  /* 카드 i 번째(0부터) → 점 몇 번째. 카드가 점보다 많으면 고르게 나눠 맡깁니다(첫 장 = 첫 점, 끝 장 = 끝 점) */
  var DOT_MAX = 8;
  var RAIL_TO = null;
  function railStep(d) {
    var r = el('hv2Rail'); if (!r || !r.children.length) return;
    var w = r.children[0].offsetWidth + 10, i = Math.max(0, Math.min(r.children.length - 1, Math.round(r.scrollLeft / (w || 1))));
    var n = r.children[(i + d + r.children.length) % r.children.length];
    QL_H = Date.now();   /* 손으로 넘긴 것 — 오른쪽 창이 따라감(qh 와 같은 자) */
    RAIL_TO = { l: n.offsetLeft - r.offsetLeft, at: Date.now() };   /* 넘기는 사이 다시 그려져도(거리 · 좌표가 늦게 옴) 가던 자리로 — paint 가 읽음 */
    r.scrollTo({ left: RAIL_TO.l, behavior: 'smooth' });
  }
  /* PC ← → — 오늘 화면이고 글 칸에 쓰는 중이 아닐 때만 */
  try {
    g.document.addEventListener('keydown', function (e) {
      if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target, tg = t && t.tagName ? t.tagName.toUpperCase() : '';
      if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || (t && t.isContentEditable)) return;
      if (!el('hv2Rail') || !el('hv2Rail').offsetParent || T(function () { return g.CUS_OVER.on && !g.CUS_SIDE.on; }, false)) return;
      railStep(e.key === 'ArrowRight' ? 1 : -1); e.preventDefault();
    });
  } catch (eK) {}
  function dotOf(i, n) { return n <= DOT_MAX ? i : Math.round(i * (DOT_MAX - 1) / (n - 1)); }
  function dots(byHand) {
    var r = el('hv2Rail'); if (!r || !r.children.length) return;
    var w = r.children[0].offsetWidth + 10, i = Math.round(r.scrollLeft / (w || 1)), d = el('hv2Dots');
    i = Math.max(0, Math.min(r.children.length - 1, i));
    var j = dotOf(i, r.children.length);
    if (d) [].forEach.call(d.children, function (e, k) { e.classList.toggle('on', k === j); });
    /* 줄 높이 = 지금 보는 카드 (+ 아래 그림자 몫 4px) */
    var c = r.children[i]; if (c && c.offsetHeight) r.style.height = (c.offsetHeight + 4) + 'px';
    var nth = el('hv2Nth'); if (nth) nth.textContent = String(i + 1);   /* 🤖 판 X1007 — 몇 번째 */
    jvbAt(i);
    qlSync(i, byHand === 1);   /* 📇 판 X1061 — 보는 카드 → 오른쪽 창 */
  }
  g.HOME_V2 = API;
  /* 옛 홈 단추가 부르는 이름 — 점(.) 없는 함수여야 check-hmclick 이 「부르는 함수가 있다」 고 읽습니다 */
  g.homeV2Use = use;
})(window);
