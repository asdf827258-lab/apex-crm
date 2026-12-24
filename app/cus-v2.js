/* ═══════════════════════════════════════════════════════════════════
   cus-v2.js — 🪪 <b>새 고객 화면 — 시안 9차 「고객 한 분」 디자인 그대로</b> (판 X512)

   사장님 말씀 (2026-11-20)
     「그 다음거 해」 — 새 오늘 화면 다음 차례 ③ 고객 화면.
     「가장 중요한건 목각 그대로 따라가서, 목각 디자인에서, 맞는 기능들을 채우는게 먼저」
     「새화면을 먼저 기준으로 하고, 구화면을 누르면 전 버전으로 할수 있도록」

   ── 무엇을 하나 ──────────────────────────────────────────────────
   ★ 고객 창(cusGo → #cusWin)의 <b>「요약」 자리</b>를 시안(Desktop\코드\메뉴정리_1단계\9차_시안.html
     openCust)의 차례·옷 그대로 그립니다:
       이름 줄(+예상 금액) → 📞 💬 📅 ✍️ → 단계 다섯 칸 → 지금 상황 → 🧭 이분께 권할 것
       → 아는 것 → 보험 → 기록 → 더 보기(연락 · 보장 · 서류 · 정보)
   ★ 칸 속은 <b>라이브 고객 칸 그대로</b> 채웁니다 — 새로 세거나 지어내지 않습니다(1번·5번):
       이름 cmName · 나이 성별 CM_BASE(oscAge) · 배정 줄 CUS.db(단계 · 동네 · 예상 금액)
       지금 상황 · 걱정 · 가족 · 생일 · 계약일 · 만기 · 소개 cmOf(CM_FIELDS) · 할 일 cmNextAll · 약속 cuwAppt
       기록 cusLog(CUS.calls, touch) · 팩트파인딩 cmFfCount · 보장 OSCP · 권할 것 MK_TALK · APEX_STAGE · HM_DOOR
   ★ <b>저장 코드를 새로 짜지 않습니다</b> — 누르면 있던 고치기 칸(cuwSheet · cusReveal → cmCare · cmWorry …)이나
     있던 함수(cuwWrite · cuwNxOpen · cqaWal · hmDoorGo · cusTab)를 부르기만 합니다.
   ★ 시안에만 있고 라이브에 <b>칸이 없는 것</b>(하는 일 · 연락 편한 때)은 세우지 않습니다 —
     빈칸을 「＋ 적기」 로 세우면 적을 곳이 없습니다.
     「이분 여정」 은 TA 스크립트 순서 열 칸 — 「오늘」 칸은 라이브 단계 · 약속 날로 셉니다. 보낸 날은 라이브에 안 남아 날짜를 지어 붙이지 않습니다.
     「보낼 말」 은 TA_MSG 그대로, 「복사하고 보냈어요」 만 있던 접촉 기록(cmTouchAdd)에 한 줄 남깁니다.

   ── 깨지지 않게 ─────────────────────────────────────────────────
     · 예전 고객 창은 <b>그대로 그려지고 감춰지기만</b> 합니다(요약 탭 · 고치기 화면 아닐 때만).
       연락 · 보장 · 서류 · 정보 탭과 고치기 화면은 <b>예전 그대로</b>입니다 — 맨 아래 「더 보기」 로 갑니다.
     · 「↩ 예전 화면」 을 누른 기기만 예전 요약(localStorage apex_cus_v2 = 'old'), 「✨ 새 화면」 으로 다시('1').
       ⚠ 자동 점검 브라우저(navigator.webdriver)는 예전 화면 — 옛 고객 창 점검들이 그대로 돕니다.
     · ALLOWED = false 한 줄이면 모두 예전 화면. index.html 은 세 자리만(싣기 · 요약 자리 · cuwPaint 안 다시 그리기).
     · 한 칸이 터져도 그 칸만 빠집니다(T · part). 통째로 터지면 예전 요약이 섭니다.
     · 서버를 부르지 않습니다 · 저장하지 않습니다 — 이 기기 고르기(apex_cus_v2) 한 칸만 적습니다.
   ── 판 X515 · 👥 고객 탭 목록도 시안 그대로 (사장님 말씀 「3번 해」 — 점검표 고칠 차례 ③) ──
     시안 rCust · rList: 제목 「고객」 → 찾기(이름 · 전화번호) → 단계 칩(전체 · 첫 전화 … 관리 · 거절) → 한 줄씩
     (이름 · 나이 / 지금 상황 칩 · 마지막 연락 / 아는 것 n/m · 동네 / 단계 칩) → ＋ 고객 넣기.
     ★ 명단 · 찾기 · 담당자 고르기는 <b>예전 고객 365일 그대로</b>(olRows · cmHit · CM.pick — osRenderList 가 걸러서 넘김).
       단계 = 배정 DB 줄(crmDbsOf · 배정 줄은 제 stage) · 상황 = care · 연락 = cmTemp · 아는 것 = cqaTally · 동네 = 배정 줄 region.
       줄을 누르면 예전 그대로 osOpenClient(내 고객) · hmRtPerson(배정 DB 줄). 넣기는 cregOpen.
     ★ 「보장분석」 칩은 안 세웁니다 — 라이브에 그 단계가 따로 없어 늘 0명입니다.
     ★ 같은 고르기(apex_cus_v2) — 「↩ 예전 화면」 이면 고객 365일(미션 · 4년 유지관리 · 달력 · 거르개 열한 개) 그대로.
       예전 화면 맨 위 「✨ 새 고객 목록」 으로 다시. 자동 점검 브라우저는 예전 화면.
     ★ index.html 은 세 자리만 — renderClientsPage 첫 줄 · 제목 옆 단추 · osRenderList 가 다 거른 뒤 한 줄.
   점검: scripts/check-cusv2.js
   ═══════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var ALLOWED = true;                 /* 모두에게 끄기 — false 한 줄이면 전원이 예전 화면 */
  var DEFAULT_NEW = true;             /* 고른 적 없는 기기는 새 화면 (새 오늘 화면과 같은 약속) */
  var KEY = 'apex_cus_v2';            /* 이 기기에만 · 서버로 안 갑니다 */

  function el(id) { return g.document.getElementById(id); }
  function E(s) {
    if (typeof g.osEsc === 'function') return g.osEsc(s == null ? '' : String(s));
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function T(fn, def) { try { var v = fn(); return (v === undefined || v === null) ? def : v; } catch (e) { return def; } }
  function Q(s) { return String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }
  function strip(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, ''); }
  function robot() { try { return !!(g.navigator && g.navigator.webdriver); } catch (e) { return false; } }
  function on() {
    if (!ALLOWED) return false;
    var v = null;
    try { v = g.localStorage.getItem(KEY); } catch (e) { v = null; }
    if (v === '1') return true;
    /* 👥 판 X761 — 「↩ 예전 화면」 을 걷었습니다(사장님 말씀 2026-12-06 「하나로 … 분산되서 안하기로 했잖아」).
       예전에 그 단추를 누른 기기(old)도 이제 새 화면 하나입니다. 모두 끄기(ALLOWED)와 자동 점검 브라우저만 예전. */
    return DEFAULT_NEW && !robot();
  }
  function set(v) { try { g.localStorage.setItem(KEY, v ? '1' : 'old'); } catch (e) {} }

  /* ── 옷 — 시안 9차 CSS 를 .cv2 아래로만 옮긴 것 ─────────────────────── */
  function css() {
    var d = g.document;
    if (d.getElementById('cusV2Css')) return;
    var C = [
      /* 예전 요약 · 머리는 감추기만 — 요약 탭이고 고치기 화면이 아닐 때만 */
      '#cusWin.cv2-on[data-tab="sum"][data-sheet=""]>.cus-head{display:none!important}',
      '#cusWin.cv2-on[data-tab="sum"][data-sheet=""]>[data-cus-tab="sum"]:not(.cv2-box){display:none!important}',
      '#cusWin.cv2-on[data-tab="sum"][data-sheet=""]>.cv2-box{order:-1}',
      /* 이 상자는 예전 칸 표시(data-cus-tab)를 안 씁니다 — 예전 고객 창 점검(check-cuswin)이 요약 맨 위 · 인쇄 칸 수를 그 표시로 셉니다.
         보이는 것은 「요약 탭 + 고치기 화면 아님」 일 때만, 이 두 줄이 정합니다 */
      '#cusWin>.cv2-box{display:none}',
      '#cusWin[data-tab="sum"][data-sheet=""]>.cv2-box{display:block}',
      '@media print{#cusWin>.cv2-box{display:none!important}}',
      '.cv2{--bg:#F2F4F6;--card:#fff;--ink:#191F28;--sub:#4E5968;--sub2:#6B7684;--sub3:#8B95A1;--line:#E5E8EB;--line2:#F2F4F6;' +
        '--blue:#1A56DB;--blue-l:#EAF1FF;--green:#0B8A4E;--green-l:#E7F6EE;--warn:#C2410C;--warn-l:#FFF1E6;--r:20px;' +
        'color:var(--ink);font-size:15px;line-height:1.45;word-break:keep-all;max-width:560px;margin:0 auto 12px;padding:0 18px;-webkit-font-smoothing:antialiased}',
      '.cv2 *{box-sizing:border-box}',
      '.cv2 button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;text-align:left;margin:0}',
      '.cv2 a{color:inherit;text-decoration:none}',
      /* 예전 화면 ↔ 새 화면 */
      /* 「← 고객 목록」 줄(20px) 오른쪽 끝에 얹습니다 — 시안에 없는 단추라 줄을 따로 안 씁니다 */
      '.cv2 .vtop{display:flex;justify-content:flex-end;margin:-24px 0 4px;pointer-events:none}',
      '.cv2 .vchip{pointer-events:auto;height:30px;padding:0 10px;border-radius:15px;background:var(--t-card,#fff);border:1px solid var(--t-line,#E5E8EB);font-size:13px;font-weight:700;color:var(--t-ink,#191F28)}',
      '.cv2.off .vtop{margin:8px 0 0}',   /* 예전 화면일 땐 탭 줄 밑이라 안 얹습니다 */
      /* 이름 줄 */
      '.cv2 .who{display:flex;align-items:center;gap:12px;padding:4px 2px}',
      '.cv2 .av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:17px;flex:none;background:var(--blue-l);color:var(--blue)}',
      '.cv2 .wm{flex:1;min-width:0}',
      '.cv2 .wm .nm{font-size:21px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cv2 .wm .mt{font-size:14px;color:var(--sub2)}',
      '.cv2 .wm .mt button{color:var(--blue);font-weight:700;font-size:14px;min-height:28px}',
      '.cv2 .amt{display:inline-flex;align-items:center;height:44px;padding:0 10px;border-radius:8px;font-size:13px;font-weight:700;background:var(--blue-l);color:var(--blue);flex:none}',
      '.cv2 .chip{display:inline-flex;align-items:center;font-size:13px;font-weight:600;padding:2px 8px;border-radius:7px;background:var(--line2);color:var(--sub)}',
      '.cv2 .chip.w{background:var(--warn-l);color:var(--warn)}',
      /* 단추 넷 */
      '.cv2 .qa4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:14px}',
      '.cv2 .qa4 button,.cv2 .qa4 a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:60px;border-radius:14px;background:#fff;font-size:20px;text-align:center}',
      '.cv2 .qa4 span{font-size:13px;font-weight:700;color:var(--sub)}',
      /* 단계 */
      '.cv2 .steps{display:flex;gap:4px;margin:12px 0 4px}',
      '.cv2 .steps button{flex:1;text-align:center;padding:7px 0 5px;border-radius:10px;font-size:13px;font-weight:600;color:var(--sub3);background:#fff;min-height:44px;line-height:1.2}',
      '.cv2 .steps button small{display:block;font-size:13px;font-weight:500;opacity:.8}',
      '.cv2 .steps button.past{background:var(--blue-l);color:var(--blue)}',
      '.cv2 .steps button.cur{background:var(--blue);color:#fff}',
      /* 지금 상황 */
      '.cv2 .sit{background:#fff;border-radius:20px;padding:16px;margin-top:14px;border:2px solid var(--blue-l)}',
      '.cv2 .sit-h{display:flex;justify-content:space-between;align-items:center}',
      '.cv2 .sit-h b{font-size:15px;color:var(--blue)}',
      '.cv2 .sit-h button{height:44px;padding:0 6px;font-size:14px;font-weight:700;color:var(--sub2)}',
      '.cv2 .sit-care{display:inline-block;font-size:20px;font-weight:800;margin-top:2px}',
      '.cv2 .sit-mod{display:flex;align-items:center;gap:8px;margin-top:8px;padding:8px 10px;border-radius:12px;background:var(--bg);font-size:14px;line-height:1.45;color:var(--ink)}',
      '.cv2 .sit-mod button{flex:none;margin-left:auto;min-height:44px;padding:0 14px;border-radius:12px;background:var(--blue);color:#fff;font-size:14px;font-weight:800}',
      '.cv2 .sit-w{font-size:16px;line-height:1.5;margin-top:6px;color:var(--ink)}',
      '.cv2 .sit-empty{display:block;width:100%;min-height:44px;margin-top:6px;padding:10px 12px;border-radius:12px;background:var(--bg);font-size:14px;color:var(--sub2);text-align:left;line-height:1.45}',
      '.cv2 .sit-n{display:flex;gap:10px;align-items:baseline;width:100%;margin-top:12px;padding-top:12px;border-top:1px solid var(--line2);font-size:14px;min-height:44px}',
      '.cv2 .sit-n span{color:var(--sub2);flex:none;font-weight:600}',
      '.cv2 .sit-n b{font-weight:600;line-height:1.45}',
      /* 권할 것 */
      '.cv2 .recc{background:#fff;border-radius:20px;padding:16px;margin-top:10px}',
      '.cv2 .recc .sit-h b{color:var(--ink)}',
      '.cv2 .rr{display:flex;gap:10px;align-items:baseline;font-size:15px;margin-top:8px;line-height:1.45}',
      '.cv2 .rr span{flex:none;width:44px;font-size:13px;color:var(--sub2);font-weight:700}',
      '.cv2 .rr b{font-weight:600}',
      '.cv2 .rr i{font-style:normal;color:var(--sub3)}',
      '.cv2 .rapps{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:12px -16px 0;padding:0 16px}',
      '.cv2 .rapps::-webkit-scrollbar{display:none}',
      '.cv2 .rapps button{flex:none;white-space:nowrap;height:44px;padding:0 13px;border-radius:12px;background:var(--blue-l);color:var(--blue);font-size:14px;font-weight:700}',
      /* 칸 머리 · 목록 */
      '.cv2 .sec{display:flex;justify-content:space-between;align-items:baseline;margin:20px 2px 0}',
      '.cv2 .sec b{font-size:17px;font-weight:800}',
      '.cv2 .sec small{font-size:13px;color:var(--sub2)}',
      '.cv2 .list{background:#fff;border-radius:var(--r);padding:6px 0;margin-top:8px}',
      '.cv2 .li{display:flex;align-items:center;gap:12px;padding:12px 20px;min-height:64px;width:100%}',
      '.cv2 .li+.li{border-top:1px solid var(--line2)}',
      '.cv2 .li .tx{flex:1;min-width:0}',
      '.cv2 .li .t1{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cv2 .li .t1.wr{white-space:normal;font-size:15px;font-weight:500}',
      '.cv2 .li .t2{font-size:13px;color:var(--sub2);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cv2 .li .ar{color:#B0B8C1;font-size:18px}',
      '.cv2 .tile{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-size:22px;background:var(--line2);flex:none}',
      /* 🪪 판 X748 — 첫 화면 한 장: 기록 한 칸 · 접힌 줄 · 요약 밑 연락 칸은 「연락 기록 전체」 를 누를 때만 */
      '#cusWin.cv2-on[data-tab="sum"][data-sheet=""]:not(.cv2-talk) [data-cus-tab~="talk"]:not([data-cus-tab~="sum"]){display:none!important}',
      '.cv2 .rec1{background:#fff;border-radius:20px;padding:14px 16px;margin-top:12px}',
      '.cv2 .sec1{display:flex;justify-content:space-between;align-items:baseline;gap:8px}',
      '.cv2 .sec1 b{font-size:16px;font-weight:800;flex:none}',
      '.cv2 .sec1 small{font-size:13px;color:var(--sub2);text-align:right}',
      '.cv2 .r1in{display:block;width:100%;min-height:48px;margin-top:10px;padding:0 14px;border:1px solid var(--line);border-radius:12px;font:inherit;font-size:16px;background:var(--bg)}',
      '.cv2 .r1c{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}',
      '.cv2 .r1c button{min-height:52px;border-radius:12px;background:var(--blue-l);color:var(--blue);font-size:15px;font-weight:800;text-align:center;line-height:1.2;padding:4px 2px}',
      '.cv2 .r1c button small{display:block;font-size:13px;font-weight:600;opacity:.8}',
      /* 🧭 판 X1058 — J 📅 약속 잡혔어요 · B 💬 보낼 말(결과 바로 밑) */
      '.cv2 .r1c button.ap{background:#191F28;color:#fff}',
      '.cv2.cv2db{padding:0;max-width:none;margin:0 0 16px}',
      '.cv2.cv2db .r1c{display:block;margin-bottom:10px}',
      '.cv2.cv2db .r1c button.ap{width:100%;display:flex;flex-direction:column;align-items:center;justify-content:center}',
      '.cv2 .snd{background:#fff;border-radius:20px;padding:12px 16px 14px;margin-top:10px}',
      '.cv2 .snd .bub{margin-top:8px;padding:10px 14px;border-radius:4px 16px 16px 16px;background:#FEE500;color:#191F28;font-size:15px;line-height:1.5;white-space:pre-wrap;word-break:keep-all}',
      '.cv2 .snd .bub span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}',
      '.cv2 .snd .snb{display:flex;gap:8px;margin-top:8px}',
      '.cv2 .snd .snb button{min-height:50px;border-radius:14px;font-size:15.5px;font-weight:800;flex:0 0 96px;background:#F2F4F6;color:#4E5968}',
      '.cv2 .snd .snb button.kk{flex:1;background:#FEE500;color:#191F28;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.25}',
      '.cv2 .snd .snb button.kk small{font-size:13px;font-weight:600;color:#5c4b00}',
      '.cv2 .snd .oth{display:block;width:100%;margin-top:8px;text-align:left;font-size:14px;font-weight:800;color:var(--blue);min-height:40px;background:none}',
      '.cv2 .snd .oth small{font-size:13px;font-weight:600;color:var(--sub2,#8B95A1)}',
      '.cv2 .fd{background:#fff;border-radius:var(--r);margin-top:10px}',
      '.cv2 .fd>summary{display:flex;align-items:center;gap:8px;min-height:56px;padding:6px 16px;cursor:pointer;list-style:none}',
      '.cv2 .fd>summary::-webkit-details-marker{display:none}',
      '.cv2 .fd>summary b{font-size:16px;font-weight:800;flex:none}',
      '.cv2 .fd>summary small{flex:1;min-width:0;font-size:13px;color:var(--sub2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.cv2 .fd>summary .ar{color:var(--sub3);transition:transform .15s}',
      '.cv2 .fd[open]>summary .ar{transform:rotate(90deg)}',
      '.cv2 .fd .fdb{padding:0 2px 12px}',
      '.cv2 .qa4.q3{grid-template-columns:repeat(3,1fr)}',
      '.cv2 .qa4.q1{grid-template-columns:1fr}',
      '.cv2 .qa4.q1{margin-top:10px}.cv2 .qa4.q1 button,.cv2 .qa4.q1 a{flex-direction:row;gap:8px;min-height:48px}.cv2 .qa4.q1 span{font-size:15px}',
      '.cv2 .vtop.in{margin:14px 0 0;justify-content:center}',
      '.cv2 .more{width:100%;min-height:44px;font-size:14px;font-weight:600;color:var(--sub2);text-align:center;border-top:1px solid var(--line2)}',
      /* 아는 것 */
      '.cv2 .kgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}',
      '.cv2 .kc{background:#fff;border-radius:14px;padding:10px 12px;min-height:60px;display:flex;flex-direction:column;justify-content:center;text-align:left}',
      '.cv2 .kc span{font-size:13px;color:var(--sub2);font-weight:600}',
      '.cv2 .kc b{font-size:15px;font-weight:700;margin-top:2px;line-height:1.35;word-break:keep-all}',
      '.cv2 .kc.e{background:transparent;border:1.5px dashed #D1D6DB}',
      '.cv2 .kc.e b{color:var(--blue);font-weight:700}',
      /* 📋 판 X1162 — 엑셀 · 메모에서 온 칸 (한 줄에 이름 | 값) */
      '.cv2 .nlist{background:#fff;border-radius:14px;margin-top:8px;overflow:hidden}',
      '.cv2 .nr{display:flex;gap:10px;align-items:flex-start;width:100%;padding:11px 14px;border:0;border-top:1px solid #F2F4F6;background:transparent;text-align:left;font:inherit;color:inherit;min-height:44px;box-sizing:border-box}',
      '.cv2 .nr:first-child{border-top:0}',
      '.cv2 .nr span{flex:0 0 92px;font-size:15px;color:var(--sub2);font-weight:600;line-height:1.45}',
      '.cv2 .nr b{flex:1;min-width:0;font-size:15px;font-weight:600;line-height:1.45;word-break:break-all;white-space:pre-wrap}',
      '.cv2 .nr.rr b{font-variant-numeric:normal;letter-spacing:.02em}',
      '.cv2 .src{font-size:13px;color:var(--sub3);margin:12px 2px 0}',
      /* 안부 카톡 · 문자 칸 — 카톡 말풍선 미리보기 */
      '.cv2 .sayc{display:block;width:100%;margin-top:8px;background:#BACEE0;border-radius:18px;padding:12px 14px;text-align:left}',
      '.cv2 .sayc .lb{display:block;font-size:13px;font-weight:700;color:#3D4F63}',
      '.cv2 .sayc .bub{display:block;margin:8px 0 0 auto;max-width:86%;width:fit-content;background:#FEE500;color:#191919;border-radius:14px 4px 14px 14px;padding:9px 12px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-break:break-all}',
      '.cv2 .sayc .go{display:block;margin-top:10px;font-size:14px;font-weight:800;color:#191F28;text-align:right}',
      /* 이분 여정 */
      '.cv2 .jr{background:#fff;border-radius:18px;padding:8px 16px;margin-top:8px}',
      '.cv2 .jr-r{display:flex;align-items:center;gap:10px;min-height:40px;font-size:14px;color:var(--sub3)}',
      '.cv2 .jr-r i{width:10px;height:10px;border-radius:50%;border:2px solid #D1D6DB;flex:none;background:#fff}',
      '.cv2 .jr-r.dn{color:var(--sub)}',
      '.cv2 .jr-r.dn i{background:var(--green);border-color:var(--green)}',
      '.cv2 .jr-r.now{color:var(--ink);font-weight:800}',
      '.cv2 .jr-r.now i{background:var(--blue);border-color:var(--blue);box-shadow:0 0 0 4px var(--blue-l)}',
      '.cv2 .jr-t{flex:1}',
      '.cv2 .jr-d{font-size:13px;font-weight:600}',
      '.cv2 .jr-r button{height:44px;padding:0 12px;border-radius:10px;background:var(--blue);color:#fff;font-size:13px;font-weight:700;text-align:center}',
      /* 시트 — 시안 .sheet · .dim (#cv2Sheet 아래로만) */
      '#cv2Dim{position:fixed;inset:0;background:rgba(0,0,0,.4);opacity:0;pointer-events:none;transition:opacity .2s;z-index:9990}',
      '#cv2Dim.on{opacity:1;pointer-events:auto}',
      '#cv2Sheet{position:fixed;left:0;right:0;bottom:0;margin:0 auto;max-width:560px;background:#F2F4F6;border-radius:24px 24px 0 0;max-height:88vh;overflow-y:auto;' +
        'transform:translateY(102%);transition:transform .28s cubic-bezier(.2,.8,.2,1);z-index:9991;padding:10px 20px calc(30px + env(safe-area-inset-bottom,0px));scrollbar-width:none}',
      '#cv2Sheet.on{transform:none}',
      '#cv2Sheet .grab{width:40px;height:5px;border-radius:3px;background:#D1D6DB;margin:0 auto 12px}',
      '#cv2Sheet h1{font-size:24px;font-weight:800;letter-spacing:-.4px;line-height:1.3;margin:6px 0 4px}',
      '#cv2Sheet .who2{font-size:14px;color:var(--sub2);font-weight:600}',
      '#cv2Sheet .basis{display:flex;flex-wrap:wrap;gap:6px;margin:2px 0 6px}',
      '#cv2Sheet .basis span{font-size:13px;font-weight:700;padding:4px 10px;border-radius:8px;background:var(--blue-l);color:var(--blue)}',
      '#cv2Sheet .basis span.e{background:var(--warn-l);color:var(--warn)}',
      '#cv2Sheet .rsec{margin-top:16px}',
      '#cv2Sheet .rh{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin:0 2px}',
      '#cv2Sheet .rh b{font-size:16px;font-weight:800;flex:none}',
      '#cv2Sheet .rh span{font-size:13px;color:var(--sub3);font-weight:600;text-align:right}',
      '#cv2Sheet .say{background:#fff;border-radius:16px;padding:16px 18px;font-size:16px;line-height:1.6;margin-top:6px}',
      '#cv2Sheet .hint{font-size:13px;color:var(--blue);background:var(--blue-l);border-radius:10px;padding:8px 10px;margin:8px 0 10px}',
      '#cv2Sheet .tools{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}',
      '#cv2Sheet .tools span{height:36px;display:inline-flex;align-items:center;padding:0 12px;border-radius:12px;background:#fff;font-size:14px;font-weight:600;color:var(--sub)}',
      '#cv2Sheet .rprod{margin-top:8px;font-size:14px;line-height:1.6;color:var(--sub);background:#fff;border-radius:14px;padding:12px 14px}',
      '#cv2Sheet .rprod small{display:block;font-size:13px;color:var(--sub3)}',
      '#cv2Sheet .card{background:#fff;border-radius:20px;padding:14px 16px;margin-top:6px}',
      '#cv2Sheet .pt{font-size:16px;font-weight:800;color:var(--blue)}',
      '#cv2Sheet .ln{font-size:15px;margin-top:6px;line-height:1.55}',
      '#cv2Sheet .oq{font-size:14px;font-weight:800;color:var(--warn)}',
      '#cv2Sheet .rno{margin-top:10px;padding-top:10px;border-top:1px solid var(--line2);font-size:14px;color:var(--warn);line-height:1.5}',
      '#cv2Sheet .li .t2.wr{white-space:normal}',
      '#cv2Sheet .li .t2 b{color:var(--blue);font-weight:700}',
      '#cv2Sheet .btn{display:flex;align-items:center;justify-content:center;gap:6px;height:52px;border-radius:14px;font-size:16px;font-weight:700;width:100%;text-align:center;margin-top:12px}',
      '#cv2Sheet .btn.p{background:var(--blue);color:#fff}',
      '#cv2Sheet .btn.s{background:#fff;color:var(--ink)}',
      '#cv2Sheet .btn.g{background:var(--line2);color:var(--ink);margin-top:8px}',
      /* 판 X513 — 상황 · 기록 시트 (시안 .carepick · .search 그대로) */
      '#cv2Sheet .carepick{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px}',
      '#cv2Sheet .carepick button{height:46px;padding:0 14px;border-radius:22px;background:#fff;font-size:15px;font-weight:600;color:var(--sub);text-align:center}',
      '#cv2Sheet .carepick button.on{background:var(--ink);color:#fff}',
      '#cv2Sheet .fin{display:block;width:100%;height:56px;border:0;border-radius:14px;background:#fff;padding:0 16px;font:inherit;font-size:16px;color:var(--ink);margin-top:12px;box-sizing:border-box;outline:none}',
      /* 판 X515 — 👥 고객 탭 목록 (시안 h1 · .search · .chip.b/.g · .btn.p · .av.s 그대로 · 칩 줄은 판 X750 에서 걷음) */
      '.cv2.cl2{padding:0;margin:0 auto}',
      '.cv2.cl2 .hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 14px}',
      '.cv2.cl2 h1{font-size:24px;font-weight:800;letter-spacing:-.4px;line-height:1.3;margin:0}',
      '.cv2 .search{display:flex;align-items:center;gap:8px;background:#fff;border-radius:14px;padding:0 14px;height:50px;margin:12px 0}',
      '.cv2 .search input{border:0;outline:0;flex:1;background:transparent;min-width:0;font:inherit;font-size:16px;color:var(--ink);height:48px}',
      '.cv2 .chip.b{background:var(--blue-l);color:var(--blue)}',
      '.cv2 .chip.g{background:var(--green-l);color:var(--green)}',
      '.cv2 .av.s{width:36px;height:36px;font-size:14px}',
      '.cv2.cl2 .li{align-items:flex-start;text-align:left}',
      '.cv2.cl2 .li .av{margin-top:2px}',
      '.cv2.cl2 .li .t1 small{font-size:13px;color:var(--sub3);font-weight:600}',
      '.cv2.cl2 .li .t2 .chip{margin-right:4px;padding:0 6px}',
      '.cv2.cl2 .li>.chip{flex:none;margin-top:2px}',
      '.cv2.cl2 .none{padding:18px 20px;font-size:14px;color:var(--sub2);line-height:1.5}',
      /* 판 X607 — 고객 한 경로 ① (시안 CRM_고객통합_시안 · 밝은 판): 이름 옆 단계 · 다음 할 일 한 줄 · 오른쪽 언제 · 오늘 · 영업 · 관리 · 전체 */
      /* 판 X750 — 칩 줄(seg2 · sub2)을 걷고 묶음 머리글 · 누를 것 없음 */
      '.cv2 .gh{display:flex;align-items:baseline;gap:8px;padding:16px 20px 6px;border-top:1px solid var(--line2)}.cv2 .gh:first-child{border-top:0}',
      '.cv2 .gh b{font-size:15px;font-weight:800;color:var(--ink)}.cv2 .gh small{font-size:13px;font-weight:700;color:var(--sub2)}',
      '.cv2 .gh.late b{color:var(--warn)}.cv2 .gh.none b{color:var(--sub2)}',
      '.cv2 .ghn{padding:0 20px 8px;font-size:13px;color:var(--sub2);line-height:1.45}',
      '.cv2.cl2 .li .t1 .chip{margin-left:4px;padding:0 6px;font-size:12px;font-weight:700;vertical-align:1px}',
      '.cv2.cl2 .li .t2.nx{color:var(--ink);font-weight:600}',
      '.cv2.cl2 .li .when{flex:none;margin-top:3px;font-size:13px;font-weight:800;color:var(--sub3)}.cv2.cl2 .li .when.now{color:var(--warn)}',
      '.cv2.cl2 .grp{font-size:12px;font-weight:800;color:var(--sub3);padding:12px 20px 4px}',
      /* 판 X610 — 고객 한 경로 ④: 문 둘(👥 고객 · 🗂 팀·DB 관리) */
      '.cv2 .door2{display:flex;gap:4px;padding:4px;border-radius:12px;background:var(--line2);margin:0 0 12px}',
      '.cv2 .door2 button{flex:1;min-height:40px;border-radius:9px;font-size:14px;font-weight:800;color:var(--sub);text-align:center}',
      '.cv2 .door2 button.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.08)}',
      /* 판 X608 — 고객 한 경로 ② 고객 창 머리: 이름 옆 단계 · 다음 할 일 띠 · 한눈에 / 고치기 · PC 명단 나란히 */
      '.cv2 .who .nm .chip{margin-left:6px;padding:1px 7px;font-size:12px;font-weight:800;vertical-align:3px}',
      '.cv2 .nwsw{display:flex;align-items:center;gap:8px;width:100%;min-height:48px;margin:8px 0;padding:10px 14px;border-radius:14px;border:2px solid #3182F6;background:#F5F9FF;font-size:15px;text-align:left;cursor:pointer;color:#191F28}',
      '.cv2 .nwsw b{flex:none;font-weight:900}.cv2 .nwsw span{flex:1;min-width:0;color:#4E5968;font-weight:600}.cv2 .nwsw i{font-style:normal;font-weight:900;color:#1B64DA}',
      '.cv2 .nxb{display:flex;align-items:center;gap:12px;margin:14px 0 4px;padding:14px 16px;border-radius:16px;background:#FFF6E5}',
      '.cv2 .nxb .e{flex:none;font-size:22px}.cv2 .nxb .t{flex:1;min-width:0}',
      '.cv2 .nxb .t small{display:block;font-size:12px;font-weight:800;color:#B7791F}.cv2 .nxb .t b{display:block;font-size:16px;font-weight:800;line-height:1.35}',
      '.cv2 .nxb button{flex:none;min-height:44px;padding:0 14px;border-radius:12px;background:var(--blue);color:#fff;font-size:14px;font-weight:800;text-align:center}',
      /* 판 X1058 — 첫 화면에서 「아직 잡힌 게 없어요」 는 한 줄로 (잡기는 결과 칸 「📅 약속 잡혔어요」) */
      '.cv2 .nxb.n1{padding:8px 16px;margin:8px 0 4px}.cv2 .nxb.n1 .e{font-size:18px}.cv2 .nxb.n1 .t small{display:inline;margin-right:6px}.cv2 .nxb.n1 .t b{display:inline;font-size:15px}',
      '.cv2 .nxb.none{background:var(--line2)}.cv2 .nxb.none .t small{color:var(--sub3)}.cv2 .nxb.none button{background:#fff;color:var(--ink)}',
      '.cv2 .tb2{display:flex;gap:22px;margin:14px 2px 4px;border-bottom:1px solid var(--line)}',
      '.cv2 .tb2 button{height:44px;font-size:16px;font-weight:700;color:var(--sub3);border-bottom:2px solid transparent;margin-bottom:-1px;text-align:center}',
      '.cv2 .tb2 button.on{color:var(--ink);border-color:var(--ink)}',
      '.cv2 .ed .li .t2 b{color:var(--blue);font-weight:700}',
      '@media(min-width:1100px){.cv2split{display:grid;grid-template-columns:380px minmax(0,1fr);gap:24px;align-items:start}' +
        '.cv2split>.cv2sl{position:sticky;top:12px;max-height:calc(100vh - 24px);overflow:auto;padding-right:4px}.cv2split>.cv2sr{min-width:0}' +
        '.cv2split .cv2.cl2 .li.on{background:var(--blue-l);border-radius:14px}}',
      '.cv2 .btn{display:flex;align-items:center;justify-content:center;gap:6px;height:52px;border-radius:14px;font-size:16px;font-weight:700;width:100%;text-align:center;margin-top:12px}',
      '.cv2 .btn.p{background:var(--blue);color:#fff}',
      '.cv2 .amt.miss{background:var(--warn-l);color:var(--warn)}',
      '.cv2 .btn.ok{background:var(--green-l);color:var(--green);margin-top:10px}',
      '.cv2.cl2b{padding:0;margin:0 0 6px;max-width:none;display:flex;justify-content:flex-end}',
      /* 판 X585 — ✏️ 실명 한 번에 적기 (목록 위 띠 · 시트) */
      '.cv2 .nmb{display:flex;align-items:center;gap:10px;width:100%;background:var(--blue-l);color:var(--blue);border-radius:14px;padding:12px 14px;margin:0 0 12px;text-align:left;font-size:15px;font-weight:700}',
      '.cv2 .nmb small{display:block;font-size:13px;font-weight:600;opacity:.8;margin-top:2px}',
      '.cv2 .nmb .ar{margin-left:auto;flex:none}',
      '#cv2Sheet .rl{display:flex;flex-direction:column;gap:8px;margin:14px 0 4px}',
      '#cv2Sheet .rr{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;background:#fff;border-radius:14px;padding:10px 12px}',
      '#cv2Sheet .rr .rm{flex:1;min-width:0}',
      '#cv2Sheet .rr .rm b{display:block;font-size:16px;font-weight:700;color:var(--ink)}',
      '#cv2Sheet .rr .rm small{display:block;font-size:13px;color:var(--sub2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#cv2Sheet .rr .rk{flex:0 0 100%;font-size:13px;font-weight:600;text-align:right}',
      '#cv2Sheet .rr .rk:empty{display:none}',
      '#cv2Sheet .rr .rk.ok{color:var(--green)}',
      '#cv2Sheet .rr .rk.w{color:var(--warn)}',
      '#cv2Sheet .rr input{flex:none;width:44%;height:46px;border:1px solid var(--line);border-radius:12px;padding:0 12px;font:inherit;font-size:16px;color:var(--ink);box-sizing:border-box;outline:none;background:#fff}',
      '#cv2Sheet .rr input:focus{border-color:var(--blue)}'
    ];
    var s = d.createElement('style'); s.id = 'cusV2Css'; s.textContent = C.join('\n');
    (d.head || d.documentElement).appendChild(s);
  }

  /* ── 읽기 — 라이브 고객 칸에 묻기만 ───────────────────────────────── */
  function meta(id) { return T(function () { return g.cmOf(id); }, {}) || {}; }
  function base(id) { return T(function () { return g.CM_BASE[id]; }, {}) || {}; }
  function dbRow() { return T(function () { return g.CUS.db; }, null); }
  function stageOf() { var d = dbRow(); return (d && d.stage) ? String(d.stage) : ''; }
  /* 단계 여섯 칸 — 시안 그대로. 라이브 단계(APEX_STAGE.order)를 칸에 담습니다.
     ★ 판 X858 · 사장님 말씀 (2026-12-12) 「pc가 청약 / 증권전달 소개 고객관리가 cs야」 — AP 가 만남 · 보장분석 · 제안을 다 품습니다.
       그래서 「보장분석」 · 「제안」 두 칸은 라이브에 따로 된 단계가 없어 「지금」 으로는 안 켜지고, 청약(PC)부터 「지남」 으로 켜집니다.
       ★ 판 X950 (2026-12-15 「PC는 제안&청약 -> 증권전달 -> CS(관리,청구)」) — 칸 뜻은 AP = 첫 만남 · 보장분석, PC = 제안 · 청약.
         라이브 단계 값은 그대로라 켜지는 칸도 그대로입니다(제안만 따로 된 값은 없습니다).
       청약 칸은 옛 뜻 「CS」(청약 중)로 적힌 분도 받습니다(APEX_STAGE.posOf 와 같은 자) · 관리 칸이 새 CS 입니다 */
  var STG = [
    { t: '첫 전화', ab: 'TA', s: ['미접촉', '부재', 'TA'] },
    { t: '첫 만남', ab: 'AP', s: ['AP'] },
    { t: '보장분석', ab: '', s: [] },
    { t: '제안', ab: '', s: [] },
    { t: '청약', ab: 'PC', s: ['PC', 'CS'] },
    { t: '관리', ab: 'CS', s: ['계약완료', '증권전달', '소개완료'] }
  ];
  function stgI(st) { for (var i = 0; i < STG.length; i++) if (STG[i].s.indexOf(st) >= 0) return i; return -1; }
  function ageNum(id) { var b = base(id); var a = T(function () { return g.oscAge(b.by); }, null); a = parseInt(a, 10); return isNaN(a) ? null : a; }
  function band(id) { var a = ageNum(id); return a == null ? '' : (a < 40 ? '2030' : (a < 60 ? '4050' : '60')); }
  function nameOf(c) { return T(function () { return g.cmName(c); }, '') || (c && c.name_masked) || '고객'; }
  function won(v) { var n = Number(v); if (!v || isNaN(n) || n <= 0) return ''; return n >= 10000 ? (Math.round(n / 10000) + '만원') : (n + '원'); }

  /* ── 칸마다 ─────────────────────────────────────────────────────── */
  function topHtml() {
    return '';   /* 판 X761 — 「↩ 예전 화면」 단추를 걷었습니다(고객 창은 하나) */
  }
  function whoHtml(c) {
    var id = c.id, b = base(id), d = dbRow(), a = ageNum(id), gd = b.gd === 'M' ? '남' : (b.gd === 'F' ? '여' : ''), bits = [];
    if (a != null || gd) bits.push([a != null ? a + '세' : '', gd].filter(Boolean).join(' · '));
    var area = d ? [d.region, d.dong].filter(Boolean).join(' ') : '';
    if (area) bits.push(area);
    /* 시안 그대로 — 나이 · 성별 · 동네만. 담당 · 「고치기」 는 시안에 없어 안 붙입니다(고치기는 「아는 것 › 나이 · 성별」) */
    var st = stageOf(), amt = d ? won(d.expect_premium) : '';
    return '<div class="who"><div class="av">' + E(nameOf(c).charAt(0)) + '</div><div class="wm">' +
      '<div class="nm">' + E(nameOf(c)) + '님' + stChip() + '</div>' +
      '<div class="mt">' + (bits.length ? E(bits.join(' · ')) : '아직 아는 게 적어요') + '</div></div>' +
      (st === '거절' ? '<span class="chip w">거절</span>' : amtBtn(d, amt)) + '</div>';
  }
  /* 판 X608 — 이름 옆 단계 칩(명단 줄과 같은 말 · 거절은 오른쪽 딱지가 따로 있어 안 붙임) */
  function stChip() {
    var st = stageOf(), i = stgI(st);
    if (!st || st === '거절' || i < 0) return '';
    return '<span class="chip ' + (i === STG.length - 1 ? 'g' : 'b') + '">' + E(STG[i].t) + '</span>';
  }
  /* 💰 예상 금액 칸 — 누르면 오늘 화면의 그 시트(HOME_V2.amt · 판 X526 시안 openAmt). 배정 줄이 없거나 시트가 없는 판이면 예전처럼 글자만 */
  function amtBtn(d, amt) {
    var can = d && d.id && T(function () { return typeof g.HOME_V2.amt === 'function'; }, false);
    if (!can) return amt ? '<span class="amt">목표 ' + E(amt) + '</span>' : '';
    return '<button type="button" class="amt' + (amt ? '' : ' miss') + '" onclick="HOME_V2.amt(\'' + Q(d.id) + '\')">' + (amt ? '목표 ' + E(amt) : '목표 계약금액 ?') + '</button>';
  }
  function qaHtml(c, one) {
    /* 번호 — 고객 기본 칸 → 연락처 표(ccTelOf) → 배정 줄. 「연락할 분」 카드(79539행)와 같은 차례 */
    var ph = base(c.id).ph || T(function () { return g.ccTelOf(c.id); }, '') || T(function () { return g.CUS.db.phone; }, '') || '';
    return '<div class="qa4' + (one ? ' q1' : '') + '">' +
      (ph ? '<a href="tel:' + E(ph) + '">📞<span>전화</span></a>' : '<button type="button" onclick="cuwSheet(\'base\')">📞<span>번호 넣기</span></button>') +
      /* 💬 — 문자 앱 바로(ccSms) 대신 보내기 화면(카톡 · 문자 고름). 보내기 화면이 없으면 예전 문자 */
      /* 🧭 판 X1058 — 한 장(one)에서는 💬 · 📅 도 위에 또 두지 않습니다: 결과 바로 밑 「💬 보낼 말」(B) · 「📅 약속 잡혔어요」(J) 가 같은 일을 합니다 (5번) */
      (one ? '' : '<button type="button" onclick="' + (g.MSG_V2 ? 'cusV2Say()' : 'ccSms(\'' + Q(c.id) + '\')') + '">💬<span>카톡·문자</span></button>') +
      /* 📅 — 오늘 화면과 같은 「일정 넣기」 시트(이분이 골라진 채 · 날짜 단추 · 폰 달력). 없으면 예전 「다음 할 일 잡기」 */
      (one ? '' : '<button type="button" onclick="' + (g.HOME_V2 && g.HOME_V2.sched ? 'HOME_V2.sched({cid:\'' + Q(c.id) + '\'})' : 'cusTab(\'talk\');cuwNxOpen()') + '">📅<span>일정</span></button>') +
      /* 판 X748 — 첫 화면 한 장(one)에서는 ✍️ 를 안 세웁니다: 바로 밑 「기록 한 칸」 이 같은 일을 합니다 */
      (one ? '' : '<button type="button" onclick="cusV2Log()">✍️<span>기록</span></button>') + '</div>';
  }
  function stepsHtml() {
    var ci = stgI(stageOf());
    return '<div class="steps">' + STG.map(function (x, k) {
      return '<button type="button" class="' + (ci < 0 ? '' : (k < ci ? 'past' : (k === ci ? 'cur' : ''))) + '" onclick="cuwSheet(\'stage\')">' + x.t + (x.ab ? '<small>' + x.ab + '</small>' : '') + '</button>';
    }).join('') + '</div>' + wonBtn();
  }
  /* ✓ 계약됐어요 — 청약(PC · 옛 뜻 CS) 단계일 때만 · 오늘 화면의 그 시트(HOME_V2.won · 판 X526 시안 openClose) */
  function wonBtn() {
    var d = dbRow();
    if (!d || !d.id || !/^(PC|CS)$/.test(stageOf()) || !T(function () { return typeof g.HOME_V2.won === 'function'; }, false)) return '';
    return '<button type="button" class="btn ok" onclick="HOME_V2.won(\'' + Q(d.id) + '\')">✓ 계약됐어요</button>';
  }
  /* 다음 할 일 — 요약 「지금 할 일」(cuwNowHtml)과 같은 차례: 오늘 약속 → 기한 지난 할 일 → 가까운 할 일 → 다음 약속 */
  function nextTxt(c) {
    var t = T(function () { return g.cuwToday(); }, ''), ap = T(function () { return g.cuwAppt(c); }, ''), A = T(function () { return g.cmNextAll(c.id); }, []) || [], i;
    var at = function (a) { return T(function () { return g.cuwApptTxt(a); }, String(a).slice(0, 16)); };
    if (ap && T(function () { return g.cuwApptDay(ap); }, '') === t) return '오늘 ' + (at(ap).split(' ')[1] || '') + ' 약속' + (A[0] ? ' — ' + A[0].what : '');
    for (i = 0; i < A.length; i++) if (A[i].due && A[i].due <= t) return (A[i].due === t ? '오늘까지 · ' : '기한 지남 · ') + A[i].what;
    if (A.length) return A[0].what + (A[0].due ? ' · ' + A[0].due : '');
    if (ap) return '다음 약속 ' + at(ap);
    return '';
  }
  function sitHtml(c) {
    var m = meta(c.id), nx = nextTxt(c);
    return '<div class="sit"><div class="sit-h"><b>지금 상황</b><button type="button" onclick="cusV2Care()">' + (m.care ? '바꾸기' : '고르기') + '</button></div>' +
      (m.care ? '<div class="sit-care">' + E(m.care) + '</div>' + modHint(m.care) : '<button type="button" class="sit-empty" onclick="cusV2Care()">결혼·출산·이사 같은 일이 상담의 문을 엽니다 — 골라 주세요</button>') +
      (m.worry ? '<div class="sit-w">「' + E(m.worry) + '」</div>' : '<button type="button" class="sit-empty" onclick="cusV2Worry()">무엇을 제일 걱정하신다고 하셨나요? — 그 한마디가 다음 통화 첫 문장이 됩니다</button>') +
      '<button type="button" class="sit-n" onclick="cusTab(\'talk\')' + (nx ? '' : ';cuwNxOpen()') + '"><span>다음 할 일</span><b>' + (nx ? E(nx) : '아직 안 잡았어요 — 잡기 ›') + '</b></button></div>';
  }

  /* 🧭 이분께 권할 것 — 시안 8·9차 그대로: 걱정 한마디 → 지금 상황 → 나이대 → 신청한 DB 주제 → 이번 달 1위.
     글은 MK_TALK(상황 10가지) · APEX_STAGE(나이대 · 거절 · 들고 갈 화면) 에서 읽기만 합니다.
     시안이 정한 표는 둘 — 상황 → 상품전략 상황(CARE_CAT) · 상황 → 먼저 펼 화면(CARE_APP) */
  var CARE_CAT = { '결혼 준비': 'women', '출산 · 육아': 'child', '이직 · 퇴사': 'hospital', '이사 · 내 집': 'life', '개업 · 사업': 'accident',
    '자녀 진학': 'child', '건강 문제': 'hospital', '부모님 일': 'care', '은퇴 준비': 'care' };
  var CARE_APP = {
    '결혼 준비': [{ tab: 'frmake' }, { tab: 'finance', track: 'w' }],   /* 판 X787 — 8통장 · 치료비 지도 · 한장 비교는 걷음 → 컨설팅 자료 */
    '출산 · 육아': [{ tab: 'finance', track: 'e' }, { tab: 'frmake' }],
    '이직 · 퇴사': [{ tab: 'med_silbi' }],
    '이사 · 내 집': [{ tab: 'mikki_talk' }],
    '개업 · 사업': [{ tab: 'biz_diag' }, { tab: 'finance', track: 't' }],
    '자녀 진학': [{ tab: 'finance', track: 'e' }],
    '건강 문제': [{ tab: 'ref_underwrite' }, { tab: 'med_disclosure' }],
    '부모님 일': [{ tab: 'frmake' }],
    '은퇴 준비': [{ tab: 'finance', track: 'w' }, { tab: 'finance', track: 'c' }]
  };
  /* 🏢 판 X982 — 사장님 고른 안 (2026-12-16 「다음 파트」 → 「사업자 고객 → 법인 모듈」).
     지금 상황이 「개업 · 사업」 인 분은 위 CARE_APP 이 이미 「사업자 진단」 을 권합니다. 그런데 🏢 법인 모듈(index MOD_LIST · 판 X953)을
     꺼 두면 메뉴에 그 갈래가 안 서서, 설계사는 그런 일이 앱에 있는 줄 모릅니다. 그래서 <b>꺼져 있을 때만</b> 이 자리에 켜기 한 줄을 세웁니다.
     ★ 상황 → 모듈 표는 여기 한 곳 (5번). 모듈 이름 · 설명은 MOD_LIST 에서 읽고, 켜고 끄기는 modSet 하나로(새로 저장하지 않음).
     ★ 켜졌는지 모르면(modOn 이 없으면) 아무것도 안 세웁니다 — 모름을 「꺼짐」 으로 단정해 조르지 않습니다 (1번). */
  var CARE_MOD = { '개업 · 사업': 'biz' };
  function modHint(care) {
    var k = CARE_MOD[care]; if (!k) return '';
    if (T(function () { return typeof g.modOn !== 'function' || g.modOn(k); }, true)) return '';
    var m = (T(function () { return g.MOD_LIST; }, []) || []).filter(function (x) { return x.k === k; })[0];
    if (!m) return '';
    return '<div class="sit-mod" data-mod-hint="' + k + '"><span>' + m.e + ' <b>' + E(m.t) + '</b> 일이 꺼져 있어요 — 켜면 ' + E(m.d) + '이 메뉴에 섭니다</span>' +
      '<button type="button" onclick="cusV2ModOn(\'' + k + '\')">켜기</button></div>';
  }
  function modOnNow(k) {
    T(function () { g.modSet(k, true); }, null);
    paint();
  }
  /* ➕ 판 X558 — 사장님 말씀 (2026-11-25) 「상황에 추천하는 메뉴 두개 정도 있는데 내가 추가할수 있도록 해줘 다른 사람은 손 못대게」.
     위 CARE_APP(기본 한두 개)는 그대로 두고, 사장님이 정한 <b>차례 전체</b>(기본도 그 안에서 자리를 옮길 수 있음 · 더한 것)를 먼저 세웁니다.
     사장님 말씀 「맨위에 세개 가장 추천하는것을 오늘에서 클릭 안하고 뜰수 있도록」 — 이 차례의 앞 셋이 오늘 카드에 바로 서고, 나머지는 「모두 보기」.
     차례에 없는 기본(새로 생긴 것)은 그 뒤에 붙어 빠지지 않습니다.
     ★ 담는 곳 = 있던 앱 설정 app_config 의 'care_apps' 한 칸(osCfgGet · 로그인할 때 OS.cfg 로 읽어 둠 · 팀 전체가 같이 봄).
     ★ 「다른 사람은 손 못대게」 = 서버가 지킴 — app_config 쓰기는 is_owner() · is_admin() 만(라이브 정책 app_config_write 확인 2026-11-25).
       고치는 화면(새 오늘 화면 HOME_V2.careEdit)도 대표 · 관리자에게만 단추를 냅니다. */
  var CARE_KEY = 'care_apps';
  function careMine(care) {
    var o = T(function () { return JSON.parse(g.osCfgGet(CARE_KEY, '{}') || '{}'); }, {}) || {}, L = (o && o[care]) || [];
    return (L && L.push ? L : []).filter(function (t) { return typeof t === 'string' && t; }).map(function (t) { return { tab: t, mine: 1 }; });
  }
  var AGE_CAT = { '2030': 'hospital', '4050': 'cancer3', '60': 'care' };
  /* STG 여섯 칸과 같은 차례 (보장분석 · 제안 칸은 AP 것을 씀 · 판 X858) */
  var STAGE_KO = ['TA', 'AP', 'AP', 'AP', 'PC', '계약완료'];
  var OBJ_BY = [['think', 'many'], ['family', 'money'], ['family', 'money'], ['think', 'money'], ['money', 'family'], ['agent', 'think']];
  function catPick(c) {
    var M = T(function () { return g.MK_TALK.CATS; }, null); if (!M) return null;
    var m = meta(c.id), b = band(c.id), d = dbRow(), out = null;
    var add = function (k, why) { if (!out && k && M[k]) out = { k: k, why: why }; };
    if (m.worry && /간병|요양|치매|부모/.test(m.worry)) add('care', '걱정 한마디');
    if (m.worry && /화재|가게|누수/.test(m.worry)) add('life', '걱정 한마디');
    if (m.care) add(CARE_CAT[m.care], '지금 상황 「' + m.care + '」');
    if (b) add(AGE_CAT[b], (b === '2030' ? '20·30대' : (b === '4050' ? '40·50대' : '60대 이상')) + '라');
    if (d && d.source) {
      var o = T(function () { return g.TA_OPENER.db(d.source); }, null), tc = T(function () { return g.HM_DOOR.THEME_CAT; }, {}) || {};
      if (o && tc[o.theme]) add(tc[o.theme], '신청하신 「' + (T(function () { return g.TA5.THEMES[o.theme].name; }, '') || d.source) + '」');
    }
    return out;
  }
  function can(id) { return T(function () { return typeof g.osTabAllowed === 'function' ? g.osTabAllowed(id) !== false : true; }, true) && !!T(function () { return g.navItemOf(id); }, null); }
  /* 들고 갈 화면 — 상황(CARE_APP) 먼저, 그다음 단계(APEX_STAGE know). 고르는 곳은 여기 <b>한 곳</b> —
     고객 화면 「권할 것」 과 오늘 카드 「🧰 이분께 맞는 도구」(home-v2 · 판 X532)가 같이 부릅니다(CUS_V2.appsBy).
     strict — 단계를 모르면(-1) 단계 도구를 안 붙임(오늘 카드). 고객 화면은 예전처럼 첫 전화 칸으로 셈. */
  function appsFor(c) { return appsBy(meta(c.id).care, stageOf()); }
  function appsBy(care, st, strict) {
    var ci = stgI(st || ''), K = (strict && ci < 0) ? [] : (T(function () { return g.APEX_STAGE.of(STAGE_KO[ci < 0 ? 0 : ci]).know; }, []) || []), out = [], seen = {};
    var add = function (x) {
      var key = x.tab;   /* 재무설계는 갈래(track)를 골라 여는 길이 없어 한 단추로 */
      if (seen[key]) { var o = seen[key]; if (!o.g && x.g) { o.g = x.g; o.w = x.w || o.w; } return; }   /* 상황 쪽이 먼저 섰으면 단계 쪽 까닭(g·w)만 얹음 */
      if (!can(x.tab)) return;
      var it = T(function () { return g.navItemOf(x.tab); }, {}) || {};
      var row = { tab: x.tab, t: (it.icon ? it.icon + ' ' : '') + strip(it.title || x.tab), g: x.g || '', w: x.w || '' };
      seen[key] = row; out.push(row);
    };
    careMine(care).forEach(add);
    (CARE_APP[care] || []).forEach(add);
    K.forEach(function (k) { if (!(k.tab === 'finance' && k.track)) add(k); });
    return out.slice(0, 16);
  }
  /* 권할 것 한 벌 — 요약 칸과 「자세히」 시트가 같이 씁니다(한 곳에서 고름) */
  function recPack(c) {
    var M = T(function () { return g.MK_TALK.CATS; }, null);
    if (!M) return null;
    var P = catPick(c), ci = stgI(stageOf()), b = band(c.id), tip = (T(function () { return g.APEX_STAGE.taAge; }, []) || []).filter(function (a) { return a.k === b; })[0];
    var K = OBJ_BY[ci < 0 ? 0 : ci].slice();
    if (ci <= 0 && b === '2030') K = ['busy', 'phone'];
    if (ci === 1 && b === '60') K = ['meet', 'family'];
    var OL = T(function () { return g.APEX_STAGE.objList(); }, []) || [];
    var O = K.map(function (k) { return OL.filter(function (o) { return o.key === k; })[0]; }).filter(Boolean);
    return { P: P, C: P ? M[P.k] : null, b: b, tip: tip, O: O, A: appsFor(c), ci: ci };
  }
  function doorGo(R) { return 'hmDoorGo(\'' + Q(R.P ? R.P.k : '') + '\'' + (R.b === '2030' ? ',\'y2030\'' : '') + ')'; }
  function recHtml(c) {
    var R = recPack(c); if (!R) return '';
    return '<div class="recc"><div class="sit-h"><b>🧭 이분께 권할 것</b><button type="button" onclick="cusV2Rec()">자세히</button></div>' +
      '<div class="rr"><span>무엇을</span><b>' + (R.C ? E(R.C.label) + ' — ' + E((R.C.dambo || []).slice(0, 2).join(' · ')) : '<i>지금 상황이나 나이를 적으면 나와요</i>') + '</b></div>' +
      '<div class="rr"><span>어떻게</span><b>' + (R.tip ? E(strip(R.tip.pt)) : '<i>나이를 적으면 나와요</i>') + '</b></div>' +
      (R.O.length ? '<div class="rr"><span>막히면</span><b>' + R.O.map(function (o) { return '「' + E(o.title) + '」'; }).join(' ') + '</b></div>' : '') +
      (R.A.length ? '<div class="rapps">' + R.A.slice(0, 3).map(function (x) { return '<button type="button" onclick="go(\'' + Q(x.tab) + '\')">' + E(x.t) + '</button>'; }).join('') + '</div>' : '') +
      '</div>';
  }
  /* 「자세히」 — 시안 openRec 그대로: ① 무엇을(던지는 한마디 · 담보 · 이번 달 상품) ② 어떻게(나이대) ③ 들고 갈 화면 ④ 이 말이 나오면.
     글은 전부 라이브 원본(MK_TALK · HM_DOOR_TOP · APEX_STAGE)에서 — 새로 지은 글 없음 */
  function recSheet() {
    var c = T(function () { return g.OSC.current; }, null); if (!c) return;
    var R = recPack(c); if (!R) return;
    var nm = nameOf(c), m = meta(c.id), d = dbRow(), ci = R.ci < 0 ? 0 : R.ci;
    var aim = strip(T(function () { return g.APEX_STAGE.aimText(STAGE_KO[ci]); }, '') || '');
    var h = '<div class="grab"></div><div class="who2">' + E(nm) + '님께 권할 것</div><h1>🧭 ' + (R.C ? E(R.C.label) : '이분께 맞는 것') + '</h1>';
    h += '<div class="basis">' + (m.care ? '<span>지금 상황 · ' + E(m.care) + '</span>' : '<span class="e">지금 상황 모름</span>') +
      (R.tip ? '<span>' + E(R.tip.t) + '</span>' : '<span class="e">나이 모름</span>') + '<span>' + E(STG[ci].t + (aim ? ' · ' + aim : '')) + '</span></div>';
    if (R.C) {
      var PR = T(function () { return g.HM_DOOR.prods(R.P.k); }, []) || [];
      h += '<div class="rsec"><div class="rh"><b>① 무엇을</b><span>상품전략기 · ' + E(R.P.why || '') + '</span></div>' +
        (R.C.hook ? '<div class="say">' + E(nm + '님, ' + R.C.hook) + '</div>' : '') +
        '<div class="tools">' + (R.C.dambo || []).map(function (x) { return '<span>' + E(x) + '</span>'; }).join('') + '</div>' +
        (PR.length ? '<div class="rprod">' + PR.map(function (p) { return '이번 달 · ' + E(p.co + ' · ' + p.nm); }).join('<br>') + '<small>설계사용 · 소식지 기준</small></div>' : '') +
        '<button type="button" class="btn s" onclick="cusV2Close();' + doorGo(R) + '">🧭 상품전략기에서 이어 보기</button></div>';
    }
    if (R.tip) {
      h += '<div class="rsec"><div class="rh"><b>② 어떻게</b><span>TA 스크립트 · ' + E(R.tip.t) + '</span></div><div class="card">' +
        '<div class="pt">' + E(strip(R.tip.pt)) + '</div><div class="ln">' + E(strip(R.tip.tip)) + '</div>' +
        (R.tip.add ? '<div class="ln">💬 ' + E(strip(R.tip.add)) + '</div>' : '') + (R.tip.no ? '<div class="rno">✕ ' + E(strip(R.tip.no)) + '</div>' : '') + '</div></div>';
    } else {
      h += '<div class="rsec"><div class="rh"><b>② 어떻게</b></div><button type="button" class="sit-empty" onclick="cusV2Close();oscTopEdit()">나이를 적으면 나이대별 권하는 법이 나와요 — 나이대만 알아도 꺼낼 이야기가 정해져요</button></div>';
    }
    if (R.A.length) {
      h += '<div class="rsec"><div class="rh"><b>③ 들고 갈 화면</b><span>' + (m.care ? '상황 먼저 · 그다음 단계' : '단계에 맞춰') + '</span></div><div class="list">' +
        R.A.map(function (x) { return '<button type="button" class="li" onclick="cusV2Close();go(\'' + Q(x.tab) + '\')"><div class="tx"><div class="t1">' + E(x.t) + '</div>' + (x.w ? '<div class="t2 wr">' + (x.g ? '<b>' + E(x.g.replace(/^▶️\s*/, '')) + '</b> · ' : '') + E(x.w) + '</div>' : '') + '</div><span class="ar">›</span></button>'; }).join('') + '</div></div>';
    }
    if (R.O.length) {
      var src = d && d.source ? d.source : '';
      var fill = function (t) { return t ? strip(T(function () { return g.APEX_STAGE.objFill(t, nm, src); }, t) || '') : ''; };
      h += '<div class="rsec"><div class="rh"><b>④ 이 말이 나오면</b><span>TA 스크립트 거절 처리</span></div>' + R.O.map(function (o) {
        return '<div class="card"><div class="oq">「' + E(o.title) + '」</div>' + (o.one || o.follow ? '<div class="ln">' + E([fill(o.one), fill(o.follow)].filter(Boolean).join(' ')) + '</div>' : '') + (o.avoid ? '<div class="rno">✕ ' + E(fill(o.avoid)) + '</div>' : '') + '</div>';
      }).join('') + '</div>';
    }
    h += '<button type="button" class="btn p" onclick="cusV2Close();cusTab(\'talk\');cuwNxOpen()">📅 이 권유로 연락 일정 잡기</button>';
    sheet(h);
  }

  /* 이분 여정 — 시안 그대로 TA 스크립트 순서 열 칸. 「지금」 은 라이브 단계 · 약속 날로 셉니다.
     ⚠ 칸마다 보낸 날은 라이브에 따로 남지 않아(접촉 기록엔 무엇을 보냈는지 열쇠가 없음) 날짜를 지어 붙이지 않습니다 —
       지난 칸은 초록 점만 섭니다. 「보낼 말」 은 TA 스크립트 문자·카톡(ta-msg.js TA_MSG) 그대로 */
  var JSTEP = [
    { k: 'call', t: '첫 전화', ic: '📞' }, { k: 'ok', t: '예약 확인 카톡', ic: '💬' }, { k: 'eve', t: '전날 확인', ic: '💬' }, { k: 'go', t: '당일 출발', ic: '🚗' },
    { k: 'meet', t: '만남', ic: '🤝' }, { k: 'thanks', t: '만난 직후 감사', ic: '🙏' }, { k: 'report', t: '분석표 전달', ic: '📑' }, { k: 'later', t: '결정 보류 1주 후', ic: '⏳' },
    { k: 'signed', t: '계약 감사', ic: '✍️' }, { k: 'pdel', t: '증권 전달', ic: '📬' }
  ];
  function jNow(c) {
    var st = stageOf(), ci = stgI(st), t = T(function () { return g.cuwToday(); }, ''), ap = T(function () { return g.cuwAppt(c); }, '');
    var ad = ap ? T(function () { return g.cuwApptDay(ap); }, '') : '';
    var tm = ''; try { var dt = new Date(t + 'T00:00:00Z'); dt.setUTCDate(dt.getUTCDate() + 1); tm = dt.toISOString().slice(0, 10); } catch (e) { tm = ''; }
    if (st === '거절' || ci < 0) return null;
    if (ci <= 1) {
      if (ad && ad === t) return 'go';
      if (ad && ad === tm) return 'eve';
      if (ad && ad > tm) return 'ok';
      if (ci === 1) return (ad && ad < t) ? 'thanks' : 'meet';
      return 'call';
    }
    if (ci === 3) return 'later';    /* 제안 칸 — 판 X858 부터 라이브 단계가 없어(AP 안) 여기로는 안 옴 · 보류 카톡은 여정 줄에서 고름 */
    if (ci === 4) return 'signed';   /* 청약(PC · 옛 뜻 CS) */
    if (ci === 5) return st === '계약완료' ? 'pdel' : 'done';
    return null;
  }
  function jIdx(k) { for (var i = 0; i < JSTEP.length; i++) if (JSTEP[i].k === k) return i; return -1; }
  function msgOf(k) { return (T(function () { return g.TA_MSG.MSG; }, []) || []).filter(function (x) { return x.k === k; })[0] || null; }
  function jHtml(c) {
    var now = jNow(c); if (now === null) return '';
    var ni = now === 'done' ? JSTEP.length : jIdx(now);
    return '<div class="sec"><b>이분 여정</b><small>TA 스크립트 순서</small></div><div class="jr">' + JSTEP.map(function (s, i) {
      var cls = i < ni ? 'dn' : (i === ni ? 'now' : ''), btn = '';
      if (i === ni && s.k === 'call') btn = '<button type="button" onclick="go(\'ta_script\')">TA 대본</button>';
      else if (i === ni && msgOf(s.k)) btn = '<button type="button" onclick="cusV2Msg(\'' + s.k + '\')">보낼 말</button>';
      return '<div class="jr-r ' + cls + '"><i></i><span class="jr-t">' + s.ic + ' ' + s.t + '</span><span class="jr-d">' + (i === ni ? '오늘' : '') + '</span>' + btn + '</div>';
    }).join('') + '</div>';
  }
  /* 보낼 말 — TA_MSG.textFor(열쇠, 고객 칸, 'kakao'). 「복사하고 보냈어요」 는 있던 접촉 기록(cmTouchAdd)에 한 줄 */
  function msgCtx(c) {
    var d = dbRow(), ap = T(function () { return g.cuwAppt(c); }, '');
    /* 담당 지역은 홈과 같은 한 곳(HM_TAMSG.area — TA 스크립트 칸)에서. 이 파일은 그 칸을 직접 안 읽습니다 */
    var area = T(function () { return g.HM_TAMSG.area(); }, '') || '';
    return { c: nameOf(c), me: T(function () { return g.OS.profile.name; }, ''), area: area, when: ap ? T(function () { return g.cuwApptTxt(ap); }, '') : '',
      where: '', date: '', db: d && d.source ? d.source : '' };
  }
  /* 💬 보낼 글 — 사장님 말씀 (2026-11-21) 「안부 카톡이나 문자도 디자인 짜라니까」 · 「고객 화면에도 안부 보내기」.
     글은 라이브 원본에서만: ① 이분께 맞춘 글(ccMsgText — 생일 · 할 일 · 소식 · 오래 연락 없음)
     ② 여정 오늘 칸의 TA 스크립트 글(TA_MSG) ③ 계약 고객 안부 글(MST_TOUCH — HM_TAMSG.list/text, 오늘 화면과 같은 차례).
     보내기 화면은 msg-v2.js(MSG_V2) 한 곳 — 오늘 화면 카드와 같은 것을 씁니다. 「보냈어요」 는 있던 접촉 기록(cmTouchAdd) 한 줄 */
  function sayItems(c, first) {
    var out = [], id = c.id;
    var mine = T(function () { return g.ccMsgText(id); }, '') || '';
    if (mine) out.push({ lb: '🙋 이분께 맞춘 글', note: '생일 · 해 두기로 한 일 · 오래 연락 없음 같은 이분 사정으로 만든 글이에요', text: function () { return mine; } });
    /* 판 X720 — 부른 쪽이 글 열쇠를 주면(보장분석 자료 → 📑 분석표 전달 · ⏳ 1주 뒤) 그 글을 맨 위에. 안 주면 예전처럼 여정의 오늘 칸 */
    var k = (first && msgOf(first)) ? first : jNow(c), M = k ? msgOf(k) : null;
    if (M) out.push({ lb: '📜 ' + M.t, k: k, note: 'TA 스크립트 · 이분 여정의 오늘 칸', text: function (ch) { return T(function () { return g.TA_MSG.textFor(k, msgCtx(c), ch); }, '') || ''; } });
    (T(function () { return g.HM_TAMSG.list({ k: 'touch' }); }, []) || []).forEach(function (mk) {
      var m = T(function () { return g.MST_TOUCH[+String(mk).slice(1)]; }, null); if (!m) return;
      /* 🖼 판 X1117 — 그림 한 장이 쓸 ic · hd · pt 도 같이 넣습니다. 여기서 지어 적는 것이 아니라
         안부 글 표(MST_TOUCH)가 이미 지고 있는 것을 그대로 전합니다 — 뜻은 한 곳입니다 (5번). */
      out.push({ lb: m.ic + ' ' + m.t, ic: m.ic, hd: m.hd, pt: m.pt, note: m.why, text: function (ch) { return T(function () { return g.HM_TAMSG.text(mk, { k: 'touch' }, ch); }, '') || m.say; } });
    });
    if (first) out.sort(function (a, b) { return (b.k === first ? 1 : 0) - (a.k === first ? 1 : 0); });
    return out;
  }
  function telOf(c) { return base(c.id).ph || T(function () { return g.ccTelOf(c.id); }, '') || T(function () { return g.CUS.db.phone; }, '') || ''; }
  function say(k, ch) {
    var c = T(function () { return g.OSC.current; }, null); if (!c || !g.MSG_V2) return;
    g.MSG_V2.open({ who: nameOf(c), tel: telOf(c), title: k ? '💬 보낼 말' : '💬 안부 카톡 · 문자', ch: ch || 'kakao', items: sayItems(c, k),
      onSent: function (it, chn) {
        try { g.cmTouchAdd(c.id, (it && it.k ? 'TA 카톡 · ' : '안부 · ') + strip(it ? it.lb : '').replace(/^\S+\s/, ''), chn === 'sms' ? '문자' : '카톡', T(function () { return g.cuwToday(); }, undefined)); } catch (e) {}
      } });
  }
  /* 💬 판 X720 — <b>보장분석 자료로 이어서 연락</b> (사장님 말씀 2026-12-03 「고객 보장분석 전&후 만들기 -> 보장분석 자료만들기
     로 바꾸어서, 거기서 내용을 가지고 이어서 터치할수 있도록」). 고객 창 ▸ 보장 ▸ 🔄 보장분석 자료 칸(index.html oscBaHtml)이 부릅니다.
     ★ 글은 TA 스크립트 원본(ta-msg.js) 그대로 — 📑 분석표 전달(결과 세 줄은 보내기 전 증권에서 확인한 사실로) · ⏳ 결정 보류 1주 후.
       보내기 화면 = say(열쇠)(MSG_V2 · 「보냈어요」 는 있던 접촉 기록 cmTouchAdd 한 줄). 다음 연락 = 있던 일정 넣기(schedGo).
     ★ 새 저장 코드 없음 · 서버 안 부름. */
  function baTouch() {
    var c = cur(); if (!c) return '';
    var b = [];
    if (g.MSG_V2 && msgOf('report')) b.push('<button type="button" class="t-btn sm" onclick="cusV2Msg(\'report\')">📑 분석표 전달 카톡</button>');
    if (g.MSG_V2 && msgOf('later')) b.push('<button type="button" class="t-btn g sm" onclick="cusV2Msg(\'later\')">⏳ 1주 뒤 여쭤보기</button>');
    b.push('<button type="button" class="t-btn g sm" onclick="' + schedGo(c) + '">📅 다음 연락 잡기</button>');
    return '<div class="t-lab" style="margin-top:16px">💬 이 자료로 이어서 연락</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' + b.join('') + '</div>';
  }
  /* 고객 화면 칸 — 오늘 보낼 만한 글 한 통을 카톡 말풍선으로 미리 · 누르면 보내기 화면 */
  /* 시트 — 시안 .sheet/.dim 그대로(#cv2Sheet 아래로만) */
  function sheet(inner) {
    var d = g.document, dim = el('cv2Dim'), sh = el('cv2Sheet');
    try { css(); } catch (e0) {}   /* 판 X513 — 고객 칸을 안 그린 채 시트만 불러도 옷이 있게(한 번만 실림) */
    if (!dim) { dim = d.createElement('div'); dim.id = 'cv2Dim'; dim.setAttribute('onclick', 'cusV2Close()'); d.body.appendChild(dim); }
    if (!sh) { sh = d.createElement('div'); sh.id = 'cv2Sheet'; sh.className = 'cv2'; d.body.appendChild(sh); }
    sh.innerHTML = inner; sh.scrollTop = 0;
    try { g.setTimeout(function () { dim.classList.add('on'); sh.classList.add('on'); }, 10); } catch (e) {}
  }
  function close() { var a = el('cv2Dim'), b = el('cv2Sheet'); if (a) a.classList.remove('on'); if (b) b.classList.remove('on'); }

  /* ✍️ 지금 상황 · 걱정 한마디 · 기록 시트 (시안 9차 editCare · editField · openLog · 판 X513)
     판 X512 까지는 누르면 예전 고치기 화면(cmCare · cmWorry)이나 예전 「연락」 입력칸(cuwWrite)으로 넘어갔습니다.
     ★ <b>저장은 있던 함수 그대로</b> — 상황 · 걱정 = cmSave(id, {care}) · cmSave(id, {worry}), 기록 = cmTouchAdd(id, 글, 갈래, 오늘).
       고를 것은 CM_CARE 한 곳 · 기록 갈래는 CM_HOW 의 넷(전화 · 카톡 · 만남 · 문자). 새 저장 코드 없음.
     ★ 저장한 뒤 예전 칸(cmDetailPaint)과 새 화면(paint)을 같이 다시 그립니다 — 두 화면이 같은 것을 말하게.
     ★ 그 함수가 없는 판이면 예전 길 그대로(jump · cuwWrite). */
  function cur() { return T(function () { return g.OSC.current; }, null); }
  function after(id, msg) {
    try { if (msg && typeof g.toast === 'function') g.toast(msg); } catch (e) {}
    close();
    try { if (typeof g.cmDetailPaint === 'function') g.cmDetailPaint(id); } catch (e2) {}
    paint();
  }
  function cares() { return (T(function () { return g.CM_CARE; }, []) || []).filter(Boolean); }
  function careSheet() {
    var c = cur(); if (!c) return;
    var L = cares(), m = meta(c.id);
    if (!L.length || typeof g.cmSave !== 'function') { jump('cmCare'); return; }
    sheet('<div class="grab"></div><h1>' + E(nameOf(c)) + '님 지금 상황</h1><div class="who2">결혼 · 출산 · 이사 같은 일이 상담의 문을 엽니다</div>' +
      '<div class="carepick">' + L.map(function (x, i) { return '<button type="button" class="' + (m.care === x ? 'on' : '') + '" onclick="cusV2CarePut(' + i + ')">' + E(x) + '</button>'; }).join('') +
      '<button type="button" class="' + (m.care ? '' : 'on') + '" onclick="cusV2CarePut(-1)">없음 · 모름</button></div>' +
      '<button type="button" class="btn g" onclick="cusV2Close()">닫기</button>');
  }
  function carePut(i) {
    var c = cur(); if (!c) return;
    var L = cares(), v = i < 0 ? '' : (L[i] || ''), id = c.id;
    if ((meta(id).care || '') === v) { close(); return; }
    g.cmSave(id, { care: v }, function () { after(id, v ? '「' + v + '」 로 골랐어요 — 권할 것이 바뀌었어요' : '상황을 비웠어요'); });
  }
  function worrySheet() {
    var c = cur(); if (!c) return;
    if (typeof g.cmSave !== 'function') { jump('cmWorry'); return; }
    sheet('<div class="grab"></div><h1>' + E(nameOf(c)) + '님 걱정 한마디</h1><div class="who2">그 한마디가 다음 통화 첫 문장이 됩니다</div>' +
      '<input id="cv2WorryIn" class="fin" type="text" maxlength="200" value="' + E(meta(c.id).worry || '') + '" placeholder="예: 아이 교육비가 제일 걱정이라고 하셨어요" onkeydown="if(event.key===\'Enter\')cusV2WorryPut()">' +
      '<button type="button" class="btn p" onclick="cusV2WorryPut()">저장</button><button type="button" class="btn g" onclick="cusV2Close()">돌아가기</button>');
  }
  function worryPut() {
    var c = cur(), i = el('cv2WorryIn'); if (!c || !i) return;
    var v = String(i.value || '').replace(/^\s+|\s+$/g, ''), id = c.id;
    if ((meta(id).worry || '') === v) { close(); return; }
    g.cmSave(id, { worry: v }, function () { after(id, v ? '적었어요' : '걱정 한마디를 비웠어요'); });
  }
  var LOG_HOW = [['📞', '전화'], ['💬', '카톡'], ['🤝', '만남'], ['✉️', '문자']], LOGK = 0;
  function logSheet() {
    var c = cur(); if (!c) return;
    if (typeof g.cmTouchAdd !== 'function') { try { g.cuwWrite(); } catch (e) {} return; }
    LOGK = 0;
    sheet('<div class="grab"></div><h1>' + E(nameOf(c)) + '님 기록</h1><div class="who2">한 줄이면 돼요 — 다음에 무슨 이야기를 했는지 바로 보여요</div>' +
      '<div class="carepick" id="cv2LogK">' + LOG_HOW.map(function (x, i) { return '<button type="button" class="' + (i ? '' : 'on') + '" onclick="cusV2LogK(' + i + ')">' + x[0] + ' ' + x[1] + '</button>'; }).join('') + '</div>' +
      '<input id="cv2LogIn" class="fin" type="text" maxlength="140" placeholder="예: 다음 주 화요일 다시 연락" onkeydown="if(event.key===\'Enter\')cusV2LogPut()">' +
      '<button type="button" class="btn p" onclick="cusV2LogPut()">남기기</button>' +
      '<button type="button" class="btn g" onclick="cusV2Close();cusTab(\'talk\')">연락 기록 전체 · 다음 할 일 ›</button>');
  }
  function logK(i) { LOGK = i; var b = el('cv2LogK'); if (b) [].forEach.call(b.children, function (x, k) { x.classList.toggle('on', k === i); }); }
  function logPut() {
    var c = cur(), i = el('cv2LogIn'); if (!c || !i) return;
    var t = String(i.value || '').replace(/^\s+|\s+$/g, ''), id = c.id;
    if (!t) { try { g.toast('한 줄 적어 주세요'); } catch (e) {} return; }
    g.cmTouchAdd(id, t, (LOG_HOW[LOGK] || LOG_HOW[0])[1], T(function () { return g.cuwToday(); }, undefined), { ok: function () { after(id, ''); try { if (typeof g.cusNxAskFree === 'function') g.cusNxAskFree(id); } catch (e2) {} } });   /* 판 X749 — 적고 나면 「다음엔 언제?」 */
  }

  /* 아는 것 — 라이브 고객 칸이 <b>있는 것만</b>. 누르면 그 칸이 있는 고치기 화면으로(cusReveal) */
  function knowCells(c) {
    var id = c.id, m = meta(id), b = base(id), d = dbRow(), a = ageNum(id), gd = b.gd === 'M' ? '남' : (b.gd === 'F' ? '여' : '');
    var L = [{ l: '나이 · 성별', v: [a != null ? a + '세' : '', gd].filter(Boolean).join(' · '), go: 'oscTopEdit()' }];
    /* 사는 곳 — 라이브엔 배정 줄(dbs)의 동네뿐. 줄이 없으면 빈칸(정보 탭으로) */
    /* 📋 판 X1162 — 배정 줄에 동네가 없으면 <b>엑셀에서 온 주소</b>(메모의 「주소: …」 줄)를 씁니다 */
    var area = d ? [d.region, d.dong].filter(Boolean).join(' ') : '';
    if (!area) area = noteVal(c, /주소|지역|거주|사는/);
    L.push({ l: '사는 곳', v: area, go: 'cusTab(\'info\')' });
    L.push({ l: '가족', v: m.fam, go: 'cusV2Jump(\'cmFam\')' });
    /* 🔒 판 X1162 — 생일을 안 적으셨으면 <b>이 기기의 주민번호</b>에서 읽습니다(cmRrnBirth 한 곳 · 서버 안 부름) */
    var bdv = m.bd || '';
    if (!bdv) { var rb = T(function () { return g.cmRrnBirth(g.cmRrnOf(id)); }, null); if (rb) bdv = rb.m + '월 ' + rb.d + '일'; }
    L.push({ l: '생일', v: bdv, go: 'cusV2Jump(\'cmBd\')' });
    L.push({ l: '계약일', v: m.cd, go: 'cusV2Jump(\'cmCd\')' });
    L.push({ l: '가장 빠른 만기', v: m.due, go: 'cusV2Jump(\'cmDue\')' });
    L.push({ l: '월 소득', v: (b.inc != null && b.inc !== '') ? b.inc + '만원' : '', go: 'cusV2Jump(\'cliIncome\')' });
    L.push({ l: '소개해 준 분', v: m.ref, go: 'cusV2Jump(\'cmRef\')' });
    /* 🗂 판 X720 — 「8통장 진단」 칸은 뺐습니다(사장님 말씀 2026-12-03 「카드 열기에서 8통장진단 지우고」). 붙여 둔 값(m.wal)은 그대로 — 지우지 않음 */
    var fn = T(function () { return g.cmFfCount(id); }, 0), ft = T(function () { return g.cmFfTotal(); }, 0);
    L.push({ l: '팩트파인딩', v: fn ? fn + ' / ' + ft + '칸' : '', go: 'cusV2Jump(\'cmFfN\')' });
    return L;
  }
  function knowHtml(c) {
    var L = knowCells(c), n = L.filter(function (x) { return x.v; }).length;
    return '<div class="sec"><b>아는 것</b><small>' + n + ' / ' + L.length + '칸</small></div><div class="kgrid">' + L.map(function (x) {
      return '<button type="button" class="kc' + (x.v ? '' : ' e') + '" onclick="' + x.go + '"><span>' + x.l + '</span><b>' + (x.v ? E(x.v) : '＋ 적기') + '</b></button>';
    }).join('') + '</div>';
  }
  /* ── 📋 판 X1162 · <b>엑셀 · 메모에서 온 것</b> ─────────────────────────────────────
     사장님 말씀 (2026-12-24) 「고객주민번호랑 다 있는건데, 고객 엑셀로 등록하면 <b>아무것도 안뜬다</b> … 주민번호까지 또는
     <b>특징까지 모두 정리</b>할수 있도록」.
     ★ 재어 보니 엑셀의 나머지 칸(특징 · 직업 · 주소 …)은 「머리글: 값」 줄로 고객 메모(household_notes)에 <b>잘 담기고</b>
       있었습니다(cimpOne). 그런데 이 창에는 그 메모를 보여 주는 자리가 <b>한 곳도 없었습니다</b> — 담기는데 안 보였습니다.
     ★ 새로 담지 않습니다 — 이미 읽어 둔 것(CUS.info · OSC 줄)을 <b>줄로 나눠 보여 주기만</b> 합니다. 서버 안 부름 (7번).
     ★ 주민번호는 <b>가린 꼴</b>(cmRrnMask 한 곳)만. 벗기기 · 고치기는 정보 탭의 그 카드 하나에서 (5번 · 3번). */
  function notesOf(c) {
    var I = T(function () { return g.CUS.info; }, null);
    var hn = (I && I.household_notes != null) ? I.household_notes : (c && c.household_notes);
    return String(hn || '');
  }
  function notesRows(c) {
    var L = notesOf(c).split(/\n/), out = [], i, t, mm;
    for (i = 0; i < L.length; i++) {
      t = L[i].replace(/^\s+|\s+$/g, ''); if (!t) continue;
      if (/^📁 엑셀에서 가져옴/.test(t)) continue;
      mm = t.match(/^([^:：]{1,16})\s*[:：]\s*(.+)$/);
      out.push(mm ? { l: mm[1], v: mm[2] } : { l: '메모', v: t });
    }
    return out;
  }
  function noteVal(c, re) { var R = notesRows(c), i; for (i = 0; i < R.length; i++) if (re.test(R[i].l)) return R[i].v; return ''; }
  function noteHtml(c) {
    var R = notesRows(c), id = c.id, rr = '';
    var on = T(function () { return g.vltOn(); }, false), open = T(function () { return g.vltOpen(); }, false);
    var v = T(function () { return g.cmRrnOf(id); }, '');
    if (v) rr = T(function () { return g.cmRrnMask(v); }, '') + ' · 이 기기에만';
    else if (on && !open) rr = '🔐 금고가 잠겨 있어요 — 열면 보여요';
    if (!R.length && !rr) return '';
    var n = R.length + (rr ? 1 : 0);
    return '<div class="sec"><b>📋 엑셀 · 메모에서 온 것</b><small>' + n + '칸</small></div><div class="nlist">' +
      (rr ? '<button type="button" class="nr rr" onclick="cusTab(\'info\')"><span>🔒 주민번호</span><b>' + E(rr) + ' ›</b></button>' : '') +
      R.slice(0, 20).map(function (x) { return '<div class="nr"><span>' + E(x.l) + '</span><b>' + E(x.v) + '</b></div>'; }).join('') +
      (R.length > 20 ? '<div class="nr"><span></span><b>… ' + (R.length - 20) + '줄 더 — 📇 정보 전체에서</b></div>' : '') +
      '<button type="button" class="nr" onclick="cusTab(\'info\')"><span>✏️</span><b style="color:var(--blue)">고치기 · 정보 전체 ›</b></button></div>';
  }
  function insHtml(c) {
    var P = T(function () { return g.OSCP; }, null), n = (P && P.rows && !P.busy) ? P.rows.length : null, d = dbRow();
    var prem = d ? won(d.contract_premium) : '';
    var sub = [n != null ? '증권 ' + n + '건' : '', prem ? '우리 계약 월 ' + prem : ''].filter(Boolean).join(' · ');
    return '<div class="sec"><b>보험</b><small>' + (sub ? E(sub) : '증권 아직') + '</small></div><div class="list">' +
      '<button type="button" class="li" onclick="cusTab(\'cov\')"><div class="tile">📂</div><div class="tx"><div class="t1">받아 둔 증권 · 보장분석</div>' +
      '<div class="t2">' + (n ? '계약 · 청구 · 보장분석 자료' : '증권을 넣으면 빈 곳을 찾아 줘요') + '</div></div><span class="ar">›</span></button></div>';
  }
  function logHtml(c, nTop) {
    var m = meta(c.id), L = T(function () { return g.cusLog(g.CUS.calls || [], m.touch || []); }, null);
    if (!L) L = (m.touch || []).map(function (x) { return { src: 'touch', kind: x.how || '접촉', note: x.note || '', at: x.at || '' }; });
    var HE = T(function () { return g.CC_HOWE; }, {}) || {};
    var nt = nTop || 3;
    return '<div class="sec"><b>기록</b><small>' + L.length + '개' + (L.length > nt ? ' · 최근 ' + (nt === 1 ? '하나' : nt + '개') + ' — 다 보기는 📂 더 보기' : '') + '</small></div><div class="list">' +
      (L.length ? L.slice(0, nt).map(function (r) {
        return '<div class="li"><div class="tile">' + (r.src === 'call' ? '📞' : (HE[r.kind] || '🤝')) + '</div><div class="tx"><div class="t1 wr">' +
          E(r.kind + (r.note ? ' — ' + r.note : '')) + '</div><div class="t2">' + E(String(r.at || '').slice(0, 10)) + '</div></div></div>';
      }).join('') : '<div class="li"><div class="tx"><div class="t2">아직 기록이 없어요</div></div></div>') +
      '<button type="button" class="more" onclick="cusV2Log()">＋ 기록 남기기</button></div>';
  }
  /* 더 보기 — 예전 탭 넷. 지우지 않고 여기로 옮깁니다(토스 원칙 ⑤) */
  function moreHtml() {
    var R = [['talk', '🧵', '연락 기록 전체', '통화 · 접촉 · 다음 할 일'], ['cov', '📄', '보장 · 계약 · 청구', '증권 · 보장분석 · 청구'],
      ['doc', '📎', '서류', '올린 파일 · 저장한 상담자료'], ['info', '📇', '정보 전체', '사람 · 가족 · 돈 · 동의']];
    return '<div class="sec"><b>더 보기</b></div><div class="list">' + R.map(function (r) {
      var n = T(function () { return g.cusTabN(r[0]); }, null);
      return '<button type="button" class="li" onclick="cusTab(\'' + r[0] + '\')"><div class="tile">' + r[1] + '</div><div class="tx"><div class="t1">' + r[2] + (n ? ' <small style="color:var(--blue)">' + n + '</small>' : '') + '</div><div class="t2">' + r[3] + '</div></div><span class="ar">›</span></button>';
    }).join('') + '</div>';
  }
  /* 맨 아래 한 줄 — 어디서 오신 분인가(시안 그대로). 배정 줄 출처 → 고객 갈래(cregSrcName) → 엑셀 갈래 */
  function srcHtml(c) {
    var d = dbRow(), m = meta(c.id);
    var t = (d && d.source) ? '배정 DB · ' + d.source : (T(function () { return g.cregSrcName(m.src); }, '') || m.xsrc || '');
    return t ? '<div class="src">' + E(t) + (m.ref ? ' · 소개 ' + E(m.ref) : '') + '</div>' : '';
  }
  function part(fn, c) { try { return fn(c) || ''; } catch (e) { return ''; } }
  /* ── 판 X608 · 고객 한 경로 ② (시안 CRM_고객통합_시안 · 밝은 판) ──────────────────────
     ★ 다음 할 일 띠 = 요약 「지금 할 일」 과 같은 자(nextTxt) + 단추 하나(오늘 약속이면 💬 확인 카톡 · 아니면 ✍️ 기록 · 없으면 📅 일정).
     ★ 탭 둘 — 한눈에(지금 요약 그대로) / 고치기(있던 고치기 칸으로 가는 길만 모음 — cuwSheet · HOME_V2.amt · hdbOpen).
       새 저장 코드 없음 · 서버 안 부름. 「더 보기」(연락 · 보장 · 서류 · 정보 탭)는 두 탭 모두 맨 아래 그대로. */
  var CV = { tab: 'look' };
  function schedGo(c) { return g.HOME_V2 && g.HOME_V2.sched ? 'HOME_V2.sched({cid:\'' + Q(c.id) + '\'})' : 'cusTab(\'talk\');cuwNxOpen()'; }
  function nextBand(c, one) {
    /* 📱 판 X1009 — 첫 화면(one)에서는 「이분께 지금 할 것」 하나 — 한 장 할 일(오늘·밀린 것) 또는 4년 관리 연락할 개월. 단추 하나 (몸은 apex-insight-news.js cuNowBand) */
    if (one) { var nb = T(function () { return g.INW_DUE && g.INW_DUE.band ? g.INW_DUE.band(c.id) : ''; }, ''); if (nb) return nb; }
    var t = T(function () { return nextTxt(c); }, '') || '';
    /* 판 X748 — 첫 화면 한 장(one)에서는 「📅 일정 잡기」 · 「✍️ 기록」 을 안 세웁니다(바로 위 📅 · 바로 밑 기록 한 칸과 같은 일). 오늘 약속의 💬 확인 카톡만 */
    if (!t) return '<div class="nxb none' + (one ? ' n1' : '') + '"><span class="e">🗓</span><span class="t"><small>다음 할 일</small><b>아직 잡힌 게 없어요</b></span>' +
      (one ? '' : '<button type="button" onclick="' + schedGo(c) + '">📅 일정 잡기</button>') + '</div>';
    var td = /^오늘 .* 약속/.test(t);
    if (one && !td) return '<div class="nxb"><span class="e">📌</span><span class="t"><small>다음 할 일</small><b>' + E(t) + '</b></span></div>';
    var go = td ? (g.MSG_V2 ? 'cusV2Say()' : 'ccSms(\'' + Q(c.id) + '\')') : 'cusV2Log()';
    return '<div class="nxb"><span class="e">' + (td ? '🤝' : '📌') + '</span><span class="t"><small>다음 할 일</small><b>' + E(t) + '</b></span>' +
      '<button type="button" onclick="' + go + '">' + (td ? '💬 확인 카톡' : '✍️ 기록') + '</button></div>';
  }
  function tabsHtml() {
    return '<div class="tb2"><button type="button" class="' + (CV.tab !== 'edit' ? 'on' : '') + '" onclick="cusV2Tab(\'look\')">한눈에</button>' +
      '<button type="button" class="' + (CV.tab === 'edit' ? 'on' : '') + '" onclick="cusV2Tab(\'edit\')">고치기</button></div>';
  }
  function editHtml(c) {
    var d = dbRow(), st = stageOf(), i = stgI(st), amt = d ? won(d.expect_premium) : '';
    var R = [['👤', '사람 · 돈 · 메모', '이름 · 연락처 · 생년 · 소득 · 메모', 'cuwSheet(\'base\')'],
      ['👪', '가족 · 소개', '가족 · 생일 · 소개해 준 분', 'cuwSheet(\'fam\')'],
      ['💬', '이야기 · 상황', '지금 상황 · 걱정 · 메모', 'cuwSheet(\'story\')'],
      ['🧾', '팩트파인딩', '소득 · 지출 · 기존 보험 · 걱정', 'cuwSheet(\'ff\')'],
      ['🪜', '단계', st ? ('지금 <b>' + E(i >= 0 ? STG[i].t : st) + '</b>') : '아직 단계 없음', 'cuwSheet(\'stage\')']];
    if (d && d.id && T(function () { return typeof g.HOME_V2.amt === 'function'; }, false)) R.push(['💰', '목표 계약금액', amt ? ('지금 <b>' + E(amt) + '</b>') : '아직 안 적음', 'HOME_V2.amt(\'' + Q(d.id) + '\')']);
    if (d && d.id && typeof g.hdbOpen === 'function') R.push(['🗂', '배정 DB 칸 전부', '약속 · 지역 · 종류 · 메모 — 홈 · CRM 과 같은 칸', 'hdbOpen(\'' + Q(d.id) + '\')']);
    R.push(['✅', '동의 네 갈래', '수집 · 주민번호 · 병력 · 광고', 'cuwSheet(\'cns\')']);
    return '<div class="list ed" style="margin-top:12px">' + R.map(function (r) {
      return '<button type="button" class="li" onclick="' + r[3] + '"><div class="tile">' + r[0] + '</div><div class="tx"><div class="t1">' + r[1] + '</div><div class="t2">' + r[2] + '</div></div><span class="ar">›</span></button>';
    }).join('') + '</div>';
  }
  /* ══ 🪪 판 X748 — <b>첫 화면 한 장</b> (고객 창 하나 2판 · 계획 X744 의 A 판) ══════════════════════
     사장님 말씀 (2026-12-05) 「고객 창을 "하나로" 만들어서 "간소화" 하고 꾸준히 관리할수 있도록」 → 「추천으로 해」(A 한 장 + 접기).
     ⚠ 재어 보니 첫 탭이 폰 화면 3.5장(2,984px) · 보이는 누를 것 88(견본에 따라 57~88) 이었습니다 — 단계 여섯 칸 · 아는 것 아홉 칸의
       「＋ 적기」 · 권할 것 · 여정 · 보낼 말 · 기록 · 더 보기 넷에, 그 밑으로 연락 탭(기록 한 칸 · 할 일 · 기록 전체)이 또 섰습니다.
     ★ 이제 위에서부터 <b>누구 → 전화·문자 → 다음 할 일 → 기록 한 칸 → 최근 셋</b>, 나머지는 <b>접힌 두 줄</b>
       (🔎 이분 자세히 · 📂 더 보기) 입니다. 접힌 칸은 누르면 <b>그 자리에서</b> 펴집니다(화면을 안 옮김).
     ★ 칸은 <b>하나도 안 지웠습니다</b> — 단계 · 지금 상황 · 권할 것 · 여정 · 보낼 말 · 아는 것 · 보험은 「이분 자세히」 안에,
       고치기 줄 · 탭 넷 · 「↩ 예전 화면」 은 「더 보기」 안에 그대로 그려집니다(같은 함수 · 같은 단추).
     ★ 기록 한 칸은 <b>있던 길</b>(cuwLog → cshMark 의 CSH_RES 표)로 적습니다 — 저장 코드 0줄. 날짜는 규칙이 먼저 정하고 cshMark 가 「다음엔 언제?」 를 묻습니다(판 X749). */
  function rec1Html(c) {
    var R = T(function () { return g.CSH_RES; }, []) || [];
    if (!R.length) return '';
    return '<div class="rec1"><div class="sec1"><b>✍️ 기록 한 칸</b><small>누르면 「다음엔 언제?」</small></div>' +
      '<input class="r1in" id="cv2Note" maxlength="140" placeholder="들은 말 한 줄 — 통화하면서 바로">' +
      '<div class="r1c">' + (T(function () { return typeof g.HOME_V2.sched === 'function'; }, false) ? '<button type="button" class="ap" onclick="cusV2Appt()">📅 약속 잡혔어요<small>언제 · 몇 시</small></button>' : '') +
      R.map(function (r) {
        return '<button type="button" data-res="' + E(r[0]) + '" onclick="cusV2Res(\'' + Q(r[0]) + '\')">' + E(r[1]) + '<small>' + r[2] + '일 뒤</small></button>';
      }).join('') + '</div>' +
      '</div>';
  }
  /* 🧭 판 X1058 — B <b>💬 보낼 말</b>을 결과 바로 밑에(사장님 말씀 2026-12-18 「이 흐름대로 만들기」 · 목각 오늘_눌러보기).
     ★ 글은 있던 sayItems 한 곳(이분께 맞춘 글 · 여정 오늘 칸 TA 글 · 안부) — 오늘 카드에서 「💬 이 말로 보내기」 를 눌러 왔으면
       그 카드의 🎣 한 줄(HM_DOOR · HV2_PASS)을 맨 위에 「⭐ 추천 · 🎣 상품전략기」 로(판 X1060). 보내기 화면은 MSG_V2 하나(「보냈어요」 = 접촉 기록 한 줄).
     ★ 「다른 글 고르기」 = 같은 보내기 화면의 글 목록 + 📰 이분께 맞는 뉴스(🔎 이분 자세히 맨 위 그 칸)를 폄. 새 저장 없음. */
  function passOf(c) {
    var P = g.HV2_PASS, d = dbRow();
    if (!P || !P.t) return '';
    if ((P.cid && P.cid === c.id) || (P.db && d && d.id === P.db)) return P.t;
    return '';
  }
  /* 💬 판 X1060 — <b>테마로 고르기</b> (사장님 말씀 2026-12-19 「카톡이 상품전략기 말만 있고 상품정책뉴스나, 4년분급 관리 등
     여러가지 테마로 선택할수 있도록 하기로 했잖아」). ⭐ 추천 하나를 맨 앞에 · 나머지는 테마 칩으로 보내기 화면(MSG_V2)에서 고름.
     🎣 상품전략기(카드에서 넘어온 한 줄) · 📆 4년 관리(mstOf · mstSay — 그 달 마디 글 + 기사) · 🙋 이분께 맞춘 글 ·
     📜 정책 · 📦 상품 · 💰 금리 · 🌐 오늘 뉴스(INW_NWS.say — 뉴스 창과 같은 고르는 자 · 같은 카톡 문구) · 📜 단계 첫 마디 · ☕ 안부.
     ★ 글은 모두 있던 원본에서만 — 원본이 비면 그 테마는 안 섬(지어내지 않음 · 1번). 새 저장 없음 · 서버 안 부름. */
  function keepItem(c) {
    var r = T(function () { return g.mstOf({ id: c.id }); }, null), x = r && (r.due || r.next);
    if (!x || !x.step || typeof g.mstSay !== 'function') return null;
    var m = x.step.m, t = T(function () { return g.mstSay(c.id, m); }, '');
    if (!t) return null;
    return { lb: '📆 4년 관리 · ' + m + '개월째', th: 'keep', due: !!r.due,
      note: (x.step.t || '') + (r.due ? ' — 지금 연락할 때예요' : ' — ' + (x.at || '') + ' 마디 · 미리 보기'), text: function () { return t; } };
  }
  function star(L) {
    var a = L[0], b = {}, k;
    if (!a) return L;
    for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) b[k] = a[k];
    b.lb = '⭐ 추천 · ' + String(a.lb).replace(/^⭐\s*/, ''); L[0] = b;
    return L;
  }
  function sendItems(c) {
    var S = sayItems(c), t = passOf(c), K = keepItem(c), N = T(function () { return g.INW_NWS.say(c.id); }, []) || [], L = [];
    var mine = S.filter(function (x) { return /^🙋/.test(x.lb); }), rest = S.filter(function (x) { return !/^🙋/.test(x.lb); });
    if (t) L.push({ lb: '🎣 상품전략기', th: 'pass', note: '오늘 카드의 꺼낼 한 줄(상품전략기 · 이번 달)', text: function () { return t; } });
    if (K && K.due) L.push(K);
    L = L.concat(mine, N, rest);
    if (K && !K.due) L.push(K);
    return star(L);
  }
  function themeSum(L) {   /* 「⭐ 🎣 📆 📜 💰 ☕」 — 글이 아니라 <b>테마</b> 그림만(안부 여럿은 ☕ 하나 · 같은 그림은 한 번) */
    var o = [], seen = {};
    L.forEach(function (x, i) {
      var e = x.th === 'pass' ? '🎣' : x.th === 'keep' ? '📆' : x.th === 'news' ? ({ prod: '📦', pol: '📜', rate: '💰', today: '🌐' }[x.tab] || '📰') :
        /^(⭐ 추천 · )?🙋/.test(x.lb) ? '🙋' : x.k ? '💬' : '☕';
      if (!seen[e]) { seen[e] = 1; o.push(e); }
    });
    return o.join(' ');
  }

  function sendHtml(c) {
    if (!g.MSG_V2) return '';
    var L = sendItems(c), it = L[0]; if (!it) return '';
    var tx = String(T(function () { return it.text('kakao'); }, '') || '');
    return '<div class="snd" id="cv2Send"><div class="sec1"><b>💬 보낼 말</b><small>' + E(it.lb) + '</small></div>' +
      /* 말풍선은 두 줄까지 — 빈 줄은 접고 · 다 보는 것은 보내기 화면에서 (첫 화면 한 장 · check-onepage) */
      '<div class="bub"><span>' + E(tx.replace(/\n\s*\n+/g, '\n')) + '</span></div>' +
      /* 단추 하나 — 「📋 복사」 · 「다른 글 고르기」 는 따로 안 둡니다: 보내기 화면(MSG_V2)이 고쳐 쓰기 · 다른 글 · 복사를 다 합니다 (5번 · 같은 일 두 단추) */
      '<div class="snb"><button type="button" class="kk" onclick="cusV2Send()">💬 카톡으로 보내기<small>테마 ' + E(themeSum(L)) + ' · 글 ' + L.length + '개 · 고쳐 쓰기 · 복사</small></button></div></div>';
  }
  /* 🎯 판 X1117 — start 를 받습니다. 중심 세 가지(🩺 알릴의무·보험금찾아줌 · 🧭 상품전략기 · 🧠 보장분석 컨설팅)
     가 <b>화면을 안 바꾸고</b> 그분께 바로 가는 길입니다. 목록은 여전히 sendItems 한 곳에서만 나옵니다 (5번). */
  function sendGo(ch, start) {
    var c = cur(); if (!c || !g.MSG_V2) return;
    g.MSG_V2.open({ who: nameOf(c), tel: telOf(c), title: '💬 보낼 말 · 테마 고르기', ch: ch || 'kakao', start: start || '', items: sendItems(c),
      onSent: function (it, chn) {
        /* 접촉 기록 한 줄 — 어느 테마로 보냈는지(판 X1060): 🎣 상품전략 · 📆 4년 관리 · 📰 뉴스 · TA · 안부 */
        var pre = !it ? '안부 · ' : it.th === 'pass' ? '상품전략 · ' : it.th === 'keep' ? '' : it.th === 'news' ? '뉴스 · ' : it.k ? 'TA 카톡 · ' : '안부 · ';
        var lb = strip(it ? it.lb : '').replace(/^⭐ 추천 · /, '').replace(/^\S+\s/, '');
        try { g.cmTouchAdd(c.id, pre + lb + (it && it.th === 'news' && it.note ? ' — ' + String(it.note).split(' — ')[0].slice(0, 40) : ''), chn === 'sms' ? '문자' : '카톡', T(function () { return g.cuwToday(); }, undefined)); } catch (e) {}
      } });
  }
  /* 🧭 판 X1058 — B · E · J 를 <b>배정 DB 창</b>(index.html cusDbHtml · CRM 에만 있는 분)에도. 오늘 카드의 대부분이 이 분들입니다.
     ★ 글은 있던 것만 — 카드에서 넘어온 🎣 한 줄(HV2_PASS) · 그 단계 첫 마디(APEX_STAGE.script). 없으면 칸을 안 세움(지어내지 않음 · 1번).
     ★ 약속은 고객 일정(schedOpen · 고객 명단용)이 아니라 그 줄의 통화 기록 약속 칸 — 있던 crmSoloOpen(id,'call') 하나 (5번). 서버 안 부름 · 새 저장 없음. */
  var DBS = null;
  function dbItems(r) {
    var out = [], P = g.HV2_PASS;
    if (P && P.t && P.db && P.db === r.id) out.push({ lb: '🎣 상품전략기', th: 'pass', note: '오늘 카드의 꺼낼 한 줄(상품전략기 · 이번 달)', text: function () { return P.t; } });
    var S = T(function () { return g.APEX_STAGE.script(r.stage, r.source); }, null);
    if (S && S.say) out.push({ lb: '📜 ' + (S.t || (r.stage + ' 첫 마디')), note: 'TA 스크립트 · 이분 단계', text: function () { return S.say; } });
    /* 💬 판 X1060 — 배정 DB 분께도 뉴스 테마(이분 기록이 고객 명단에 없으니 오늘 추천 기준 · 4년 관리는 계약 고객만이라 안 섬) */
    out = out.concat(T(function () { return g.INW_NWS.say(''); }, []) || []);
    return star(out);
  }
  function dbSendHtml(r) {
    if (!r || !r.id) return '';
    try { css(); } catch (e0) {}
    var L = g.MSG_V2 ? dbItems(r) : [], it = L[0], tx = it ? String(T(function () { return it.text('kakao'); }, '') || '') : '';
    DBS = r;
    var ap = typeof g.crmSoloOpen === 'function' ? '<div class="r1c"><button type="button" class="ap" onclick="crmSoloOpen(\'' + Q(r.id) + '\',\'call\')">📅 약속 잡혔어요<small>언제 · 몇 시 — 통화 기록에</small></button></div>' : '';
    if (!tx && !ap) return '';
    return '<div class="cv2 cv2db">' + ap + (tx ? '<div class="snd" id="cv2Send"><div class="sec1"><b>💬 보낼 말</b><small>' + E(it.lb) + '</small></div>' +
      '<div class="bub"><span>' + E(tx.replace(/\n\s*\n+/g, '\n')) + '</span></div>' +
      /* 고객 창과 같은 꼴 — 단추 하나(보내기 화면이 고쳐 쓰기 · 다른 글 · 복사). 글이 하나뿐이면 「💬 보낼 말 모음」 으로 가는 줄만 */
      '<div class="snb"><button type="button" class="kk" onclick="cusV2DbSend()">💬 카톡으로 보내기<small>' + (L.length > 1 ? '테마 ' + E(themeSum(L)) + ' · 글 ' + L.length + '개 · ' : '') + '고쳐 쓰기 · 복사</small></button></div>' +
      (L.length < 2 && typeof g.sbkGo === 'function' ? '<button type="button" class="oth" onclick="sbkGo(\'\')">다른 글 고르기 › <small>💬 보낼 말 모음</small></button>' : '') + '</div>' : '') + '</div>';
  }
  /* 📝 판 X1106 — 사장님 말씀 (2026-12-21) 「그 <b>기록을 오른쪽 고객칸에 기입</b>할수 있도록 하고」.
     ⚠ 여태 이 창(배정 DB · CRM 에만 있는 분)은 <b>onSent 가 없어 보내도 아무 기록도 안 남았습니다</b> —
       고객 창(sendGo)은 남겨 왔는데 여기만 빠졌고, 「오늘 카드의 대부분이 이 분들」 입니다.
     ★ 다리(dbs.client_id)가 놓인 분은 <b>고객 줄에</b> 적습니다 — 있던 olByDb · cmTouchAdd 그대로 (5번).
     ★ 다리가 없거나 명단을 아직 안 읽었으면 <b>지어서 적지 않고</b> 그 줄의 통화 기록 칸을 엽니다(crmSoloOpen) —
       「남긴 것처럼 보이고 실은 없는」 것보다 낫습니다 (1번 · 6번). */
  function dbTouch(r, it, chn) {
    var M = T(function () { return g.olByDb(); }, null);
    var c = M && r && M[r.id] ? M[r.id] : null;
    var pre = !it ? '안부 · ' : it.th === 'pass' ? '상품전략 · ' : it.th === 'news' ? '뉴스 · ' : it.k ? 'TA 카톡 · ' : '안부 · ';
    var lb = strip(it ? it.lb : '').replace(/^⭐ 추천 · /, '').replace(/^\S+\s/, '');
    if (c && c.id) { try { g.cmTouchAdd(c.id, pre + lb, chn === 'sms' ? '문자' : '카톡', T(function () { return g.cuwToday(); }, undefined)); return 1; } catch (e) {} }
    try { if (typeof g.crmSoloOpen === 'function') { g.crmSoloOpen(r.id, 'call'); return 0; } } catch (e2) {}
    return 0;
  }
  function dbSend() {
    var r = DBS; if (!r) return;
    var L = dbItems(r);
    if (g.MSG_V2 && L.length) g.MSG_V2.open({ who: (r.customer_name || r.name || '고객'), tel: r.phone || '', title: '💬 보낼 말 · 테마 고르기', ch: 'kakao', items: L,
      onSent: function (it, chn) { dbTouch(r, it, chn); } });
  }
  /* J — 📅 약속 잡혔어요: 오늘 화면의 그 「일정 넣기」 판(이분이 골라진 채 · 오늘/내일/모레 · 시각) — 넣으면 앱 달력 · 오늘 「📅 오늘 일정 · 동선」 에 섬 */
  function appt() {
    var c = cur(); if (!c) return;
    try { g.HOME_V2.sched({ cid: c.id }); } catch (e) {}
  }
  function rec(key) {
    var c = cur(); if (!c) return;
    /* 적는 길은 연락 칸의 「기록 한 칸」(cuwRes → cuwLog) 하나입니다 — 들은 말을 그 칸에 옮겨 놓고 부릅니다 (5번) */
    var v = (el('cv2Note') || {}).value || '', n = el('cuwNote');
    if (n) n.value = v;
    T(function () { g.CUW.how = g.CUW.how || '전화'; return 1; }, 0);
    /* 🧭 판 X1058 — 결과를 누르면 600클럽이 저절로 셈(통화 · 만남은 기록에서) — 실제로 오른 만큼만 알려 드림(c6Info 같은 자 · 안 올랐으면 말 안 함) */
    var p0 = T(function () { return g.c6Info().now.p; }, null);
    if (typeof g.cuwRes === 'function') g.cuwRes(c.id, key);
    var e = el('cv2Note'); if (e) e.value = '';
    if (p0 != null) try { g.setTimeout(function () { var N = T(function () { return g.c6Info().now; }, null); if (N && N.p > p0 && typeof g.toast === 'function') g.toast('🏆 600클럽 +' + (N.p - p0) + 'P — 오늘 ' + N.p + ' / ' + N.goal + 'P'); }, 1500); } catch (e2) {}
  }
  /* 최근 셋 — 기록 칸(logHtml)을 그대로 쓰되 「＋ 기록 남기기」 는 위 기록 한 칸이 맡습니다 */
  /* 🧭 판 X1058 — 첫 화면에는 최근 하나만: 결과 칸 밑 「💬 보낼 말」 이 들어와 한 장(check-onepage 950px)을 지키려고. 나머지는 📂 더 보기 › 연락 기록 전체 그대로 */
  function log3Html(c) { return T(function () { return logHtml(c, 1); }, '').replace(/<button type="button" class="more" onclick="cusV2Log\(\)">＋ 기록 남기기<\/button>/, ''); }
  function foldHtml(k, t, s, body) {
    return '<details class="fd" data-fd="' + k + '"><summary><b>' + t + '</b><small>' + s + '</small><span class="ar">›</span></summary><div class="fdb">' + body + '</div></details>';
  }
  /* 「연락 기록 전체」 — 요약 탭 밑의 연락 칸(할 일 · 기록 전체)을 펴고 그리로 내려갑니다(cv2-talk) */
  function talk() {
    var w = el('cusWin'); if (w) w.classList.add('cv2-talk');
    /* ✂ 판 X847 — 「🧵 한 줄기」 는 접힌 한 줄(cuwFold)이라 「연락 기록 전체」 를 누르면 펴 줍니다 */
    T(function () { var f = w.querySelector('details[data-fold="tl"]'); if (f) f.open = true; return 1; }, 0);
    T(function () { var tk = w.querySelector('[data-cus-tab~="talk"]'); if (tk) tk.scrollIntoView({ block: 'start' }); return 1; }, 0);
  }
  /* 판 X748 — 첫 화면의 ✍️ 단추 · 「＋ 기록 남기기」 는 기록 한 칸이 맡지만, 결과 없이 적는 기록(카톡 · 만남)
     시트는 「더 보기」 맨 위에 그대로 둡니다 — 칸이 하나도 안 사라지게 */
  var LOGLI = '<button type="button" class="li" onclick="cusV2Log()"><div class="tile">✍️</div><div class="tx"><div class="t1">기록 남기기</div><div class="t2">카톡 · 만남 · 결과 없이 한 줄</div></div><span class="ar">›</span></button>';
  function inner(c) {
    var hd = part(whoHtml, c) + part(qaHtml, c) + part(nextBand, c);
    if (CV.tab === 'edit') return topHtml() + hd + tabsHtml() + part(editHtml, c) + part(moreHtml, c) + part(srcHtml, c);
    /* 📣 판 X956 — 「🔎 이분 자세히」 맨 위에 📆 4년 유지관리 몇 개월째 · 주고받은 한 장 · 📜 다음 한 장(몸은 apex-insight-news.js INW_CUST · 저장 없음).
       첫 화면 누를 것 12개 눈금(판 X748 check-onepage)을 안 넘기려고 접힌 칸 안에 둡니다. */
    var inw = T(function () { var b = g.INW_CUST ? g.INW_CUST.html(c.id, 1) : ''; return b ? '<div class="sec"><b>📣 한 장 · 📆 4년 관리</b><small>주고받은 한 장 · 몇 개월째</small></div>' + b : ''; }, '');
    /* 📰 판 X1030 — 보낸 뒤 흐름(위 📣) 앞에 「보낼 것」 한 줄 — 이분 상황 · 관심으로 ⭐ 창(몸은 apex-insight-news.js INW_NWS.who) */
    inw = T(function () { return g.INW_NWS ? g.INW_NWS.who(c.id, 'nwsw') : ''; }, '') + inw;
    /* 🧭 판 X1058 — 안부 카톡 · 문자(sayHtml)는 첫 화면 「💬 보낼 말」(sendHtml)로 올라감 — 접힌 칸에 같은 글이 또 서지 않게 (5번) */
    var deep = inw + part(stepsHtml, c) + part(sitHtml, c) + part(recHtml, c) + part(jHtml, c) + part(knowHtml, c) + part(noteHtml, c) + part(insHtml, c);
    /* ▶ 판 X945 — 이 분을 가이드북대로 한 걸음씩(index.html dbgoOpen) · 「했어요」 가 이 분 기록 · 단계 · 다음 연락에 남습니다.
       첫 화면이 아니라 「📂 더 보기」 맨 위 — 첫 화면 눈금(누를 것 12 · check-onepage)을 안 늘리려고 */
    var go1 = typeof g.dbgoOpen === 'function' ? '<button type="button" class="li" data-dbgo="1" onclick="dbgoOpen(\'' + Q(c.id) + '\',\'\')"><div class="tile">▶</div><div class="tx"><div class="t1">이 분 가이드북대로 따라하기</div><div class="t2">한 걸음씩 · 했어요 누르면 기록 · 단계 · 다음 연락이 남아요</div></div><span class="ar">›</span></button>' : '';
    var more = part(moreHtml, c).replace(/cusTab\('talk'\)/, 'cusV2Talk()').replace('<div class="list">', '<div class="list">' + go1 + LOGLI) + '<div class="sec"><b>고치기</b></div>' + part(editHtml, c) + topHtml().replace('class="vtop"', 'class="vtop in"');
    hd = part(whoHtml, c) + T(function () { return qaHtml(c, 1); }, '') + T(function () { return nextBand(c, 1); }, '');
    return '<div class="one">' + hd + part(rec1Html, c) + part(sendHtml, c) + log3Html(c) +
      /* 📋 판 X1162 — 엑셀 · 메모에서 온 칸이 있으면 <b>접힌 채로도</b> 몇 칸인지 보이게(펴야만 보이면 「안 뜬다」 로 보입니다) */
      foldHtml('deep', '🔎 이분 자세히', (function () { var nn = T(function () { return notesRows(c).length; }, 0); return (nn ? '📋 엑셀 · 메모 ' + nn + '칸 · ' : '') + '4년 관리 · 단계 · 지금 상황 · 권할 것 · 아는 것 · 보험'; })(), deep) +
      foldHtml('more', '📂 더 보기', '연락 기록 전체 · 보장 · 서류 · 정보 · 고치기', more) + '</div>' + part(srcHtml, c);
  }
  function tabGo(t) { CV.tab = t === 'edit' ? 'edit' : 'look'; paint(); }
  /* PC(1100px 이상) — 왼쪽 명단 · 오른쪽 고객 창 (renderClientsPage 가 고객 창을 그릴 때 한 줄로 부름).
     명단 칸은 새 목록과 같은 id(cl2 · oscList)라 osRenderList → listPaint 가 그대로 그립니다. 폰 · 예전 화면 · 자동 점검 브라우저는 빈 글(예전 그대로) */
  function split(dh) {
    try {
      if (!dh || !on() || robot() || !(g.innerWidth >= 1100)) return '';
      css();
      var q = T(function () { return g.OSC.q; }, '') || '';
      try { g.setTimeout(listRe, 0); } catch (e0) {}
      return '<div class="tab-pane on"><div class="cv2split"><div class="cv2sl"><div class="cv2 cl2" id="cl2">' +
        '<div class="hd"><h1>고객</h1></div>' + door2() +
        '<label class="search"><span>🔎</span><input id="oscSearch" placeholder="이름 · 전화번호" value="' + E(q) + '" oninput="osClientsFilter(this.value)"></label>' +
        '<div id="oscList"></div></div></div><div class="cv2sr">' + dh + '</div></div></div>';
    } catch (e) { return ''; }
  }

  /* ── 붙이기 ─────────────────────────────────────────────────────── */
  /* 고객 창이 그려질 때 요약 자리에 넣는 글 (osClientDetailHtml 이 부름) */
  function html(c) {
    try {
      if (!c) return '';
      css();
      mark();
      if (!on()) return '<div class="cv2 off" id="cv2">' + (ALLOWED ? '<div class="vtop"><button type="button" class="vchip" onclick="cusV2Use(true)">✨ 새 고객 화면</button></div>' : '') + '</div>';
      return '<div class="cv2" id="cv2">' + inner(c) + '</div>';
    } catch (e) { return ''; }
  }
  /* 창에 「새 화면」 표를 붙입니다 — 그려진 뒤라야 창이 있어 한 박자 뒤에 */
  function mark() {
    var f = function () { var w = el('cusWin'); if (w) w.classList.toggle('cv2-on', on() && !!el('cv2') && !el('cv2').classList.contains('off')); };
    try { if (typeof g.setTimeout === 'function') g.setTimeout(f, 0); } catch (e) {}
    try { f(); } catch (e2) {}
  }
  /* 고객 칸이 다시 그려질 때마다(cuwPaint) 같이 */
  function paint(c) {
    try {
      var b = el('cv2Box'); c = c || T(function () { return g.OSC.current; }, null);
      if (!b || !c) return;
      b.innerHTML = html(c);
      mark();
    } catch (e) {
      var w = el('cusWin'); if (w) w.classList.remove('cv2-on');   /* 터지면 예전 요약 */
    }
  }
  function use(v) {
    set(!!v);
    try { if (typeof g.toast === 'function') g.toast(v ? '✨ 새 고객 화면입니다 — 맨 위 「↩ 예전 화면」 으로 언제든 돌아갑니다' : '↩ 예전 고객 화면으로 돌아왔습니다'); } catch (e) {}
    paint();
  }
  /* 그 칸이 있는 고치기 화면 · 탭으로 데려가서 칸에 손을 놓습니다 — 「고치기」(oscTopEdit) 와 같은 길 */
  function jump(fld) {
    var e = el(fld);
    if (!e) { try { g.cusTab('info'); } catch (x) {} return; }
    try { g.cusReveal(e); } catch (x1) {}
    var f = function () { try { e.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (x2) {} try { e.focus({ preventScroll: true }); } catch (x3) {} };
    try { g.setTimeout(f, 80); } catch (x4) { f(); }
  }

  /* ── 👥 고객 탭 목록 (판 X515 · 시안 rCust · rList) ─────────────────── */
  var CL = { n: 60 };
  /* 📅 판 X750 — <b>명단 하나 · 다음 연락일 차례</b> (고객 창 하나 4판 · 사장님 말씀 2026-12-06 「메인 홈에서 고객 들어가면,
     복잡하게 분류 안되고, 딱 … 고객 일괄로 합쳐져서」 → 「응 진행해」).
     여태 위에 칩 넷(오늘 · 영업 · 관리 · 전체)이 있고 「영업」 을 누르면 단계 칩이 또 섰습니다(판 X607). 칩을 걷고
     <b>한 줄로</b> 세웁니다 — 위에서부터 연락하시면 됩니다. 묶음은 거르개가 아니라 <b>머리글</b>이라 누를 것이 없습니다.
     ★ 날짜는 <b>nxOf 한 곳</b>이 정합니다 — 고객은 다음 할 일(cusNxOf · 판 X749)과 약속(next_appt) 중 이른 것,
       배정 줄은 약속(appt). 줄 오른쪽 「D-n · n일 지남」(clNext)도 같은 날을 읽습니다 (5번).
     ★ 「오늘」 에는 <b>홈 오늘 목록(cliFToday = hmSteps)에 든 분</b>도 섭니다 — 홈에 뜬 분이 명단에선 다른 데 있으면
       두 화면이 다른 말을 합니다 (0-1번). 밀린 분은 밀림이 먼저입니다.
     ★ 날짜를 모르면 지어 넣지 않고 맨 아래 「날짜 없음」 — 고객을 열어 「다음엔 언제?」 로 잡으면 올라갑니다 (1번). */
  var GRP = [['late', '⏰ 밀림', '명단밀린분', '명'], ['today', '📌 오늘 연락할 분', '명단오늘분', '명'], ['week', '🗓 이번 주', '', '명'],
    ['later', '나중', '', '명'], ['none', '날짜 없음', '', '명']];
  /* 🚪 판 X610 — 고객 한 경로 ④ (시안 왼쪽 줄 「👥 고객 · 🗂 팀·DB」). 고객 한 분 = 이 화면 · 팀을 보는 것 = DB 통합 CRM(팀·DB 관리판).
     메뉴 이름(고객 365일 · DB 통합 CRM)은 그대로 — 찾기 낱말 · 점검 · 손에 익은 이름을 안 바꾸고 두 화면을 문 하나로 잇기만 */
  function door2() {
    return '<div class="door2"><button type="button" class="on">👥 고객</button><button type="button" onclick="go(\'crm\')">🗂 팀·DB 관리</button></div>';
  }
  function clDb(x) { if (x && x._db) return x; var L = T(function () { return g.crmDbsOf(x.id); }, null); return (L && L[0]) || null; }
  function clStage(x) { var d = clDb(x); return String((d && d.stage) || (x && (x.stage || x.tk)) || ''); }
  function clKey(st) { if (st === '거절') return 'rej'; var i = stgI(st); return i < 0 ? '' : 's' + i; }
  /* 다음 할 일 — 줄마다 한 줄 + 언제(오늘 · D-n · n일 지남). 고객 = 약속(next_appt) → 기한 된 할 일(cmNextAll) → 가까운 할 일 ·
     배정 줄 = 약속(appt) → 단계(첫 전화 전 · 부재). 이미 있는 칸만 읽습니다 — 새로 세지 않음 · 저장 없음 */
  function clWhen(ds, t) {
    if (!ds || !t) return '';
    if (ds === t) return '오늘';
    var n = Math.round((new Date(ds + 'T00:00:00Z') - new Date(t + 'T00:00:00Z')) / 864e5);
    return isNaN(n) ? '' : (n < 0 ? (-n) + '일 지남' : 'D-' + n);
  }
  /* 이분 다음 연락일 — {d:날짜 · ap:약속 글(약속이 이를 때) · nx:다음 할 일 한 줄}. 모르면 d 는 빈 글 (1번) */
  function nxOf(x) {
    var o = { d: '', ap: '', nx: null };
    if (!x) return o;
    var t = T(function () { return g.cuwToday(); }, ''), ap = x._db ? x.appt : x.next_appt;
    var apd = ap ? T(function () { return g.cuwApptDay(ap); }, String(ap).slice(0, 10)) : '';
    if (apd && t && apd < t) apd = '';                           /* 지난 약속은 다음 연락이 아닙니다 */
    if (!x._db) { var A = T(function () { return g.cmNextAll(x.id); }, []) || []; o.nx = (A[0] && A[0].what) ? A[0] : null; }
    var nd = o.nx ? String(o.nx.due || '') : '';
    if (apd && (!nd || apd <= nd)) { o.d = apd; o.ap = ap; } else o.d = nd;
    return o;
  }
  function clNext(x) {
    if (!x) return null;
    var t = T(function () { return g.cuwToday(); }, '');
    var hm = function (a) { return T(function () { return String(g.cuwApptTxt(a)).split(' ')[1] || ''; }, ''); };
    var md = function (d) { return d === t ? '오늘' : (+d.slice(5, 7)) + '/' + (+d.slice(8, 10)); };
    var N = nxOf(x);
    if (N.ap) return { e: '🤝', t: md(N.d) + ' ' + hm(N.ap) + ' 약속', w: clWhen(N.d, t), now: N.d === t };
    if (N.nx) return { e: '📌', t: String(N.nx.what), w: N.d ? clWhen(N.d, t) : '', now: !!(N.d && t && N.d <= t) };
    if (x._db) {
      var st = String(x.stage || '미접촉');
      if (st === '미접촉') return { e: '👋', t: '첫 전화 전', w: '', now: false };
      if (st === '부재') return { e: '📞', t: '부재 — 다시 전화', w: '', now: false };
    }
    return null;
  }
  /* 묶음 — 밀림 · 오늘 · 이번 주 · 나중 · 날짜 없음. tod 는 홈 오늘 목록(cliFToday)의 번호들 */
  function grpOf(x, t, tod) {
    var d = nxOf(x).d, k = x._db ? String(x._dbid) : String(x.id);
    if (d && t && d < t) return 'late';
    if ((d && d === t) || (tod && tod[k])) return 'today';
    if (!d) return 'none';
    var w = T(function () { return Math.round((new Date(d + 'T00:00:00Z') - new Date(t + 'T00:00:00Z')) / 864e5); }, 99);
    return w <= 6 ? 'week' : 'later';
  }
  function clRow(x) {
    var db = !!x._db, id = x.id, nm = db ? (x.name_masked || '') : nameOf(x);
    var m = db ? null : T(function () { return g.cmMetaOf(id); }, null);
    var age = db ? null : ageNum(id), d = clDb(x);
    var st = clStage(x), k = clKey(st), si = (k && k !== 'rej') ? +k.slice(1) : -1;
    var tp = db ? null : T(function () { return g.cmTemp(id); }, null);
    var last = db ? ['배정 DB', x.src].filter(Boolean).join(' · ') : (tp ? (tp.d < 0 ? '연락 기록 없음' : tp.t + ' 연락') : '');
    var kn = db ? null : T(function () { return g.cqaTally(id); }, null);
    var l2 = [kn ? '아는 것 ' + kn.got + '/' + kn.all : '', d ? (d.region || '') : ''].filter(Boolean).join(' · ');
    var chip = k === 'rej' ? '<span class="chip w">거절</span>' :
      (si >= 0 ? '<span class="chip ' + (si === STG.length - 1 ? 'g' : 'b') + '">' + STG[si].t + '</span>' : (st ? '<span class="chip">' + E(st) + '</span>' : ''));
    /* 판 X607 — 배정 줄만 있는 분도 앱의 같은 창으로(cshOpen — 고객이면 고객 창 · 아직이면 빠른 창). 예전엔 hmRtPerson(다른 메뉴) */
    /* 🪪 판 X743 — 배정 줄만 있는 분도 <b>같은 고객 창</b>(cusGo · db) — 예전(판 X607)엔 빠른 창이었습니다 */
    var go = db ? 'cusGo({db:\'' + Q(x._dbid) + '\'})' : 'osOpenClient(\'' + Q(id) + '\')';
    var N = T(function () { return clNext(x); }, null);
    var ini = String(nm || '').replace(/^\s*\[[^\]]*\]\s*/, '').charAt(0) || '?';
    var sel = db ? T(function () { return g.OSC.view === 'dbwin' && g.CUS_WIN.db === String(x._dbid); }, false)
                 : T(function () { return g.OSC.view === 'detail' && g.OSC.current && g.OSC.current.id === id; }, false);
    return '<button type="button" class="li' + (sel ? ' on' : '') + '" onclick="' + go + '"><div class="av s">' + E(ini) + '</div><div class="tx">' +
      '<div class="t1">' + (nm ? E(nm) + '님' : '(이름 없음)') + (age != null ? ' <small>' + age + '세</small>' : '') + chip + '</div>' +
      (N && N.t ? '<div class="t2 nx">' + E(N.e + ' ' + N.t) + '</div>' : '') +
      ((m && m.care) || last ? '<div class="t2">' + (m && m.care ? '<span class="chip b">' + E(m.care) + '</span>' : '') + E(last) + '</div>' : '') +
      (l2 ? '<div class="t2">' + E(l2) + '</div>' : '') + '</div>' + (N && N.w ? '<span class="when' + (N.now ? ' now' : '') + '">' + E(N.w) + '</span>' : '') + '</button>';
  }
  /* 틀 — 고객 탭을 열 때(renderClientsPage 첫 줄). 새 화면이 아니면 빈 글 → 예전 고객 365일 */
  function listPage() {
    try {
      if (!on()) return '';
      css();
      var q = T(function () { return g.OSC.q; }, '') || '';
      var who = T(function () { return g.cmWhoChipsHtml(g.OSC.list || []); }, '') || '';
      var wait = T(function () { return g.holdSayOr('wait', { what: '고객 목록', n: 5 }); }, '') || '';
      return '<div class="tab-pane on"><div class="osc-wrap">' +
        '<div class="cv2 cl2"><div class="hd"><h1>고객</h1></div></div>' +   /* 판 X761 — 「↩ 예전 화면」 걷음 · 고객은 여기 하나 */
        /* 담당자 줄은 .cv2 밖 — 그 칩 옷(.t-chip)이 .cv2 button 초기화에 지지 않게 */
        '<div id="cliWho">' + who + '</div>' +
        '<div class="cv2 cl2" id="cl2">' + door2() +
          '<label class="search"><span>🔎</span><input id="oscSearch" placeholder="이름 · 전화번호" value="' + E(q) + '" oninput="osClientsFilter(this.value)"></label>' +
          '<div id="oscList">' + wait + '</div>' +
          '<button type="button" class="btn p" onclick="cregOpen()">＋ 고객 넣기</button>' +
        '</div></div></div>';
    } catch (e) { return ''; }
  }
  /* 명단 — osRenderList 가 담당자 · 찾기까지 거른 줄을 넘깁니다. 새 틀이 없으면 false → 예전 그리기 */
  function listPaint(rows, q) {
    var box = el('oscList');
    if (!el('cl2') || !box) return false;
    rows = rows || [];
    try { if (typeof g.cmSortRows === 'function') g.cmSortRows(rows); } catch (e0) {}
    if (!CL.arAsk && T(function () { return !g.AR.loaded && g.AR.busy !== 'load' && typeof g.arLoad === 'function'; }, false)) {
      CL.arAsk = 1; try { g.arLoad(); g.setTimeout(listRe, 2500); } catch (e4) {}
    }
    CL.nr = rows.filter(realMiss);
    try { if (CL.nr.length > 1 && typeof g.cmSortRows === 'function') g.cmSortRows(CL.nr); } catch (e3) {}
    var t = T(function () { return g.cuwToday(); }, ''), tod = T(function () { return g.cliFToday(); }, {}) || {};
    var B = {}, i, k;
    GRP.forEach(function (x) { B[x[0]] = []; });
    for (i = 0; i < rows.length; i++) { k = T(function () { return grpOf(rows[i], t, tod); }, 'none'); B[k].push(rows[i]); }
    /* 날짜가 있는 묶음은 이른 날부터(밀림은 오래 밀린 분부터) · 같은 날이면 cmSortRows 차례 그대로 */
    ['late', 'week', 'later'].forEach(function (g2) {
      var L = B[g2].map(function (x, j) { return { x: x, j: j, d: nxOf(x).d }; });
      L.sort(function (p, q2) { return p.d < q2.d ? -1 : (p.d > q2.d ? 1 : p.j - q2.j); });
      B[g2] = L.map(function (o) { return o.x; });
    });
    /* 🔗 판 X819 — DB 통합 CRM 에 아직 없는 내 고객 띠(index.html crmOneBand · 다 맞으면 빈 글) */
    var h = realBand(CL.nr.length) + T(function () { try { g.cregCss(); } catch (eC) {} return g.crmOneBand(); }, '') + '<div class="list ol">', left = CL.n, shown = 0;
    if (!rows.length) {
      h += '<div class="none">' + (q ? '「' + E(q) + '」 로 찾는 분이 없어요. 초성 · 연락처 뒷자리 · 가족 이름으로도 찾을 수 있어요.' :
        '아직 고객이 없어요. 아래 「＋ 고객 넣기」 로 시작해요.') + '</div>' +
        (q ? '' : T(function () { return g.fstHtml('list'); }, ''));   /* 👋 판 X948 — 첫 시작(index.html fst* · 한 분도 없다고 확실할 때만) */
    } else {
      GRP.forEach(function (G) {
        var L = B[G[0]]; if (!L.length || left <= 0) return;
        h += '<div class="gh ' + G[0] + '" data-grp="' + G[0] + '"><b>' + G[1] + '</b><small' + (G[2] ? ' data-ask="' + G[2] + '"' : '') + '>' + L.length + G[3] + '</small></div>';
        if (G[0] === 'none') h += '<div class="ghn">고객을 열어 「📅 다음엔 언제?」 로 날짜를 잡으면 위로 올라가요</div>';
        h += L.slice(0, left).map(function (x) { try { return clRow(x); } catch (e1) { return ''; } }).join('');
        shown += Math.min(L.length, left); left -= L.length;
      });
      if (rows.length > shown) h += '<button type="button" class="more" onclick="cusV2ListMore()">' + (rows.length - shown) + '명 더 보기</button>';
    }
    box.innerHTML = h + '</div>';
    try { if (typeof g.cliWhoPaint === 'function') g.cliWhoPaint(); } catch (e2) {}
    return true;
  }
  /* ✏️ 실명 한 번에 적기 (판 X585) — 사장님 말씀 「누구도 고객 365도 모든 고객 이름을 * 로 가리지 마」 · 4차 점검표 ⑭.
     서버 고객 표엔 가린 이름(name_masked)뿐이라, 실명을 어느 기기에도 안 적은 분은 「*」 로 남습니다.
     → 그런 분만 모아 한 시트에서 적습니다. ★ 저장은 있던 실명 적기 cmRealSet(id, 이름) 그대로 —
       그 함수가 이 기기(apex_cli_real_<나>)와 내 설정 한 줄(user_prefs · 나만)에 같이 담아 폰 · PC 가 같게 봅니다. 새 저장 코드 없음.
     ★ 배정 DB 에 실명이 있는 분(cmDbRealOf — 이어진 줄 · 딱 한 분)은 이미 그 이름으로 보이니 빼고, 정말 아무 데도 없는 분만 모읍니다.
     ★ 적은 이름이 가린 이름과 같은 모양인지(osMaskName) 바로 알려 줌 — 다른 분 이름을 잘못 붙이는 것을 막으려고. 달라도 저장은 됩니다. */
  function realMiss(x) {
    if (!x || x._db || !x.id || typeof g.cmRealSet !== 'function') return false;
    if (T(function () { return g.cmRealOf(x.id); }, '') || T(function () { return g.cmDbRealOf(x); }, '')) return false;   /* 배정 DB 에 실명이 있는 분은 이미 그 이름으로 보임 */
    return !!String(x.name_masked || '').trim();
  }
  function realBand(n) {
    if (!n) return '';
    return '<button type="button" class="nmb" onclick="cusV2Real()"><span>✏️</span><span>가린 이름만 있는 분 ' + n + '명<small>실명 한 번에 적기 — 폰 · PC 어디서나 그 이름으로</small></span><span class="ar">›</span></button>';
  }
  function realSub(x) {
    var st = clStage(x), k = clKey(st), si = (k && k !== 'rej') ? +k.slice(1) : -1, tp = T(function () { return g.cmTemp(x.id); }, null), m = T(function () { return g.cmMetaOf(x.id); }, null);
    return [k === 'rej' ? '거절' : (si >= 0 ? STG[si].t : st), m && m.care, tp ? (tp.d < 0 ? '연락 기록 없음' : tp.t + ' 연락') : ''].filter(Boolean).join(' · ');
  }
  function realSheet() {
    var L = (CL.nr || []).filter(realMiss);
    if (!L.length) { try { g.toast('가린 이름만 있는 분이 없어요 — 다 실명으로 보여요'); } catch (e) {} return; }
    sheet('<div class="grab"></div><h1>✏️ 실명 한 번에 적기</h1>' +
      '<div class="who2">가린 이름만 있는 ' + L.length + '명이에요. 아는 분만 적으면 돼요 — 적은 이름은 내 계정(나만 보는 칸)에 담겨 폰 · PC 어디서나 그 이름으로 보여요</div>' +
      '<div class="rl">' + L.map(function (x) {
        var mk = String(x.name_masked || '').trim();
        return '<div class="rr"><div class="rm"><b>' + E(mk) + '</b><small>' + E(realSub(x)) + '</small></div>' +
          '<input type="text" maxlength="20" autocomplete="off" data-id="' + E(x.id) + '" data-mk="' + E(mk) + '" placeholder="실명" oninput="cusV2RealChk(this)" onkeydown="if(event.key===\'Enter\'){var n=this.parentNode.nextSibling;n=n&&n.querySelector(\'input\');if(n)n.focus();}"><span class="rk"></span></div>';
      }).join('') + '</div>' +
      '<button type="button" class="btn p" id="cv2RealGo" onclick="cusV2RealPut()">저장</button><button type="button" class="btn g" onclick="cusV2Close()">닫기</button>');
  }
  function realChk(inp) {
    if (!inp) return;
    var v = String(inp.value || '').trim(), mk = inp.getAttribute('data-mk') || '', k = inp.parentNode && inp.parentNode.querySelector('.rk');
    var same = v ? T(function () { return g.osMaskName(v); }, '') === mk : false;
    if (k) { k.className = 'rk' + (v ? (same ? ' ok' : ' w') : ''); k.textContent = v ? (same ? '✓ 가린 이름과 맞아요' : '가린 이름(' + mk + ')과 모양이 달라요') : ''; }
    var n = 0, I = g.document.querySelectorAll('#cv2Sheet .rr input'), i;
    for (i = 0; i < I.length; i++) if (String(I[i].value || '').trim()) n++;
    var b = el('cv2RealGo'); if (b) b.textContent = n ? n + '명 저장' : '저장';
  }
  function realPut() {
    var I = g.document.querySelectorAll('#cv2Sheet .rr input'), i, n = 0;
    if (typeof g.cmRealSet !== 'function') return;
    for (i = 0; i < I.length; i++) {
      var v = String(I[i].value || '').trim(), id = I[i].getAttribute('data-id');
      if (v && id) { try { g.cmRealSet(id, v); n++; } catch (e) {} }
    }
    if (!n) { try { g.toast('적은 이름이 없어요 — 아는 분 칸에 실명을 적어 주세요'); } catch (e1) {} return; }
    try { if (g.MCAL_REAL) g.MCAL_REAL.src = null; } catch (e2) {}
    close();
    try { g.toast('✏️ ' + n + '명 실명을 적었어요 — 폰 · PC 어디서나 그 이름으로 보여요'); } catch (e3) {}
    listRe();
  }
  function listRe() { try { if (typeof g.osRenderList === 'function') g.osRenderList(); } catch (e) {} }
  function listMore() { CL.n += 60; listRe(); }
  function listUse(v) {
    set(!!v);
    try { if (typeof g.toast === 'function') g.toast(v ? '✨ 새 고객 목록입니다 — 맨 위 「↩ 예전 화면」 으로 언제든 돌아갑니다' : '↩ 예전 고객 365일로 돌아왔습니다'); } catch (e) {}
    try { g.go('clients'); } catch (e2) {}
  }
  /* 예전 고객 365일 맨 위 — 다시 새 목록으로 */
  function listBack() { return (ALLOWED && !on() && !robot()) ? '<div class="cv2 cl2b"><button type="button" class="vchip" onclick="cusV2ListUse(true)">✨ 새 고객 목록</button></div>' : ''; }

  g.CUS_V2 = { on: on, set: set, html: html, paint: paint, use: use, jump: jump, KEY: KEY, baTouch: baTouch, allowed: function () { return ALLOWED; },
    STG: STG, stgI: stgI, catPick: catPick, appsBy: appsBy, CARE_APP: CARE_APP, CARE_KEY: CARE_KEY, careMine: careMine, knowCells: knowCells, jNow: jNow, JSTEP: JSTEP, sayItems: sayItems,
    CL: CL, clStage: clStage, clKey: clKey, listPage: listPage, listPaint: listPaint, realMiss: realMiss };
  /* index.html · onclick 이 부르는 이름 — 점(.) 없는 함수여야 check-hmclick 이 「부르는 함수가 있다」 고 읽습니다 */
  g.cusV2Html = html;
  g.cusV2Paint = paint;
  g.cusV2Use = use;
  g.cusV2Jump = jump;
  g.cusV2Rec = recSheet;
  g.cusV2Msg = function (k) { say(k); };
  g.cusV2Say = function (ch) { say('', ch); };
  g.cusV2Close = close;
  g.cusV2Care = careSheet;
  g.cusV2ModOn = modOnNow;   /* 🏢 판 X982 */
  g.cusV2CarePut = carePut;
  g.cusV2Worry = worrySheet;
  g.cusV2WorryPut = worryPut;
  g.cusV2Log = logSheet;
  g.cusV2LogK = logK;
  g.cusV2LogPut = logPut;
  g.cusV2ListPage = listPage;
  g.cusV2ListPaint = listPaint;
  g.cusV2ListGrp = grpOf;   /* 판 X750 — 묶음을 정하는 한 곳(점검용) */
  g.cusV2ListNx = nxOf;
  g.cusV2ListNext = clNext;
  g.cusV2Tab = tabGo;
  g.cusV2Res = rec;       /* 판 X748 — 첫 화면 기록 한 칸 */
  g.cusV2Send = function () { sendGo('kakao'); };   /* 🧭 판 X1058 — B 💬 보낼 말 */
  g.cusV2DbSendHtml = dbSendHtml;   /* 🧭 판 X1058 — 배정 DB 창(cusDbHtml)이 부름 */
  g.cusV2DbSend = dbSend;
  /* 💬 판 X1106 — 홈 카드의 「보낼 말 고르기」(HOME_V2.pick) 가 부릅니다.
     지금 열린 것이 고객이면 고객 목록(sendItems), 배정 DB 줄이면 그 목록(dbItems) —
     <b>가리는 곳은 여기 한 곳</b>입니다. 홈은 목록을 따로 안 만듭니다 (5번).
     창이 아직 안 떠서 둘 다 없으면 0 을 돌려 부른 쪽이 한 번 더 두드리게 합니다. */
  /* 🎯 판 X1117 — 「이분께 그 갈래 글이 있나」 를 아는 곳은 <b>여기 하나</b>입니다 (5번).
     중심 세 가지(그분 창 머리)가 이것을 물어, 없는 글을 있는 척 열지 않습니다 (1번). */
  g.cusV2Has = function (start, c) {
    c = c || cur(); if (!c || !start) return 0;
    return T(function () {
      return sendItems(c).some(function (x) { return String(x.lb).indexOf(start) >= 0; }) ? 1 : 0;
    }, 0);
  };
  g.cusV2SendAny = function (ch, start) {
    if (cur()) { sendGo(ch || 'kakao', start); return 1; }
    if (DBS) { dbSend(); return 1; }
    return 0;
  };
  g.cusV2Appt = appt;     /* J 📅 약속 잡혔어요 */
  g.cusV2Talk = talk;    /* 판 X748 — 연락 기록 전체 펴기 */
  g.cusV2Split = split;
  g.cusV2ListMore = listMore;
  g.cusV2ListUse = listUse;
  g.cusV2ListBack = listBack;
  g.cusV2Real = realSheet;
  g.cusV2RealChk = realChk;
  g.cusV2RealPut = realPut;
})(window);
