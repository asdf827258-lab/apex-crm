/*
 * APEX — 📮 보험사로 청구 보내기 (청구·사후관리 화면의 첫 탭)
 * ═══════════════════════════════════════════════════════════════════════
 * 사장님 말씀 (2026-12-14) 「자 이제 내 모든 보험사에게 보험금청구 자동화 프로그램을 만들거야」
 *   → 「회사별 청구접수내용을 모두 파악하고, 보낼수 있도록 만들어야지」
 *
 * 하는 일 — 고객 한 분 · 회사 여럿을 고르면, 회사마다
 *   ① 그 회사가 청구를 받는 길(팩스 · 이메일 · 앱 · 홈페이지 · 카톡 · 우편)과 청구서 양식을 보여 주고
 *   ② 팩스 표지 + 찍은 서류를 <b>PDF 한 묶음</b>으로 만들어
 *   ③ 폰의 「보내기」(모바일팩스 · 메일 · 카톡)로 바로 넘기거나 내려받게 하고
 *   ④ 「보냈어요」 를 눌러 남깁니다.
 *
 * ── 지키는 것 ─────────────────────────────────────────────────────────
 * ★★ 회사 자료는 <b>한 곳</b>(app/claim-desk-data.js · window.CLAIM_DESK)에서만 읽습니다 (5번).
 * ★★ <b>지어내지 않습니다</b> (1번) — 자료에 없는 길은 「확인 못 함」 으로 서고, 값마다 출처와
 *    확인한 날을 함께 보입니다. 공식 아닌 출처(2차)는 「한 번 더 확인」 딱지를 붙입니다.
 *    팩스번호는 바뀝니다 — 사장님이 확인한 번호로 고쳐 두면(apex_cls_fax_v1) 그것이 먼저 섭니다.
 * ★★ 보험사 전산에 <b>바로 접수하는 길은 없습니다</b> — 회사들이 공개 접수 통로를 열어 두지
 *    않았고, 고객 아이디로 대신 로그인하는 것은 하지 않습니다. 그래서 「회사가 받는 길」 로 보냅니다.
 * ★★ 찍은 서류는 <b>이 화면의 기억에만</b> 있습니다 — 저장하지 않습니다(진단서 · 영수증은 병력).
 *    ⚠ 예외 하나 — 「📠 바로 팩스 보내기」 를 <b>누르고 한 번 더 확인</b>할 때만 묶음이 우리 서버
 *    (netlify/functions/claim-fax.js)를 <b>지나</b> 솔라피 팩스로 나갑니다. 서버는 남기지 않습니다.
 *    사장님이 「그 다음것해」 로 정하신 예외입니다 (판 X901 · 2026-12-14). 그 밖에는 서버 0.
 *    주민등록번호는 표지 어디에도 안 적습니다 (3번 · 서버 호출 0번).
 * ★★ 표지의 고객 이름은 <b>가림이 기본</b>입니다 (3번 · 나가는 자리). 실명은 한 번 더 눌러야 들어갑니다.
 * ★  지급 여부 · 금액을 말하지 않습니다 — 「보험사 심사 결과에 따릅니다」 (2번).
 * ★  보낸 기록(apex_cls_log_v1)에는 고객 번호 · 회사 · 길 · 서류 이름 · 날짜만 — 이름 · 병명은 없습니다.
 *
 * index.html 에는 <script> 한 줄과 청구 화면의 탭 한 줄만 (clmBody → clsView).
 * 점검 : scripts/check-clsend.js
 */
(function () {
  'use strict';

  var FAX_KEY = 'apex_cls_fax_v1';   /* {회사열쇠: '번호'} — 사장님이 확인해 고친 팩스번호 */
  var LOG_KEY = 'apex_cls_log_v1';   /* [{at, cid, co, ch, docs:[..], pages}] */
  var ME_KEY  = 'apex_cls_me_v1';    /* {tel, fax} — 표지에 적는 설계사 연락처 */
  var FAX_API = '/api/claim-fax';     /* 바로 팩스 — 누를 때만 부릅니다 (7번) */
  var JSPDF_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';

  /* 보내는 길 — <b>표 하나</b> (5번 · 삼항 사슬로 늘어놓지 않습니다) */
  var CH = {
    fax:   { ic: '📠', t: '팩스' },
    email: { ic: '✉️', t: '이메일' },
    app:   { ic: '📱', t: '앱' },
    web:   { ic: '🌐', t: '홈페이지' },
    kakao: { ic: '💬', t: '카카오톡' },
    post:  { ic: '📮', t: '우편' },
    visit: { ic: '🏢', t: '창구 방문' }
  };
  var CH_ORDER = ['fax', 'email', 'app', 'web', 'kakao', 'post', 'visit'];
  /* 서류 이름 — 표 하나. 「무엇을 내야 하나」 가 아니라 「이 묶음에 무엇이 들었나」 를 적는 이름표입니다 */
  var DOC_T = ['보험금 청구서', '신분증 사본', '진단서', '진료비 영수증', '진료비 세부내역서',
               '입·퇴원 확인서', '수술 확인서', '통장 사본', '위임장', '가족관계증명서', '기타'];

  var S = { cid: '', cos: [], q: '', files: [], real: false, memo: '', built: {}, busy: '', pend: '', ask: [], fco: '', fsel: '', fpg: 0, forms: {}, ym: '', mon: {}, tx: '', dx: '', hosp: '', sign: '', benSame: true, clmId: '', pendClm: '', recMsg: '', vfax: {} };
  /* 📋 판 X911 — 고객에게 서류 부탁하기. 서류가 <b>어디서 나오나</b>는 이 표 하나 (5번).
     ★ 회사마다 · 청구마다 무엇이 필요한지는 <b>자료에 없습니다</b> — 그래서 고르는 것은 설계사이고,
       앱은 고른 것을 묶어 보여 주기만 합니다. 「필요한 서류」 를 지어 미리 골라 두지 않습니다 (1번). */
  var DOC_WHERE = [
    ['🏥 병원에서 떼실 것', ['진단서', '진료비 영수증', '진료비 세부내역서', '입·퇴원 확인서', '수술 확인서']],
    ['🏠 직접 준비하실 것', ['보험금 청구서', '신분증 사본', '통장 사본']],
    ['📄 경우에 따라', ['위임장', '가족관계증명서']]
  ];

  function D() { return window.CLAIM_DESK || null; }
  function esc(s) { return (typeof osEsc === 'function') ? osEsc(s) : String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function say(m, ms) { if (typeof toast === 'function') toast(m, ms); }
  function lsGet(k, dflt) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? dflt : v; } catch (e) { return dflt; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { say('이 기기에 저장하지 못했습니다'); } }
  function keyOf(n) { return String(n || '').replace(/\([^)]*\)/g, '').replace(/주식회사|\(주\)|㈜|\s+/g, '').trim(); }

  /* ── 회사 한 곳 찾기 — 이름 · 옛 이름(aka) 어느 것으로도 ── */
  function coList() { var d = D(); return (d && d.list) || []; }
  function coByKey(k) { var L = coList(), i; for (i = 0; i < L.length; i++) if (keyOf(L[i].name) === k) return L[i]; return null; }
  function coMatch(txt) {
    var k = keyOf(txt), L = coList(), i, j;
    if (!k) return null;
    for (i = 0; i < L.length; i++) {
      if (keyOf(L[i].name) === k) return L[i];
      for (j = 0; j < (L[i].aka || []).length; j++) if (keyOf(L[i].aka[j]) === k) return L[i];
    }
    /* 「현대해상화재보험」 처럼 길게 적힌 것 — 앞머리가 맞으면 */
    for (i = 0; i < L.length; i++) {
      var nk = keyOf(L[i].name);
      if (nk.length >= 4 && k.indexOf(nk) === 0) return L[i];
    }
    return null;
  }

  /* ── 지금 고객 — 고객 창이 연 분 하나만 압니다 (5번 · 다시 세지 않습니다) ── */
  function cur() { return (typeof OSC !== 'undefined' && OSC.current) ? OSC.current : null; }
  function curName(c) {
    if (!c) return '';
    var n = c.name || '';
    return S.real ? n : ((typeof osMaskName === 'function') ? osMaskName(n) : (n ? n.charAt(0) + '○○' : ''));
  }
  /* 그 분 계약에서 회사 — ctrOf 가 답합니다. 못 읽었으면 null (1번) */
  function contractCos(c) {
    if (!c || typeof ctrOf !== 'function') return null;
    var L = ctrOf(c.id);
    if (L === null) return null;
    var out = [], seen = {}, i, m;
    for (i = 0; i < L.length; i++) {
      m = coMatch(L[i].insurer);
      var k = m ? keyOf(m.name) : ('?' + keyOf(L[i].insurer));
      if (!L[i].insurer || seen[k]) continue;
      seen[k] = 1;
      out.push({ k: k, co: m, raw: L[i].insurer });
    }
    return out;
  }
  function syncCustomer() {
    var c = cur();
    if (!c) return;
    if (S.cid !== String(c.id)) {
      S.cid = String(c.id); S.cos = []; S.files = []; S.built = {}; S.vfax = {}; S.real = false; S.memo = S.pend || ''; S.pend = ''; S.ask = [];
      S.clmId = S.pendClm || ''; S.pendClm = ''; S.clmTx = null; S.clmDx = null; S.tx = ''; S.dx = ''; S.kind = ''; S.amt = ''; S.hosp = ''; S.sign = ''; S.benSame = true; S.recMsg = '';   /* 🧾 판 X938 — 청구 이력 줄은 그 분 것만 */
      var cc = contractCos(c) || [];
      cc.forEach(function (x) { if (x.co) S.cos.push(x.k); });
    }
  }

  /* ── 팩스번호 — 사장님이 고친 번호가 먼저, 없으면 자료 ── */
  function myFax(k) { var m = lsGet(FAX_KEY, {}); return m[k] || ''; }
  function setMyFax(k) {
    var co = coByKey(k); if (!co) return;
    var now = myFax(k);
    var v = window.prompt(co.name + ' 청구 팩스번호 — 고객센터에서 확인하신 번호를 적어 주세요.\n(비우면 자료 번호로 돌아갑니다)', now);
    if (v === null) return;
    v = String(v).replace(/[^0-9\-]/g, '');
    var m = lsGet(FAX_KEY, {});
    if (v) m[k] = v; else delete m[k];
    lsSet(FAX_KEY, m);
    redraw();
  }
  /* 「보낼 번호」 — 사장님이 확인한 번호 → 공식 번호. <b>2차 번호는 보낼 번호가 아닙니다</b> —
     「확인했어요」 를 눌러야 보낼 번호가 됩니다 (1번 · 병력이 엉뚱한 곳으로 가지 않게).
     side:true(단체 · 재물 · 분할 등 개인 청구용이 아닌 번호)는 고르지 않습니다. */
  function faxFor(co) {
    var k = keyOf(co.name), mine = myFax(k), i, f, vf = S.vfax && S.vfax[k];
    /* 📞 판 X1057 — 고객센터 ARS 로 받은 가상 팩스번호 — 이 청구에서만(저장 안 함 · 청구마다 다를 수 있음) */
    if (vf) return { no: vf, for: '이번 청구만 — 고객센터에서 받은 가상 팩스번호', trust: '이번 청구', src: '' };
    if (mine) return { no: mine, for: '사장님이 확인해 적은 번호', trust: '내가 확인', src: '' };
    for (i = 0; i < (co.fax || []).length; i++) { f = co.fax[i]; if (!f.side && f.trust === '공식') return f; }
    return null;
  }
  function setVfax(k) {
    var co = coByKey(k); if (!co) return;
    var v = window.prompt(co.name + ' — 고객센터(' + (co.vfax ? co.vfax.tel + ' → ' + co.vfax.keys : 'ARS') + ')에서 받은 가상 팩스번호를 적어 주세요.\n이번 청구에만 씁니다 · 비우면 지웁니다', (S.vfax && S.vfax[k]) || '');
    if (v === null) return;
    v = String(v).replace(/[^0-9\-]/g, '');
    var d = v.replace(/-/g, '');
    if (v && !/^0\d{8,11}$/.test(d)) { say('팩스번호 꼴이 아닙니다 — 0 으로 시작하는 숫자 9~12자리를 적어 주세요'); return; }
    S.vfax = S.vfax || {};
    if (v) S.vfax[k] = v; else delete S.vfax[k];
    S.built = {}; redraw();
  }
  function okFax(k, no) {
    var co = coByKey(k); if (!co) return;
    if (!window.confirm(co.name + ' — ' + no + '\n고객센터나 공식 홈페이지에서 이 번호가 보험금 청구 팩스가 맞는지 확인하셨나요?')) return;
    var m = lsGet(FAX_KEY, {}); m[k] = no; lsSet(FAX_KEY, m); S.built = {}; redraw();
  }

  /* ── 그리기 ── */
  function css() {
    if (document.getElementById('clsCss')) return;
    var st = document.createElement('style'); st.id = 'clsCss';
    /* 글자색은 <b>색표(--t-*)에서만</b> 꺼냅니다 — 목업 옷(check-hmexact)과 대비 4.5(check-read)를 같이 지킵니다 */
    st.textContent =
      '.cls-box{display:flex;flex-direction:column;gap:14px}' +
      /* 📊 판 X935 월별 현황 */
      '.cls-mon-k{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px}' +
      '.cls-mon-k>div{background:var(--t-bg-3);border-radius:12px;padding:10px 12px}' +
      '.cls-mon-k span{display:block;font-size:13px;color:var(--t-ink-2)}' +
      '.cls-mon-k b{font-size:22px;color:var(--t-ink)}' +
      '.cls-mon-t{margin-top:10px;border-top:1px solid var(--t-line)}' +
      '.cls-mon-r{display:grid;grid-template-columns:1fr 44px 64px 76px;gap:6px;align-items:center;padding:10px 0;border-bottom:1px solid var(--t-line);font-size:15px;color:var(--t-ink)}' +
      '.cls-mon-r>span:not(:first-child){text-align:right}' +
      '.cls-mon-r.hd{font-size:13px;color:var(--t-ink-2);font-weight:700}' +
      '.cls-mon-r small{display:block;font-size:13px;color:var(--t-ink-2);font-weight:400}' +
      '.cls-card{background:var(--t-card);border:1px solid var(--t-line);border-radius:16px;padding:16px 18px}' +
      '.cls-h{font-size:17px;font-weight:800;color:var(--t-ink);margin:0 0 6px}' +
      '.cls-s{font-size:15px;color:var(--t-ink-2);line-height:1.6}' +
      '.cls-step{display:inline-block;min-width:26px;height:26px;border-radius:13px;background:var(--t-point);color:#fff;font-size:14px;font-weight:800;text-align:center;line-height:26px;margin-right:6px}' +
      '.cls-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}' +
      '.cls-sent{margin-top:12px;padding:12px;border-radius:14px;background:var(--t-bg-2,#F2F4F6)}.cls-sent .cls-chips{margin-top:8px}' +
      '.cls-chip{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--t-line-3);background:var(--t-card);font-size:15px;font-weight:700;color:var(--t-ink);cursor:pointer}' +
      '.cls-chip.on{background:var(--t-point-l);border-color:var(--t-point);color:var(--t-point-d)}' +
      '.cls-chip.unk{border-style:dashed;color:var(--t-sub);display:inline-flex;align-items:center}' +
      '.cls-fld{display:block;flex:1 1 0;min-width:0}.cls-lb{display:block;font-size:13px;font-weight:700;color:var(--t-ink-2,#4E5968);margin:0 0 4px 2px}' +
      '.cls-in{width:100%;min-height:44px;border:1px solid var(--t-line-3);border-radius:12px;padding:0 12px;font-size:16px;box-sizing:border-box;color:var(--t-ink)}' +
      '.cls-btn{min-height:44px;padding:0 16px;border-radius:12px;border:0;background:var(--t-point);color:#fff;font-size:15px;font-weight:800;cursor:pointer}' +
      '.cls-btn.g{background:var(--t-bg);color:var(--t-ink)}' +
      /* 📮 판 X910 — 홈 「🛰 챙기는 중」 시트 안에서는 앱 색표(--t-*)가 안 닿고 .hv2 button 이 옷을 벗깁니다.
         그 자리에서는 <b>홈 제 색(--blue · --line2 · --ink)</b>으로 — 시트의 다른 단추(.jvr-b button)와 같은 옷입니다 */
      '.hv2 .cls-btn{min-height:44px;padding:0 14px;border-radius:10px;font-size:14px;font-weight:700;text-align:center;background:var(--blue);color:#fff}.hv2 .cls-btn.g{background:var(--line2);color:var(--ink)}' +
      '.hv2 .cls-s{font-size:13px;color:var(--sub2);line-height:1.45}.hv2 .cls-due-r{color:var(--ink);border-top-color:var(--line2)}' +
      '.cls-btn:disabled{opacity:.5}' +
      '.cls-row{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--t-line-2);font-size:15px;color:var(--t-ink)}' +
      '.cls-row:first-of-type{border-top:0}' +
      '.cls-ic{font-size:20px;width:28px;flex:none;text-align:center}' +
      '.cls-v{flex:1;min-width:0;word-break:break-all}' +
      '.cls-v b{color:var(--t-ink)}' +
      '.cls-v a{color:var(--t-point-d)}' +
      '.cls-src{font-size:13px;color:var(--t-sub);overflow-wrap:anywhere;word-break:break-all}' +   /* 📏 판 X1200 — 긴 주소가 폰 화면을 옆으로 밀지 않게 */
      '.cls-rd-g{margin-top:14px;font-size:16px;font-weight:800;color:var(--t-ink)}' +
      '.cls-rd-row{padding:10px 0;border-top:1px solid var(--t-line-3)}' +
      '.cls-src a{color:var(--t-sub)}' +
      '.cls-tag{display:inline-block;font-size:13px;font-weight:800;border-radius:8px;padding:1px 7px;margin-left:6px;vertical-align:1px}' +
      '.cls-tag.ok{background:var(--t-point-l);color:var(--t-point-d)}.cls-tag.chk{background:var(--t-warn-l);color:var(--t-warn-d2)}.cls-tag.me{background:var(--t-pos-l);color:var(--t-pos-d)}' +
      '.cls-none{color:var(--t-sub)}' +
      '.cls-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}' +
      '.cls-file{display:flex;gap:8px;align-items:center;padding:8px 0;border-top:1px solid var(--t-line-2);font-size:15px;color:var(--t-ink)}' +
      '.cls-file img{width:48px;height:48px;object-fit:cover;border-radius:8px;flex:none;background:var(--t-bg)}' +
      '.cls-file{flex-wrap:wrap}.cls-file .cls-v{flex:1 1 120px}.cls-file .cls-btn.g{padding:0 12px}' +   /* ↻ 판 X1195 — 폰 폭에서 단추가 넘치면 다음 줄로 */
      '.cls-file select{min-height:44px;border:1px solid var(--t-line-3);border-radius:10px;font-size:15px;padding:0 6px;color:var(--t-ink)}' +
      '.cls-note{background:var(--t-card);border:1px solid var(--t-line);border-radius:12px;padding:10px 12px;font-size:15px;color:var(--t-ink-2);line-height:1.6;margin-top:8px}' +
      '.cls-note summary{min-height:44px;display:flex;align-items:center;cursor:pointer;color:var(--t-ink)}' +
      '.cls-warn{background:var(--t-warn-l);border-radius:12px;padding:10px 12px;font-size:15px;color:var(--t-warn-d2);line-height:1.6}' +
      '.cls-bd{margin-top:10px;display:flex;flex-direction:column;gap:6px}.cls-bd-r{display:block;width:100%;text-align:left;background:var(--t-bg-2,#F2F4F6);border:0;border-radius:14px;padding:12px 14px;font-size:15px;color:var(--t-ink);line-height:1.45;cursor:pointer}.cls-bd-r.hot{background:#FFF4E5}.cls-bd-r .cls-s{display:block;margin-top:2px}.cls-bd-st{display:inline-block;font-size:12px;font-weight:700;color:var(--t-point,#3182F6);background:#fff;border-radius:8px;padding:2px 8px;margin-right:6px}' +
      '.cls-due{background:#fff;border-radius:16px;overflow:hidden;margin-top:8px}.cls-due-r{padding:12px 14px;border-top:1px solid var(--t-line-2);font-size:15px;color:var(--t-ink)}.cls-due-r:first-child{border-top:0}' +
      '.cls-form{margin-top:10px;padding:12px;border:1px dashed var(--t-line-3);border-radius:12px}.cls-fpg{position:relative;margin-top:10px;border:1px solid var(--t-line);border-radius:8px;overflow:hidden;cursor:crosshair}.cls-fpg img{display:block;width:100%;height:auto}' +
      '.cls-fm{position:absolute;transform:translateY(-50%);font-size:13px;font-weight:800;color:var(--t-point-d);background:var(--t-point-l);border-radius:4px;padding:1px 4px;white-space:nowrap;cursor:pointer}' +
      '.cls-sent{margin:8px 0 12px;padding:10px 12px;border:1px solid var(--t-line);border-radius:12px;background:var(--t-card)}' +
      '.cls-log{font-size:15px;padding:8px 0;border-top:1px solid var(--t-line-2);display:flex;flex-wrap:wrap;gap:8px;align-items:center;color:var(--t-ink)}' +
      '.cls-co-h{display:flex;align-items:center;gap:8px;justify-content:space-between}' +
      '.cls-co-h .n{font-size:18px;font-weight:800;color:var(--t-ink)}' +
      /* 👤 판 X999 청구서에 들어갈 것 · 앱에 올리기 · 서명 */
      '.cls-pi{margin-top:10px;border-top:1px solid var(--t-line-2)}.cls-pi-r{display:flex;gap:10px;align-items:center;min-height:44px;padding:6px 0;border-bottom:1px solid var(--t-line-2);font-size:15px;color:var(--t-ink)}' +
      '.cls-pi-r .l{width:96px;flex:none;color:var(--t-ink-2);font-size:14px}.cls-pi-r .v{flex:1;min-width:0;word-break:break-all}.cls-pi-r .v i{color:var(--t-sub);font-style:normal}' +
      '.cls-up{margin-top:12px;padding:12px;border-radius:12px;background:var(--t-bg-3)}.cls-up .cls-h{font-size:16px}' +
      '.cls-sign{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:12px}' +
      '.cls-sign-in{background:var(--t-card);border-radius:16px;padding:16px;width:100%;max-width:640px}' +
      '.cls-sign canvas{display:block;width:100%;height:auto;margin-top:10px;border:2px dashed var(--t-line-3);border-radius:12px;background:#fff;touch-action:none}';
    document.head.appendChild(st);
  }

  function tag(x) {
    if (!x) return '';
    if (x.trust === '내가 확인') return '<span class="cls-tag me">내가 확인</span>';
    if (x.trust === '이번 청구') return '<span class="cls-tag me">이번 청구만</span>';
    if (x.trust === '공식') return '<span class="cls-tag ok">공식</span>';
    return '<span class="cls-tag chk">한 번 더 확인</span>';
  }
  /* 📏 판 X1200 — 보이는 글만 사람 글로: 「%EC%8B%A4…」 는 한글로 풀고 60자에서 「…」. 누르면 가는 주소(href)는 그대로 */
  function srcShow(u) {
    var t = String(u || '').replace(/^https?:\/\//, '');
    try { t = decodeURIComponent(t); } catch (e) { }
    return t.length > 60 ? t.slice(0, 59) + '…' : t;
  }
  function src(x) {
    if (!x || !x.src) return '';
    return '<div class="cls-src">출처 <a href="' + esc(x.src) + '" target="_blank" rel="noopener">' + esc(srcShow(x.src)) + '</a></div>';
  }
  function list(v) { return !v ? [] : (Object.prototype.toString.call(v) === '[object Array]' ? v : [v]); }

  function chRows(co) {
    var k = keyOf(co.name), h = '', fx = faxFor(co), i;
    /* 팩스 — 첫 줄은 「보낼 번호」, 나머지는 용도별 */
    h += '<div class="cls-row"><span class="cls-ic">' + CH.fax.ic + '</span><div class="cls-v">';
    if (fx) {
      h += '<span class="cls-s">보낼 번호</span> <b>' + esc(fx.no) + '</b>' + tag(fx) + (fx.for ? ' <span class="cls-s">· ' + esc(fx.for) + '</span>' : '') + src(fx);
    } else if (co.vfax) {
      h += '<span class="cls-none">고정 팩스번호가 없습니다 — 이 회사는 고객센터에서 <b>가상 팩스번호</b>를 받아 보냅니다(아래).</span>';
    } else {
      h += '<span class="cls-none">팩스번호를 확인하지 못했습니다 — 공식으로 확인한 청구 팩스가 없습니다. 고객센터에 물어 「확인한 번호 적기」 로 적어 두시면 계속 씁니다. ' +
        '회사에 따라 청구 건마다 <b>가상 팩스번호</b>를 고객센터가 내주기도 합니다.</span>';
    }
    h += vfaxHtml(co, k);
    for (i = 0; i < (co.fax || []).length; i++) {
      var f = co.fax[i];
      if (fx && f.no === fx.no) continue;
      h += '<div style="margin-top:8px">' + esc(f.no) + tag(f) + (f.side ? ' <span class="cls-tag chk">개인 청구용 아님</span>' : '') +
        (f.for ? ' <span class="cls-s">· ' + esc(f.for) + '</span>' : '') + src(f) +
        ((!f.side && f.trust !== '공식') ? '<div><button type="button" class="cls-btn g" style="margin-top:6px" onclick="clsOkFax(\'' + esc(k) + '\',\'' + esc(f.no) + '\')">✔ 확인했어요 — 이 번호로 보내기</button></div>' : '') +
        '</div>';
    }
    h += '<div class="cls-acts" style="margin-top:6px">' +
      (fx ? '<button type="button" class="cls-btn g" onclick="clsCopy(\'' + esc(fx.no) + '\')">번호 복사</button>' : '') +
      '<button type="button" class="cls-btn g" onclick="clsSetFax(\'' + esc(k) + '\')">' + (myFax(k) ? '내 번호 고치기' : '확인한 번호 적기') + '</button></div>';
    h += '</div></div>';

    list(co.email).forEach(function (e) {
      h += '<div class="cls-row"><span class="cls-ic">' + CH.email.ic + '</span><div class="cls-v"><b>' + esc(e.addr) + '</b>' + tag(e) +
        (e.for ? ' <span class="cls-s">· ' + esc(e.for) + '</span>' : '') + src(e) + '</div></div>';
    });
    if (co.app) h += '<div class="cls-row"><span class="cls-ic">' + CH.app.ic + '</span><div class="cls-v"><b>' + esc(co.app.name) + '</b>' + tag(co.app) +
      (co.app.photo === true ? ' <span class="cls-s">· 사진 찍어 청구</span>' : '') + src(co.app) + '</div></div>';
    if (co.web) h += '<div class="cls-row"><span class="cls-ic">' + CH.web.ic + '</span><div class="cls-v"><a href="' + esc(co.web.url) + '" target="_blank" rel="noopener"><b>청구 안내 열기 ↗</b></a>' + tag(co.web) + src(co.web) + '</div></div>';
    if (co.kakao) h += '<div class="cls-row"><span class="cls-ic">' + CH.kakao.ic + '</span><div class="cls-v"><b>' + esc(co.kakao.name) + '</b>' + tag(co.kakao) + src(co.kakao) + '</div></div>';
    if (co.post) h += '<div class="cls-row"><span class="cls-ic">' + CH.post.ic + '</span><div class="cls-v">' + esc(co.post.addr) + tag(co.post) + src(co.post) + '</div></div>';
    if (co.form) h += '<div class="cls-row"><span class="cls-ic">📄</span><div class="cls-v"><a href="' + esc(co.form.url) + '" target="_blank" rel="noopener"><b>청구서 양식 받기 ↗</b></a>' + tag(co.form) + src(co.form) + '</div></div>';
    else h += '<div class="cls-row"><span class="cls-ic">📄</span><div class="cls-v cls-none">청구서 양식 주소를 확인하지 못했습니다</div></div>';
    if (co.call) h += '<div class="cls-row"><span class="cls-ic">☎️</span><div class="cls-v"><a href="tel:' + esc((String(co.call.no).match(/[0-9][0-9-]{6,}/) || [''])[0].replace(/-/g, '')) + '"><b>' + esc(co.call.no) + '</b></a> <span class="cls-s">고객센터</span>' + tag(co.call) + src(co.call) + '</div></div>';
    (co.notes || []).forEach(function (n) {
      h += '<div class="cls-note">ℹ️ ' + esc(n.t) + tag(n) + src(n) + '</div>';
    });
    if (co.gaps) h += '<details class="cls-note"><summary>🔎 아직 확인 못 한 것 (조사 메모 — 이 안의 번호로 보내지 마세요)</summary><div style="margin-top:6px">' + esc(co.gaps) + '</div></details>';
    return h;
  }

  function coCard(k) {
    var co = coByKey(k);
    if (!co) return '';
    var b = S.built[k];
    var h = '<div class="cls-card" data-co="' + esc(k) + '"><div class="cls-co-h"><span class="n">' + esc(co.name) + '</span>' +
      '<span class="cls-src">확인한 날 ' + esc(co.checked || (D() && D().checked) || '') + '</span></div>';
    h += '<div style="margin-top:8px">' + chRows(co) + '</div>';
    h += preHtml(k);
    h += '<div class="cls-acts">' +
      '<button type="button" class="cls-btn" onclick="clsBuild(\'' + esc(k) + '\')"' + (S.busy ? ' disabled' : '') + '>' +
      (S.busy === k ? '만드는 중…' : (b ? '📄 묶음 다시 만들기' : '📄 이 회사로 보낼 묶음 만들기')) + '</button>';
    if (b) {
      if (faxFor(co)) h += '<button type="button" class="cls-btn" onclick="clsFax(\'' + esc(k) + '\')"' + (S.busy ? ' disabled' : '') + '>' +
        (S.busy === 'fax:' + k ? '보내는 중…' : '📠 바로 팩스 보내기') + '</button>';
      h += '<button type="button" class="cls-btn g" onclick="clsTestFax(\'' + esc(k) + '\')"' + (S.busy ? ' disabled' : '') + '>' +
        (S.busy === 'test:' + k ? '보내는 중…' : '🧪 내 팩스로 시험 보내기') + '</button>';
      h += '<button type="button" class="cls-btn" onclick="clsShare(\'' + esc(k) + '\')">📱 폰 팩스앱으로 보내기 (무료 · 메일 · 카톡도)</button>' +
        '<button type="button" class="cls-btn g" onclick="clsSave(\'' + esc(k) + '\')">⬇ 내려받기</button>';
    }
    var em = list(co.email)[0];
    if (em) h += '<a class="cls-btn g" style="display:inline-flex;align-items:center;text-decoration:none" href="mailto:' + esc(em.addr) +
      '?subject=' + encodeURIComponent('보험금 청구 서류 송부') + '&body=' + encodeURIComponent('보험금 청구 서류를 보내 드립니다. 첨부를 확인해 주십시오.') + '">✉️ 메일 쓰기</a>';
    h += '</div>';
    if (b) h += '<div class="cls-note">묶음: 표지 1장 + 서류 ' + (b.pages - 1) + '장 = <b>모두 ' + b.pages + '장</b>. ' +
      (faxFor(co) ? '「📠 바로 팩스」 는 앱에서 채운 청구서의 주민번호 · 계좌 칸을 빈칸으로 보냅니다(우리 서버를 지나므로). 「📱 폰 팩스앱」 · 「⬇ 내려받기」 묶음에는 들어 있습니다. ' : '') +
      (faxFor(co) ? '「📠 바로 팩스 보내기」 는 앱에서 ' + esc(faxFor(co).no) + ' 로 바로 보냅니다(한 번 더 묻습니다). ' : '') +
      '「📱 폰 팩스앱으로 보내기」 를 누르면 ' + (faxFor(co) ? '팩스 번호 <b>' + esc(faxFor(co).no) + '</b> 가 복사되고 ' : '') +
      '폰의 팩스 앱(예: 모바일팩스 — 문자로 나가 문자 무제한 요금제면 사실상 무료) · 메일 · 카톡으로 그대로 넘어갑니다. ' +
      (appOk() ? '' : '<b>아직 내 팩스 앱 시험 전</b> — 4 맨 위 「🧪 내 팩스 앱 시험」 을 먼저 한 번.') + '</div>';
    /* 📱 판 X1068 — 팩스 앱에서 돌아오면 그 자리에서 한 번에 누르게 단추를 쪽지 안에 둡니다(아래 줄까지 내려가지 않게). 누르는 것은 그대로 사람입니다 — 보냈는지는 앱이 모릅니다 (1번) */
    if (b && b.shared) h += '<div class="cls-note" style="border-color:#2563eb;background:#eff6ff">📱 폰 팩스 앱으로 보내셨으면 <b>「✅ 팩스로 보냈어요」</b> 를 눌러 주세요 — 그래야 그 고객 청구 이력에 남고 오늘 화면이 챙깁니다.' +
      '<div class="cls-acts"><button type="button" class="cls-btn" onclick="clsLogAdd(\'' + esc(k) + '\',\'fax\')">✅ 팩스로 보냈어요</button></div></div>';
    if (b && b.fax) h += '<div class="cls-note">' + esc(b.fax) + '</div>';
    if (b) h += '<div class="cls-note">🧪 시험 번호: ' + (testNo() ? '<b>' + esc(testNo()) + '</b>' : '아직 없음') +
      ' <button type="button" class="cls-btn g" style="padding:4px 10px" onclick="clsTestSet()">' + (testNo() ? '고치기' : '적기') + '</button> — 보험사 번호는 그대로 두고 이 번호로만 보냅니다. 보낸 기록 · 청구 이력에는 안 남습니다.' +
      (b.test ? '<br>' + esc(b.test.msg) + (b.test.st ? '<br>' + esc(b.test.st) : '') +
        ((b.test.mid || b.test.gid) ? ' <button type="button" class="cls-btn g" style="padding:4px 10px" onclick="clsTestSt(\'' + esc(k) + '\')">' + (S.busy === 'tst:' + k ? '묻는 중…' : '📠 도착 확인') + '</button>' : '') : '') + '</div>';
    h += upHtml(k, co);   /* 👤 판 X999 — 앱 · 홈페이지에 올릴 사진 + 앱이 묻는 칸 */
    /* ✅ 판 X1215 — 「~로 보냈어요」 여섯 개가 한 줄씩 서서 회사 하나에 화면 한 장을 먹었습니다. 한 묶음의 작은 단추로 —
       무엇을 누르는지는 이름표(aria-label · title)가 끝까지 말합니다 */
    h += '<div class="cls-sent"><div class="cls-s"><b>✅ 보냈으면 눌러 주세요</b> — 어디로 보냈나요? 그 고객 청구 이력에 「접수」 로 남습니다</div><div class="cls-chips">' +
      CH_ORDER.filter(function (c) { return c !== 'visit'; }).map(function (c) {
        var lb = CH[c].t + roOf(CH[c].t) + ' 보냈어요';
        return '<button type="button" class="cls-chip" aria-label="' + lb + '" title="' + lb + '" onclick="clsLogAdd(\'' + esc(k) + '\',\'' + c + '\')">' + CH[c].ic + ' ' + CH[c].t + '</button>';
      }).join('') + '</div></div>';
    h += formHtml(k, co);
    h += '</div>';
    return h;
  }

  /* 📋 판 X1166 — 보내기 전 점검. 채운 청구서는 「➕ 묶음에 넣기」 를 따로 눌러야 묶음에 들어가, 안 누르면 <b>청구서 없이 서류만</b> 나갔습니다.
     새로 세지 않고 이미 있는 값(S.real · S.sign · S.files · S.kind · 양식 서랍 · 맞춰 둔 자리)을 읽어 빠진 것과 고치는 단추를 그 자리에 둡니다 (5번).
     막지는 않습니다 — 사람이 보고 고릅니다. 모르는 것은 됐다고 하지 않습니다 (1번) */
  /* 「앱로」 → 「앱으로」 — 받침이 있으면 「으로」(ㄹ 받침은 「로」) */
  function roOf(w) { var c = String(w || '').charCodeAt(String(w || '').length - 1) - 0xAC00; return (c >= 0 && c < 11172 && c % 28 && c % 28 !== 8) ? '으로' : '로'; }
  /* 👤 판 X1169 — 이 회사 양식이 쓰는 칸 가운데 비어 있는 것만. 값은 pinfoMiss 한 곳이 셉니다 (5번) — 양식이 안 쓰는 칸은 안 짚습니다 */
  var PRE_USE = { '주민번호': /^rrn/, '주소': /^addr$/, '계좌': /^(acct|bank|holder)$/, '연락처': /^ph/, '치료(사고)일': /^(tx|tyy|ty2|tmm|tdd|tm0|td0)$/, '진단명': /^(dx|memo)$/, '병원': /^hosp$/ };
  function preMiss(k) {
    var P = pinfo(), all = pinfoMiss(P), t = tplGet(k), ks = t.f.map(function (m) { return m.k; });
    var miss = all.filter(function (n) { return !ks.length ? /주민번호|주소|계좌|연락처/.test(n) : (PRE_USE[n] && ks.some(function (x) { return PRE_USE[n].test(x); })); });
    return { miss: miss, locked: !!(P.rrnLocked || P.acctLocked) && miss.some(function (n) { return n === '주민번호' || n === '계좌'; }) };
  }
  /* 💰 판 X1174 — 팩스로 받는 금액 한도. 회사 자료(faxMax · 만원)에 적힌 곳만 견줍니다 — 없는 곳은 견주지 않고 「안」 이라고도 안 합니다 (1번) */
  function faxMaxOf(k) {
    var co = coByKey(k), m = co && co.faxMax; if (!m || !(m.man > 0) || !faxFor(co)) return null;
    return { man: m.man, under: !!m.under, trust: m.trust, q: m.q, t: m.man.toLocaleString() + '만원 ' + (m.under ? '미만' : '이하') };
  }
  function faxOver(m, amt) { return m.under ? amt >= m.man : amt > m.man; }
  function preList(k) {
    var fm = S.forms[k], t = tplGet(k), out = [];
    var mine = S.files.filter(function (f) { return !f.co || f.co === k; });
    var made = mine.some(function (f) { return f.made && f.co === k; }), paper = mine.some(function (f) { return !f.made && f.label === '보험금 청구서'; });
    var docs = mine.filter(function (f) { return !f.made && f.label !== '보험금 청구서'; }).length;
    out.push(S.real ? { ok: 1, t: '실명 · 인적사항 넣음' } : { t: '실명 · 인적사항이 꺼져 있어 <b>가린 이름</b>으로 나갑니다 — 보험사가 누구 청구인지 모릅니다', fix: '<button type="button" class="cls-btn g" onclick="clsReal(true)">켜기</button>' });
    var fm2 = faxMaxOf(k);
    if (fm2) out.push(S.amt === '' || S.amt == null ? { t: '청구 금액을 안 적어 이 회사 <b>팩스 한도(' + fm2.t + ')</b>와 견주지 못했습니다' + (fm2.trust === '공식' ? '' : ' (한도는 확인 필요)'), fix: '<span class="cls-s">— 1에 대략 적어 주세요</span>' } :
      (faxOver(fm2, S.amt) ? { t: '청구 금액 <b>' + S.amt.toLocaleString() + '만원</b> — 이 회사는 팩스로 <b>' + fm2.t + '</b>만 받습니다' + (fm2.trust === '공식' ? '' : ' (한도는 확인 필요)') + '. 팩스 말고 <b>앱 · 홈페이지 · 우편</b>으로 보내 주세요' } :
        { ok: 1, t: '청구 금액 ' + S.amt.toLocaleString() + '만원 — 팩스 한도(' + fm2.t + ') 안' }));
    var pm = preMiss(k);
    if (S.real && cur()) out.push(!pm.miss.length ? { ok: 1, t: '청구서에 들어갈 값 다 있음' } :
      { t: '청구서에 들어갈 값이 비어 있습니다: <b>' + esc(pm.miss.join(' · ')) + '</b> — 비어 있으면 그 칸은 빈칸으로 나갑니다' + (pm.locked ? ' (🔐 주민번호 · 계좌는 금고가 <b>잠겨</b> 있는 것 — 없는 것이 아닙니다)' : ''),
        fix: pm.miss.some(function (n) { return /주민번호|주소|계좌|연락처/.test(n); }) ? '<button type="button" class="cls-btn g" onclick="clsCusDoc()">' + (pm.locked ? '금고 열기' : '고객 창에서 적기') + '</button>' : '<span class="cls-s">— 1에서 적어 주세요</span>' });
    if (made || paper) out.push({ ok: 1, t: made ? (madeStale(k) ? '채운 청구서가 묶음에 들어 있음 — 넣은 뒤 바뀐 값은 묶음을 만들 때 다시 그립니다' : '채운 청구서가 묶음에 들어 있음') : '찍어 넣은 청구서 있음' });
    else if (fm && t.f.length) out.push({ t: '채운 청구서가 <b>아직 묶음에 없습니다</b> — 이대로 보내면 청구서 없이 서류만 나갑니다', fix: '<button type="button" class="cls-btn" onclick="clsFormOut(\'' + esc(k) + '\',\'add\')">➕ 채운 청구서 넣기</button>' });
    else if (fm === undefined) out.push({ t: '청구서 — 이 기기 서랍을 보는 중…' });
    else out.push({ t: '청구서가 없습니다 — 양식을 넣어 채우시거나, 고객이 서명한 종이 청구서를 3에 찍어 넣고 「보험금 청구서」 로 골라 주세요', fix: '<button type="button" class="cls-btn g" onclick="clsForm(\'' + esc(k) + '\')">📝 양식 열기</button>' });
    if (!paper) out.push(S.sign ? { ok: 1, t: '고객 서명 받음' } : { t: '고객 서명을 아직 안 받았습니다 — 서명 없는 청구서는 보험사가 받지 않을 수 있습니다', fix: '<button type="button" class="cls-btn g" onclick="clsSign()">✍ 서명 받기</button>' });
    out.push(docs ? { ok: 1, t: '서류 ' + docs + '개' } : { t: '서류(영수증 · 세부내역서 · 진단서 …)가 없습니다 — 3에서 찍어 넣어 주세요' });
    if (t.f.some(function (m) { return m.r; })) out.push(S.kind ? { ok: 1, t: S.kind === 'acc' ? '다침(재해) — 사고 칸까지 채움' : '질병 — 사고 칸은 비움' } : { t: '질병 · 다침을 안 골라 이 양식의 사고 칸은 <b>비워</b> 나갑니다 — 다침이면 1에서 「🩹 다침(재해)」' });
    return out;
  }
  function preHtml(k) {
    if (S.forms[k] === undefined && !S.fwait) { S.fwait = 1; formGet(k).then(function () { S.fwait = 0; redraw(); }, function () { S.fwait = 0; }); }
    var L = preList(k), bad = L.filter(function (x) { return !x.ok; });
    if (!bad.length) return '<div class="cls-s" style="margin-top:6px">📋 보내기 전 점검 <b>' + L.length + ' / ' + L.length + '</b> ✓ — ' + L.map(function (x) { return x.t; }).join(' · ') + '</div>';
    return '<div class="cls-note" style="margin-top:8px;border-color:#d97706;background:#fffbeb"><b>📋 보내기 전 점검 ' + (L.length - bad.length) + ' / ' + L.length + '</b>' +
      L.map(function (x) { return '<div class="cls-s" style="margin-top:4px">' + (x.ok ? '✅ ' : '⚠ ') + x.t + (x.fix ? ' ' + x.fix : '') + '</div>'; }).join('') +
      '<div class="cls-s" style="margin-top:4px">막지는 않습니다 — 보시고 그대로 보내셔도 됩니다.</div></div>';
  }
  /* ↻ 판 X1195 — 서류 돌리기. 폰으로 찍은 영수증이 옆으로 누우면 팩스 종이(세로 A4)에 반쯤 작게 · 옆으로 나갑니다.
     가로로 찍힌 사진은 알려만 드리고 저절로 돌리지는 않습니다 — 원래 가로인 서류도 있어 어느 쪽이 맞는지 앱은 모릅니다 (1번) */
  function wideOf(f) { return (f.imgs || []).some(function (im) { return im.w > im.h * 1.15; }); }
  function rotImg(im, dir) {
    return new Promise(function (res, rej) {
      var e = new Image();
      e.onload = function () {
        var cv = document.createElement('canvas'); cv.width = im.h; cv.height = im.w;
        var g = cv.getContext('2d');
        if (dir < 0) { g.translate(0, im.w); g.rotate(-Math.PI / 2); } else { g.translate(im.h, 0); g.rotate(Math.PI / 2); }
        g.drawImage(e, 0, 0, im.w, im.h);
        res({ url: cv.toDataURL('image/jpeg', 0.9), w: im.h, h: im.w });
      };
      e.onerror = function () { rej(new Error('돌리지 못했습니다')); };
      e.src = im.url;
    });
  }
  function rot(i, dir) {
    var f = S.files[i]; if (!f || f.made || f.rotBusy) return;
    f.rotBusy = 1;
    Promise.all(f.imgs.map(function (im) { return rotImg(im, dir < 0 ? -1 : 1); })).then(function (a) {
      f.imgs = a; f.thumb = a[0] && a[0].url; f.rotBusy = 0; S.built = {}; redraw();   /* 묶음은 다시 만들게 */
    }).catch(function (e) { f.rotBusy = 0; say((e && e.message) || '돌리지 못했습니다'); });
  }
  function filesHtml() {
    var h = '';
    if (!S.files.length) h += '<div class="cls-s" style="margin-top:8px">아직 넣은 서류가 없습니다. 서류 없이 묶음을 만들면 표지 한 장만 나갑니다.</div>';
    S.files.forEach(function (f, i) {
      h += '<div class="cls-file">' + (f.thumb ? '<img alt="" src="' + f.thumb + '">' : '<span class="cls-ic">📄</span>') +
        '<div class="cls-v">' + esc(f.name) + ' <span class="cls-s">· ' + f.pages + '장' + (f.co && coByKey(f.co) ? ' · ' + esc(coByKey(f.co).name) + '에만' : '') + '</span></div>' +
        '<select onchange="clsLabel(' + i + ',this.value)">' + DOC_T.map(function (t) { return '<option' + (t === f.label ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select>' +
        (f.made ? '' : '<button type="button" class="cls-btn g" onclick="clsRot(' + i + ',-1)" aria-label="왼쪽으로 돌리기" title="왼쪽으로 돌리기">↺</button><button type="button" class="cls-btn g" onclick="clsRot(' + i + ',1)" aria-label="오른쪽으로 돌리기" title="오른쪽으로 돌리기">↻</button>') +
        '<button type="button" class="cls-btn g" onclick="clsDrop(' + i + ')" aria-label="빼기">✕</button></div>' +
        (!f.made && wideOf(f) ? '<div class="cls-s" style="margin:-2px 0 6px 56px">↔ <b>가로로 찍혔어요</b> — 팩스 종이(세로)에는 반쯤 작게 나갑니다. 글씨가 옆으로 누워 있으면 <b>↺ · ↻</b> 로 세워 주세요.</div>' : '');
    });
    return h;
  }

  /* 📋 판 X1005 — 회사별 준비 현황 (사장님 말씀 2026-12-17 「생명보험 까지 전부 접수해서 마무리해 팩스번호가 필요한곳들은 따로 전부 표기해두고」)
     새로 세지 않습니다 — 회사 자료(CLAIM_DESK) · 보낼 번호(faxFor) · 맞춰 둔 자리(presetCo) · 손으로 놓은 자리(tplGet)를 그대로 읽습니다 (5번).
     번호를 지어 적지 않습니다 — 모르는 곳은 「번호 없음」 으로 둡니다 (1번) */
  var RD_G = [['life', '생명보험'], ['nl', '손해보험'], ['coop', '공제']];
  var RD_FAX = { ok: '📠 보낼 번호 있음', mine: '📠 내가 확인한 번호', check: '📠 후보만 — 확인 필요', none: '📠 팩스 번호 없음' };
  var RD_FORM = { preset: '📄 칸 자리 맞춰 둠', hand: '📄 손으로 놓은 자리', link: '📄 양식 주소만 — 자리 필요', none: '📄 양식 못 찾음' };
  /* 📞 판 X1057 — 가상 팩스(콜센터 ARS) 안내 — 회사 양식에 적힌 대로만 (1번) */
  function vfaxHtml(co, k) {
    var v = co.vfax; if (!v) return '';
    var mine = S.vfax && S.vfax[k];
    return '<div class="cls-vfax" style="margin-top:8px">📞 <b>가상 팩스번호 받기</b> — <a href="tel:' + esc(String(v.tel).replace(/\D/g, '')) + '"><b>' + esc(v.tel) + '</b></a> 에 걸어 <b>' + esc(v.keys) + '</b>' +
      tag(v) + (v.for ? ' <span class="cls-s">· ' + esc(v.for) + '</span>' : '') + src(v) +
      '<div class="cls-s">받은 번호를 적으면 <b>이번 청구만</b> 그 번호로 보냅니다(저장하지 않습니다 — 청구마다 다를 수 있습니다).</div>' +
      '<div class="cls-acts"><button type="button" class="cls-btn g" onclick="clsVfax(\'' + esc(k) + '\')">' + (mine ? '가상 번호 고치기 (' + esc(mine) + ')' : '받은 가상 번호 적기') + '</button></div></div>';
  }
  function rdOf(co) {
    var k = keyOf(co.name), fx = faxFor(co), t = tplGet(k);
    var sec = (co.fax || []).filter(function (f) { return !f.side && f.trust !== '공식'; });
    return { k: k, co: co, g: co.g, sec: sec,
      fax: fx ? ((fx.trust === '내가 확인' || fx.trust === '이번 청구') ? 'mine' : 'ok') : (sec.length ? 'check' : 'none'),
      form: presetCo(k) ? 'preset' : (t.f.length ? 'hand' : (co.form ? 'link' : 'none')),
      ways: [co.app ? '앱' : '', co.web ? '홈페이지' : '', list(co.email).length ? '이메일' : '', co.post ? '우편' : ''].filter(Boolean) };
  }
  function rdNeedFax(r) { return r.fax === 'check' || r.fax === 'none'; }
  function rdNeedForm(r) { return r.form === 'link' || r.form === 'none'; }
  function rdRow(r) {
    var co = r.co, h = '<div class="cls-rd-row"><b>' + esc(co.name) + '</b>' +
      '<div class="cls-s">' + RD_FAX[r.fax] + ' · ' + RD_FORM[r.form] + (r.ways.length ? ' · 받는 길: ' + esc(r.ways.join(' · ')) : '') +
      (co.call && co.call.no ? ' · 고객센터 <b>' + esc(co.call.no) + '</b>' : '') + '</div>';
    if (rdNeedFax(r)) {
      r.sec.forEach(function (f) {
        h += '<div class="cls-s">후보 <b>' + esc(f.no) + '</b><span class="cls-tag chk">한 번 더 확인</span>' + (f.for ? ' · ' + esc(String(f.for).slice(0, 70)) : '') + '</div>' +
          '<div class="cls-acts"><button type="button" class="cls-btn g" onclick="clsOkFax(\'' + esc(r.k) + '\',\'' + esc(f.no) + '\')">✔ 확인했어요 — 이 번호로 보내기</button></div>';
      });
      if (co.vfax) h += '<div class="cls-s">📞 가상 팩스: <b>' + esc(co.vfax.tel) + '</b> → ' + esc(co.vfax.keys) + ' (청구할 때 받아 적기)</div>';
      h += '<div class="cls-acts"><button type="button" class="cls-btn g" onclick="clsSetFax(\'' + esc(r.k) + '\')">확인한 번호 적기</button></div>';
    }
    return h + '</div>';
  }
  function rdHtml() {
    var R = coList().map(rdOf), tab = S.rdTab || 'fax';
    var nf = R.filter(rdNeedFax).length, nm = R.filter(rdNeedForm).length;
    var h = '<details class="cls-card" id="clsRd"' + (S.rdOpen ? ' open' : '') + ' ontoggle="clsRdOpen(this.open)">' +
      '<summary class="cls-h" style="cursor:pointer;min-height:44px">📋 회사별 준비 현황 — 팩스 번호 필요 <b>' + nf + '곳</b> · 양식 자리 필요 <b>' + nm + '곳</b></summary>' +
      '<div class="cls-s">팩스 번호가 없는 곳은 그 회사 <b>앱 · 홈페이지</b>로 접수하거나, 고객센터에 물어 <b>확인한 번호 적기</b>로 적어 두시면 다음부터 바로 팩스로 갑니다. ' +
      '양식 자리가 필요한 곳은 그 회사 청구서 PDF 를 4의 회사 카드에 넣고 칸을 한 번 놓아 주세요. 번호는 지어 적지 않습니다.</div>' +
      '<div class="cls-chips" style="margin-top:8px">' +
      [['fax', '📠 팩스 번호 필요 ' + nf], ['form', '📄 양식 자리 필요 ' + nm], ['all', '전체 ' + R.length]].map(function (t) {
        return '<button type="button" class="cls-chip' + (tab === t[0] ? ' on' : '') + '" onclick="clsRdTab(\'' + t[0] + '\')">' + t[1] + '</button>';
      }).join('') +
      '<button type="button" class="cls-chip" onclick="clsRdCopy()">📋 팩스 번호 필요한 곳 복사</button></div>';
    RD_G.forEach(function (g) {
      var rows = R.filter(function (r) { return r.g === g[0] && (tab === 'all' || (tab === 'fax' ? rdNeedFax(r) : rdNeedForm(r))); });
      if (!rows.length) return;
      h += '<div class="cls-rd-g">' + g[1] + ' <span class="cls-s">' + rows.length + '곳</span></div>' + rows.map(rdRow).join('');
    });
    return h + '</details>';
  }
  /* 전화로 물어볼 때 손에 들 목록 — 회사 · 고객센터 · 후보 번호. 고객 정보는 한 글자도 안 들어갑니다 (3번) */
  function rdText() {
    var R = coList().map(rdOf).filter(rdNeedFax), out = ['팩스 번호가 필요한 보험사 ' + R.length + '곳 (APEX 청구 자료 ' + ((D() || {}).checked || '') + ' 기준)'];
    RD_G.forEach(function (g) {
      var rows = R.filter(function (r) { return r.g === g[0]; }); if (!rows.length) return;
      out.push('', '[' + g[1] + ' ' + rows.length + '곳]');
      rows.forEach(function (r) {
        out.push('· ' + r.co.name + (r.co.call && r.co.call.no ? ' — 고객센터 ' + r.co.call.no : '') +
          (r.sec.length ? ' — 후보 ' + r.sec.map(function (f) { return f.no; }).join(', ') + ' (확인 필요)' : ' — 번호 없음') +
          (r.ways.length ? ' — 받는 길: ' + r.ways.join('·') : ''));
      });
    });
    return out.join('\n');
  }
  function pickHtml() {
    var c = cur(), cc = c ? contractCos(c) : null, h = '';
    if (cc && cc.length) {
      h += '<div class="cls-s" style="margin-top:6px">이 분 계약에 적힌 회사입니다. 보낼 곳만 남겨 두세요.</div><div class="cls-chips">';
      cc.forEach(function (x) {
        if (!x.co) { h += '<span class="cls-chip unk" title="자료에서 못 찾은 회사">' + esc(x.raw) + ' ?</span>'; return; }
        var on = S.cos.indexOf(x.k) >= 0;
        h += '<button type="button" class="cls-chip' + (on ? ' on' : '') + '" onclick="clsToggle(\'' + esc(x.k) + '\')">' + (on ? '✓ ' : '') + esc(x.co.name) + '</button>';
      });
      h += '</div>';
    } else if (c && cc === null) {
      h += '<div class="cls-s" style="margin-top:6px">이 분 계약을 아직 못 읽었습니다 — 아래에서 회사를 찾아 고르세요.</div>';
    } else if (c) {
      h += '<div class="cls-s" style="margin-top:6px">이 분 계약이 아직 적혀 있지 않습니다 — 아래에서 회사를 찾아 고르세요.</div>';
    }
    var others = S.cos.filter(function (k) { return !cc || !cc.some(function (x) { return x.k === k; }); });
    if (others.length) {
      h += '<div class="cls-chips">' + others.map(function (k) {
        var co = coByKey(k); return co ? '<button type="button" class="cls-chip on" onclick="clsToggle(\'' + esc(k) + '\')">✓ ' + esc(co.name) + '</button>' : '';
      }).join('') + '</div>';
    }
    h += '<div style="margin-top:10px"><input class="cls-in" id="clsQ" placeholder="회사 이름으로 찾기 — 예: 현대해상, 삼성생명" value="' + esc(S.q) + '" oninput="clsFind(this.value)"></div>';
    h += '<div id="clsHits" class="cls-chips">' + hitsHtml() + '</div>';
    return h;
  }
  function hitsHtml() {
    var q = keyOf(S.q);
    if (!q) return '';
    return coList().filter(function (co) {
      if (keyOf(co.name).indexOf(q) >= 0) return true;
      return (co.aka || []).some(function (a) { return keyOf(a).indexOf(q) >= 0; });
    }).slice(0, 12).map(function (co) {
      var k = keyOf(co.name), on = S.cos.indexOf(k) >= 0;
      return '<button type="button" class="cls-chip' + (on ? ' on' : '') + '" onclick="clsToggle(\'' + esc(k) + '\')">' + (on ? '✓ ' : '＋ ') + esc(co.name) + '</button>';
    }).join('') || '<span class="cls-s">그 이름의 회사가 자료에 없습니다</span>';
  }

  /* 📠 판 X903 — 도착 확인. 솔라피가 돌려준 말을 <b>그대로</b> 적습니다(코드 뜻을 지어 풀지 않음 · 1번) */
  function hm(iso) { var d = new Date(iso); if (isNaN(d)) return ''; var p = function (n) { return (n < 10 ? '0' : '') + n; }; return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
  function stHtml(x, i) {
    if (x.via !== 'app' || !(x.mid || x.gid)) return '';
    var h = '<button type="button" class="cls-btn g" onclick="clsFaxCheck(' + i + ')"' + (S.busy === 'st:' + i ? ' disabled' : '') + '>' + (S.busy === 'st:' + i ? '묻는 중…' : '📠 도착 확인') + '</button>';
    var t = x.st;
    if (t) {
      h += '<div class="cls-s" style="flex-basis:100%">' + (t.err ? esc(t.err) : t.found === false ? '솔라피에 아직 그 건이 안 보입니다 — 잠시 뒤 다시 눌러 보세요' :
        '솔라피 답: ' + esc([t.status, t.statusCode && ('코드 ' + t.statusCode), t.reason].filter(Boolean).join(' · ') || '(빈 답)')) +
        ' <span class="cls-s">(' + esc(hm(t.ask)) + ' 물음 · 솔라피가 돌려준 말 그대로입니다)</span></div>';
    }
    return h;
  }
  function logHtml() {
    var L = lsGet(LOG_KEY, []), idx = [];
    L.forEach(function (x, i) { if (!S.cid || x.cid === S.cid) idx.push(i); });
    idx = idx.slice(-20).reverse();
    if (!idx.length) return '<div class="cls-s">아직 보낸 기록이 없습니다.</div>';
    return idx.map(function (i) {
      var x = L[i], co = coByKey(x.co);
      return '<div class="cls-log"><span>' + esc(String(x.at).slice(0, 10)) + '</span><b>' + esc(co ? co.name : x.co) + '</b>' +
        '<span class="cls-s">' + esc((CH[x.ch] || {}).t || x.ch) + (x.via === 'app' ? '(앱에서 바로)' : '') + (x.pages ? ' · ' + x.pages + '장' : '') + (x.docs && x.docs.length ? ' · ' + esc(x.docs.join(', ')) : '') + (x.ok ? ' · ✓ 결과 확인함 ' + esc(String(x.ok).slice(5, 10).replace('-', '/')) : '') + '</span>' + stHtml(x, i) +
        (x.cid ? '<button type="button" class="cls-btn g" onclick="clsToClaim(\'' + esc(x.cid) + '\')">' + (x.clm ? '🧾 청구 이력 보기' : '🧾 청구 기록에 적기') + '</button>' : '') + '</div>';
    }).join('') + '<div class="cls-note">접수 · 보완 · 지급은 고객 창 보장 탭의 「🧾 청구」 에 적어 두시면 그 분 이력으로 남습니다. 지급 여부 · 금액은 보험사 심사 결과에 따릅니다.</div>';
  }

  function silsonHtml() {
    var d = D(), s = d && d.silson24;
    if (!s) return '';
    return '<div class="cls-card"><div class="cls-h">🏥 실손보험만이라면 — ' + esc(s.name || '실손24') + '</div>' +
      '<div class="cls-s">' + (s.notes || []).map(function (n) { return esc(n.t) + tag(n) + src(n); }).join('<br>') + '</div>' +
      (s.web ? '<div class="cls-acts"><a class="cls-btn g" style="display:inline-flex;align-items:center;text-decoration:none" href="' + esc(s.web.url) + '" target="_blank" rel="noopener">실손24 열기 ↗</a></div>' : '') +
      '</div>';
  }

  function view() {
    css();
    var d = D();
    if (!d || !coList().length) {
      return '<div class="cls-box"><div class="cls-card"><div class="cls-h">📮 보험사로 청구 보내기</div>' +
        '<div class="cls-warn">회사별 청구 자료(claim-desk-data.js)를 읽지 못했습니다. 아무 번호도 지어 적지 않습니다 — 새로고침해 보시고, 그래도 안 되면 알려 주세요.</div></div></div>';
    }
    syncCustomer();
    var c = cur(), me = lsGet(ME_KEY, {});
    var h = '<div class="cls-box">' + handHtml();
    h += '<div class="cls-card"><div class="cls-h">📮 보험사로 청구 보내기</div><div class="cls-s">' +
      '회사마다 청구를 받는 길(팩스 · 이메일 · 앱 · 홈페이지 · 우편)과 양식을 한 자리에 모았습니다 — <b>' + coList().length + '곳</b> · 확인한 날 ' + esc(d.checked || '') + '. ' +
      '서류를 찍어 넣으면 회사마다 <b>팩스 표지 + 서류</b>를 한 묶음(PDF)으로 만들어 바로 보냅니다.</div>' +
      '<div class="cls-warn" style="margin-top:10px">보험사 전산에 바로 접수하는 길은 회사들이 열어 두지 않았습니다. 그래서 <b>회사가 받는 길</b>로 보냅니다. ' +
      '번호 · 주소는 바뀝니다 — 「한 번 더 확인」 딱지가 붙은 것은 고객센터에 확인하고 보내 주세요. 지급 여부 · 금액은 <b>보험사 심사 결과에 따릅니다</b>.</div></div>';

    h += '<div class="cls-card"><div class="cls-h"><span class="cls-step">1</span>누구의 청구인가요</div>';
    if (c) {
      h += '<div class="cls-s"><b>' + esc(curName(c)) + '</b> 님 — 고객 창에서 연 분입니다. ' +
        '<label style="display:inline-flex;align-items:center;gap:6px;min-height:44px"><input type="checkbox"' + (S.real ? ' checked' : '') + ' onchange="clsReal(this.checked)"> 청구서에 실명 · 인적사항 넣기</label></div>' +
        '<div class="cls-s">처음에는 가린 이름이 나갑니다. 보험사가 누구 청구인지 알아야 하니 보내기 전에 켜 주세요. <b>주민등록번호는 표지에 안 적습니다</b> — 회사 청구서 양식에만 적힙니다.</div>';
    } else {
      h += '<div class="cls-s">고객 창에서 고객을 열고 보장 탭의 「🧾 청구」 에서 <b>📮 보험사로 보내기</b>를 누르시면 그 분 계약의 회사가 저절로 골라집니다. ' +
        '지금은 회사만 골라 보낼 수 있습니다(표지의 고객 칸은 비어서 나갑니다 — 손으로 적어 주세요).</div>';
    }
    h += '<div style="margin-top:10px">' + fld('청구 내용 한 줄 (선택 · 표지에)', '<input class="cls-in" id="clsMemo" placeholder="예: 입원 · 수술 청구" value="' + esc(S.memo) + '" oninput="clsMemo(this.value)">') + '</div>';
    h += '<div style="display:flex;gap:8px;margin-top:8px">' + fld('내 연락처 (표지에)', '<input class="cls-in" id="clsMeTel" inputmode="tel" placeholder="010-" value="' + esc(me.tel || '') + '" onchange="clsMe()">') +
      fld('회신 받을 내 팩스 (선택)', '<input class="cls-in" id="clsMeFax" inputmode="tel" placeholder="0504-" value="' + esc(me.fax || '') + '" onchange="clsMe()">') + '</div>';
    /* 🧾 판 X938 — 청구 이력에 함께 남길 두 칸 (표지에는 안 나갑니다) */
    if (c) h += pinfoHtml() + recHtml();   /* 👤 판 X999 — 고객 창에서 불러온 청구서 값 + 치료일 · 병원 · 진단명 */
    h += '</div>';

    h += '<div class="cls-card"><div class="cls-h"><span class="cls-step">2</span>어느 회사로 보내나요</div>' + pickHtml() + '</div>';
    h += rdHtml();   /* 📋 판 X1005 — 회사별 준비 현황 */

    h += askHtml();

    h += '<div class="cls-card"><div class="cls-h"><span class="cls-step">3</span>서류를 찍어 넣어요</div>' +
      '<div class="cls-s">청구서는 <b>고객이 직접 서명한 것</b>을 찍어 넣어 주세요. 찍은 서류는 <b>이 화면 안에만</b> 있습니다 — 저장도 서버도 안 갑니다. 화면을 나가면 사라집니다.</div>' +
      '<div class="cls-acts"><label class="cls-btn" style="display:inline-flex;align-items:center">📷 사진 · PDF 넣기<input type="file" accept="image/*,application/pdf" multiple style="display:none" onchange="clsAdd(this)"></label></div>' +
      '<label class="cls-s" style="display:flex;gap:6px;align-items:flex-start;margin-top:6px"><input type="checkbox"' + (scanOn() ? ' checked' : '') + ' onchange="clsScan(this.checked)"><span>🖤 <b>사진을 팩스용으로 또렷하게</b> — 흑백으로 바꾸고 그림자 · 회색 바탕을 걷어 냅니다(글자는 그대로). 팩스는 흑백이라 찍은 그대로 보내면 받는 쪽에서 뭉개질 수 있어요. 끄면 찍은 그대로 넣습니다 — 바꾼 뒤 넣는 사진부터.</span></label>' +
      '<div id="clsFiles">' + filesHtml() + '</div></div>';

    h += '<div class="cls-card"><div class="cls-h"><span class="cls-step">4</span>회사별로 보내기</div>' +
      (S.cos.length ? '<div class="cls-s">회사마다 받는 길이 다릅니다. 묶음을 만들어 그 회사 번호 · 주소로 보내세요.</div>' : '<div class="cls-s">2에서 회사를 고르면 여기에 회사마다 보내는 길이 섭니다.</div>') +
      appHtml() + bulkHtml() + '</div>';
    S.cos.forEach(function (k) { h += coCard(k); });
    h += guideHtml();

    h += silsonHtml();
    h += monHtml();
    h += '<div class="cls-card"><div class="cls-h">🗂 보낸 기록' + (c ? ' — 이 분' : '') + '</div>' + logHtml() + '</div>';
    h += '</div>';
    return h;
  }
  function redraw() {
    var host = document.getElementById('clsHost');
    if (host) { host.innerHTML = view(); return; }
    var b = document.getElementById('clmBody');
    if (b && typeof clmBody === 'function') b.innerHTML = clmBody();
    /* 🧾 판 X907 — 고객 창 「🧾 청구」 에도 보낸 기록이 섭니다. 그 칸도 같이 다시 그립니다 */
    if (typeof clmPaint === 'function' && document.getElementById('clmHost')) clmPaint();
  }

  /* ── 파일 넣기 — 사진은 줄여서, PDF 는 장마다 그림으로 (기억에만) ── */
  function readImg(file, scan) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () {
        var im = new Image();
        im.onload = function () { res([shrink(im, im.naturalWidth, im.naturalHeight, scan)]); };
        im.onerror = function () { rej(new Error('사진을 읽지 못했습니다')); };
        im.src = fr.result;
      };
      fr.onerror = function () { rej(new Error('파일을 읽지 못했습니다')); };
      fr.readAsDataURL(file);
    });
  }
  function shrink(src, w, h, scan) {
    var max = 1654, r = Math.min(1, max / Math.max(w, h));
    var cv = document.createElement('canvas'); cv.width = Math.round(w * r); cv.height = Math.round(h * r);
    var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    g.drawImage(src, 0, 0, cv.width, cv.height);
    if (scan) { try { scanCanvas(cv); } catch (e) { } }   /* 보정이 안 되면 찍은 그대로 — 사진을 잃지 않습니다 */
    return { url: cv.toDataURL('image/jpeg', 0.82), w: cv.width, h: cv.height };
  }
  /* 🖤 판 X1194 — 팩스용으로 또렷하게. 팩스는 흑백이라, 폰으로 찍은 영수증의 그림자 · 회색 바탕이 받는 쪽에서 시커멓게 뭉개지거나
     흐린 글씨가 사라집니다. 찍은 <b>사진만</b> 흑백으로 바꾸고 바탕의 밝기 얼룩(그림자)을 걷어 종이는 하얗게 · 글씨는 진하게 합니다.
     글자를 고치거나 지우지 않습니다 — 밝기만 폅니다. PDF · 채운 청구서는 이미 깨끗해 건드리지 않습니다. 끄면 찍은 그대로 (이 기기에 기억) */
  var SCAN_KEY = 'apex_cls_scan_v1';
  function scanOn() { return lsGet(SCAN_KEY, 1) !== 0; }
  function scanCore(g, w, h) {
    var B = 32, gw = Math.ceil(w / B), gh = Math.ceil(h / B), bg = [], x, y, i, cx, cy, hist, n, c, k;
    for (cy = 0; cy < gh; cy++) for (cx = 0; cx < gw; cx++) {   /* 칸마다 밝은 쪽 90% — 그 칸의 「종이 밝기」 */
      hist = []; for (k = 0; k < 256; k++) hist[k] = 0; n = 0;
      for (y = cy * B; y < Math.min(h, cy * B + B); y += 2) for (x = cx * B; x < Math.min(w, cx * B + B); x += 2) { hist[g[y * w + x]]++; n++; }
      c = 0; for (k = 255; k >= 0; k--) { c += hist[k]; if (c >= n * 0.1) break; }
      bg[cy * gw + cx] = k;
    }
    var bg2 = [];   /* 글씨 · 도장으로 꽉 찬 칸(이웃보다 확 어두운 칸)만 이웃 칸의 종이 밝기를 빌림 — 그림자 경사는 그대로 따라감 */
    for (cy = 0; cy < gh; cy++) for (cx = 0; cx < gw; cx++) {
      var own = bg[cy * gw + cx], mx = own, su = 0, sn = 0, dy, dx, yy, xx, v2;
      for (dy = -1; dy <= 1; dy++) for (dx = -1; dx <= 1; dx++) { yy = cy + dy; xx = cx + dx; if (yy >= 0 && yy < gh && xx >= 0 && xx < gw && bg[yy * gw + xx] > mx) mx = bg[yy * gw + xx]; }
      if (own < mx * 0.75) {
        for (dy = -1; dy <= 1; dy++) for (dx = -1; dx <= 1; dx++) { yy = cy + dy; xx = cx + dx; if (yy >= 0 && yy < gh && xx >= 0 && xx < gw) { v2 = bg[yy * gw + xx]; if (v2 >= mx * 0.75) { su += v2; sn++; } } }
        own = sn ? su / sn : mx;
      }
      bg2[cy * gw + cx] = Math.max(own, 48);   /* 아주 어두운 자리(종이 밖 책상)는 키우지 않음 */
    }
    var out = new Uint8ClampedArray(w * h), all = []; for (k = 0; k < 256; k++) all[k] = 0;
    for (y = 0; y < h; y++) {
      var fy = Math.min(gh - 1, Math.max(0, y / B - 0.5)), y0 = Math.floor(fy), y1 = Math.min(gh - 1, y0 + 1), ty = fy - y0;
      for (x = 0; x < w; x++) {
        var fx = Math.min(gw - 1, Math.max(0, x / B - 0.5)), x0 = Math.floor(fx), x1 = Math.min(gw - 1, x0 + 1), tx = fx - x0;
        var b = (bg2[y0 * gw + x0] * (1 - tx) + bg2[y0 * gw + x1] * tx) * (1 - ty) + (bg2[y1 * gw + x0] * (1 - tx) + bg2[y1 * gw + x1] * tx) * ty;
        i = y * w + x; var v = Math.min(255, Math.round(g[i] * 255 / b)); out[i] = v; all[v]++;
      }
    }
    c = 0; for (k = 0; k < 256; k++) { c += all[k]; if (c >= w * h * 0.01) break; }   /* 제일 진한 1% 를 검정으로 */
    var lo = Math.min(k, 200);
    for (i = 0; i < out.length; i++) { var t = (out[i] - lo) / (255 - lo); t = t < 0 ? 0 : t; out[i] = Math.round(255 * Math.pow(t, 1.4)); }   /* 1.4 — 흐린 글씨를 한 번 더 진하게 */
    return out;
  }
  function scanCanvas(cv) {
    var ctx = cv.getContext('2d'), w = cv.width, h = cv.height, d = ctx.getImageData(0, 0, w, h), p = d.data, g = new Uint8ClampedArray(w * h), i;
    for (i = 0; i < w * h; i++) g[i] = (p[i * 4] * 299 + p[i * 4 + 1] * 587 + p[i * 4 + 2] * 114) / 1000;
    var o = scanCore(g, w, h);
    for (i = 0; i < w * h; i++) { p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = o[i]; }
    ctx.putImageData(d, 0, 0);
  }
  /* 📐 판 X1025 — 한글 글자를 양식 안에 안 넣은 PDF(하나생명 · 푸본현대 · 삼성화재 …)는 글자표(CMap)가 있어야 그려집니다.
     없으면 칸 이름이 통째로 빠진 빈 표가 팩스로 나갑니다. 같은 판(3.11.174)의 것을 씁니다 — cdnjs 는 .bcmap 을 안 내줘 jsdelivr 에서 받습니다. */
  var PDF_CMAP = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/', PDF_FONTS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/';
  function readPdf(file) {
    if (typeof ensurePdfJs !== 'function') return Promise.reject(new Error('PDF 읽는 도구가 없습니다'));
    return ensurePdfJs().then(function (lib) {
      return file.arrayBuffer().then(function (buf) { return lib.getDocument({ data: buf, cMapUrl: PDF_CMAP, cMapPacked: true, standardFontDataUrl: PDF_FONTS }).promise; });
    }).then(function (doc) {
      var out = [], n = Math.min(doc.numPages, 30), chain = Promise.resolve();
      for (var p = 1; p <= n; p++) (function (p) {
        chain = chain.then(function () { return doc.getPage(p); }).then(function (pg) {
          var vp = pg.getViewport({ scale: 1.6 });
          var cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
          var job = pg.render({ canvasContext: cv.getContext('2d'), viewport: vp, intent: 'print' }).promise;   /* 4-1 — print 로 */
          return (typeof pdfWait === 'function' ? pdfWait(job, 20000, 'PDF ' + p + '쪽') : job).then(function () { out.push(shrink(cv, cv.width, cv.height)); });
        });
      })(p);
      return chain.then(function () { return out; });
    });
  }
  function guessLabel(name) {
    var n = String(name || ''), i;
    var hints = [['청구서', '보험금 청구서'], ['신분증', '신분증 사본'], ['진단', '진단서'], ['세부', '진료비 세부내역서'], ['영수', '진료비 영수증'],
                 ['입퇴원', '입·퇴원 확인서'], ['입원', '입·퇴원 확인서'], ['수술', '수술 확인서'], ['통장', '통장 사본'], ['위임', '위임장'], ['가족', '가족관계증명서']];
    for (i = 0; i < hints.length; i++) if (n.indexOf(hints[i][0]) >= 0) return hints[i][1];
    return '기타';
  }

  /* 📄 판 X1205 — 표지 「들어 있는 서류」 자리 잡기. 아래 안내 상자(H - 250) 위에서 끝나게 한 칸 → 두 칸 → 글씨 줄여 세 칸,
     그래도 넘치면 cap 번째 자리에 「외 n가지」. 그림 없이 셈만 — 점검이 바로 잽니다 */
  function docLay(n, y, H) {
    var bottom = H - 280, LAY = [[1, 52, 34], [2, 46, 30], [2, 38, 26], [3, 36, 24]], L = LAY[LAY.length - 1], per = 1, i;
    for (i = 0; i < LAY.length; i++) { L = LAY[i]; per = Math.max(1, Math.floor((bottom - y) / L[1]) + 1); if (per * L[0] >= n) break; }
    return { cols: L[0], lh: L[1], font: L[2], per: per, cap: per * L[0], last: y + (Math.min(per, n) - 1) * L[1], bottom: bottom };
  }
  /* ── 표지 — 캔버스에 그립니다(폰 글꼴로 한글이 그대로 섭니다) ── */
  function cover(co, pagesTotal, test, FS) {
    var W = 1240, H = 1754, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d'), c = cur(), me = lsGet(ME_KEY, {}), fx = test ? { no: test } : faxFor(co);
    var F = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#191F28'; g.font = '800 64px ' + F; g.fillText('보험금 청구 서류 송부', 100, 170);
    g.fillStyle = '#3182F6'; g.fillRect(100, 200, 1040, 6);
    /* 🧪 판 X960 — 시험 발송이면 맨 위에 크게 찍습니다. 받은 사람이 보험사 접수로 착각하지 않게 */
    if (test) { g.fillStyle = '#F04452'; g.fillRect(0, 0, W, 84); g.fillStyle = '#fff'; g.font = '800 42px ' + F; g.fillText('🧪 시험 발송 — 보험사로 가지 않습니다', 60, 58); }
    var y = 300;
    function row(k, v) {
      g.fillStyle = '#6B7684'; g.font = '700 34px ' + F; g.fillText(k, 100, y);
      g.fillStyle = '#191F28';
      var t = v || '________________________', fs = 40;
      g.font = '700 ' + fs + 'px ' + F;
      while (fs > 28 && g.measureText(t).width > 740) { fs -= 2; g.font = '700 ' + fs + 'px ' + F; }   /* 📄 판 X1205 — 긴 값은 글씨를 줄여 종이 안에 */
      while (t.length > 1 && g.measureText(t).width > 740) t = t.slice(0, -2) + '…';
      g.fillText(t, 400, y);
      g.strokeStyle = '#E5E8EB'; g.lineWidth = 2; g.beginPath(); g.moveTo(100, y + 28); g.lineTo(1140, y + 28); g.stroke();
      y += 92;
    }
    var d = new Date(), ymd = d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.';
    row('받는 곳', test ? '시험 발송 — 내 팩스 (' + co.name + '에는 안 감)' : co.name + ' 보험금 청구 담당');
    row('받는 팩스', fx ? fx.no : '');
    var pn = (window.OS && window.OS.profile && window.OS.profile.name) || '';
    row('보내는 사람', pn ? pn + ' (담당 설계사)' : '');
    row('연락처', me.tel || '');
    if (me.fax) row('회신 팩스', me.fax);
    row('피보험자', c ? curName(c) : '');
    row('생년월일', S.real ? pinfo().birth : '');   /* 👤 판 X999 — 주민번호 앞자리에서. 주민번호 자체는 표지에 안 적습니다 */
    row('청구 내용', S.memo || '');
    /* 📄 판 X1205 — 치료일 · 병원 · 진단명(적은 것만). 보험사 담당자가 서류를 맞춰 보는 값 · 하나도 없으면 줄을 안 씁니다 */
    var txl = [ymdOf(S.tx), S.hosp || '', S.dx || ''].filter(Boolean).join(' · ');
    if (txl) row(S.kind === 'acc' ? '사고 내용' : '치료 내용', txl);
    row('보낸 날', ymd);
    row('모두', pagesTotal + '장 (이 표지 포함)');
    y += 20;
    g.fillStyle = '#191F28'; g.font = '800 38px ' + F; g.fillText('들어 있는 서류', 100, y); y += 60;
    g.font = '500 34px ' + F;
    var cnt = {};
    var FL = FS || S.files;
    FL.forEach(function (f) { cnt[f.label] = (cnt[f.label] || 0) + f.pages; });
    var ks = Object.keys(cnt);
    if (!ks.length) { g.fillStyle = '#6B7684'; g.fillText('(서류 없음 — 표지만)', 120, y); y += 52; }
    /* 📄 판 X1205 — 서류가 많으면 아래 안내 상자에 가려 일곱 번째부터 안 읽혔습니다. 한 줄에 다 안 들어가면 두 줄(두 칸)로,
       그래도 넘치면 마지막 자리에 「외 n가지」 — 상자(H - 250) 위에서 끝냅니다 */
    var D = docLay(ks.length, y, H), cols = D.cols, lh = D.lh, per = D.per, colW = 1040 / cols - 20; g.font = '500 ' + D.font + 'px ' + F;
    var cap = D.cap, show = ks.length > cap ? ks.slice(0, cap - 1) : ks, y0 = y;
    function at(i) { return [120 + Math.floor(i / per) * (1040 / cols), y0 + (i % per) * lh]; }
    show.forEach(function (k, i) {
      var p = at(i), t = '☐  ' + k + '  ' + cnt[k] + '장'; g.fillStyle = '#333D4B';
      while (t.length > 4 && g.measureText(t).width > colW) t = t.slice(0, -2) + '…';
      g.fillText(t, p[0], p[1]);
    });
    if (show.length < ks.length) { var rest = ks.length - show.length, pr = at(cap - 1); g.fillStyle = '#333D4B'; g.fillText('외 ' + rest + '가지 (' + ks.slice(show.length).reduce(function (a, k) { return a + cnt[k]; }, 0) + '장)', pr[0], pr[1]); }
    g.fillStyle = '#FFF8E6'; g.fillRect(100, H - 250, 1040, 150);
    g.fillStyle = '#7A4B00'; g.font = '600 28px ' + F;
    g.fillText('이 팩스에는 개인 의료정보가 들어 있습니다.', 130, H - 195);
    g.fillText('잘못 받으셨다면 바로 폐기하시고 보낸 사람에게 알려 주십시오.', 130, H - 145);
    return { url: cv.toDataURL('image/jpeg', 0.9), w: W, h: H };
  }

  var _jspdf = null;
  function ensureJsPdf() {
    if (window.jspdf && window.jspdf.jsPDF) return Promise.resolve(window.jspdf.jsPDF);
    if (_jspdf) return _jspdf;
    _jspdf = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = JSPDF_SRC;
      s.onload = function () { if (window.jspdf && window.jspdf.jsPDF) res(window.jspdf.jsPDF); else { _jspdf = null; rej(new Error('PDF 만드는 도구를 못 불렀습니다')); } };
      s.onerror = function () { _jspdf = null; rej(new Error('PDF 만드는 도구를 못 불렀습니다 — 인터넷 연결을 확인하세요')); };
      document.head.appendChild(s);
    });
    return _jspdf;
  }

  /* 묶음 PDF 를 짓는 곳은 이것 하나 — 보내기 · 시험 보내기가 같이 부릅니다 (5번) */
  /* 👤 판 X999 — fx(바로 팩스 · 우리 서버를 지남)이면 앱에서 채운 청구서는 빈칸 판(faxImgs)으로.
     「이 회사에만」 넣은 서류(f.co)는 그 회사 묶음에만 들어갑니다 */
  function makePdf(co, test, fx) {
    var k = keyOf(co.name), F = S.files.filter(function (f) { return mine(f, k); });
    var pages = 1; F.forEach(function (f) { pages += f.pages; });
    return ensureJsPdf().then(function (JsPDF) {
      var doc = new JsPDF({ unit: 'mm', format: 'a4', compress: true });
      function put(img, first) {
        if (!first) doc.addPage('a4', 'p');
        var pw = 210, ph = 297, r = Math.min(pw / img.w, ph / img.h), w = img.w * r, h = img.h * r;
        doc.addImage(img.url, 'JPEG', (pw - w) / 2, (ph - h) / 2, w, h);
      }
      put(cover(co, pages, test, F), true);
      F.forEach(function (f) { ((fx && f.faxImgs) || f.imgs).forEach(function (im) { put(im, false); }); });
      return { blob: doc.output('blob'), pages: pages };
    });
  }
  function build(k) {
    var co = coByKey(k); if (!co || S.busy) return;
    S.busy = k; redraw();
    var fresh = madeStale(k);
    (fresh ? madeRepaint(k) : Promise.resolve(false)).then(function () { return makePdf(co); }).then(function (P) {
      var blob = P.blob, pages = P.pages;
      var d = new Date(), stamp = d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
      S.built[k] = { blob: blob, name: '보험금청구_' + co.name + '_' + stamp + '.pdf', pages: pages };
      S.busy = ''; redraw();
      say((fresh ? '🔄 넣은 뒤 바뀐 값이 있어 청구서를 지금 값으로 다시 그렸습니다 · ' : '') + '묶음을 만들었습니다 — ' + pages + '장', fresh ? 6000 : undefined);
    }).catch(function (e) { S.busy = ''; redraw(); say((e && e.message) || '묶음을 만들지 못했습니다', 7000); });
  }
  /* 📱 판 X1037 — 폰 팩스 앱 길(무료 · 사장님 말씀 2026-12-18 「폰 팩스 앱으로 하면 더 좋겠네」).
     공유 창을 열기 전에 받는 번호를 클립보드에 — 팩스 앱에서 붙여 넣기만 하시게.
     확인된 번호(faxFor)만 복사합니다. 2차 번호는 안 넣습니다 (1번). */
  function copyNo(no) {
    var d = String(no || '').replace(/[^0-9]/g, '');
    if (!d || !navigator.clipboard || !navigator.clipboard.writeText) return false;
    navigator.clipboard.writeText(d).catch(function () {});
    return d;
  }
  /* 📠 판 X1111 — 내 팩스 앱 시험 · 팩스 앱 설치 안내 (사장님 말씀 2026-12-21 「각자 모바일 팩스가 있을수도 있잖아 요즘 모두 무료문자인데」 → 「응 둘다 넣고 머지해」)
     「📱 폰 팩스앱으로 보내기」 는 그 폰에 깔린 팩스 앱 <b>어느 것이든</b> 씁니다(공유 창). 앱마다 그림을 줄이는 정도가 달라
     각자 <b>내 번호로 견본 한 장</b>을 보내 글씨가 읽히는지 보고 「✅ 글씨 잘 보여요」 를 누릅니다 — 그 기기에만 남습니다.
     ★ 견본은 홍길동 · 가짜 번호뿐 · 맨 위에 「🧪 시험 발송」 (3번 · 1번). ★ 우리 서버를 부르지 않습니다 (7번).
     ★ 보냈는지 · 읽히는지는 앱이 모릅니다 — 사람이 보고 누릅니다. 모르면 「시험 전」 이라고 적습니다 (1번). */
  var APP_KEY = 'apex_cls_faxapp_v1';   /* {ok:'YYYY-MM-DD'} | {bad:'YYYY-MM-DD'} — 이 기기에만 */
  var APP_IOS = 'https://apps.apple.com/kr/app/id1487591338';   /* 모바일팩스 i — SK브로드밴드 (App Store) */
  var APP_AND = 'https://play.google.com/store/search?q=%EB%AA%A8%EB%B0%94%EC%9D%BC%ED%8C%A9%EC%8A%A4&c=apps';   /* 안드로이드는 앱 주소를 확인 못 해 Play 스토어 찾기로 */
  function appSt() { var v = lsGet(APP_KEY, {}); return (v && typeof v === 'object') ? v : {}; }
  function appOk() { return !!appSt().ok; }
  function canShareFile() { try { var f = new File(['x'], 't.pdf', { type: 'application/pdf' }); return !!(navigator.canShare && navigator.canShare({ files: [f] })); } catch (e) { return false; } }
  function appSheet(no) {
    var W = 1240, H = 1754, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d'), F = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif', y = 250;
    g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#F04452'; g.fillRect(0, 0, W, 84); g.fillStyle = '#fff'; g.font = '800 42px ' + F; g.fillText('🧪 시험 발송 — 보험사로 가지 않습니다', 60, 58);
    g.fillStyle = '#191F28'; g.font = '800 56px ' + F; g.fillText('내 팩스 앱 글씨 시험 (견본)', 100, 190);
    g.font = '500 30px ' + F; g.fillStyle = '#4E5968'; g.fillText('받는 곳: 내 팩스 ' + no + '  ·  홍길동 · 번호는 모두 가짜입니다', 100, y);
    /* 청구서 양식에 적히는 글씨 크기 그대로(쪽 폭의 1.8% × 1 · 0.85 · 0.62) — 가장 작은 줄까지 읽혀야 합니다 */
    [[1, '보통'], [.85, '조금 작게'], [.62, '가장 작게']].forEach(function (r) {
      y += 110; g.fillStyle = '#8B95A1'; g.font = '500 26px ' + F; g.fillText(r[1] + ' (청구서 칸 글씨 크기)', 100, y);
      g.fillStyle = '#111'; g.font = '600 ' + Math.round(W * 0.018 * r[0]) + 'px ' + F;
      g.fillText('주민번호 900101-1234567   계좌 123456-01-234567', 100, y + 44);
      g.fillText('2026. 12. 10.   홍길동정형외과   손목 골절', 100, y + 44 + Math.round(W * 0.018 * r[0]) + 14);
    });
    g.strokeStyle = '#191F28'; g.lineWidth = 2; g.strokeRect(100, y + 140, W - 200, 230);
    g.fillStyle = '#191F28'; g.font = '700 32px ' + F;
    ['받은 팩스에서 「가장 작게」 줄의 숫자까지 또렷이 읽히면', 'APEX 청구 화면에서 「✅ 글씨 잘 보여요」 를 눌러 주세요.', '뭉개지면 「❌ 흐려요」 — 다른 팩스 앱으로 다시 시험해 보세요.'].forEach(function (t, i) { g.fillText(t, 130, y + 200 + i * 56); });
    return cv.toDataURL('image/jpeg', 0.92);
  }
  function blobSave(blob, name) {
    var u = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = u; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000);
  }
  function appTest() {
    var no = testNo() || testSet();
    if (!no) return;
    ensureJsPdf().then(function (JsPDF) {
      var doc = new JsPDF({ unit: 'mm', format: 'a4', compress: true });
      doc.addImage(appSheet(no), 'JPEG', 0, 0, 210, 297);
      var blob = doc.output('blob'), name = '팩스앱_시험_견본.pdf', f = null;
      if (copyNo(no)) say('📋 내 팩스 번호 ' + no + ' 를 복사했어요 — 팩스 앱 받는 번호 칸에 붙여 넣으세요', 7000);
      try { f = new File([blob], name, { type: 'application/pdf' }); } catch (e) { f = null; }
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
        navigator.share({ files: [f], title: '팩스 앱 시험' }).then(function () { S.appAsk = 1; redraw(); })
          .catch(function (e) { if (!e || e.name !== 'AbortError') { blobSave(blob, name); S.appAsk = 1; redraw(); } });
      } else { blobSave(blob, name); S.appAsk = 1; redraw(); say('이 기기는 팩스 앱으로 바로 넘기지 못해 시험 장을 내려받았습니다', 6000); }
    }).catch(function (e) { say((e && e.message) || '시험 장을 만들지 못했습니다', 6000); });
  }
  function appMark(ok) {
    lsSet(APP_KEY, ok ? { ok: dayKey() } : { bad: dayKey() }); S.appAsk = 0; redraw();
    say(ok ? '✅ 이 폰의 팩스 앱으로 보내도 됩니다' : '다른 팩스 앱으로 다시 시험해 보세요', 5000);
  }
  function appHtml() {
    var st = appSt();
    if (st.ok && !S.appAsk) return '<div class="cls-s">📠 내 팩스 앱 시험 ✓ (' + esc(st.ok) + ' · 이 폰) <button type="button" class="cls-btn g" onclick="clsAppTest()">🧪 다시 시험</button></div>';
    var h = '<div class="cls-note" style="border-color:#2563eb;background:#eff6ff"><b>📠 내 폰 팩스 앱 — 처음 한 번 시험해 보세요</b><br>' +
      '「📱 폰 팩스앱으로 보내기」 는 이 폰에 깔린 팩스 앱(모바일팩스 · 하나팩스 · 엔팩스 …) <b>어느 것이든</b> 씁니다. 앱마다 그림을 줄이는 정도가 달라, ' +
      '<b>내 번호로 견본 한 장</b>을 보내 청구서 글씨가 읽히는지 먼저 보세요. 견본은 홍길동 · 가짜 번호이고 보험사로 가지 않습니다.' +
      '<div class="cls-acts"><button type="button" class="cls-btn" onclick="clsAppTest()">🧪 내 팩스 앱 시험</button>' +
      (testNo() ? '<button type="button" class="cls-btn g" onclick="clsTestSet()">내 번호 ' + esc(testNo()) + ' 고치기</button>' : '') + '</div>';
    if (S.appAsk) h += '<div class="cls-s" style="margin-top:6px"><b>받은 팩스에서 「가장 작게」 줄 숫자까지 또렷한가요?</b></div>' +
      '<div class="cls-acts"><button type="button" class="cls-btn" onclick="clsAppMark(1)">✅ 글씨 잘 보여요</button><button type="button" class="cls-btn g" onclick="clsAppMark(0)">❌ 흐려요</button></div>';
    if (st.bad) h += '<div class="cls-s">⚠ ' + esc(st.bad) + ' 시험에서 흐렸습니다 — 다른 팩스 앱으로 다시 시험하시거나, 「⬇ 내려받기」 로 PC 팩스를 쓰세요.</div>';
    if (!canShareFile()) h += '<div class="cls-s">⚠ 이 브라우저는 팩스 앱으로 바로 넘기지 못합니다(시험 장은 내려받아집니다) — 폰의 사파리 · 크롬에서 열어 주세요.</div>';
    h += '<div class="cls-s" style="margin-top:6px">팩스 앱이 없으면 — 아이폰: <a href="' + APP_IOS + '" target="_blank" rel="noopener">「모바일팩스 i」 App Store ↗</a> · ' +
      '안드로이드: <a href="' + APP_AND + '" target="_blank" rel="noopener">Play 스토어에서 「모바일팩스」 찾기 ↗</a>. ' +
      '무료 앱이고 받는 번호(050…)를 줍니다. 문자(MMS)로 나가 <b>1장에 문자 1건</b> — 요금제 무료 문자 안에서는 무료입니다. 깔고 번호를 받은 뒤 위 시험을 누르세요.</div></div>';
    return h;
  }
  /* 📂 판 X1163 — 양식 한꺼번에 넣기. 폴더의 청구서 PDF 를 한 번에 골라 넣으면 <b>파일 지문(SHA-256)</b> 으로 어느 회사 양식인지 알아서
     그 회사 서랍에 넣고 맞춰 둔 칸 자리를 얹습니다. 이름으로 판정하지 않습니다(5-1) · 지문을 먼저 재고 맞는 것만 그림으로 읽습니다.
     서버로 안 갑니다 — 이 기기 안 서랍(indexedDB)에만 (9번) */
  function bulkCos() { var P = presets(), o = {}, h; for (h in P) if (P.hasOwnProperty(h)) o[keyOf(P[h].co)] = P[h].co; return o; }
  function bulkKeys() {
    if (S.fkeys !== undefined) return;
    S.fkeys = null;
    idbDo('readonly', function (st) { return st.getAllKeys ? st.getAllKeys() : null; }).then(function (ks) { S.fkeys = ks || []; redraw(); }, function () { S.fkeys = []; });
  }
  function bulkHtml() {
    bulkKeys();
    var C = bulkCos(), all = Object.keys(C), have = (S.fkeys || []).filter(function (k) { return C[k]; }), miss = all.filter(function (k) { return have.indexOf(k) < 0; });
    var r = S.bulk, h = '<div class="cls-note" style="margin-top:8px"><b>📂 청구서 양식 한꺼번에 넣기</b><br>' +
      '받아 두신 청구서 PDF 를 <b>여러 개 한 번에</b> 고르세요. 파일 이름이 달라도 <b>파일 지문</b>으로 어느 회사 양식인지 알아서 그 회사에 넣고 칸 자리를 얹습니다. ' +
      '<b>이 기기 안에만</b> 둡니다 — 서버로 안 가서, 쓰시는 기기마다 한 번씩 넣으셔야 합니다.' +
      (S.fkeys ? '<div class="cls-s" style="margin-top:4px">이 기기: 칸 자리를 맞춰 둔 <b>' + all.length + '곳</b> 중 <b>' + have.length + '곳</b> 넣음' + (miss.length ? '' : ' ✓') + '</div>' : '') +
      '<div class="cls-acts"><label class="cls-btn' + (S.bulkBusy ? ' g' : '') + '" style="display:inline-flex;align-items:center">' + (S.bulkBusy ? '⏳ ' + esc(S.bulkBusy) : '📂 양식 여러 개 고르기') +
      '<input type="file" accept="application/pdf" multiple style="display:none"' + (S.bulkBusy ? ' disabled' : '') + ' onchange="clsBulk(this)"></label></div>';
    if (S.fkeys && miss.length) h += '<details class="cls-s"><summary>아직 이 기기에 안 넣은 곳 ' + miss.length + '곳</summary>' + miss.map(function (k) { return esc(C[k]); }).join(' · ') + '</details>';
    if (r) {
      h += '<div class="cls-s" style="margin-top:6px"><b>방금 넣은 결과</b> — 고른 파일 ' + r.n + '개</div>';
      if (r.ok.length) h += '<div class="cls-s">✅ 넣음 ' + r.ok.length + '곳: ' + r.ok.map(esc).join(' · ') + '</div>';
      if (r.same.length) h += '<div class="cls-s">↩ 이미 이 기기에 있던 같은 양식 ' + r.same.length + '곳: ' + r.same.map(esc).join(' · ') + '</div>';
      if (r.dup.length) h += '<details class="cls-s"><summary>↩ 고른 것 안에서 똑같은 파일 ' + r.dup.length + '개 — 한 번만 넣음</summary>' + r.dup.map(esc).join(' · ') + '</details>';
      if (r.alt.length) h += '<div class="cls-s">↩ 같은 회사의 다른 판이 하나 더 있어 앞의 것을 둔 곳: ' + r.alt.map(esc).join(' · ') + ' — 다른 판을 쓰시려면 그 회사 카드에서 넣어 주세요</div>';
      if (r.hand.length) h += '<div class="cls-s">✋ 손으로 놓은 칸 자리가 있어 바꾸지 않은 곳: ' + r.hand.map(esc).join(' · ') + ' — 바꾸시려면 그 회사 카드에서 양식을 다시 넣어 주세요</div>';
      if (r.unk.length) h += '<div class="cls-s">❔ 칸 자리를 맞춰 둔 판이 아닌 파일 ' + r.unk.length + '개 — ' + r.unk.map(esc).join(' · ') + '<br>회사가 양식을 바꿨거나 다른 서류입니다. 그 회사 카드의 「📝 양식 채우기」 에서 넣으면 칸 자리를 손으로 놓을 수 있습니다.</div>';
      if (r.bad.length) h += '<div class="cls-s">⚠ 못 읽은 파일 ' + r.bad.length + '개 — ' + r.bad.map(esc).join(' · ') + '</div>';
    }
    return h + '</div>';
  }
  function bulkLoad(inp) {
    var fs = Array.prototype.slice.call((inp && inp.files) || []); if (!fs.length || S.bulkBusy) return;
    var P = presets(), r = { n: fs.length, ok: [], same: [], dup: [], alt: [], hand: [], unk: [], bad: [] }, seen = {}, seenH = {}, chain = Promise.resolve();
    fs.forEach(function (f, i) {
      chain = chain.then(function () {
        var nm = String(f.name || '').slice(0, 60);
        S.bulkBusy = (i + 1) + ' / ' + fs.length + ' 읽는 중'; redraw();
        return (f.arrayBuffer ? f.arrayBuffer().then(sha256, function () { return ''; }) : Promise.resolve('')).then(function (hash) {
          var p = hash && P[hash];
          if (!p) { r.unk.push(nm); return; }
          var k = keyOf(p.co);
          if (seenH[hash]) { r.dup.push(nm + ' = ' + seenH[hash]); return; }   /* 한 묶음 안의 똑같은 파일 — 무엇과 겹쳤는지 말함 (5-1) */
          seenH[hash] = nm;
          if (seen[k]) { r.alt.push(p.co + ' (' + nm + ')'); return; }   /* 같은 회사의 다른 판이 또 — 앞의 것을 둠 */
          seen[k] = 1;
          return formGet(k).then(function (old) {
            if (old && old.sha === hash && tplGet(k).pre === hash.slice(0, 12)) { r.same.push(p.co); return; }   /* 같은 파일을 또 안 읽음 */
            var t = tplGet(k);
            if (t.f.length && !t.pre) { r.hand.push(p.co); return; }   /* 손으로 놓은 자리는 묻지 않고 덮지 않음 */
            return readPdf(f).then(function (pages) {
              pages = (pages || []).slice(0, 6).map(function (x) { return x && x.url ? x.url : x; });
              if (!pages.length) throw new Error('쪽 없음');
              var v = { name: nm, pages: pages, at: new Date().toISOString(), sha: hash };
              return idbDo('readwrite', function (st) { return st.put(v, k); }).then(function () {
                S.forms[k] = v; tplSet(k, { f: presetF(p), pre: hash.slice(0, 12), at: p.at }); r.ok.push(p.co);
                if (S.fkeys && S.fkeys.indexOf(k) < 0) S.fkeys.push(k);
              });
            });
          });
        }).catch(function () { r.bad.push(nm); });
      });
    });
    chain.then(function () {
      S.bulkBusy = ''; S.bulk = r; try { inp.value = ''; } catch (e) { }
      say('📂 양식 ' + r.ok.length + '곳을 넣었습니다' + (r.unk.length ? ' · 맞춰 둔 판이 아닌 파일 ' + r.unk.length + '개' : ''), 6000);
      redraw();
    });
  }
  /* 📱 판 X1191 — 「넘긴 청구」. 폰에서 팩스 앱으로 넘어갔다 돌아오면 브라우저가 이 화면을 <b>새로 불러오는</b> 일이 있습니다.
     그러면 묶음 · 「✅ 팩스로 보냈어요」 단추가 사라져 청구 이력이 안 남았습니다. 넘기기 직전에 무엇을 넘겼는지만 이 기기에 적어 두고
     (고객 번호 · 회사 · 치료일 · 진단명 · 서류 종류 — 이름 · 주민번호 · 서류 그림은 안 적음), 돌아왔을 때 그 단추를 다시 세웁니다.
     기기 나눔(apex-kv-sync)으로 안 갑니다 — 그 폰에서 넘긴 것이므로. 하루가 지나면 버립니다 */
  var HAND_KEY = 'apex_cls_hand_v1';
  function handSave(k) {
    var b = S.built[k];
    lsSet(HAND_KEY, { at: new Date().toISOString(), cid: S.cid || '', co: k, tx: S.tx || '', dx: S.dx || '', clm: S.clmId || '', pages: b ? b.pages : null,
      docs: S.files.filter(function (f) { return !f.co || f.co === k; }).map(function (f) { return f.label; }) });
  }
  function handGet() {
    var h = lsGet(HAND_KEY, null);
    if (!h || !h.co || !h.cid || !h.at) return null;
    if (Date.now() - new Date(h.at).getTime() > 864e5) { handClear(); return null; }
    return h;
  }
  function handClear() { try { localStorage.removeItem(HAND_KEY); } catch (e) { } }
  function handHtml() {
    var h = handGet(); if (!h) return '';
    var b = S.built[h.co]; if (b && b.shared && h.cid === S.cid) return '';   /* 화면이 살아 있으면 회사 카드의 파란 쪽지가 맡습니다 */
    var co = coByKey(h.co), nm = co ? co.name : h.co, d = new Date(h.at), when = (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2);
    var same = h.cid === S.cid && !!cur();
    return '<div class="cls-note" style="border-color:#2563eb;background:#eff6ff;margin-bottom:10px">📱 <b>' + esc(nm) + '</b> 로 팩스 앱에 넘긴 청구가 있습니다 <span class="cls-s">(' + esc(when) + (h.pages ? ' · ' + h.pages + '장' : '') + ')</span><br>' +
      (same ? '팩스 앱에서 보내셨으면 <b>「✅ 보냈어요」</b> 를 눌러 주세요 — 그래야 이 분 청구 이력에 「접수」 로 남습니다.' +
        '<div class="cls-acts"><button type="button" class="cls-btn" onclick="clsHandDone()">✅ 보냈어요</button><button type="button" class="cls-btn g" onclick="clsHandDrop()">안 보냈어요 — 지우기</button></div>'
        : '그 고객 창을 열고 이 화면으로 오시면 여기서 「✅ 보냈어요」 로 남길 수 있습니다.<div class="cls-acts"><button type="button" class="cls-btn g" onclick="clsHandDrop()">지우기</button></div>') + '</div>';
  }
  function handDone() {
    var h = handGet(); if (!h || h.cid !== S.cid) return;
    if (!S.tx) S.tx = h.tx; if (!S.dx) S.dx = h.dx; if (!S.clmId && h.clm) S.clmId = h.clm;   /* 새로 불러와 비었으면 넘길 때 값으로 */
    say('보낸 기록에 남겼습니다');
    afterSend(h.co, 'fax', { docs: h.docs || [], pages: h.pages, back: 1 });
  }
  function share(k) {
    var b = S.built[k]; if (!b) return;
    var co = coByKey(k), fx = co ? faxFor(co) : null, cp = fx ? copyNo(fx.no) : false;
    if (cp) say('📋 팩스 번호 ' + fx.no + ' 를 복사했어요 — 팩스 앱 받는 번호 칸에 붙여 넣으세요', 7000);
    var f = null;
    try { f = new File([b.blob], b.name, { type: 'application/pdf' }); } catch (e) { f = null; }
    if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
      handSave(k);
      navigator.share({ files: [f], title: b.name }).then(function () { b.shared = 1; redraw(); })
        .catch(function (e) { handClear(); if (!e || e.name !== 'AbortError') save(k); });   /* 넘기다 그만두었으면 「넘긴 청구」 도 지움 */
    } else {
      say('이 기기는 바로 보내기를 못 합니다 — 내려받아 팩스 · 메일로 보내 주세요', 6000);
      save(k);
    }
  }
  function save(k) {
    var b = S.built[k]; if (!b) return;
    var u = URL.createObjectURL(b.blob), a = document.createElement('a');
    a.href = u; a.download = b.name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000);
  }

  /* ── 📠 바로 팩스 — 미리보기(dryRun) → 한 번 더 확인 → 보냄. 누를 때만 서버를 부릅니다 (7번) ── */
  function token() { try { return (window.OS && OS.session && OS.session.access_token) || ''; } catch (e) { return ''; } }
  function b64(blob) {
    return new Promise(function (res, rej) {
      var fr = new FileReader();
      fr.onload = function () { res(String(fr.result).replace(/^data:[^,]*,/, '')); };
      fr.onerror = function () { rej(new Error('묶음을 읽지 못했습니다')); };
      fr.readAsDataURL(blob);
    });
  }
  function call(body) {
    return fetch(FAX_API, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, message: '서버 답을 읽지 못했습니다 (' + r.status + ')' }; }); });
  }
  /* 바로 팩스에서 무엇이 빈칸이고 무엇이 그대로 가나 — 숨기지 않고 말합니다 (1번) */
  function faxWarn(k) {
    var t = '앱에서 채운 청구서의 ' + FX_BLANK.filter(function (k) { return !/^rrn[0-9a-z]$/.test(k); }).map(fName).join(' · ') + ' 칸은 빈칸으로 나갑니다(주민번호는 앞 · 뒷자리 칸까지).\n', seen = [];
    S.files.forEach(function (f) { if (mine(f, k) && !f.made && /신분증|통장|청구서/.test(f.label) && seen.indexOf(f.label) < 0) seen.push(f.label); });
    if (seen.length) t += '⚠ 찍어 넣은 ' + seen.join(' · ') + '에 적힌 번호는 그대로 나갑니다(우리 서버를 지납니다). 싫으시면 「📱 폰 팩스앱으로 보내기」 로 폰 팩스 앱 · 메일로 보내 주세요.\n';
    return t;
  }
  function fax(k) {
    var co = coByKey(k), b = S.built[k], fx = co && faxFor(co);
    if (!co || !b || !fx || S.busy) return;
    if (!token()) { say('로그인이 필요합니다'); return; }
    var pdf = '';
    S.busy = 'fax:' + k; b.fax = ''; redraw();
    function end(msg) { S.busy = ''; if (msg != null) b.fax = msg; redraw(); }
    makePdf(co, '', true).then(function (P) { return b64(P.blob); }).then(function (x) { pdf = x; return call({ to: fx.no, pdf: pdf, co: co.name }); }).then(function (pre) {
      if (!pre || !pre.ok) {
        if (pre && pre.off) { end('📠 팩스 바로 보내기가 아직 안 켜졌습니다 — 필요한 것: ' + (pre.need || []).join(' · ') + '. 지금은 「📱 폰 팩스앱으로 보내기」 로 팩스 앱에 넘겨 주세요.'); return null; }
        end('📠 보내지 못했습니다 — ' + ((pre && pre.message) || '서버에 닿지 못했습니다') + (pre && pre.detail ? ' (' + pre.detail + ')' : '')); return null;
      }
      var ok = window.confirm(co.name + ' 팩스 ' + fx.no + ' 로 ' + (pre.pages || b.pages) + '장을 지금 보냅니다.\n' +
        (S.real ? '표지에 고객 실명이 들어 있습니다.\n' : '표지의 고객 이름은 가려져 있습니다.\n') + faxWarn(k) +
        '서류는 우리 서버를 지나기만 하고 남지 않습니다. 보낼까요?');
      if (!ok) { end(null); return null; }
      return call({ to: fx.no, pdf: pdf, co: co.name, dryRun: false });
    }).then(function (r) {
      if (r === null || r === undefined) return;
      if (!r.ok) { end('📠 보내지 못했습니다 — ' + (r.message || '') + (r.detail ? ' (' + r.detail + ')' : '')); return; }
      afterSend(k, 'fax', { pages: r.pages || b.pages, via: 'app', mid: r.messageId || '', gid: r.groupId || '' });
      end('📠 ' + fx.no + ' 로 보냈습니다(접수 번호 ' + (r.messageId || r.groupId || '—') + '). 닿았는지는 아래 보낸 기록의 「📠 도착 확인」 을 눌러 보세요 — 보험사가 받아 처리했는지는 보험사에 한 번 물어 주세요.');
      say('팩스를 보냈습니다');
    }).catch(function (e) { end('📠 보내지 못했습니다 — ' + ((e && e.message) || '서버에 닿지 못했습니다')); });
  }

  function faxCheck(i) {
    var L = lsGet(LOG_KEY, []), x = L[i];
    if (!x || S.busy || !(x.mid || x.gid)) return;
    if (!token()) { say('로그인이 필요합니다'); return; }
    S.busy = 'st:' + i; redraw();
    function put(st) {
      var L2 = lsGet(LOG_KEY, []);
      if (L2[i] && L2[i].at === x.at) { st.ask = new Date().toISOString(); L2[i].st = st; lsSet(LOG_KEY, L2); }
      S.busy = ''; redraw();
    }
    call({ ask: 'status', messageId: x.mid || '', groupId: x.gid || '' }).then(function (r) {
      if (!r || !r.ok) { put({ err: '묻지 못했습니다 — ' + ((r && r.message) || '서버에 닿지 못했습니다') + (r && r.detail ? ' (' + r.detail + ')' : '') }); return; }
      put({ found: r.found !== false, status: r.status || '', statusCode: r.statusCode || '', reason: r.reason || '' });
    }).catch(function (e) { put({ err: '묻지 못했습니다 — ' + ((e && e.message) || '서버에 닿지 못했습니다') }); });
  }

  /* 🧪 판 X960 — 내 팩스로 시험 보내기 (사장님 말씀 2026-12-16 「응 시험보내기 단추만들고 머지해」)
     보험사 번호를 건드리지 않고, <b>내 팩스 번호</b>로 같은 묶음을 보내 봅니다.
     ★ 표지 맨 위에 「🧪 시험 발송 — 보험사로 가지 않습니다」 를 찍고, 받는 곳 · 받는 팩스도 내 번호로 적습니다.
     ★ 보낸 기록(apex_cls_log_v1) · 청구 이력(claims)에 <b>안 남깁니다</b> — 청구가 아니므로 챙김 알림 · 월별 현황에 안 섭니다.
     ★ 보내기와 같은 길(미리보기 → 한 번 더 묻기 → 보냄 · 관리자 · 대표만 · 서버 함수 그대로)을 탑니다. */
  var TEST_KEY = 'apex_cls_testfax_v1';
  function testNo() { var v = String(lsGet(TEST_KEY, '') || ''); return v.replace(/[^0-9]/g, '').length >= 8 ? v : ''; }
  function testSet() {
    var v = window.prompt('시험으로 받을 <내 팩스 번호>를 적어 주세요 (보험사 번호가 아니라 본인이 받을 수 있는 번호).', testNo() || '');
    if (v == null) return '';
    v = String(v).trim();
    var n = v.replace(/[^0-9]/g, '');
    if (n.length < 8 || n.length > 12) { say('팩스 번호가 올바르지 않습니다 — 숫자 8~12자리'); return ''; }
    lsSet(TEST_KEY, v); redraw(); return v;
  }
  function testFax(k) {
    var co = coByKey(k), b = S.built[k];
    if (!co || !b || S.busy) return;
    var no = testNo() || testSet();
    if (!no) return;
    if (!token()) { say('로그인이 필요합니다'); return; }
    var pdf = '';
    S.busy = 'test:' + k; b.test = null; redraw();
    function end(t) { S.busy = ''; if (t) b.test = t; redraw(); }
    makePdf(co, no, true).then(function (P) { return b64(P.blob); }).then(function (x) { pdf = x; return call({ to: no, pdf: pdf, co: co.name + ' · 시험' }); }).then(function (pre) {
      if (!pre || !pre.ok) {
        if (pre && pre.off) { end({ msg: '🧪 팩스 바로 보내기가 아직 안 켜졌습니다 — 필요한 것: ' + (pre.need || []).join(' · ') }); return null; }
        end({ msg: '🧪 보내지 못했습니다 — ' + ((pre && pre.message) || '서버에 닿지 못했습니다') + (pre && pre.detail ? ' (' + pre.detail + ')' : '') }); return null;
      }
      var ok = window.confirm('🧪 시험 발송입니다 — 보험사(' + co.name + ')가 아니라 내 팩스 ' + no + ' 로 ' + (pre.pages || b.pages) + '장을 보냅니다.\n' +
        '표지 맨 위에 「시험 발송 — 보험사로 가지 않습니다」 가 찍힙니다. 솔라피 팩스 요금이 듭니다. 보낼까요?');
      if (!ok) { end(null); return null; }
      return call({ to: no, pdf: pdf, co: co.name + ' · 시험', dryRun: false });
    }).then(function (r) {
      if (r === null || r === undefined) return;
      if (!r.ok) { end({ msg: '🧪 보내지 못했습니다 — ' + (r.message || '') + (r.detail ? ' (' + r.detail + ')' : '') }); return; }
      end({ msg: '🧪 ' + no + ' 로 시험 발송했습니다(접수 번호 ' + (r.messageId || r.groupId || '—') + '). 팩스가 왔는지 보시고, 아래 「도착 확인」 으로 솔라피 답도 보세요.', mid: r.messageId || '', gid: r.groupId || '' });
      say('시험 팩스를 보냈습니다');
    }).catch(function (e) { end({ msg: '🧪 보내지 못했습니다 — ' + ((e && e.message) || '서버에 닿지 못했습니다') }); });
  }
  function testSt(k) {
    var b = S.built[k]; if (!b || !b.test || (!b.test.mid && !b.test.gid) || S.busy) return;
    S.busy = 'tst:' + k; redraw();
    call({ ask: 'status', messageId: b.test.mid || '', groupId: b.test.gid || '' }).then(function (r) {
      b.test.st = (!r || !r.ok) ? '묻지 못했습니다 — ' + ((r && r.message) || '서버에 닿지 못했습니다') :
        (r.found === false ? '솔라피에서 아직 못 찾았습니다' : '솔라피 답: ' + [r.status, r.statusCode, r.reason].filter(Boolean).join(' · '));
      S.busy = ''; redraw();
    }).catch(function (e) { b.test.st = '묻지 못했습니다 — ' + ((e && e.message) || ''); S.busy = ''; redraw(); });
  }

  /* 🧾 판 X907 — 고객 창 「🧾 청구」 에 <b>이 분께 보낸 것</b>을 세웁니다.
     보낸 기록은 한 곳(apex_cls_log_v1)뿐이고, 여기서 읽어 그리기만 합니다 — 다시 적지 않습니다 (5번).
     서버를 안 부릅니다 — 「📠 도착 확인」 은 누를 때만 (7번). */
  function sentHtml(cid) {
    if (!cid) return '';
    var L = lsGet(LOG_KEY, []), idx = [];
    L.forEach(function (x, i) { if (x.cid === cid) idx.push(i); });
    if (!idx.length) return '';
    css();
    idx = idx.slice(-5).reverse();
    return '<div class="cls-sent"><div class="cls-s"><b>📮 이 분께 보낸 것</b> — 본인 기기에만 남는 기록입니다 · 최근 ' + idx.length + '건</div>' +
      idx.map(function (i) {
        var x = L[i], co = coByKey(x.co);
        return '<div class="cls-log"><span>' + esc(String(x.at).slice(0, 10)) + '</span><b>' + esc(co ? co.name : x.co) + '</b>' +
          '<span class="cls-s">' + esc((CH[x.ch] || {}).t || x.ch) + (x.via === 'app' ? '(앱에서 바로)' : '') + (x.pages ? ' · ' + x.pages + '장' : '') + '</span>' + stHtml(x, i) + '</div>';
      }).join('') + '<div class="cls-s">보냈다고 지급이 정해지지는 않습니다 — 지급 여부 · 금액은 보험사 심사 결과에 따릅니다.</div></div>';
  }
  function toClaim(cid, look) {
    if (!cid || typeof cusGo !== 'function') return;
    cusGo({ cli: cid, tab: 'cov' });
    /* 적는 칸은 서버 규칙이 섰을 때만 엽니다 — 안 섰으면 그 까닭이 고객 창에 섭니다 (clmReady 한 곳 · 5번) */
    setTimeout(function () {
      /* 🗂 판 X947 — 전체 청구 한 판에서 누르면 보기만 합니다(새 적기 칸을 열지 않음) */
      if (!look && typeof clmReady === 'function' && clmReady() === 'ok' && typeof clmOpen === 'function') clmOpen('');
      var h = document.getElementById('clmHost'); if (h && h.scrollIntoView) h.scrollIntoView({ block: 'start' });
    }, 300);
  }

  /* 📮 판 X910 — 청구 챙김 알림 (사장님 말씀 2026-12-14 「응 그거부터해」 · 고른 것 A).
     보낸 지 DUE_DAYS 일이 지났는데 「✓ 결과 확인함」 을 안 누른 것을 자비스 「🛰 챙기는 중」 에 세웁니다.
     ★ 세는 자는 <b>이것 하나</b>입니다(dueList) — 홈 카드의 수와 시트의 줄이 같은 자를 부릅니다 (5번).
     ★ 보낸 기록 한 곳(apex_cls_log_v1)만 읽습니다 — 서버 0번 (7번).
     ★ 같은 분 · 같은 회사로 여러 번 보냈으면 <b>마지막 것 하나</b>만 셉니다 — 보완으로 다시 보낸 것이 두 줄로 서지 않게.
     ⚠ DUE_DAYS 는 <b>이 앱이 정한 알림 날짜</b>입니다 — 보험사 처리 기한이 아닙니다. 화면에도 그렇게 적습니다 (2번 · 1번). */
  var DUE_DAYS = 7, LATER_DAYS = 3;
  /* ⏳ 판 X957 — 오래 멈춘 청구 (사장님 말씀 2026-12-16 「오래 멈춘 청구 오늘화면에 띄우고 머지해」)
     청구 기록(claims)에 「보완 필요」 · 「재심 청구」 로 적힌 채 STALE_DAYS 일 넘게 안 바뀐 것도 같은 「확인할 청구」 에 섭니다.
     ★ 여태 이 칸은 <b>이 기기에서 보낸 기록</b>만 셌습니다 — 서버에 「보완 필요」 로 적은 건은 놓쳤습니다.
     ★ 서버는 <b>하루에 한 번</b>만 읽습니다(날짜 도장 · STALE_KEY). 실패해도 그날은 다시 안 부릅니다 —
       홈을 그릴 때마다 부르지 않게 (7번). 화면이 뒤에 가 있거나 서버 규칙이 옛 것이면 안 읽고 도장도 안 찍습니다.
     ★ 받는 칸은 번호 · 고객 번호 · 상태 · 고친 때 넷 — 진단명 · 금액 · 이름은 안 받습니다(이 칸은 기기끼리 이어지는 apex_ 열쇠 · 3번).
     ⚠ STALE_DAYS 는 <b>이 앱이 정한 알림 날짜</b>입니다 — 보험사 기한이 아닙니다 (1번). */
  var STALE_KEY = 'apex_cls_stale_v1', STALE_ST = ['supplement', 'reappeal'], STALE_DAYS = 7, STB = { busy: false };
  /* 📞 판 X965 — 청구 후 안부. 같은 하루 한 번 읽기(staleWake)에서 끝난 청구도 같이 받습니다 — 서버를 더 안 부릅니다 (7번).
     접수(intake)도 받는 까닭: 아직 진행 중인 청구가 있는 분께는 안부를 안 세우려고 */
  var CARE_ST = ['paid', 'reduced', 'denied', 'closed'], READ_ST = STALE_ST.concat(['intake'], CARE_ST);
  function dayKey(t) { var d = new Date(t == null ? Date.now() : t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function staleWake() {
    var o = lsGet(STALE_KEY, {}) || {}, today = dayKey();
    if (STB.busy || o.day === today) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    if (typeof clmReady !== 'function' || clmReady() !== 'ok') return;
    var sb = (typeof osClient === 'function') ? osClient() : null;
    if (!sb) return;
    STB.busy = true;
    var done = function (rows, err) {
      STB.busy = false;
      var o2 = lsGet(STALE_KEY, {}) || {};
      o2.day = today; o2.err = err || '';
      if (rows) o2.rows = rows.map(function (x) { return { id: x.id, cid: x.client_id, st: x.status, at: x.updated_at, done: x.done || '' }; });
      lsSet(STALE_KEY, o2);
      if (rows && rows.length && document.getElementById('hv2') && typeof HOME_V2 !== 'undefined' && HOME_V2.paint) HOME_V2.paint();
    };
    sb.from('claims').select('id,client_id,status,updated_at,done:docs_json->>done_at').in('status', READ_ST).limit(500)
      .then(function (r) { if (r && r.error) done(null, String(r.error.message || '').slice(0, 80)); else done((r && r.data) || []); },
            function (e) { done(null, (e && e.message) || '네트워크 오류'); });
  }
  function staleList() {
    var o = lsGet(STALE_KEY, {}) || {}, now = Date.now(), hide = o.hide || {}, later = o.later || {}, out = [];
    (o.rows || []).forEach(function (x) {
      if (!x || !x.id || STALE_ST.indexOf(x.st) < 0) return;
      var t = Date.parse(x.at); if (isNaN(t)) return;
      var d = Math.floor((now - t) / 864e5);
      if (d < STALE_DAYS) return;
      if (hide[x.id] && hide[x.id] === x.at) return;      /* 그 뒤로 고쳐졌으면 다시 섭니다 */
      if (later[x.id] && Date.parse(later[x.id]) > now) return;
      out.push({ srv: 1, id: x.id, cid: x.cid, stc: x.st, at: x.at, d: d });
    });
    return out;
  }
  /* 📞 판 X965 — 청구 후 안부 (사장님 말씀 2026-12-16 「보험금청구 기록이, 내 고객 정보안에 남아서, 이걸 읽어내서 3개월뒤 보험추천부터 안부 연락까지」).
     고객 창 「🧾 청구」 에 지급 · 감액 · 부지급 · 종결로 적은 청구가 <b>석 달(90일)</b> 지나면 오늘 화면에 「📞 청구 후 안부」 로 섭니다.
     ★ 날짜는 <b>청구 기록을 마지막으로 고친 날</b>부터 셉니다 — 결과가 나온 날을 따로 적는 칸이 없어서입니다. 화면에 그렇게 적습니다 (1번).
     ★ 한 분에 한 줄 — 그분의 가장 최근 청구로. 그 뒤에 새 청구가 진행 중(접수 · 보완 · 재심)이면 안 세웁니다.
     ★ 150일이 넘도록 못 챙긴 것은 내려놓습니다(언제까지나 쌓이지 않게).
     ★ 안부 글에는 이름 · 병명 · 금액이 없습니다 — 「고객님」 (밖으로 나가는 글 · 3번).
     ★ 「보험 추천」 은 앱이 상품을 고르지 않습니다 — <b>보장 점검을 같이 해 볼지 묻는 말</b>까지만 하고, 고객 창 「보장」 칸으로 갑니다.
       가입 · 보험료는 「심사 결과에 따릅니다」 를 글에 적습니다 (2번). */
  var CARE_DAYS = 90, CARE_TILL = 150, CARE_LATER = 14, CARE_OPEN = ['intake', 'supplement', 'reappeal'];
  function careList() {
    var o = lsGet(STALE_KEY, {}) || {}, now = Date.now(), hide = o.chide || {}, later = o.clater || {}, last = {}, open = {}, out = [];
    (o.rows || []).forEach(function (x) {
      if (!x || !x.id || !x.cid) return;
      var t = Date.parse(x.at); if (isNaN(t)) return;
      if (CARE_OPEN.indexOf(x.st) >= 0) { open[x.cid] = Math.max(open[x.cid] || 0, t); return; }
      if (CARE_ST.indexOf(x.st) < 0) return;
      if (!last[x.cid] || careT(last[x.cid]) < careT(x)) last[x.cid] = x;
    });
    Object.keys(last).forEach(function (cid) {
      var x = last[cid], t = careT(x), d = Math.floor((now - t) / 864e5);
      if (d < CARE_DAYS || d > CARE_TILL) return;
      if (open[cid] && open[cid] > t) return;           /* 그 뒤에 새 청구가 진행 중 */
      if (hide[x.id] && hide[x.id] === x.at) return;      /* 연락함 — 그 뒤 청구가 고쳐지면 다시 셉니다 */
      if (later[x.id] && Date.parse(later[x.id]) > now) return;
      out.push({ id: x.id, cid: cid, st: x.st, at: x.at, d: d, by: careDone(x) ? 'done' : 'at' });
    });
    return out.sort(function (a, b) { return b.d - a.d; });
  }
  /* 결과를 적은 날이 있으면 그 날 · 없으면(X973 전에 적은 청구) 고친 날 — 둘 중 무엇으로 셌는지 줄에 밝힙니다 (1번) */
  function careDone(x) { return /^\d{4}-\d{2}-\d{2}$/.test(x.done || '') ? x.done : ''; }
  function careT(x) { var d = careDone(x); if (d) { var p = d.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).getTime(); } return Date.parse(x.at); }
  function careMark(id, k) {
    var o = lsGet(STALE_KEY, {}) || {}, x = (o.rows || []).filter(function (r) { return r.id === id; })[0];
    if (!x) return;
    o[k] = o[k] || {};
    o[k][id] = k === 'chide' ? x.at : new Date(Date.now() + CARE_LATER * 864e5).toISOString();
    lsSet(STALE_KEY, o);
    if (document.getElementById('hv2Sheet') && typeof HOME_V2 !== 'undefined' && HOME_V2.jv) HOME_V2.jv();
    else if (document.getElementById('hv2') && typeof HOME_V2 !== 'undefined' && HOME_V2.paint) HOME_V2.paint();
  }
  function careText(st) {
    var me = lsGet(ME_KEY, {}), pn = (window.OS && window.OS.profile && window.OS.profile.name) || '';
    var t = '[안부 인사]\n고객님, 안녕하세요' + (pn ? ' — 담당 설계사 ' + pn + '입니다' : '') + '.\n' +
      '보험금 청구가 정리된 지 석 달쯤 지났네요.\n그동안 몸은 좀 괜찮으세요?\n';
    if (st === 'reduced' || st === 'denied') t += '\n지난번 결과에 궁금한 점이 남아 계시면 편하게 물어봐 주세요.\n';
    t += '\n혹시 치료가 이어지고 있거나 새로 다니시는 병원이 있으신가요?\n그러시면 더 청구할 수 있는 것이 있는지 같이 봐 드릴게요.\n' +
      '\n이번 일을 겪으시면서 지금 보장이 넉넉한지 궁금하셨다면,\n편하실 때 한 번 같이 점검해 봐도 좋을까요?\n' +
      '\n※ 추가 청구 · 가입 가능 여부와 보험료는 보험사 심사 결과에 따릅니다.';
    if (pn || me.tel) t += '\n\n담당 설계사 ' + [pn, me.tel].filter(Boolean).join(' · ');
    return t;
  }
  /* 🖼 판 X968 — 안부 카톡 그림 (세로 한 장). 답을 다 주지 않고 <b>같이 짚어 볼 것</b>만 묻습니다 — 만나서 보려고.
     ★ 이름 · 병명 · 금액 없음(3번) · 「심사 결과에 따릅니다」(2번). 글(careText)과 같은 물음을 씁니다 (5번). */
  function careAsk(st) {
    var L = ['치료가 아직 이어지고 있으신가요?', '더 청구할 수 있는 건 없을까요?', '이번 일 뒤에, 지금 보장은 넉넉할까요?'];
    if (st === 'reduced' || st === 'denied') L.unshift('지난번 결과, 궁금한 점은 없으세요?');
    return L;
  }
  function careCanvas(st) {
    var me = lsGet(ME_KEY, {}), pn = (window.OS && window.OS.profile && window.OS.profile.name) || '';
    var Q = careAsk(st), W = 1080, F = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
    var H = 340 + 110 + Q.length * 84 + 40 + 230 + ((pn || me.tel) ? 90 : 0);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    g.fillStyle = '#F2F4F6'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#3182F6'; g.font = '800 34px ' + F; g.fillText('안부 인사', 72, 110);
    g.fillStyle = '#191F28'; g.font = '800 54px ' + F; g.fillText('고객님, 그동안', 72, 190); g.fillText('몸은 좀 괜찮으세요?', 72, 260);
    g.fillStyle = '#4E5968'; g.font = '600 36px ' + F; g.fillText('보험금 청구가 정리된 지 석 달쯤 지났어요.', 72, 320);
    var y = 340, h = 110 + Q.length * 84;
    g.fillStyle = '#fff'; rr(g, 48, y, W - 96, h, 32); g.fill();
    g.fillStyle = '#191F28'; g.font = '800 40px ' + F; g.fillText('한 번 같이 짚어 볼 것', 90, y + 70);
    var yy = y + 70;
    Q.forEach(function (q) {
      yy += 84;
      g.strokeStyle = '#3182F6'; g.lineWidth = 4; rr(g, 96, yy - 36, 40, 40, 10); g.stroke();
      g.fillStyle = '#333D4B'; g.font = '600 38px ' + F; g.fillText(q, 158, yy);
    });
    y += h + 40;
    g.fillStyle = '#191F28'; g.font = '700 38px ' + F; g.fillText('편하실 때 잠깐 같이 봐 드려도 될까요?', 72, y + 40);
    g.fillStyle = '#8B95A1'; g.font = '500 28px ' + F;
    g.fillText('※ 추가 청구 · 가입 가능 여부와 보험료는 보험사 심사 결과에 따릅니다.', 72, y + 120);
    if (pn || me.tel) { g.fillStyle = '#4E5968'; g.font = '700 32px ' + F; g.fillText('담당 설계사 ' + [pn, me.tel].filter(Boolean).join(' · '), 72, y + 210); }
    return cv;
  }
  /* ✓ 연락함 → 그분 「요약 · 연락」 접촉 기록에도 한 줄 (판 X968). 병명 · 금액은 안 적습니다(3번).
     「어떻게」 는 지어내지 않습니다 — 이 창에서 글 · 그림을 꺼냈으면 「카톡」, 아니면 「처리」 (1번) */
  var CARE_USED = {};
  function careTouch(id) {
    var o = lsGet(STALE_KEY, {}) || {}, x = (o.rows || []).filter(function (r) { return r.id === id; })[0];
    if (!x || typeof cmTouchAdd !== 'function') return;
    try { cmTouchAdd(x.cid, '청구 후 안부 (청구 결과 「' + stName(x.st) + '」 · 석 달)', CARE_USED[id] ? '카톡' : '처리'); } catch (e) {}
  }
  /* 📅 판 X970 — 안부에 「만나서 봐 주세요」 라고 하시면 그 자리에서 보장 점검 약속을 그분 「다음 할 일」 에 적습니다.
     ★ 날짜는 설계사가 적습니다 — 칸에 넣어 두는 일주일 뒤는 고치라고 둔 것입니다(앱이 약속을 정하지 않음 · 1번).
     ★ 저장은 차례로 — 약속(cmNextSave)이 끝난 뒤에 접촉 기록(careTouch)을 남깁니다. 둘을 한꺼번에 저장하면
       뒤의 것이 앞의 것을 덮을 수 있습니다(cmTouchAdd 머리글 · 2026-09-28). */
  function careDue(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || '').replace(/\s+/g, '').replace(/[./]/g, '-'));
    if (!m) return '';
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return (d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3]) ? m[1] + '-' + m[2] + '-' + m[3] : '';
  }
  function careMeet(id) {
    var o = lsGet(STALE_KEY, {}) || {}, x = (o.rows || []).filter(function (r) { return r.id === id; })[0];
    if (!x) return;
    if (typeof cmNextSave !== 'function') { say('고객 「다음 할 일」 을 적는 곳을 찾지 못했습니다'); return; }
    var w = new Date(Date.now() + 7 * 864e5), p2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var v = window.prompt('보장 점검 약속 날짜를 적어 주세요 (예: 2026-12-23)\n— 그분 「다음 할 일」 에 「보장 점검 (청구 후 안부)」 로 들어갑니다',
      w.getFullYear() + '-' + p2(w.getMonth() + 1) + '-' + p2(w.getDate()));
    if (v == null) return;
    var due = careDue(v);
    if (!due) { say('날짜를 2026-12-23 처럼 적어 주세요'); return; }
    cmNextSave(x.cid, '보장 점검 (청구 후 안부)', due, { ok: function () { careTouch(id); careMark(id, 'chide'); } });
  }
  function careHtml() {
    var C = careList();
    if (!C.length) return '';
    css();
    return '<h2>📞 청구 후 안부 <small>' + C.length + '분</small></h2><div class="cls-due">' +
      C.slice(0, 20).map(function (x) {
        return '<div class="cls-due-r"><b>' + esc(cliName(x.cid)) + '님 · ' + esc(stName(x.st)) + '</b>' +
          '<div class="cls-s">청구 결과 「' + esc(stName(x.st)) + '」 · ' + (x.by === 'done' ? '결과를 적은 지 ' : '기록을 고친 지 ') + x.d + '일 — 안부 · 보장 점검을 여쭐 때예요</div>' +
          '<div class="cls-acts" style="margin-top:8px">' +
            '<button type="button" class="cls-btn" onclick="clsCareImg(\'' + esc(x.id) + '\')">🖼 안부 카톡 그림</button>' +
            '<button type="button" class="cls-btn g" onclick="clsCareCopy(\'' + esc(x.id) + '\')">💬 글로 복사</button>' +
            '<button type="button" class="cls-btn g" onclick="clsCareMeet(\'' + esc(x.id) + '\')">📅 점검 약속 적기</button>' +
            '<button type="button" class="cls-btn g" onclick="clsCareGo(\'' + esc(x.cid) + '\')">🛡 보장 · 청구 보기</button>' +
            '<button type="button" class="cls-btn g" onclick="clsCareOk(\'' + esc(x.id) + '\')">✓ 연락함</button>' +
            '<button type="button" class="cls-btn g" onclick="clsCareLater(\'' + esc(x.id) + '\')">⏭ 2주 뒤 다시</button></div></div>';
      }).join('') +
      '<div class="cls-s" style="padding:8px 4px 0">석 달(' + CARE_DAYS + '일)은 <b>이 앱이 정한 안부 날짜</b>이고, <b>결과를 적은 날</b>부터 셉니다(그 날이 없는 옛 기록은 마지막으로 고친 날부터). ' +
      '앱은 상품을 고르지 않습니다 — 보장 점검은 「🛡 보장 · 청구 보기」 에서 함께 보세요.</div></div>';
  }
  function staleMark(id, k) {
    var o = lsGet(STALE_KEY, {}) || {}, x = (o.rows || []).filter(function (r) { return r.id === id; })[0];
    if (!x) return;
    o[k] = o[k] || {};
    o[k][id] = k === 'hide' ? x.at : new Date(Date.now() + LATER_DAYS * 864e5).toISOString();
    lsSet(STALE_KEY, o);
    redraw();
    if (document.getElementById('hv2Sheet') && typeof HOME_V2 !== 'undefined' && HOME_V2.jv) HOME_V2.jv();
  }
  function dueList() {
    var L = lsGet(LOG_KEY, []), now = Date.now(), seen = {}, out = [];
    for (var i = L.length - 1; i >= 0; i--) {
      var x = L[i];
      if (!x || !x.cid) continue;
      var key = x.cid + '|' + x.co;
      if (seen[key]) continue;
      seen[key] = 1;
      if (x.ok) continue;
      var t = Date.parse(x.at);
      if (isNaN(t)) continue;
      var d = Math.floor((now - t) / 864e5);
      if (d < DUE_DAYS) continue;
      if (x.later && Date.parse(x.later) > now) continue;
      out.push({ i: i, cid: x.cid, co: x.co, at: x.at, ch: x.ch, d: d, st: x.st || null });
    }
    return out.concat(staleList());
  }
  function cliName(cid) {
    var L = (typeof OSC !== 'undefined' && OSC.list) || [], i, n = '';
    for (i = 0; i < L.length; i++) if (String(L[i].id) === String(cid)) { n = L[i].name || ''; break; }
    if (!n) return '고객';
    /* 홈은 실명이 기본 · 🙈 이름 가리기를 따릅니다 — 묻는 곳은 hmFullNm 하나 (3번) */
    return (typeof hmFullNm === 'function') ? (hmFullNm(n) || '고객') : n;
  }
  function dueHtml() {
    var D = dueList();
    if (!D.length) return '';
    css();
    return '<h2>📮 확인할 청구 <small>' + D.length + '건</small></h2><div class="cls-due">' +
      D.slice(0, 20).map(function (x) {
        if (x.srv) return '<div class="cls-due-r"><b>' + esc(cliName(x.cid)) + '님 · ' + esc(stName(x.stc)) + '</b>' +
          '<div class="cls-s">청구 기록에 「' + esc(stName(x.stc)) + '」 로 적은 채 ' + x.d + '일째 그대로</div>' +
          '<div class="cls-acts" style="margin-top:8px">' +
            '<button type="button" class="cls-btn" onclick="clsStaleGo(\'' + esc(x.cid) + '\')">🧾 청구 기록 열기</button>' +
            '<button type="button" class="cls-btn g" onclick="clsStaleOk(\'' + esc(x.id) + '\')">✓ 확인함</button>' +
            '<button type="button" class="cls-btn g" onclick="clsStaleLater(\'' + esc(x.id) + '\')">⏭ ' + LATER_DAYS + '일 뒤 다시</button></div></div>';
        var co = coByKey(x.co), st = x.st && !x.st.err && x.st.found !== false ? ' · 솔라피 답 ' + [x.st.status, x.st.statusCode].filter(Boolean).join(' ') : '';
        return '<div class="cls-due-r"><b>' + esc(cliName(x.cid)) + '님 · ' + esc(co ? co.name : x.co) + '</b>' +
          '<div class="cls-s">' + esc(String(x.at).slice(5, 10).replace('-', '/')) + ' ' + esc((CH[x.ch] || {}).t || x.ch) + '로 보냄 · ' + x.d + '일 지남' + esc(st) + '</div>' +
          '<div class="cls-acts" style="margin-top:8px">' +
            '<button type="button" class="cls-btn" onclick="clsDueGo(\'' + esc(x.cid) + '\')">🧾 청구 기록 열기</button>' +
            '<button type="button" class="cls-btn g" onclick="clsDueOk(' + x.i + ')">✓ 결과 확인함</button>' +
            '<button type="button" class="cls-btn g" onclick="clsDueLater(' + x.i + ')">⏭ ' + LATER_DAYS + '일 뒤 다시</button></div></div>';
      }).join('') +
      '<div class="cls-s" style="padding:8px 4px 0">보낸 지 ' + DUE_DAYS + '일 · 보완 필요 · 재심으로 적은 지 ' + STALE_DAYS + '일은 <b>이 앱이 정한 알림 날짜</b>입니다 — 보험사 처리 기한이 아닙니다. 보험사에 진행을 물어보시고, 지급 · 보완 · 부지급은 청구 기록에 적어 두세요. 지급 여부 · 금액은 보험사 심사 결과에 따릅니다.</div></div>';
  }
  function dueMark(i, k, v) {
    var L = lsGet(LOG_KEY, []);
    if (!L[i]) return;
    L[i][k] = v; lsSet(LOG_KEY, L);
    redraw();
    if (document.getElementById('hv2Sheet') && typeof HOME_V2 !== 'undefined' && HOME_V2.jv) HOME_V2.jv();
  }

  /* 📋 판 X911 — 고객에게 서류 부탁하기 (사장님 말씀 2026-12-14 「머지하고 그 다음것해」 · 고른 것 C).
     고른 서류를 <b>세로 한 장(카톡용 그림)</b> 이나 글로 고객에게 보냅니다. 서버 0 · 저장 0.
     ★ 받는 이는 「고객님」 — 이름을 그림에 넣지 않습니다(밖으로 나가는 종이 · 3번).
     ★ 「필요한 서류는 보험사 · 청구 내용에 따라 달라질 수 있어요」 · 지급은 심사 결과 — 둘 다 그림에 적습니다 (1번 · 2번). */
  function askPicked() {
    var o = [];
    DOC_WHERE.forEach(function (G) { var L = G[1].filter(function (d) { return S.ask.indexOf(d) >= 0; }); if (L.length) o.push([G[0], L]); });
    return o;
  }
  function askHtml() {
    var h = '<div class="cls-card"><div class="cls-h">📋 고객에게 서류 부탁하기 <span class="cls-s">(카톡)</span></div>' +
      '<div class="cls-s">고객이 챙겨 주실 서류를 고르세요. 회사 · 청구마다 필요한 서류가 달라 <b>앱이 미리 고르지 않습니다</b>.</div>';
    DOC_WHERE.forEach(function (G) {
      h += '<div class="cls-s" style="margin-top:8px"><b>' + esc(G[0]) + '</b></div><div class="cls-chips">' +
        G[1].map(function (d) { var on = S.ask.indexOf(d) >= 0; return '<button type="button" class="cls-chip' + (on ? ' on' : '') + '" onclick="clsAsk(\'' + esc(d) + '\')">' + (on ? '✓ ' : '') + esc(d) + '</button>'; }).join('') + '</div>';
    });
    if (S.ask.length) h += '<div class="cls-acts"><button type="button" class="cls-btn" onclick="clsAskImg()">🖼 카톡용 그림 보내기</button><button type="button" class="cls-btn g" onclick="clsAskCopy()">📋 글로 복사</button></div>';
    return h + '</div>';
  }
  function askLines() {
    var me = lsGet(ME_KEY, {}), pn = (window.OS && window.OS.profile && window.OS.profile.name) || '';
    return { me: pn, tel: me.tel || '', P: askPicked(),
      hi: '고객님, 보험금 청구를 도와드릴게요.', ask: '아래 서류를 준비해 주시겠어요?',
      soft: '혹시 떼기 어려운 서류가 있으시면 편하게 말씀해 주세요.',
      note: '필요한 서류는 보험사 · 청구 내용에 따라 달라질 수 있어요. 지급 여부 · 금액은 보험사 심사 결과에 따릅니다.' };
  }
  function askText() {
    var A = askLines(), t = '[보험금 청구 서류 안내]\n' + A.hi + '\n' + A.ask + '\n';
    A.P.forEach(function (G) { t += '\n' + G[0] + '\n' + G[1].map(function (d) { return '☐ ' + d; }).join('\n') + '\n'; });
    t += '\n' + A.soft + '\n※ ' + A.note;
    if (A.me || A.tel) t += '\n\n담당 설계사 ' + [A.me, A.tel].filter(Boolean).join(' · ');
    return t;
  }
  function askCanvas() {
    var A = askLines(), W = 1080, F = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
    var H = 310; A.P.forEach(function (G) { H += 110 + G[1].length * 78 + 40; });
    H += (A.me || A.tel) ? 300 : 210;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    g.fillStyle = '#F2F4F6'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#3182F6'; g.font = '800 34px ' + F; g.fillText('보험금 청구 서류 안내', 72, 110);
    g.fillStyle = '#191F28'; g.font = '800 54px ' + F; g.fillText(A.hi, 72, 190);
    g.fillStyle = '#4E5968'; g.font = '600 38px ' + F; g.fillText(A.ask, 72, 250);
    var y = 310;
    A.P.forEach(function (G) {
      var h = 110 + G[1].length * 78;
      g.fillStyle = '#fff'; rr(g, 48, y, W - 96, h, 32); g.fill();
      g.fillStyle = '#191F28'; g.font = '800 40px ' + F; g.fillText(G[0], 90, y + 68);
      var yy = y + 68;
      G[1].forEach(function (d) {
        yy += 78;
        g.strokeStyle = '#3182F6'; g.lineWidth = 4; rr(g, 96, yy - 36, 40, 40, 10); g.stroke();
        g.fillStyle = '#333D4B'; g.font = '600 40px ' + F; g.fillText(d, 158, yy);
      });
      y += h + 40;
    });
    g.fillStyle = '#191F28'; g.font = '700 36px ' + F; g.fillText(A.soft, 72, y + 30);
    g.fillStyle = '#8B95A1'; g.font = '500 28px ' + F;
    g.fillText('※ 필요한 서류는 보험사 · 청구 내용에 따라 달라질 수 있어요.', 72, y + 100);
    g.fillText('※ 지급 여부 · 금액은 보험사 심사 결과에 따릅니다.', 72, y + 144);
    if (A.me || A.tel) { g.fillStyle = '#4E5968'; g.font = '700 32px ' + F; g.fillText('담당 설계사 ' + [A.me, A.tel].filter(Boolean).join(' · '), 72, y + 230); }
    return cv;
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function askImg() {
    if (!S.ask.length) return;
    shareCanvas(askCanvas(), '청구서류_안내.png', '보험금 청구 서류 안내');
  }
  /* 그림 한 장을 카톡으로 — 폰은 공유 창, 컴퓨터는 내려받기. 서류 부탁 · 청구 후 안부가 같이 부릅니다 (5번) */
  function shareCanvas(cv, name, title) {
    cv.toBlob(function (blob) {
      if (!blob) { say('그림을 만들지 못했습니다 — 「글로 복사」 를 써 주세요'); return; }
      var f = null;
      try { f = new File([blob], name, { type: 'image/png' }); } catch (e) { f = null; }
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
        navigator.share({ files: [f], title: title }).catch(function () {});
      } else {
        var u = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = u; a.download = name; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000);
        say('그림을 내려받았습니다 — 카톡에 붙여 보내 주세요');
      }
    }, 'image/png');
  }

  /* 📊 판 X935 — 월별 청구 현황 한 장 (사장님 말씀 2026-12-15 「머지하고 월별청구 한장해」)
     ★ 보낸 것은 <b>보낸 기록 한 곳(LOG_KEY)</b>에서 셉니다 — 다시 적지 않습니다 (5번).
     ★ 「도착」 은 <b>솔라피에 물어본 건수</b>입니다. 답의 뜻(상태 번호)은 확인하지 못해 「닿았다」 로 세지 않습니다 (1번).
     ★ 보완 · 지급 · 지급액은 서버 청구 기록(claims)에서 — <b>누를 때 한 번만</b> 부르고 그 달 것만 받습니다 (7번).
       청구 기록에는 회사 칸이 없어 <b>회사별로 나누지 않습니다</b> — 나눈 척하지 않습니다 (1번).
     ★ 지급액 합은 지급 · 감액 지급 가운데 <b>금액을 적은 것만</b> 더하고, 모르는 것은 「금액 모름 N건」 으로 따로 적습니다 (1번 · null ≠ 0).
     ★ 고객 이름은 이 한 장 어디에도 없습니다 — 수만 셉니다 (3번). */
  function ymOf(v) { var d = new Date(v); if (isNaN(d)) return ''; return d.getFullYear() + '-' + (d.getMonth() < 9 ? '0' : '') + (d.getMonth() + 1); }
  function ymMove(ym, n) { var y = +ym.slice(0, 4), m = +ym.slice(5, 7) - 1 + n; y += Math.floor(m / 12); m = ((m % 12) + 12) % 12; return y + '-' + (m < 9 ? '0' : '') + (m + 1); }
  function ymCur() { if (!S.ym) S.ym = ymOf(Date.now()); return S.ym; }
  function monSent(ym) {
    var L = lsGet(LOG_KEY, []), by = {}, order = [], n = 0;
    L.forEach(function (x) {
      if (!x || ymOf(x.at) !== ym) return;
      n++;
      if (!by[x.co]) { by[x.co] = { co: x.co, n: 0, ch: {}, asked: 0, ok: 0 }; order.push(x.co); }
      var b = by[x.co]; b.n++;
      var c = (x.via === 'app') ? 'appfax' : (x.ch || '?'); b.ch[c] = (b.ch[c] || 0) + 1;
      if (x.st) b.asked++;
      if (x.ok) b.ok++;
    });
    order.sort(function (a, b) { return by[b].n - by[a].n; });
    return { n: n, rows: order.map(function (k) { return by[k]; }) };
  }
  function stName(v) { try { if (typeof clmStName === 'function') return clmStName(v); } catch (e) {} return String(v || ''); }
  function stOrder() { try { if (typeof CLM_ST !== 'undefined' && CLM_ST.length) return CLM_ST.map(function (x) { return x[0]; }); } catch (e) {} return []; }
  function monServer(ym) {
    var R = S.mon[ym];
    if (!R || !R.rows) return null;
    var cnt = {}, paidN = 0, sum = 0, unk = 0;
    R.rows.forEach(function (r) {
      cnt[r.status] = (cnt[r.status] || 0) + 1;
      if (r.status === 'paid' || r.status === 'reduced') {
        paidN++;
        if (r.payout_amount == null) unk++; else sum += Math.round(Number(r.payout_amount));   /* 원 그대로 (4번) */
      }
    });
    return { n: R.rows.length, cnt: cnt, paidN: paidN, sum: sum, unk: unk };
  }
  function chLabel(c) { return c === 'appfax' ? '📠 앱에서 바로' : (CH[c] ? CH[c].ic + ' ' + CH[c].t : c); }
  function monHtml() {
    var ym = ymCur(), A = monSent(ym), R = S.mon[ym], V = monServer(ym);
    var h = '<div class="cls-card"><div class="cls-h">📊 월별 청구 현황</div>' +
      '<div class="cls-acts" style="align-items:center"><button class="cls-btn g" onclick="clsMon(-1)">‹ 전달</button>' +
      '<b style="font-size:18px;padding:0 6px">' + esc(ym.replace('-', '년 ')) + '월</b>' +
      '<button class="cls-btn g" onclick="clsMon(1)">다음달 ›</button></div>';
    h += '<div class="cls-mon-k"><div><span>보낸 청구</span><b>' + A.n + '건</b></div>' +
      '<div><span>보낸 회사</span><b>' + A.rows.length + '곳</b></div>' +
      '<div><span>보완 필요</span><b>' + (V ? ((V.cnt.supplement || 0) + '건') : '—') + '</b></div>' +
      '<div><span>지급 · 감액</span><b>' + (V ? (V.paidN + '건') : '—') + '</b></div></div>';
    if (A.rows.length) {
      h += '<div class="cls-mon-t"><div class="cls-mon-r hd"><span>회사</span><span>보낸</span><span>도착 물어봄</span><span>결과 확인</span></div>';
      A.rows.forEach(function (b) {
        h += '<div class="cls-mon-r"><span><b>' + esc(b.co) + '</b><small>' +
          Object.keys(b.ch).map(function (c) { return esc(chLabel(c)) + ' ' + b.ch[c]; }).join(' · ') + '</small></span>' +
          '<span>' + b.n + '</span><span>' + b.asked + '</span><span>' + b.ok + (b.n - b.ok ? ' <small>(아직 ' + (b.n - b.ok) + ')</small>' : '') + '</span></div>';
      });
      h += '</div>';
    } else {
      h += '<div class="cls-s" style="margin-top:8px">이 달에 남긴 보낸 기록이 없습니다.</div>';
    }
    h += '<div class="cls-s" style="margin-top:8px">「도착 물어봄」 은 앱에서 보낸 팩스의 도착을 솔라피에 물어본 건수입니다 — 답의 뜻은 보낸 기록에서 그대로 보세요(닿았다고 세지 않습니다). ' +
      '「결과 확인」 은 오늘 화면의 「✓ 결과 확인함」 을 누른 건수입니다.</div>';
    /* ── 서버 청구 기록 — 누를 때 한 번 ── */
    if (!R) {
      h += '<div class="cls-acts"><button class="cls-btn" onclick="clsMonLoad()">🧾 이 달 청구 기록 불러오기 (보완 · 지급)</button></div>';
    } else if (R.busy) {
      h += '<div class="cls-s">청구 기록을 읽는 중…</div>';
    } else if (R.err) {
      h += '<div class="cls-warn">청구 기록을 읽지 못했습니다 — ' + esc(R.err) + ' <button class="cls-btn g" onclick="clsMonLoad(1)">다시</button></div>';
    } else if (V) {
      var o = stOrder(), keys = o.filter(function (k) { return V.cnt[k]; }).concat(Object.keys(V.cnt).filter(function (k) { return o.indexOf(k) < 0; }));
      h += '<div class="cls-s" style="margin-top:8px"><b>이 달에 적은 청구 ' + V.n + '건</b>' +
        (keys.length ? ' — ' + keys.map(function (k) { return esc(stName(k)) + ' ' + V.cnt[k]; }).join(' · ') : '') + '</div>';
      h += '<div class="cls-s">지급 · 감액 지급액 합 <b>' + V.sum.toLocaleString('ko-KR') + '원</b>' +
        (V.unk ? ' · <b>금액 모름 ' + V.unk + '건</b>(합에 안 넣었습니다)' : '') + '</div>';
      h += '<div class="cls-s">청구 기록에는 회사 칸이 없어 <b>회사별로 나누지 않았습니다</b>. 고객 창 「🧾 청구」 에 적은 것만 셉니다(적은 달 기준).</div>';
    }
    h += '<div class="cls-acts"><button class="cls-btn g" onclick="clsMonImg()">🖼 한 장으로 저장</button></div>';
    return h + '</div>';
  }
  function monLoad(force) {
    var ym = ymCur();
    if (S.mon[ym] && !force && !S.mon[ym].err) return;
    var sb = (typeof osClient === 'function') ? osClient() : null;
    if (!sb) { S.mon[ym] = { err: '로그인 뒤에 불러올 수 있습니다' }; redraw(); return; }
    S.mon[ym] = { busy: 1 }; redraw();
    /* 기기 시각의 달 경계 → 서버 시각으로 */
    var from = new Date(+ym.slice(0, 4), +ym.slice(5, 7) - 1, 1).toISOString(),
        to = new Date(+ym.slice(0, 4), +ym.slice(5, 7), 1).toISOString();
    sb.from('claims').select('status,payout_amount,created_at').gte('created_at', from).lt('created_at', to).limit(2000)
      .then(function (r) {
        if (r && r.error) { S.mon[ym] = { err: String(r.error.message || '').slice(0, 80) }; redraw(); return; }
        S.mon[ym] = { rows: (r && r.data) || [] }; redraw();
      }, function (e) { S.mon[ym] = { err: (e && e.message) || '네트워크 오류' }; redraw(); });
  }
  function monCanvas() {
    var ym = ymCur(), A = monSent(ym), V = monServer(ym), W = 1080, F = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
    var rowsN = Math.max(1, A.rows.length);
    var H = 420 + 100 + rowsN * 96 + 60 + 200;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    g.fillStyle = '#F2F4F6'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#3182F6'; g.font = '800 34px ' + F; g.fillText('월별 청구 현황', 72, 100);
    g.fillStyle = '#191F28'; g.font = '800 60px ' + F; g.fillText(ym.replace('-', '년 ') + '월', 72, 180);
    var K = [['보낸 청구', A.n + '건'], ['보낸 회사', A.rows.length + '곳'], ['보완 필요', V ? (V.cnt.supplement || 0) + '건' : '—'], ['지급 · 감액', V ? V.paidN + '건' : '—']];
    K.forEach(function (k, i) {
      var x = 48 + i * 246;
      g.fillStyle = '#fff'; rr(g, x, 230, 230, 150, 28); g.fill();
      g.fillStyle = '#6B7684'; g.font = '600 28px ' + F; g.fillText(k[0], x + 26, 284);
      g.fillStyle = '#191F28'; g.font = '800 48px ' + F; g.fillText(k[1], x + 26, 350);
    });
    var y = 420;
    g.fillStyle = '#fff'; rr(g, 48, y, W - 96, 100 + rowsN * 96, 32); g.fill();
    g.fillStyle = '#8B95A1'; g.font = '700 28px ' + F;
    g.fillText('회사', 90, y + 64); g.fillText('보낸', 600, y + 64); g.fillText('도착 물어봄', 700, y + 64); g.fillText('결과 확인', 890, y + 64);
    y += 64;
    if (!A.rows.length) { g.fillStyle = '#4E5968'; g.font = '600 34px ' + F; g.fillText('이 달 보낸 기록이 없습니다', 90, y + 80); }
    A.rows.forEach(function (b) {
      y += 96;
      g.fillStyle = '#191F28'; g.font = '800 38px ' + F; g.fillText(b.co, 90, y);
      g.fillText(String(b.n), 600, y); g.fillText(String(b.asked), 700, y); g.fillText(String(b.ok), 890, y);
    });
    y = 420 + 100 + rowsN * 96 + 60;
    g.fillStyle = '#333D4B'; g.font = '700 32px ' + F;
    if (V) {
      g.fillText('이 달에 적은 청구 ' + V.n + '건 · 지급 · 감액 지급액 합 ' + V.sum.toLocaleString('ko-KR') + '원', 72, y + 10);
      if (V.unk) { g.fillStyle = '#8B95A1'; g.font = '600 28px ' + F; g.fillText('금액 모름 ' + V.unk + '건은 합에 넣지 않았습니다', 72, y + 56); }
    } else { g.fillText('보완 · 지급은 청구 기록을 불러오면 적힙니다', 72, y + 10); }
    g.fillStyle = '#8B95A1'; g.font = '500 26px ' + F;
    g.fillText('※ 도착 물어봄 = 팩스 도착을 솔라피에 물어본 건수 (닿았다는 뜻 아님)', 72, y + 120);
    return cv;
  }
  function monImg() {
    monCanvas().toBlob(function (blob) {
      if (!blob) { say('그림을 만들지 못했습니다'); return; }
      var name = '청구현황_' + ymCur() + '.png', u = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = u; a.download = name; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000);
      say('한 장으로 내려받았습니다');
    }, 'image/png');
  }

  /* 🧾 판 X938 — 보내면 그 분 청구 이력(claims)에 저절로 · 고객에게 접수 안내 카톡 (사장님 말씀 2026-12-15
     「청구하면 청구이력 내 고객에게 저장하기까지 되고, 안내 카톡까지 드릴수 있도록 만들어줘」)
     ★★ 남기는 문은 고객 창 「🧾 청구」 와 <b>같은 문</b>입니다 — 서버 규칙(clmReady)이 섰고 민감정보 동의가 막지 않을 때만 (5번 · 3번).
        못 남기면 <b>왜 못 남겼는지</b> 말합니다 — 남긴 척하지 않습니다 (1번).
     ★★ 남기는 칸 — 고객 번호 · 상태(접수) · 치료받은 날 · 진단명(적었을 때만) · 보낸 것(docs_json.sent: 회사 · 길 · 시각 · 서류 이름).
        ⛔ 이름 · 주민번호 · 서류 그림은 안 올립니다 (3번 · 서버 칸이 없습니다).
     ★ 한 번 연 청구(같은 분 · 같은 화면)에서 여러 회사로 보내면 <b>한 줄에 이어 적습니다</b> — 회사마다 새 청구를 만들지 않습니다.
       고객 창에서 「📮 보완 서류 보내기」 로 왔으면 <b>그 청구 줄</b>에 이어 적습니다. 상태는 바꾸지 않습니다(사람이 고칩니다).
     ★ 접수 안내 카톡은 「고객님」 — 이름 · 진단명을 넣지 않습니다(밖으로 나가는 종이 · 3번). 지급 여부 · 금액은 말하지 않습니다(2번). */
  function clmGate(cid) {
    if (!cid) return '고객을 열지 않고 보내서 청구 이력에는 안 남겼습니다';
    var r = ''; try { r = (typeof clmReady === 'function') ? clmReady() : ''; } catch (e) { r = ''; }
    if (r !== 'ok') return r === 'old' ? '서버 규칙(준비 SQL 47판)이 서기 전이라 청구 이력에는 안 남겼습니다' :
      '서버 설정을 아직 못 읽어 청구 이력에는 안 남겼습니다 — 고객 창 「🧾 청구」 에서 적어 주세요';
    try { if (typeof cnsLocked === 'function' && cnsLocked(cid, 'sensitive')) return '민감정보 동의가 없어 청구 이력에는 안 남겼습니다'; } catch (e2) {}
    if (typeof osClient !== 'function' || !osClient()) return '서버에 닿지 않아 청구 이력에는 안 남겼습니다';
    return '';
  }
  function djOf(dj) { if (!dj || typeof dj !== 'object' || dj.length != null) dj = dj == null ? {} : { before: dj }; return dj; }   /* 있던 것은 버리지 않습니다 */
  /* 📌 판 X973 — 결과를 적은 날(docs_json.done_at). 청구 후 안부(careList)가 이 날부터 90일을 셉니다.
     지금까지는 고친 날(updated_at)로 셌는데, 정리한 뒤 메모만 고쳐도 석 달이 처음부터 다시 셌습니다.
     ★ 「진행 중 → 끝남(지급 · 감액 · 부지급 · 종결)」 으로 바뀔 때만 찍습니다. 끝난 것끼리 바뀌면(지급 → 종결) 처음 날을 지킵니다.
       다시 진행 중으로 돌리면 지웁니다 — 다음에 끝날 때 새로 찍습니다.
     ★ 다른 칸(sent · 보낸 기록)은 서버에서 <b>새로 읽어</b> 그대로 둡니다 — 화면에 들고 있던 옛 것으로 덮지 않습니다(claimRec 과 같은 꼴).
     ★ 찍는 것은 고객 창에서 「고쳐 적기」 를 누를 때 한 번뿐입니다 (7번). */
  function isFin(st) { return CARE_ST.indexOf(st) >= 0; }
  function doneStamp(id, st, oldSt) {
    var fin = isFin(st), was = isFin(oldSt);
    if (!id || fin === was) return Promise.resolve(false);
    var sb = (typeof osClient === 'function') ? osClient() : null;
    if (!sb) return Promise.resolve(false);
    return sb.from('claims').select('docs_json').eq('id', id).maybeSingle().then(function (r) {
      if (r && r.error) throw new Error(r.error.message);
      if (!r || !r.data) return false;
      var dj = djOf(r.data.docs_json);
      if (fin) dj.done_at = dayKey(); else delete dj.done_at;
      return sb.from('claims').update({ docs_json: dj }).eq('id', id).then(function (u) {
        if (u && u.error) throw new Error(u.error.message);
        return true;
      });
    }).catch(function (e) { say('결과 날짜를 남기지 못했습니다 — ' + String((e && e.message) || '').slice(0, 60)); return false; });
  }
  function claimRec(k, ch, at, docs) {
    var cid = S.cid, why = clmGate(cid);
    if (why) return Promise.resolve({ ok: false, why: why });
    var sb = osClient(), co = coByKey(k), one = { co: co ? co.name : k, ch: ch, at: at, docs: docs || [] };
    var done = function (id, again) {
      S.clmId = String(id);
      if (!again) { S.clmTx = S.tx || ''; S.clmDx = S.dx || ''; }   /* 🆕 판 X1196 — 이 줄을 연 치료일 · 진단명 (다른 청구가 섞이지 않게 견줌) */
      try { if (typeof clmLoad === 'function' && OSC.current && String(OSC.current.id) === cid) clmLoad(true); } catch (e) {}
      return { ok: true, id: S.clmId, again: again };
    };
    var fail = function (e) { return { ok: false, why: '청구 이력에 남기지 못했습니다 — ' + String((e && e.message) || '').slice(0, 60) }; };
    if (S.clmId) {
      var id = S.clmId;
      return sb.from('claims').select('docs_json').eq('id', id).maybeSingle().then(function (r) {
        if (r && r.error) throw new Error(r.error.message);
        if (!r || !r.data) throw new Error('그 청구 줄을 찾지 못했습니다');
        var dj = djOf(r.data.docs_json);
        dj.sent = (dj.sent || []).concat([one]);
        return sb.from('claims').update({ docs_json: dj }).eq('id', id).then(function (u) {
          if (u && u.error) throw new Error(u.error.message);
          return done(id, true);
        });
      }).catch(fail);
    }
    var row = { client_id: cid, status: 'intake', treated_at: S.tx || null, diagnosis: S.dx || null, docs_json: { sent: [one] } };
    try { if (OS.session && OS.session.user) row.created_by = OS.session.user.id; } catch (e) {}
    return sb.from('claims').insert(row).select('id').single().then(function (r) {
      if (r && r.error) throw new Error(r.error.message);
      return done(r.data.id, false);
    }).catch(fail);
  }
  /* 보낸 기록 한 줄을 남기고 → 청구 이력 → 알림. 보낸 기록을 쓰는 두 자리(바로 팩스 · 「✅ ~로 보냈어요」)가 이것 하나를 부릅니다 (5번) */
  function afterSend(k, ch, extra) {
    var L = lsGet(LOG_KEY, []), at = new Date().toISOString(), docs = (extra && extra.docs) || S.files.map(function (f) { return f.label; });
    var hd = handGet(); if (hd && hd.co === k && hd.cid === S.cid) handClear();   /* 📱 판 X1191 — 남겼으면 「넘긴 청구」 를 지움 */
    var x = { at: at, cid: S.cid || '', co: k, ch: ch, docs: docs, pages: S.built[k] ? S.built[k].pages : null };
    for (var p in (extra || {})) x[p] = extra[p];
    L.push(x);
    if (L.length > 300) L = L.slice(-300);
    lsSet(LOG_KEY, L);
    S.recMsg = '🧾 청구 이력에 남기는 중…'; redraw();
    return claimRec(k, ch, at, docs).then(function (r) {
      S.recMsg = r.ok ? ('🧾 ' + (r.again ? '같은 청구 이력에 이어 적었습니다' : '고객 청구 이력에 「접수」 로 남겼습니다') + ' — 고객 창 「🧾 청구」 에서 보실 수 있어요')
                      : ('⚠ ' + r.why);
      if (r.ok) {
        var L2 = lsGet(LOG_KEY, []);
        for (var i = L2.length - 1; i >= 0; i--) if (L2[i] && L2[i].at === at) { L2[i].clm = r.id; lsSet(LOG_KEY, L2); break; }
      }
      redraw();
      return r;
    });
  }
  /* 🆕 판 X1196 — 같은 분 화면에서 <b>다른 청구</b>(다른 날 · 다른 병)를 이어 하면, 첫 청구 이력 줄에 섞여 적혔습니다
     (치료일 · 진단명은 첫 청구 것 그대로). 이어 가는 줄과 치료일 · 진단명이 다르면 알리고, 「🆕 새 청구로 시작」 을 세웁니다.
     저절로 가르지는 않습니다 — 같은 청구의 보완 서류일 수도 있어 앱은 모릅니다 (1번). 이어 가는 줄을 연 값을 모르면(고객 창에서 온 보완) 견주지 않습니다 */
  function clmDiff() {
    if (!S.clmId || S.clmTx == null) return '';
    var a = [];
    if (S.tx && S.clmTx && S.tx !== S.clmTx) a.push('치료일(' + S.clmTx + ' → ' + S.tx + ')');
    if (S.dx && S.clmDx && S.dx !== S.clmDx) a.push('진단명(' + S.clmDx + ' → ' + S.dx + ')');
    return a.join(' · ');
  }
  function recHtml() {
    if (!cur()) return '';
    var d = clmDiff();
    return '<div class="cls-note">' + (S.recMsg ? esc(S.recMsg) :
      (S.clmId ? '🧾 보내시면 <b>지금 이어 가는 청구 이력</b>에 이어 적습니다.' :
        '🧾 보내시면 이 분 <b>청구 이력에 「접수」 로 저절로</b> 남습니다(치료받은 날 · 진단명은 적으신 것만).')) +
      (d ? '<div class="cls-warn" style="margin-top:8px">⚠ 이어 가는 청구와 <b>' + esc(d) + '</b> 이 다릅니다. 다른 청구라면 「🆕 새 청구로 시작」 을 눌러 주세요 — 안 누르면 첫 청구 이력에 섞여 적힙니다.</div>' : '') +
      (S.clmId ? '<div class="cls-acts"><button type="button" class="cls-btn' + (d ? '' : ' g') + '" onclick="clsNewClm()">🆕 새 청구로 시작</button></div>' : '') + '</div>';
  }
  /* 고객 · 고른 회사는 두고, 이 청구의 값(치료일 · 진단명 · 병원 · 금액 · 질병/다침 · 서명 · 서류 · 묶음)과 이어 가던 줄을 비웁니다 */
  function newClm() {
    S.clmId = ''; S.clmTx = null; S.clmDx = null; S.tx = ''; S.dx = ''; S.hosp = ''; S.amt = ''; S.kind = ''; S.sign = ''; S.memo = '';
    S.files = []; S.built = {}; S.recMsg = '';
    redraw(); say('🆕 새 청구로 시작합니다 — 치료일 · 진단명 · 서류를 다시 넣어 주세요', 5000);
  }

  /* 💬 접수 안내 — 오늘 이 분께 보낸 것 */
  function sameDay(a, b) { var x = new Date(a), y = new Date(b); return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate(); }
  function guideLines() {
    var L = lsGet(LOG_KEY, []), now = Date.now(), rows = [], seen = {};
    L.forEach(function (x) {
      if (!x || !S.cid || String(x.cid) !== S.cid || !sameDay(x.at, now)) return;
      var co = coByKey(x.co), nm = co ? co.name : x.co;
      if (seen[nm]) return; seen[nm] = 1;
      rows.push({ co: nm, ch: (CH[x.ch] || {}).t || x.ch, d: (new Date(x.at).getMonth() + 1) + '월 ' + new Date(x.at).getDate() + '일' });
    });
    var me = lsGet(ME_KEY, {}), prof = (typeof OS !== 'undefined' && OS.profile) || {};
    return {
      rows: rows,
      title: '보험금 청구, 접수해 드렸어요',
      hi: '고객님, 서류 챙겨 주셔서 고마워요.',
      next: ['보험사가 서류를 살펴봐요', '서류가 더 필요하면 제가 먼저 연락드릴게요', '결과가 나오면 같이 확인해요'],
      ask: '혹시 빠뜨린 영수증이나 서류가 있으실까요?',
      note: '지급 여부 · 금액은 보험사 심사 결과에 따릅니다.',
      me: prof.name || '', tel: me.tel || ''
    };
  }
  function guideText() {
    var G = guideLines(), t = '[' + G.title + ']\n' + G.hi + '\n\n';
    G.rows.forEach(function (r) { t += '· ' + r.co + ' — ' + r.d + ' ' + r.ch + '로 보냈어요\n'; });
    t += '\n다음은요\n' + G.next.map(function (n, i) { return (i + 1) + '. ' + n; }).join('\n') + '\n\n' + G.ask + '\n※ ' + G.note;
    if (G.me || G.tel) t += '\n\n담당 설계사 ' + [G.me, G.tel].filter(Boolean).join(' · ');
    return t;
  }
  function guideHtml() {
    if (!cur()) return '';
    var G = guideLines();
    if (!G.rows.length) return '';
    return '<div class="cls-card"><div class="cls-h">💬 고객님께 접수 안내 보내기</div>' +
      '<div class="cls-s">오늘 보낸 <b>' + G.rows.length + '곳</b>(' + G.rows.map(function (r) { return esc(r.co); }).join(' · ') + ')을 세로 한 장으로 알려 드려요. ' +
      '받는 분은 「고객님」 — 이름 · 진단명은 넣지 않습니다.</div>' +
      '<div class="cls-acts"><button type="button" class="cls-btn" onclick="clsGuideImg()">💬 카톡용 그림</button>' +
      '<button type="button" class="cls-btn g" onclick="clsGuideCopy()">글로 복사</button></div></div>';
  }
  function guideCanvas() {
    var G = guideLines(), W = 1080, F = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
    var H = 300 + (110 + G.rows.length * 78) + 40 + (110 + G.next.length * 78) + 40 + 200 + ((G.me || G.tel) ? 90 : 0);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    g.fillStyle = '#F2F4F6'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#3182F6'; g.font = '800 34px ' + F; g.fillText('보험금 청구 접수 안내', 72, 110);
    g.fillStyle = '#191F28'; g.font = '800 54px ' + F; g.fillText(G.title, 72, 190);
    g.fillStyle = '#4E5968'; g.font = '600 38px ' + F; g.fillText(G.hi, 72, 250);
    var y = 300, h = 110 + G.rows.length * 78;
    g.fillStyle = '#fff'; rr(g, 48, y, W - 96, h, 32); g.fill();
    g.fillStyle = '#191F28'; g.font = '800 40px ' + F; g.fillText('📮 보낸 곳', 90, y + 68);
    var yy = y + 68;
    G.rows.forEach(function (r) {
      yy += 78;
      g.fillStyle = '#191F28'; g.font = '700 38px ' + F; g.fillText(r.co, 96, yy);
      g.fillStyle = '#4E5968'; g.font = '600 34px ' + F; g.fillText(r.d + ' · ' + r.ch, 600, yy);
    });
    y += h + 40; h = 110 + G.next.length * 78;
    g.fillStyle = '#fff'; rr(g, 48, y, W - 96, h, 32); g.fill();
    g.fillStyle = '#191F28'; g.font = '800 40px ' + F; g.fillText('다음은요', 90, y + 68);
    yy = y + 68;
    G.next.forEach(function (n, i) {
      yy += 78;
      g.fillStyle = '#3182F6'; g.font = '800 36px ' + F; g.fillText(String(i + 1), 100, yy);
      g.fillStyle = '#333D4B'; g.font = '600 36px ' + F; g.fillText(n, 150, yy);
    });
    y += h + 40;
    g.fillStyle = '#191F28'; g.font = '700 36px ' + F; g.fillText(G.ask, 72, y + 30);
    g.fillStyle = '#8B95A1'; g.font = '500 28px ' + F; g.fillText('※ ' + G.note, 72, y + 100);
    if (G.me || G.tel) { g.fillStyle = '#4E5968'; g.font = '700 32px ' + F; g.fillText('담당 설계사 ' + [G.me, G.tel].filter(Boolean).join(' · '), 72, y + 190); }
    return cv;
  }
  function guideImg() {
    if (!guideLines().rows.length) return;
    guideCanvas().toBlob(function (blob) {
      if (!blob) { say('그림을 만들지 못했습니다 — 「글로 복사」 를 써 주세요'); return; }
      var name = '청구접수_안내.png', f = null;
      try { f = new File([blob], name, { type: 'image/png' }); } catch (e) { f = null; }
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
        navigator.share({ files: [f], title: '보험금 청구 접수 안내' }).catch(function () {});
      } else {
        var u = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = u; a.download = name; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000);
        say('그림을 내려받았습니다 — 카톡에 붙여 보내 주세요');
      }
    }, 'image/png');
  }

  /* 🗂 판 X947 — 전체 청구 한 판 (사장님 말씀 2026-12-15 「전체 청구 한판 만들고 머지해」)
     모든 고객의 청구 기록(claims)을 상태별로 한 화면에 모읍니다. 줄을 누르면 그 분 「🧾 청구」 로 갑니다.
     ★ 서버는 이 탭을 처음 열 때 <b>한 번만</b> 읽습니다 — 다시 읽기는 단추를 누를 때만 (7번 · 되풀이 부름 0).
     ★ 서버 규칙이 옛 것이면(clmReady ≠ ok) 읽지 않습니다 — 팀장도 병력을 볼 수 있는 판이라 (3번).
     ★ 이름은 가림이 기본 · 「👁 이름 보기」 를 눌러야 벗깁니다 (3번 · 새 화면).
     ★ 지급액은 적힌 줄만 원 단위로 · 안 적었으면 「금액 모름」 — 0원으로 세지 않습니다 (1번). */
  var BD = { rows: null, busy: false, err: '', tried: false, st: 'all', real: false };
  var BD_FIRST = ['supplement', 'reappeal', 'intake'];
  function bdLoad(force) {
    if (BD.busy || (BD.tried && !force)) return;
    BD.tried = true;
    if (typeof clmReady === 'function' && clmReady() !== 'ok') { BD.err = 'rule'; return; }
    var sb = (typeof osClient === 'function') ? osClient() : null;
    if (!sb) { BD.err = '로그인 뒤에 불러올 수 있습니다'; return; }
    BD.busy = true; BD.err = '';
    sb.from('claims').select('id,client_id,status,diagnosis,treated_at,payout_amount,docs_json,updated_at').order('updated_at', { ascending: false }).limit(500)
      .then(function (r) {
        BD.busy = false;
        if (r && r.error) { BD.err = String(r.error.message || '').slice(0, 80); redraw(); return; }
        BD.rows = (r && r.data) || []; redraw();
      }, function (e) { BD.busy = false; BD.err = (e && e.message) || '네트워크 오류'; redraw(); });
  }
  /* 세는 자는 이것 하나 — 칩의 수와 줄이 같은 자를 부릅니다 (5번) */
  function bdSum(rows) {
    var cnt = {}, sum = 0, unk = 0;
    (rows || []).forEach(function (r) {
      cnt[r.status] = (cnt[r.status] || 0) + 1;
      if (r.status === 'paid' || r.status === 'reduced') {
        if (r.payout_amount == null || r.payout_amount === '') unk++;
        else sum += Number(r.payout_amount) || 0;
      }
    });
    return { n: (rows || []).length, cnt: cnt, sum: sum, unk: unk };
  }
  function bdList(rows, st) {
    var ord = BD_FIRST.concat(stOrder().filter(function (k) { return BD_FIRST.indexOf(k) < 0; }));
    var rk = function (s) { var i = ord.indexOf(s); return i < 0 ? 99 : i; };
    return (rows || []).filter(function (r) { return st === 'all' || r.status === st; }).slice().sort(function (a, b) {
      return (rk(a.status) - rk(b.status)) || (String(b.updated_at || '') < String(a.updated_at || '') ? -1 : String(b.updated_at || '') > String(a.updated_at || '') ? 1 : 0);
    });
  }
  function bdName(cid, real) {
    if (real == null) real = BD.real;
    var L = (typeof OSC !== 'undefined' && OSC.list) || [], i, n = '';
    for (i = 0; i < L.length; i++) if (String(L[i].id) === String(cid)) { n = L[i].name || ''; break; }
    if (!n) return '명단에 없는 고객';
    if (real) return n;
    return (typeof osMaskName === 'function') ? osMaskName(n) : n.charAt(0) + '○○';
  }
  function bdCos(r) {
    var seen = {}, o = [];
    (((r.docs_json || {}).sent) || []).forEach(function (x) { if (x && x.co && !seen[x.co]) { seen[x.co] = 1; var c = coByKey(x.co); o.push(c ? c.name : x.co); } });
    return o;
  }
  /* ⬇ 판 X964 — 청구 기록 엑셀(CSV) 내려받기 (사장님 말씀 2026-12-16 「그 다음것 해」 · 앞서 고른 것 B)
     ★ 이미 받아 둔 줄(BD.rows)만 씁니다 — 서버를 또 부르지 않습니다 (7번). 칩으로 좁혔으면 보이는 것만.
     ★ 이름은 가림이 기본 · 진단명 칸도 없습니다. 「👁 이름 보기」 를 켰을 때만 실명 · 진단명이 들어가고,
       그때는 「기기 밖으로 나갈 수 있는 파일」 이라고 한 번 더 묻습니다 (3번 · 내보내기는 가림이 기본).
     ★ 지급액은 적힌 줄만 원 단위 숫자로 · 안 적었으면 「모름」 — 0 으로 적지 않습니다 (1번).
     ★ = + - @ 로 시작하는 칸은 앞에 ' 를 붙여 엑셀이 식으로 읽지 않게 합니다. */
  function bdCsv(rows, st, real) {
    var cell = function (v) {
      v = v == null ? '' : String(v);
      if (/^[=+\-@]/.test(v)) v = "'" + v;
      return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
    };
    var head = ['상태', '고객', '치료일', '보낸 보험사', '지급액(원)', '고친 날'].concat(real ? ['진단명'] : []);
    var out = [head.map(cell).join(',')];
    bdList(rows, st).forEach(function (r) {
      var pay = (r.status === 'paid' || r.status === 'reduced') ? ((r.payout_amount == null || r.payout_amount === '') ? '모름' : String(Number(r.payout_amount) || 0)) : '';
      var row = [stName(r.status), bdName(r.client_id, real), r.treated_at ? String(r.treated_at).slice(0, 10) : '', bdCos(r).join(' · '), pay, r.updated_at ? String(r.updated_at).slice(0, 10) : ''];
      if (real) row.push(r.diagnosis || '');
      out.push(row.map(cell).join(','));
    });
    return out.join('\r\n');
  }
  function bdExport() {
    if (!BD.rows || !BD.rows.length) return false;
    var real = !!BD.real;
    if (real && !window.confirm('실명과 진단명이 든 파일입니다. 내려받은 파일은 이 앱 밖(메일 · 카톡 · 다른 기기)으로 나갈 수 있습니다.\n그래도 실명으로 내려받을까요? (아니오를 누르면 아무것도 내려받지 않습니다 — 「🙈 이름 가리기」 로 바꾸면 가린 파일이 나갑니다)')) return false;
    var csv = bdCsv(BD.rows, BD.st, real), d = new Date();
    var nm = '청구기록_' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2) + (BD.st !== 'all' ? '_' + stName(BD.st) : '') + (real ? '_실명' : '') + '.csv';
    if (typeof osCsvDown === 'function') return osCsvDown(nm, csv);
    return false;
  }
  function boardView() {
    css();
    if (!BD.tried) bdLoad(false);
    var h = '<div class="cls-card"><div class="cls-h">🗂 전체 청구 한 판</div>' +
      '<div class="cls-s">모든 고객의 청구 기록을 상태별로 모았습니다. 줄을 누르면 그 분 「🧾 청구」 로 갑니다. 보완 필요 · 재심 · 접수가 위에 섭니다.</div>';
    if (BD.err === 'rule') return h + '<div class="cls-s" style="margin-top:10px"><b>서버 규칙이 아직 옛 것이거나 못 읽었습니다</b> — 그 판에서는 팀장도 청구를 볼 수 있어, 모아 보이지 않습니다. 시스템 점검에서 준비 SQL 을 먼저 올려 주세요.</div></div>';
    if (BD.busy) return h + '<div class="cls-s" style="margin-top:10px">불러오는 중…</div></div>';
    if (BD.err) return h + '<div class="cls-s" style="margin-top:10px">불러오지 못했습니다 — ' + esc(BD.err) + '</div>' +
      '<div class="cls-acts" style="margin-top:8px"><button type="button" class="cls-btn" onclick="clsBoardLoad()">🔄 다시 불러오기</button></div></div>';
    if (!BD.rows) return h + '</div>';
    var V = bdSum(BD.rows), L = bdList(BD.rows, BD.st);
    var chip = function (k, t, n) { return '<button type="button" class="cls-chip' + (BD.st === k ? ' on' : '') + '" onclick="clsBoardSt(\'' + k + '\')">' + esc(t) + ' <b>' + n + '</b></button>'; };
    h += '<div class="cls-chips" style="margin-top:10px">' + chip('all', '전체', V.n) +
      BD_FIRST.concat(stOrder().filter(function (k) { return BD_FIRST.indexOf(k) < 0; })).filter(function (k) { return V.cnt[k]; })
        .map(function (k) { return chip(k, stName(k), V.cnt[k]); }).join('') + '</div>';
    if (V.cnt.paid || V.cnt.reduced) h += '<div class="cls-s" style="margin-top:6px">지급 · 감액 ' + ((V.cnt.paid || 0) + (V.cnt.reduced || 0)) + '건 — 적힌 지급액 합 <b>' + V.sum.toLocaleString('ko-KR') + '원</b>' + (V.unk ? ' · 금액 모름 ' + V.unk + '건(합에 안 넣음)' : '') + '</div>';
    h += '<div class="cls-acts" style="margin-top:8px"><button type="button" class="cls-btn g" onclick="clsBoardReal()">' + (BD.real ? '🙈 이름 가리기' : '👁 이름 보기') + '</button>' +
      '<button type="button" class="cls-btn g" onclick="clsBoardLoad()">🔄 다시 불러오기</button>' +
      (V.n ? '<button type="button" class="cls-btn g" onclick="clsBoardCsv()">⬇ 엑셀로 내려받기' + (BD.real ? ' (실명)' : '') + '</button>' : '') + '</div>';
    if (!V.n) return h + '<div class="cls-s" style="margin-top:10px">아직 적힌 청구가 없습니다 — 보험사로 보내면 그 분 청구 이력에 저절로 남고, 여기에 모입니다.</div></div>';
    h += '<div class="cls-bd">' + L.slice(0, 200).map(function (r) {
      var cos = bdCos(r), amt = (r.status === 'paid' || r.status === 'reduced') ? (r.payout_amount == null || r.payout_amount === '' ? ' · 금액 모름' : ' · ' + Number(r.payout_amount).toLocaleString('ko-KR') + '원') : '';
      return '<button type="button" class="cls-bd-r' + (BD_FIRST.indexOf(r.status) >= 0 ? ' hot' : '') + '" onclick="clsBoardGo(\'' + esc(r.client_id) + '\')">' +
        '<span class="cls-bd-st">' + esc(stName(r.status)) + '</span>' +
        '<b>' + esc(bdName(r.client_id)) + '</b>' + (r.diagnosis ? ' · ' + esc(r.diagnosis) : '') +
        '<span class="cls-s">' + esc(r.treated_at ? String(r.treated_at).slice(0, 10) : '치료일 모름') + (cos.length ? ' · ' + esc(cos.join(', ')) : '') + esc(amt) + '</span></button>';
    }).join('') + '</div>' + (L.length > 200 ? '<div class="cls-s">앞의 200건만 보였습니다 — 위 칩으로 좁혀 보세요.</div>' : '') +
      '<div class="cls-s" style="margin-top:8px">지급 여부 · 금액은 보험사 심사 결과에 따릅니다. 이 화면은 적어 둔 기록을 모아 보일 뿐입니다.</div></div>';
    return h;
  }

  /* 💰 판 X944 — 지급 결과 안내 (사장님 말씀 2026-12-15 「지급 결과 안내 툴도 만들어줘」)
     고객 창 「🧾 청구」 의 <b>지급 · 감액 지급 · 부지급</b> 줄에서 고객님께 보낼 세로 한 장 · 글.
     ★★ 금액은 <b>그 청구 줄에 적힌 지급액(원)만</b> 씁니다 — 지어 적지 않습니다 (1번 · 4번).
        금액이 들어가는 안내는 보내기 전에 <b>「보험사 안내문의 금액과 같나요?」</b> 를 한 번 묻습니다 — 잘못 나간 금액은 되돌릴 수 없습니다.
        금액을 안 적은 줄은 「보험사 안내문으로 확인해 주세요」 로만 적습니다 (null ≠ 0).
     ★★ <b>부지급</b>은 글로 결과를 통보하지 않습니다 — 금액 · 「부지급」 낱말 없이 「전화로 자세히 말씀드릴게요」 로 시간을 여쭙습니다.
     ★ 「고객님」 · 이름 · 진단명 없음 (3번). 보험사는 그 청구 줄의 보낸 기록(docs_json.sent)에 있는 것만 — 없으면 줄을 안 세웁니다 (1번). */
  var RES_OK = { paid: '지급', reduced: '일부 지급(감액)' };
  function resCan(row) { return !!row && (!!RES_OK[row.status] || row.status === 'denied'); }
  function resCos(row) {
    var s = row && row.docs_json && row.docs_json.sent, o = [];
    (s && s.length ? s : []).forEach(function (x) { if (x && x.co && o.indexOf(x.co) < 0) o.push(String(x.co)); });
    return o;
  }
  function resultLines(row) {
    var me = lsGet(ME_KEY, {}), prof = (typeof OS !== 'undefined' && OS.profile) || {};
    var paid = !!RES_OK[row.status];
    var amt = (paid && row.payout_amount != null && row.payout_amount !== '') ? Math.round(Number(row.payout_amount)) : null;
    if (amt != null && !isFinite(amt)) amt = null;
    return {
      paid: paid, cos: resCos(row), res: paid ? RES_OK[row.status] : '', amt: amt,
      title: paid ? '보험금 심사 결과를 알려 드려요' : '보험금 심사 결과가 나왔어요',
      hi: '고객님, 기다려 주셔서 고마워요.',
      ask: paid ? '보험사 지급 안내문과 같은지 한 번 더 확인해 주시겠어요?' : '전화로 자세히 말씀드리고 싶은데, 편하신 시간이 있으실까요?',
      note: paid ? '지급 내역은 보험사 지급 안내문이 기준입니다.' : '보험사 안내문을 함께 보며 차근차근 말씀드릴게요.',
      me: prof.name || '', tel: me.tel || ''
    };
  }
  function resultRows(G) {
    var R = [];
    if (G.cos.length) R.push(['보험사', G.cos.join(', ')]);
    if (G.paid) {
      R.push(['결과', G.res]);
      R.push(['지급액', G.amt != null ? G.amt.toLocaleString('ko-KR') + '원' : '보험사 안내문으로 확인해 주세요']);
    }
    return R;
  }
  function resultText(row) {
    var G = resultLines(row), t = '[' + G.title + ']\n' + G.hi + '\n';
    var R = resultRows(G);
    if (R.length) t += '\n' + R.map(function (r) { return '■ ' + r[0] + ' : ' + r[1]; }).join('\n') + '\n';
    t += '\n' + G.ask + '\n※ ' + G.note;
    if (G.me || G.tel) t += '\n\n담당 설계사 ' + [G.me, G.tel].filter(Boolean).join(' · ');
    return t;
  }
  function resultCanvas(row) {
    var G = resultLines(row), R = resultRows(G), W = 1080, F = '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
    var box = R.length ? 70 + R.length * 92 : 0;
    var H = 300 + (box ? box + 40 : 0) + 200 + ((G.me || G.tel) ? 90 : 0);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    g.fillStyle = '#F2F4F6'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#3182F6'; g.font = '800 34px ' + F; g.fillText('보험금 심사 결과 안내', 72, 110);
    g.fillStyle = '#191F28'; g.font = '800 54px ' + F; g.fillText(G.title, 72, 190);
    g.fillStyle = '#4E5968'; g.font = '600 38px ' + F; g.fillText(G.hi, 72, 250);
    var y = 300;
    if (box) {
      g.fillStyle = '#fff'; rr(g, 48, y, W - 96, box, 32); g.fill();
      var yy = y + 30;
      R.forEach(function (r) {
        yy += 92;
        g.fillStyle = '#6B7684'; g.font = '600 34px ' + F; g.fillText(r[0], 96, yy);
        g.fillStyle = r[0] === '지급액' && G.amt != null ? '#3182F6' : '#191F28';
        g.font = (r[0] === '지급액' && G.amt != null ? '800 46px ' : '700 36px ') + F; g.fillText(r[1], 300, yy);
      });
      y += box + 40;
    }
    g.fillStyle = '#191F28'; g.font = '700 36px ' + F; g.fillText(G.ask, 72, y + 30);
    g.fillStyle = '#8B95A1'; g.font = '500 28px ' + F; g.fillText('※ ' + G.note, 72, y + 100);
    if (G.me || G.tel) { g.fillStyle = '#4E5968'; g.font = '700 32px ' + F; g.fillText('담당 설계사 ' + [G.me, G.tel].filter(Boolean).join(' · '), 72, y + 190); }
    return cv;
  }
  /* 금액이 나가면 한 번 묻습니다 — 같다고 하실 때만 만듭니다 */
  function resultSure(row) {
    var G = resultLines(row);
    if (G.amt == null) return true;
    return window.confirm('지급액 ' + G.amt.toLocaleString('ko-KR') + '원 — 보험사 지급 안내문의 금액과 같나요?\n같을 때만 「확인」 을 눌러 주세요. 다르면 고객 창 「🧾 청구」 에서 먼저 고쳐 주세요.');
  }
  function resultShare(row, mode) {
    if (!resCan(row) || !resultSure(row)) return false;
    if (mode === 'copy') { if (typeof copyText === 'function') copyText(resultText(row)); return true; }
    resultCanvas(row).toBlob(function (blob) {
      if (!blob) { say('그림을 만들지 못했습니다 — 「글」 을 써 주세요'); return; }
      var name = '청구결과_안내.png', f = null;
      try { f = new File([blob], name, { type: 'image/png' }); } catch (e) { f = null; }
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) {
        navigator.share({ files: [f], title: '보험금 심사 결과 안내' }).catch(function () {});
      } else {
        var u = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = u; a.download = name; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000);
        say('그림을 내려받았습니다 — 카톡에 붙여 보내 주세요');
      }
    }, 'image/png');
    return true;
  }

  /* 📄 판 X921 — 회사 청구서 양식 채우기 (사장님 말씀 2026-12-14 「머지하고 그 다음것해」 · 남은 B).
     ★ 회사 양식은 <b>이 기기 안(IndexedDB)에만</b> 둡니다 — 서버 · 공개 주소 · 기기 나눔(localStorage 동기화)으로 안 갑니다 (9번).
       그래서 저장소에도 양식 파일을 넣지 않았습니다. 사장님이 회사 양식 PDF 를 한 번 넣으시면 됩니다.
     ★ 칸 자리(어디에 무엇을 적나)만 apex_cls_tpl_v1 에 남깁니다 — 숫자(0~1 자리)뿐이라 본인 기기끼리 나눠도 됩니다.
     ★ 채우는 칸은 FORM_F 표 하나 (5번). 서명 칸에는 <b>고객이 직접</b> 한 서명만 놓습니다.
     👤 판 X999 — 고객 창에 담아 둔 <b>주민번호 · 주소 · 이메일 · 계좌</b>를 불러와 채웁니다(pinfo · 아래).
       ★ 사람을 알아보는 값(이름 · 주민번호 · 생년월일 · 주소 · 이메일 · 계좌)은 「실명 · 인적사항 넣기」 를 켰을 때만 (스위치 하나 · 3번).
       ★ 칸마다 fx(바로 팩스 — 우리 서버를 지남)를 받습니다. fx 이면 <b>주민번호 · 계좌 칸은 빈칸</b>
         (사장님 결정 2026-12-17 「팩스는 빈칸으로」). 폰에서 만드는 PDF · 사진에는 들어갑니다 — 이 기기에서 보험사로 바로 갑니다. */
  var TPL_KEY = 'apex_cls_tpl_v1';
  var FORM_F = [
    ['nm', '피보험자 이름', function () { var c = cur(); return (c && S.real) ? String(c.name || '') : ''; }],
    ['rrn', '주민등록번호', function (fx) { return (S.real && !fx) ? rrnFmt(pinfo().rrn) : ''; }],
    ['rrn1', '주민번호 앞자리', function (fx) { return (S.real && !fx) ? pinfo().rrn.slice(0, 6) : ''; }],
    ['rrn2', '주민번호 뒷자리', function (fx) { return (S.real && !fx) ? pinfo().rrn.slice(6) : ''; }],
    /* 📐 판 X1019 — 양식이 「- 　*****」 처럼 뒷자리 첫 글자만 받는 곳 */
    ['rrng', '주민번호 뒷자리 첫 글자', function (fx) { return (S.real && !fx) ? pinfo().rrn.slice(6, 7) : ''; }],
    ['birth', '생년월일', function () { return S.real ? pinfo().birth : ''; }],
    ['ph', '고객 연락처', function () { var c = cur(); return (c && c.phone) ? String(c.phone) : ''; }],
    /* 📐 판 X1019 — 양식에 「-  -」 가 찍혀 있는 연락처 칸. 나눌 수 없는 번호는 안 적습니다 (1번) */
    ['ph1', '연락처 앞', function () { return phPart(0); }],
    ['ph2', '연락처 가운데', function () { return phPart(1); }],
    ['ph3', '연락처 끝', function () { return phPart(2); }],
    ['addr', '주소', function () { return S.real ? pinfo().addr : ''; }],
    ['email', '이메일', function () { return S.real ? pinfo().email : ''; }],
    ['bank', '은행', function (fx) { var a = pinfo().acct; return (S.real && !fx && a) ? a.bank : ''; }],
    ['acct', '계좌번호', function (fx) { var a = pinfo().acct; return (S.real && !fx && a) ? a.no : ''; }],
    ['holder', '예금주', function (fx) { var a = pinfo().acct, c = cur(); return (S.real && !fx && a) ? (a.holder || (c ? String(c.name || '') : '')) : ''; }],
    ['tx', '치료(사고)일', function () { return ymdOf(S.tx); }],
    /* 📐 판 X1003 — 양식이 「년 · 월 · 일」 칸을 따로 둔 곳(앞에 「20」 이 찍혀 있으면 두 자리) */
    ['tyy', '치료일 · 년', function () { return dpart(S.tx, 0); }],
    ['ty2', '치료일 · 년(두 자리)', function () { return dpart(S.tx, 0).slice(2); }],
    ['tmm', '치료일 · 월', function () { return dpart(S.tx, 1); }],
    ['tdd', '치료일 · 일', function () { return dpart(S.tx, 2); }],
    /* 📐 판 X1025 — 월 · 일을 두 칸에 한 글자씩 적는 양식(흥국생명) — 3월은 「03」 */
    ['tm0', '치료일 · 월(두 칸)', function () { var v = dpart(S.tx, 1); return v ? ('0' + v).slice(-2) : ''; }],
    ['td0', '치료일 · 일(두 칸)', function () { var v = dpart(S.tx, 2); return v ? ('0' + v).slice(-2) : ''; }],
    ['dx', '진단명 · 사고 내용', function () { return S.dx || ''; }],
    ['hosp', '병원', function () { return S.hosp || ''; }],
    ['memo', '청구 내용', function () { return S.memo || ''; }],
    ['date', '작성일', function () { var d = new Date(); return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.'; }],
    ['wyy', '작성일 · 년', function () { return dpart(cmDay(), 0); }],
    ['wy2', '작성일 · 년(두 자리)', function () { return dpart(cmDay(), 0).slice(2); }],
    ['wmm', '작성일 · 월', function () { return dpart(cmDay(), 1); }],
    ['wdd', '작성일 · 일', function () { return dpart(cmDay(), 2); }],
    ['wm0', '작성일 · 월(두 칸)', function () { var v = dpart(cmDay(), 1); return v ? ('0' + v).slice(-2) : ''; }],
    ['wd0', '작성일 · 일(두 칸)', function () { var v = dpart(cmDay(), 2); return v ? ('0' + v).slice(-2) : ''; }],
    ['me', '설계사 · 연락처', function () { var pn = (window.OS && window.OS.profile && window.OS.profile.name) || '', me = lsGet(ME_KEY, {}); return [pn, me.tel || ''].filter(Boolean).join(' '); }],
    ['sign', '고객 서명', function () { return S.sign ? '✍ 서명' : ''; }]
  ];
  function phPart(i) {
    var c = cur(), v = c && c.phone ? String(c.phone) : '', d = v.replace(/\D/g, ''), m = v.split('-');
    if (m.length === 3 && m.every(function (x) { return /^\d+$/.test(x); })) return m[i];
    if (d.length === 11) return [d.slice(0, 3), d.slice(3, 7), d.slice(7)][i];
    if (d.length === 10) return (/^02/.test(d) ? [d.slice(0, 2), d.slice(2, 6), d.slice(6)] : [d.slice(0, 3), d.slice(3, 6), d.slice(6)])[i];
    return '';
  }
  var FX_BLANK = ['rrn', 'rrn1', 'rrn2', 'rrng', 'bank', 'acct', 'holder'];   /* 바로 팩스에서 빈칸이 되는 칸 — 화면 말 · 자가 이 표를 같이 봅니다 (5번) */
  function fVal(k, fx) { for (var i = 0; i < FORM_F.length; i++) if (FORM_F[i][0] === k) return FORM_F[i][2](!!fx); return ''; }
  /* 📝 판 X1091 — 진단명 칸이 따로 없는 양식(현대해상 「치료경위」 · 처브 · 교보 … 17곳)은 진단명을 「청구 내용」 칸에 함께 적습니다.
     전에는 적으신 진단명이 그 양식 어디에도 안 들어가 그 칸이 빈칸으로 나갔습니다. 두 칸이 다 있는 양식은 그대로 따로 (같은 말을 두 번 안 적음) */
  function memoDx(t) { return !!(t && t.f.some(function (m) { return m.k === 'memo'; }) && !t.f.some(function (m) { return m.k === 'dx'; })); }
  function fValT(k, fx, t) {
    if (k !== 'memo' || !memoDx(t)) return fVal(k, fx);
    var a = S.dx || '', b = S.memo || '';
    return a && b && a !== b ? a + ' · ' + b : (a || b);
  }
  /* 화면에 보일 때는 가립니다 — 종이에만 다 적힙니다 (3번) */
  function fShow(k) {
    var v = fVal(k);
    if (!v) return '';
    if (k === 'rrn') return rrnMask(pinfo().rrn);
    if (k === 'rrn2') return String(v).slice(0, 1) + '******';   /* 📐 판 X1019 — 뒷자리도 화면에서는 가립니다 (3번) */
    if (k === 'acct') { var d = String(v).replace(/[^0-9]/g, ''); return '끝 ' + d.slice(-4); }
    return v;
  }

  /* 👤 판 X999 — 청구서에 들어갈 것 (사장님 말씀 2026-12-17 「응 그렇게 해 그리고 청구가 실제로 되는지가 중요한데
     기능만 계속 만들지 말고 내용이 각 보험사에 올릴수 있도록 해서 만들어」)
     ★ 이 파일은 값을 <b>따로 담지 않습니다</b>. 묻는 곳은 하나씩 — 주민번호 cmRrnOf(금고) · 주소 · 이메일 cinOf · 계좌 cinAcctOf (5번).
     ★ 「없음」 과 「잠겨 있음」 을 가릅니다 — 금고가 잠겼으면 비어 있다고 하지 않습니다 (1번).
     ★ 고유식별(주민번호) 동의가 없다고 아는 분은 주민번호를 안 씁니다 (✅ 동의 · cnsLocked). */
  function birthOf(r) {
    var cen = { '1': 1900, '2': 1900, '5': 1900, '6': 1900, '3': 2000, '4': 2000, '7': 2000, '8': 2000, '9': 1800, '0': 1800 }[r.charAt(6)];
    var y = cen + (+r.slice(0, 2)), m = +r.slice(2, 4), d = +r.slice(4, 6);
    if (!cen || !(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return '';
    return y + '. ' + m + '. ' + d + '.';
  }
  function rrnFmt(r) { return r ? r.slice(0, 6) + '-' + r.slice(6) : ''; }
  function rrnMask(r) { return r ? r.slice(0, 6) + '-' + r.charAt(6) + '******' : ''; }
  function dpart(v, i) { var p = String(v || '').split('-'); return p.length === 3 ? String(i ? +p[i] : p[0]) : ''; }
  function cmDay() { return dayKey(); }
  function ymdOf(v) { var p = String(v || '').split('-'); return p.length === 3 ? (+p[0]) + '. ' + (+p[1]) + '. ' + (+p[2]) + '.' : ''; }
  function pinfo() {
    var c = cur(), o = { rrn: '', birth: '', addr: '', email: '', acct: null };
    if (!c) return o;
    var id = String(c.id);
    o.uidNo = typeof cnsLocked === 'function' && cnsLocked(id, 'uid');
    var r = (!o.uidNo && typeof cmRrnOf === 'function') ? String(cmRrnOf(id) || '').replace(/[^0-9]/g, '') : '';
    o.rrnLocked = !r && !o.uidNo && typeof vltOn === 'function' && vltOn() && !(typeof vltOpen === 'function' && vltOpen());
    o.rrn = r.length === 13 ? r : '';
    o.birth = o.rrn ? birthOf(o.rrn) : '';
    var ci = typeof cinOf === 'function' ? cinOf(id) : null;
    o.addr = (ci && ci.addr) || ''; o.email = (ci && ci.email) || '';
    var a = typeof cinAcctOf === 'function' ? cinAcctOf(id) : null;
    o.acctLocked = !!(a && a.locked); o.acct = (a && !a.locked && (a.bank || a.no)) ? a : null;
    return o;
  }
  /* 무엇이 비었나 — 화면 · 앱 올리기 도우미가 이것 하나를 봅니다 (5번) */
  function pinfoMiss(P) {
    var c = cur(), m = [];
    if (!P.rrn) m.push('주민번호'); if (!P.addr) m.push('주소'); if (!P.acct) m.push('계좌');
    if (!(c && c.phone)) m.push('연락처'); if (!S.tx) m.push('치료(사고)일'); if (!S.dx) m.push('진단명'); if (!S.hosp) m.push('병원');
    return m;
  }
  /* 🏷 판 X1213 — 칸 이름을 위에 적습니다. 자리글(placeholder)만 두면 폰 폭에서 잘리고, 날짜 칸은 「연도-월-일」 만 보여
     무슨 날인지 몰랐습니다. 자리글은 예시만 */
  function fld(lb, inp) { return '<label class="cls-fld"><span class="cls-lb">' + lb + '</span>' + inp + '</label>'; }
  function pinfoHtml() {
    var c = cur(); if (!c) return '';
    var P = pinfo(), id = esc(String(c.id));
    var go = function (t) { return ' <button type="button" class="cls-btn g" style="min-height:36px;padding:0 10px" onclick="clsCusDoc()">' + t + '</button>'; };
    function row(l, v) { return '<div class="cls-pi-r"><span class="l">' + l + '</span><span class="v">' + v + '</span></div>'; }
    var rr = P.uidNo ? '<i>고유식별 동의가 없어 안 씁니다</i>' : (P.rrn ? esc(rrnMask(P.rrn)) : (P.rrnLocked ? '<i>🔐 잠겨 있음 — 없는 것이 아닙니다</i>' + go('금고 열기') : '<i>비어 있음</i>' + go('적기')));
    var ac = P.acct ? esc((P.acct.bank || '은행 모름') + ' · 끝 ' + String(P.acct.no || '').replace(/[^0-9]/g, '').slice(-4) + (P.acct.holder ? ' · 예금주 ' + P.acct.holder : '')) :
      (P.acctLocked ? '<i>🔐 잠겨 있음</i>' + go('금고 열기') : '<i>비어 있음</i>' + go('적기'));
    var miss = pinfoMiss(P);
    var h = '<div class="cls-pi"><div class="cls-h" style="margin-top:10px">🧾 청구서에 들어갈 것 <span class="cls-s">— 고객 창에서 불러왔습니다</span></div>' +
      row('피보험자', esc(curName(c)) + (S.real ? '' : ' <i>(가림 — 위 스위치를 켜야 실명이 들어갑니다)</i>')) +
      row('주민번호', rr) +
      row('생년월일', P.birth ? esc(P.birth) + ' <i>(주민번호에서)</i>' : '<i>주민번호에서 읽습니다</i>') +
      row('연락처', c.phone ? esc(String(c.phone)) : '<i>비어 있음</i>') +
      row('주소', P.addr ? esc(P.addr) : '<i>비어 있음</i>' + go('적기')) +
      row('이메일', P.email ? esc(P.email) : '<i>비어 있음</i>') +
      row('받을 계좌', ac) +
      '<div style="display:flex;gap:8px;margin-top:8px">' + fld(S.kind === 'acc' ? '사고일' : '치료일', '<input class="cls-in" type="date" id="clsTx" title="치료(사고)받은 날" value="' + esc(S.tx) + '" onchange="clsRecIn()">') +
      fld('병원', '<input class="cls-in" id="clsHosp" placeholder="병원 이름" value="' + esc(S.hosp) + '" onchange="clsRecIn()">') + '</div>' +
      '<div style="margin-top:8px">' + fld('청구 금액 (대략 · 만원)', '<input class="cls-in" id="clsAmt" type="number" inputmode="numeric" min="0" step="1" placeholder="예: 50" value="' + esc(S.amt) + '" onchange="clsRecIn()">') + '<div class="cls-s">만원 — 회사마다 팩스로 받는 금액에 한도가 있어 견줘 봅니다 (저장 안 함)</div></div>' +
      '<div class="cls-chips" style="margin-top:8px">' + [['ill', '🤒 질병'], ['acc', '🩹 다침(재해)']].map(function (o) {
        return '<button type="button" class="cls-chip' + (S.kind === o[0] ? ' on' : '') + '" onclick="clsKind(\'' + o[0] + '\')">' + (S.kind === o[0] ? '✓ ' : '') + o[1] + '</button>';
      }).join('') + '</div>' +
      '<div class="cls-s">「다침(재해)」 을 고르면 <b>「사고내용(질병제외)」 칸</b>이 있는 양식(NH농협생명 · 미래에셋 · 한화생명)에 사고일 · 경위가 들어갑니다. 질병이거나 안 고르면 그 칸은 비웁니다.</div>' +
      '<div style="margin-top:8px">' + fld(S.kind === 'acc' ? '진단명 · 사고 내용' : '진단명', '<input class="cls-in" id="clsDx" placeholder="예: 손목 골절" value="' + esc(S.dx) + '" onchange="clsRecIn()">') + '<div class="cls-s">청구서 양식 · 청구 이력 · 팩스 표지에 들어갑니다.</div></div>' +
      '<div class="cls-s" style="margin-top:6px">' + (miss.length ? '빈 칸: <b>' + esc(miss.join(' · ')) + '</b> — 비어 있으면 양식에도 빈칸으로 나갑니다(고객이 손으로 적습니다). 지어 채우지 않습니다.' : '✅ 청구서에 들어갈 것이 다 있습니다.') + '</div>' +
      '<div class="cls-s">주민번호 · 계좌는 <b>폰에서 만드는 PDF · 사진</b>(보험사 앱 · 메일 · 내 팩스 앱)에만 들어갑니다. <b>「📠 앱에서 바로 팩스」</b>는 우리 서버를 지나므로 그 칸을 <b>빈칸</b>으로 보냅니다.</div>' +
      '<div class="cls-acts"><button type="button" class="cls-btn' + (S.sign ? ' g' : '') + '" onclick="clsSign()">' + (S.sign ? '✍ 서명 다시 받기 (받음 ✓)' : '✍ 고객 서명 받기') + '</button></div>' +
      '</div>';
    return h;
  }

  /* ✍ 고객 서명 — <b>고객이 직접</b>. 이 화면 기억(S.sign)에만 · 저장 0 · 다른 고객으로 가면 지웁니다 (3번) */
  function signOpen() {
    if (!cur()) { say('고객 창에서 고객을 먼저 열어 주세요'); return; }
    var old = document.getElementById('clsSign'); if (old) old.remove();
    var w = document.createElement('div'); w.id = 'clsSign'; w.className = 'cls-sign';
    w.innerHTML = '<div class="cls-sign-in"><div class="cls-h">✍ 고객님 서명</div>' +
      '<div class="cls-s"><b>고객님이 직접</b> 서명해 주세요 — 설계사가 대신 서명하면 안 됩니다. 이 서명은 이 화면에만 있고 <b>저장하지 않습니다</b>.</div>' +
      '<canvas width="900" height="340"></canvas>' +
      '<div class="cls-acts"><button type="button" class="cls-btn" data-a="ok">다 했어요</button><button type="button" class="cls-btn g" data-a="clr">다시</button><button type="button" class="cls-btn g" data-a="no">그만</button></div></div>';
    document.body.appendChild(w);
    var cv = w.querySelector('canvas'), g = cv.getContext('2d'), drew = false, on = false;
    g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#111';
    function pt(e) { var b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * cv.width / b.width, (e.clientY - b.top) * cv.height / b.height]; }
    cv.addEventListener('pointerdown', function (e) { on = true; var p = pt(e); g.beginPath(); g.moveTo(p[0], p[1]); try { cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    cv.addEventListener('pointermove', function (e) { if (!on) return; var p = pt(e); g.lineTo(p[0], p[1]); g.stroke(); drew = true; e.preventDefault(); });
    cv.addEventListener('pointerup', function () { on = false; });
    cv.addEventListener('pointercancel', function () { on = false; });
    w.addEventListener('click', function (e) {
      var a = e.target && e.target.getAttribute && e.target.getAttribute('data-a');
      if (a === 'clr') { g.clearRect(0, 0, cv.width, cv.height); drew = false; }
      else if (a === 'no') w.remove();
      else if (a === 'ok') {
        if (!drew) { say('서명이 비어 있습니다'); return; }
        S.sign = cv.toDataURL('image/png'); S.built = {}; w.remove(); redraw(); say('서명을 받았습니다 — 청구서 양식의 서명 칸에 놓입니다');
      }
    });
  }
  function signImg() {
    if (!S.sign) return Promise.resolve(null);
    return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = S.sign; });
  }

  /* 📱 보험사 앱 · 홈페이지에 올리기 — 서류를 <b>한 장씩 사진(JPEG)</b>으로. 팩스 표지는 안 넣습니다.
     앱은 <b>고객 본인 인증</b>으로 들어가므로 앱이 묻는 칸(치료일 · 병원 · 계좌 …)은 눌러서 복사해 붙여 넣습니다. */
  function mine(f, k) { return !f.co || f.co === k; }
  function photoList(k) {
    var co = coByKey(k), out = [], n = 0;
    S.files.forEach(function (f) {
      if (!mine(f, k)) return;
      f.imgs.forEach(function (im) { n++; out.push({ url: im.url, name: (co ? co.name : '청구') + '_' + (n < 10 ? '0' : '') + n + '_' + String(f.label || '서류').replace(/[^0-9A-Za-z가-힣]+/g, '') + '.jpg' }); });
    });
    return out;
  }
  function dataBlob(u) { var p = String(u).split(','), b = atob(p[1] || ''), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new Blob([a], { type: 'image/jpeg' }); }
  function photoSave(L) {
    L.forEach(function (x, i) { setTimeout(function () { var a = document.createElement('a'); a.href = x.url; a.download = x.name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 1500); }, i * 400); });
    say('사진 ' + L.length + '장을 내려받습니다 — 사진첩 · 파일에서 보험사 앱으로 올리세요', 6000);
  }
  function photos(k) {
    var L = photoList(k);
    if (!L.length) { say('넣은 서류가 없습니다 — 3에서 서류를 찍어 넣어 주세요'); return; }
    var files = [];
    try { files = L.map(function (x) { return new File([dataBlob(x.url)], x.name, { type: 'image/jpeg' }); }); } catch (e) { files = []; }
    if (files.length && navigator.canShare && navigator.canShare({ files: files })) {
      navigator.share({ files: files, title: '보험금 청구 사진 ' + files.length + '장' }).catch(function (e) { if (!e || e.name !== 'AbortError') photoSave(L); });
    } else photoSave(L);
  }
  /* 앱이 묻는 칸 — 복사는 이 기기 안(클립보드)에서만. 화면에는 계좌 끝 네 자리만 (3번) */
  var UP_F = [
    ['tx', '치료(사고)일', function () { return S.tx || ''; }],
    ['hosp', '병원', function () { return S.hosp || ''; }],
    ['dx', '진단명 · 사고 내용', function () { return S.dx || ''; }],
    ['bank', '은행', function () { var a = pinfo().acct; return a ? a.bank || '' : ''; }],
    ['acct', '계좌번호', function () { var a = pinfo().acct; return a ? a.no || '' : ''; }],
    ['holder', '예금주', function () { var a = pinfo().acct, c = cur(); return a ? (a.holder || (c ? String(c.name || '') : '')) : ''; }],
    ['email', '이메일', function () { return pinfo().email; }],
    ['addr', '주소', function () { return pinfo().addr; }]
  ];
  function upVal(k) { for (var i = 0; i < UP_F.length; i++) if (UP_F[i][0] === k) return UP_F[i][2](); return ''; }
  function upHtml(k, co) {
    if (!co.app && !co.web) return '';
    var n = photoList(k).length;
    var h = '<div class="cls-up"><div class="cls-h">📱 ' + esc(co.app ? '앱' : '홈페이지') + '으로 올리기</div>' +
      '<div class="cls-s">' + (co.app ? '<b>' + esc(co.app.name) + '</b>' + (co.app.photo === true ? ' — 사진 찍어 청구를 받는다고 회사가 안내합니다' + tag(co.app) : tag(co.app)) + '. ' : '') +
      '앱 · 홈페이지는 <b>고객 본인 인증</b>으로 들어갑니다 — 고객 폰으로 함께 올리시거나, 사진을 고객께 보내 드리세요. 팩스 표지는 안 넣습니다.</div>' +
      '<div class="cls-acts"><button type="button" class="cls-btn" onclick="clsPhotos(\'' + esc(k) + '\')"' + (n ? '' : ' disabled') + '>📷 서류 사진으로 받기 (' + n + '장)</button>' +
      (co.web ? '<a class="cls-btn g" style="display:inline-flex;align-items:center;text-decoration:none" href="' + esc(co.web.url) + '" target="_blank" rel="noopener">🌐 청구 화면 열기 ↗</a>' : '') + '</div>';
    if (!cur()) return h + '</div>';
    h += '<div class="cls-s" style="margin-top:8px">앱이 묻는 칸 — 누르면 복사됩니다</div><div class="cls-chips">' + UP_F.map(function (f) {
      var v = f[2](), show = f[0] === 'acct' && v ? '끝 ' + String(v).replace(/[^0-9]/g, '').slice(-4) : v;
      return v ? '<button type="button" class="cls-chip" onclick="clsUpCopy(\'' + f[0] + '\')">' + esc(f[1]) + ' <span class="cls-s">' + esc(String(show).slice(0, 24)) + '</span></button>'
        : '<span class="cls-chip unk">' + esc(f[1]) + ' — 비어 있음</span>';
    }).join('') + '</div>';
    return h + '</div>';
  }

  function fName(k) { for (var i = 0; i < FORM_F.length; i++) if (FORM_F[i][0] === k) return FORM_F[i][1]; return k; }
  /* 이 기기 안 서랍 — 회사 양식 그림 */
  function idb() {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error('이 브라우저는 양식을 둘 서랍이 없습니다')); return; }
      var r = indexedDB.open('apex_cls_forms', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('f'); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error || new Error('서랍을 열지 못했습니다')); };
    });
  }
  function idbDo(mode, fn) {
    return idb().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('f', mode), st = tx.objectStore('f'), q = fn(st);
        tx.oncomplete = function () { res(q && q.result); }; tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  function formGet(k) {
    if (S.forms[k] !== undefined) return Promise.resolve(S.forms[k]);
    return idbDo('readonly', function (st) { return st.get(k); }).then(function (v) { S.forms[k] = v || null; return S.forms[k]; }, function () { S.forms[k] = null; return null; });
  }
  function tplGet(k) { var T = lsGet(TPL_KEY, {}); return (T && T[k] && T[k].f) ? T[k] : { f: [] }; }
  function tplSet(k, t) { var T = lsGet(TPL_KEY, {}); T[k] = t; lsSet(TPL_KEY, T); }
  /* 📐 판 X1003 — 맞춰 둔 칸 자리(claim-form-presets.js). 열쇠는 양식 PDF 의 SHA-256 — 판이 바뀌면 안 붙습니다 (1번) */
  function presets() { return window.CLAIM_FORM_PRESET || {}; }
  function presetCo(k) { var P = presets(), h; for (h in P) if (P.hasOwnProperty(h) && keyOf(P[h].co) === k) return P[h]; return null; }
  function presetF(p) { return p.f.map(function (a) { var m = { k: a[0], x: a[1], y: a[2], pg: a[3] || 0 }; if (a[4]) m.b = 1; if (a[5]) m.s = a[5]; if (a[6]) m.c = a[6]; if (a[7]) m.r = 1; return m; }); }
  function sha256(buf) {
    try { if (!(window.crypto && crypto.subtle && crypto.subtle.digest)) return Promise.resolve(''); } catch (e) { return Promise.resolve(''); }
    return crypto.subtle.digest('SHA-256', buf).then(function (d) { return Array.prototype.map.call(new Uint8Array(d), function (x) { return (x < 16 ? '0' : '') + x.toString(16); }).join(''); }, function () { return ''; });
  }
  function formHtml(k, co) {
    var open = S.fco === k, fm = S.forms[k], t = tplGet(k);
    var h = '<div class="cls-acts"><button type="button" class="cls-btn g" onclick="clsForm(\'' + esc(k) + '\')">' + (open ? '▴ 양식 접기' : '📝 이 회사 청구서 양식 채우기') + '</button></div>';
    if (!open) return h;
    if (fm === undefined) return h + '<div class="cls-s">양식을 찾는 중…</div>';
    h += '<div class="cls-form">';
    if (!fm) {
      h += '<div class="cls-s">이 회사 <b>청구서 양식</b>(PDF · 사진)을 한 번 넣어 주세요. <b>이 기기 안에만</b> 둡니다 — 서버로 안 갑니다.</div>' +
        (co.form && co.form.url ? '<div class="cls-s">양식 받는 곳: <a href="' + esc(co.form.url) + '" target="_blank" rel="noopener">회사 홈페이지 ↗</a>' + tag(co.form) + '</div>' : '<div class="cls-s">이 회사 양식 주소는 자료에 없습니다 — 회사 홈페이지 · 고객센터에서 받아 주세요.</div>') +
        (presetCo(k) ? '<div class="cls-s">📐 이 회사 공식 양식은 <b>칸 자리를 맞춰 두었습니다</b>(' + esc(presetCo(k).at) + ' 판) — 위에서 받은 PDF 를 <b>그대로</b> 넣으시면 저절로 채워집니다. 회사가 양식을 바꿨으면 안 붙고, 그때는 손으로 놓으시면 됩니다.</div>' : '') +
        '<div class="cls-acts"><label class="cls-btn" style="display:inline-flex;align-items:center">📄 양식 넣기<input type="file" accept="application/pdf,image/png,image/jpeg,image/heic,image/webp" style="display:none" onchange="clsFormLoad(\'' + esc(k) + '\',this)"></label></div>';
      return h + '</div>';
    }
    var pg = Math.min(S.fpg, fm.pages.length - 1);
    if (t.pre) h += '<div class="cls-note">📐 <b>칸 자리를 미리 맞춰 둔 공식 양식</b>입니다(' + esc(t.at || '') + ' 판). 맞는지 한 번 보시고, 틀린 칸은 눌러 지우세요. 청구 유형 · 동의 칸은 고객이 고릅니다.</div>';
    if (memoDx(t)) h += '<div class="cls-s">📝 이 양식은 진단명 칸이 따로 없어 <b>진단명을 「청구 내용(경위)」 칸에 함께</b> 적습니다.</div>';
    if (t.f.some(function (m) { return m.b; })) h += '<div class="cls-s"><label style="display:inline-flex;align-items:center;gap:6px;min-height:44px"><input type="checkbox"' + (S.benSame ? ' checked' : '') + ' onchange="clsBenSame(this.checked)"> 보험금 받는 분(수익자)도 피보험자 본인</label> — 끄면 수익자 · 계좌 줄을 비웁니다(받는 분이 직접 적습니다).</div>';
    h += '<div class="cls-s">① 아래에서 칸 이름을 고르고 ② 양식 그림에서 <b>적을 자리</b>를 누르세요. 놓인 글씨를 누르면 지웁니다. 자리는 다음에도 그대로입니다.</div>' +
      '<div class="cls-chips">' + FORM_F.map(function (f) {
        var on = S.fsel === f[0], v = f[2](false);
        return '<button type="button" class="cls-chip' + (on ? ' on' : '') + '" onclick="clsFormSel(\'' + f[0] + '\')">' + (on ? '✓ ' : '') + esc(f[1]) + (v ? '' : ' (빈칸)') + '</button>';
      }).join('') + '</div>' +
      '<div class="cls-s">이름 · 주민번호 · 주소 · 계좌는 1의 「실명 · 인적사항 넣기」 를 켰을 때 고객 창에서 불러와 적힙니다. <b>「📠 앱에서 바로 팩스」 로 보낼 때만</b> ' + FX_BLANK.map(fName).join(' · ') + ' 칸이 빈칸입니다. ' +
      '서명 칸에는 「✍ 고객 서명 받기」 로 <b>고객이 직접</b> 한 서명만 놓입니다.</div>' +
      '<div class="cls-acts"><button type="button" class="cls-btn g" onclick="clsSign()">' + (S.sign ? '✍ 서명 다시 받기 (받음 ✓)' : '✍ 고객 서명 받기') + '</button></div>';
    if (fm.pages.length > 1) h += '<div class="cls-chips">' + fm.pages.map(function (x, i) { return '<button type="button" class="cls-chip' + (i === pg ? ' on' : '') + '" onclick="clsFormPg(' + i + ')">' + (i + 1) + '쪽</button>'; }).join('') + '</div>';
    h += '<div class="cls-fpg" onclick="clsFormTap(event,\'' + esc(k) + '\')"><img src="' + fm.pages[pg] + '" alt="양식 ' + (pg + 1) + '쪽">' +
      t.f.filter(function (m) { return (m.pg || 0) === pg; }).map(function (m) {
        var i = t.f.indexOf(m), v = m.k === 'memo' ? fValT('memo', false, t) : fShow(m.k);
        if (m.b && !S.benSame) return '';
        if (m.r && S.kind !== 'acc') return '';
        return '<span class="cls-fm" style="left:' + (m.x * 100).toFixed(2) + '%;top:' + (m.y * 100).toFixed(2) + '%" onclick="event.stopPropagation();clsFormDel(\'' + esc(k) + '\',' + i + ')">' + esc(v || ('[' + fName(m.k) + ']')) + '</span>';
      }).join('') + '</div>';
    var added = S.files.some(function (f) { return f.made && f.co === k; });
    h += '<div class="cls-acts"><button type="button" class="cls-btn" onclick="clsFormOut(\'' + esc(k) + '\',\'add\')"' + (t.f.length ? '' : ' disabled') + '>' + (added ? '➕ 채운 청구서 다시 넣기' : '➕ 채운 청구서를 이 회사 묶음에 넣기') + '</button>' +
      '<button type="button" class="cls-btn g" onclick="clsFormOut(\'' + esc(k) + '\',\'print\')"' + (t.f.length ? '' : ' disabled') + '>🖨 뽑아서 서명 받기</button>' +
      '<button type="button" class="cls-btn g" onclick="clsFormDrop(\'' + esc(k) + '\')">🗑 이 양식 지우기</button></div>' +
      '<div class="cls-s">「➕ 묶음에 넣기」 는 채운 청구서를 <b>이 회사 묶음 · 사진에만</b> 넣습니다(다른 회사로 안 갑니다). 고객 서명이 없으면 뽑아서 서명 받은 것을 찍어 3에 넣어 주세요.</div>';
    return h + '</div>';
  }
  function formLoad(k, inp) {
    var f = inp && inp.files && inp.files[0]; if (!f) return;
    var isPdf = /pdf/i.test(f.type) || /\.pdf$/i.test(f.name), hash = '';
    say('양식을 읽는 중…');
    (f.arrayBuffer ? f.arrayBuffer().then(sha256, function () { return ''; }) : Promise.resolve('')).then(function (h) { hash = h; return isPdf ? readPdf(f) : readImg(f); }).then(function (pages) {
      pages = (pages || []).slice(0, 6).map(function (x) { return x && x.url ? x.url : x; });
      if (!pages.length) throw new Error('쪽을 읽지 못했습니다');
      var v = { name: String(f.name || '').slice(0, 80), pages: pages, at: new Date().toISOString(), sha: hash };
      return idbDo('readwrite', function (st) { return st.put(v, k); }).then(function () { S.forms[k] = v; S.fpg = 0; presetApply(k, hash); redraw(); });
    }).catch(function (e) { say('양식을 넣지 못했습니다 — ' + ((e && e.message) || ''), 6000); });
  }
  /* 지문이 맞으면 맞춰 둔 자리를 얹습니다. 다른 회사 양식이면 얹지 않고 말합니다 · 손으로 놓은 자리가 있으면 묻습니다 */
  function presetApply(k, hash) {
    var p = hash && presets()[hash], co = coByKey(k);
    if (!p) { say('양식을 이 기기에 두었습니다' + (presetCo(k) ? ' — 맞춰 둔 판과 달라 칸 자리는 손으로 놓아 주세요' : ''), 5000); return false; }
    if (keyOf(p.co) !== k) { say('이 양식은 ' + p.co + ' 양식입니다 — ' + (co ? co.name : '이 회사') + ' 칸에는 자리를 얹지 않았습니다', 7000); return false; }
    var t = tplGet(k);
    if (t.f.length && !t.pre && !window.confirm('손으로 놓은 칸 자리가 있습니다. 맞춰 둔 자리로 바꿀까요?')) { say('양식을 이 기기에 두었습니다'); return false; }
    tplSet(k, { f: presetF(p), pre: hash.slice(0, 12), at: p.at });
    say('📐 맞춰 둔 칸 자리를 얹었습니다 — 맞는지 한 번 보세요', 5000);
    return true;
  }
  function formTap(ev, k) {
    if (!S.fsel) { say('먼저 위에서 칸 이름을 고르세요'); return; }
    var box = ev.currentTarget.getBoundingClientRect();
    var x = (ev.clientX - box.left) / box.width, y = (ev.clientY - box.top) / box.height;
    if (!(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return;
    var t = tplGet(k); t.f.push({ k: S.fsel, x: Math.round(x * 10000) / 10000, y: Math.round(y * 10000) / 10000, pg: S.fpg || 0 });
    tplSet(k, t); redraw();
  }
  /* 채운 양식 그림 — fx 이면 바로 팩스용(주민번호 · 계좌 빈칸). 그리는 곳은 이것 하나 (5번) */
  function formPaint(fm, t, fx, sg) {
    var imgs = [], chain = Promise.resolve();
    fm.pages.forEach(function (src, pg) {
      chain = chain.then(function () {
        return new Promise(function (res, rej) {
          var im = new Image();
          im.onload = function () {
            var cv = document.createElement('canvas'); cv.width = im.naturalWidth; cv.height = im.naturalHeight;
            var g = cv.getContext('2d'); g.drawImage(im, 0, 0);
            g.fillStyle = '#111'; g.textBaseline = 'middle';
            g.font = '600 ' + Math.round(cv.width * 0.018) + 'px "Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
            t.f.forEach(function (m) {
              if ((m.pg || 0) !== pg) return;
              if (m.b && !S.benSame) return;   /* 📐 수익자 줄 — 받는 분이 피보험자 본인일 때만 */
              if (m.r && S.kind !== 'acc') return;   /* 🩹 판 X1093 — 「사고내용(질병제외)」 칸은 다침(재해)일 때만 */
              if (m.k === 'sign') { if (sg) { var w = cv.width * 0.1, h = w * sg.naturalHeight / sg.naturalWidth; g.drawImage(sg, m.x * cv.width - w / 2, m.y * cv.height - h / 2, w, h); } return; }
              var v = fValT(m.k, fx, t); if (!v) return;
              g.font = '600 ' + Math.round(cv.width * 0.018 * (m.s || 1)) + 'px "Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
              /* 📐 판 X1025 — 한 글자씩 네모 칸(하나생명 · 흥국생명 …) — m.c = 칸 사이(쪽 폭 대비) · m.x = 첫 칸 가운데 */
              if (m.c) { var ch = String(v).replace(/[^0-9A-Za-z가-힣]/g, ''); g.textAlign = 'center'; for (var ci = 0; ci < ch.length; ci++) g.fillText(ch.charAt(ci), (m.x + ci * m.c) * cv.width, m.y * cv.height); g.textAlign = 'left'; return; }
              g.fillText(v, m.x * cv.width, m.y * cv.height);
            });
            imgs.push({ url: cv.toDataURL('image/jpeg', 0.9), w: cv.width, h: cv.height }); res();
          };
          im.onerror = function () { rej(new Error('양식 그림을 읽지 못했습니다')); };
          im.src = src;
        });
      });
    });
    return chain.then(function () { return imgs; });
  }
  /* mode 'add' — 이 회사 묶음에 넣기(폰용 · 바로 팩스용 두 벌) · 'print' — 뽑아서 서명 받기(폰용 PDF) */
  /* 🔄 판 X1168 — 「➕ 묶음에 넣기」 로 넣은 청구서는 <b>그때 값으로 그린 그림</b>입니다. 넣은 뒤 진단명 · 날짜 · 서명 · 질병/다침을 고치면
     묶음에는 옛 값이 그대로 나갔습니다. 넣을 때의 값(지문)을 적어 두고, 묶음을 만들 때 다르면 <b>지금 값으로 다시 그립니다</b>.
     그리는 곳은 formPaint 하나 (5번) · 서버 안 부름 */
  function formStamp(k) {
    var t = tplGet(k), sg = String(S.sign || '');
    return JSON.stringify([t.f.map(function (m) { return m.k + '@' + m.x + ',' + m.y + ',' + (m.pg || 0) + '=' + (m.k === 'sign' ? '' : fValT(m.k, false, t)); }), S.benSame ? 1 : 0, S.kind || '', sg.length, sg.slice(-40), S.real ? 1 : 0]);
  }
  function madeOf(k) { for (var i = 0; i < S.files.length; i++) if (S.files[i].made && S.files[i].co === k) return S.files[i]; return null; }
  function madeStale(k) { var f = madeOf(k); return !!(f && S.forms[k] && f.stamp !== formStamp(k)); }
  function madeRepaint(k) {
    var f = madeOf(k), fm = S.forms[k], t = tplGet(k), co = coByKey(k);
    if (!f || !fm || !co) return Promise.resolve(false);
    var hasSignSpot = t.f.some(function (m) { return m.k === 'sign'; }), sg = null, full = null;
    return signImg().then(function (x) { sg = x; return formPaint(fm, t, false, sg); }).then(function (A) { full = A; return formPaint(fm, t, true, sg); }).then(function (F) {
      f.name = co.name + ' 청구서 (채움' + (S.sign && hasSignSpot ? ' · 서명' : '') + ')'; f.imgs = full; f.faxImgs = F; f.pages = full.length; f.thumb = full[0] && full[0].url; f.stamp = formStamp(k);
      return true;
    });
  }
  function formOut(k, mode) {
    var fm = S.forms[k], t = tplGet(k), co = coByKey(k);
    if (!fm || !co) return;
    var hasSignSpot = t.f.some(function (m) { return m.k === 'sign'; });
    if (mode === 'add' && !(S.sign && hasSignSpot) && !window.confirm((S.sign ? '양식에 서명 칸 자리를 아직 안 놓았습니다.' : '고객 서명을 아직 안 받았습니다.') +
      '\n서명 없는 청구서는 보험사가 받지 않을 수 있습니다. 그래도 넣을까요?')) return;
    var sg = null, full = null;
    signImg().then(function (x) { sg = x; return formPaint(fm, t, false, sg); }).then(function (A) {
      full = A;
      if (mode !== 'add') return null;
      return formPaint(fm, t, true, sg);
    }).then(function (F) {
      if (mode === 'add') {
        S.files = S.files.filter(function (f) { return !(f.made && f.co === k); });
        S.files.push({ name: co.name + ' 청구서 (채움' + (S.sign && hasSignSpot ? ' · 서명' : '') + ')', label: '보험금 청구서', imgs: full, faxImgs: F, pages: full.length, thumb: full[0] && full[0].url, made: 1, co: k, stamp: formStamp(k) });
        S.built = {}; redraw(); say(co.name + ' 묶음에 채운 청구서를 넣었습니다 — ' + full.length + '장');
        return;
      }
      return ensureJsPdf().then(function (J) {
        var doc = null;
        full.forEach(function (p) {
          var o = p.w > p.h ? 'l' : 'p';
          if (!doc) doc = new J({ orientation: o, unit: 'px', format: [p.w, p.h] }); else doc.addPage([p.w, p.h], o);
          doc.addImage(p.url, 'JPEG', 0, 0, p.w, p.h);
        });
        var blob = doc.output('blob'), name = co.name + '_청구서_서명용.pdf', file = null;
        try { file = new File([blob], name, { type: 'application/pdf' }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: name }).catch(function () {});
        else { var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 4000); say('채운 양식을 내려받았습니다 — 고객 서명을 받아 주세요'); }
      });
    }).catch(function (e) { say('양식을 만들지 못했습니다 — ' + ((e && e.message) || ''), 6000); });
  }

  /* ── 누르는 자리 (전역) ── */
  window.clsView = function () { return '<div id="clsHost">' + view() + '</div>'; };
  window.clsToggle = function (k) { var i = S.cos.indexOf(k); if (i >= 0) S.cos.splice(i, 1); else S.cos.push(k); redraw(); };
  window.clsFind = function (v) { S.q = v; var e = document.getElementById('clsHits'); if (e) e.innerHTML = hitsHtml(); };
  window.clsReal = function (on) {
    if (on && !window.confirm('청구서 · 표지에 고객 실명과 인적사항(주민번호 · 주소 · 계좌)을 넣을까요? 보험사로 나가는 종이입니다.\n「앱에서 바로 팩스」 로 보낼 때는 주민번호 · 계좌가 빈칸으로 나갑니다.')) { redraw(); return; }
    S.real = !!on; S.built = {}; redraw();
  };
  window.clsMemo = function (v) { S.memo = v; S.built = {}; };
  window.clsMe = function () {
    var t = document.getElementById('clsMeTel'), f = document.getElementById('clsMeFax');
    lsSet(ME_KEY, { tel: t ? t.value.trim() : '', fax: f ? f.value.trim() : '' }); S.built = {};
  };
  window.clsSetFax = setMyFax;
  window.clsOkFax = okFax;
  window.clsVfax = setVfax;
  window.clsCopy = function (no) { if (typeof copyText === 'function') copyText(no); };
  window.clsRdOpen = function (o) { S.rdOpen = !!o; };
  window.clsRdTab = function (t) { S.rdTab = t; S.rdOpen = true; redraw(); };
  window.clsRdCopy = function () { if (typeof copyText === 'function') copyText(rdText()); say('팩스 번호가 필요한 곳 목록을 복사했습니다'); };
  window.clsAdd = function (inp) {
    var fs = Array.prototype.slice.call(inp.files || []); inp.value = '';
    if (!fs.length) return;
    say('서류를 읽는 중…', 2500);
    var chain = Promise.resolve();
    fs.forEach(function (file) {
      chain = chain.then(function () {
        var isPdf = /pdf$/i.test(file.type) || /\.pdf$/i.test(file.name);
        return (isPdf ? readPdf(file) : readImg(file, scanOn())).then(function (imgs) {
          S.files.push({ name: file.name, label: guessLabel(file.name), imgs: imgs, pages: imgs.length, thumb: imgs[0] && imgs[0].url, scan: !isPdf && scanOn() ? 1 : 0 });
        }).catch(function (e) { say(file.name + ' — ' + ((e && e.message) || '읽지 못했습니다'), 6000); });
      });
    });
    chain.then(function () { S.built = {}; redraw(); });
  };
  window.clsLabel = function (i, v) { if (S.files[i]) { S.files[i].label = v; S.built = {}; } };
  window.clsDrop = function (i) { S.files.splice(i, 1); S.built = {}; redraw(); };
  window.clsRot = rot;   /* ↻ 판 X1195 */
  window.clsNewClm = newClm;   /* 🆕 판 X1196 */
  window.clsBuild = build;
  window.clsShare = share;
  window.clsAppTest = appTest; window.clsAppMark = appMark;   /* 📠 판 X1111 */
  window.clsBulk = bulkLoad;
  window.clsScan = function (on) { lsSet(SCAN_KEY, on ? 1 : 0); say(on ? '🖤 이제 넣는 사진은 팩스용으로 또렷하게 바꿉니다' : '이제 넣는 사진은 찍은 그대로 넣습니다'); };   /* 🖤 판 X1194 */
  window.clsHandDone = handDone; window.clsHandDrop = function () { handClear(); redraw(); };   /* 📱 판 X1191 */   /* 📂 판 X1163 */
  window.clsFax = fax;
  window.clsTestFax = testFax; window.clsTestSet = testSet; window.clsTestSt = testSt;   /* 🧪 판 X960 */
  window.clsFaxCheck = faxCheck;
  window.clsSentHtml = sentHtml;
  /* 📚 판 X922 — 이 분께 보낸 회사들(보낸 기록 한 곳에서 읽기만 · 5번). 지급사례로 넘길 때 회사 고르기 맨 앞에 */
  window.clsSentCos = function (cid) {
    var L = lsGet(LOG_KEY, []), o = [];
    L.forEach(function (x) { if (x && String(x.cid) === String(cid) && x.co && o.indexOf(x.co) < 0) o.push(x.co); });
    return o;
  };
  window.clsForm = function (k) {
    if (S.fco === k) { S.fco = ''; redraw(); return; }
    S.fco = k; S.fsel = ''; S.fpg = 0; redraw();
    formGet(k).then(redraw);
  };
  window.clsFormLoad = formLoad;
  window.clsFormSel = function (f) { S.fsel = (S.fsel === f) ? '' : f; redraw(); };
  window.clsFormPg = function (i) { S.fpg = i; redraw(); };
  window.clsFormTap = formTap;
  window.clsFormDel = function (k, i) { var t = tplGet(k); t.f.splice(i, 1); tplSet(k, t); redraw(); };
  window.clsFormOut = formOut;
  /* 👤 판 X999 */
  window.clsSign = signOpen;
  window.clsBenSame = function (on) { S.benSame = !!on; S.built = {}; redraw(); };
  window.clsPhotos = photos;
  window.clsUpCopy = function (k) { var v = upVal(k); if (v && typeof copyText === 'function') copyText(v); };
  window.clsCusDoc = function () { var c = cur(); if (c && typeof cusGo === 'function') cusGo({ cli: c.id, tab: 'doc' }); };
  window.clsFormDrop = function (k) {
    if (!window.confirm('이 기기에 둔 이 회사 양식을 지울까요? (칸 자리는 남겨 둡니다)')) return;
    idbDo('readwrite', function (st) { return st.delete(k); }).then(function () { S.forms[k] = null; redraw(); }, function () { S.forms[k] = null; redraw(); });
  };
  window.clsAsk = function (d) { var i = S.ask.indexOf(d); if (i >= 0) S.ask.splice(i, 1); else S.ask.push(d); redraw(); };
  window.clsAskImg = askImg;
  window.clsAskCopy = function () { if (typeof copyText === 'function') copyText(askText()); };
  window.CLS_DUE = { list: dueList, n: function () { staleWake(); return dueList().length; }, html: dueHtml, days: DUE_DAYS, stale: STALE_DAYS, wake: staleWake };
  /* 📞 판 X965 — 청구 후 안부. 세는 자는 careList 하나 · 읽기는 CLS_DUE 와 같은 staleWake (5번 · 7번) */
  window.CLS_CARE = { list: careList, n: function () { staleWake(); return careList().length; }, html: careHtml, text: careText, days: CARE_DAYS, isFin: isFin, today: function () { return dayKey(); } };
  window.clsDoneStamp = doneStamp;
  window.clsCareCopy = function (id) {
    var o = lsGet(STALE_KEY, {}) || {}, x = (o.rows || []).filter(function (r) { return r.id === id; })[0];
    if (x && typeof copyText === 'function') { CARE_USED[id] = 1; copyText(careText(x.st)); }
  };
  window.clsCareImg = function (id) {
    var o = lsGet(STALE_KEY, {}) || {}, x = (o.rows || []).filter(function (r) { return r.id === id; })[0];
    if (!x) return;
    CARE_USED[id] = 1;
    shareCanvas(careCanvas(x.st), '안부_인사.png', '안부 인사');
  };
  window.clsCareGo = function (cid) { toClaim(cid, true); };
  window.clsCareOk = function (id) { careTouch(id); careMark(id, 'chide'); };
  window.clsCareMeet = careMeet;
  window.clsCareLater = function (id) { careMark(id, 'clater'); };
  /* ⏳ 판 X957 — 오래 멈춘 청구 줄의 단추 */
  window.clsStaleGo = function (cid) { try { if (typeof HOME_V2 !== 'undefined' && HOME_V2.close) HOME_V2.close(); } catch (e) {} toClaim(cid, true); };
  window.clsStaleOk = function (id) { staleMark(id, 'hide'); };
  window.clsStaleLater = function (id) { staleMark(id, 'later'); };
  window.clsDueOk = function (i) { dueMark(i, 'ok', new Date().toISOString()); say('확인함으로 적었습니다'); };
  window.clsDueLater = function (i) { dueMark(i, 'later', new Date(Date.now() + LATER_DAYS * 864e5).toISOString()); say(LATER_DAYS + '일 뒤에 다시 세울게요'); };
  window.clsDueGo = function (cid) { try { if (typeof HOME_V2 !== 'undefined' && HOME_V2.close) HOME_V2.close(); } catch (e) {} toClaim(cid); };
  window.clsToClaim = toClaim;
  /* 📊 판 X935 — 월별 청구 현황 */
  window.clsMon = function (n) { S.ym = ymMove(ymCur(), n); redraw(); };
  window.clsMonLoad = function (force) { monLoad(!!force); };
  window.clsMonImg = monImg;
  window.CLS_MON = { sent: monSent, server: monServer, ymOf: ymOf, ymMove: ymMove };
  window.clsSave = save;
  window.clsLogAdd = function (k, ch) {
    say('보낸 기록에 남겼습니다');
    afterSend(k, ch);
  };
  /* 🧾 판 X938 */
  /* 🩹 판 X1093 — 질병 · 다침(재해). 다시 누르면 「안 고름」 — 모르면 재해 칸을 비웁니다 (1번) */
  window.clsKind = function (v) { S.kind = S.kind === v ? '' : v; S.built = {}; redraw(); };
  window.clsRecIn = function () {
    var t = document.getElementById('clsTx'), d = document.getElementById('clsDx'), o = document.getElementById('clsHosp');
    S.tx = t ? String(t.value || '') : S.tx; S.dx = d ? String(d.value || '').replace(/^\s+|\s+$/g, '').slice(0, 80) : S.dx;
    S.hosp = o ? String(o.value || '').replace(/^\s+|\s+$/g, '').slice(0, 60) : S.hosp; S.built = {};
    var a = document.getElementById('clsAmt'); if (a) { var v = String(a.value || '').replace(/[^0-9.]/g, ''); S.amt = v === '' ? '' : Math.round(+v); }
    if (a && S.cos.length && !S.amtT) S.amtT = setTimeout(function () { S.amtT = 0; redraw(); }, 0);   /* 손을 뗄 때(blur) 그리는 도중에 또 그리지 않게 한 박자 뒤에 */
  };
  window.clsGuideImg = guideImg;
  /* 💰 판 X944 — 지급 결과 안내 (고객 창 「🧾 청구」 줄이 부릅니다) */
  window.clsResult = function (row, mode) { return resultShare(row, mode); };
  window.clsResultCan = resCan;
  /* 🗂 판 X947 — 전체 청구 한 판 (청구 화면 탭이 부릅니다) */
  window.clsBoard = boardView;
  window.clsBoardLoad = function () { bdLoad(true); redraw(); };
  window.clsBoardSt = function (k) { BD.st = k; redraw(); };
  window.clsBoardGo = function (cid) { toClaim(cid, true); };
  window.clsBoardCsv = function () { return bdExport(); };   /* ⬇ 판 X964 */
  window.clsBoardReal = function () { BD.real = !BD.real; redraw(); };
  window.clsGuideCopy = function () { if (typeof copyText === 'function') copyText(guideText()); };
  /* 고객 창 「🧾 청구」 에서 부릅니다 — 그 분을 들고 청구 화면의 첫 탭으로 */
  /* memo — (판 X908) 고객 창의 청구 줄에서 「📮 보완 서류 보내기」 로 올 때 표지 「청구 내용」 에 미리 적을 한 줄 */
  window.clsOpenFor = function (memo, clmId) {
    S.cid = '';           /* 다음 그리기에서 지금 고객으로 다시 맞춥니다 */
    S.pend = (typeof memo === 'string') ? memo.slice(0, 60) : '';
    S.pendClm = clmId ? String(clmId) : '';   /* 🧾 판 X938 — 보완 서류는 그 청구 줄에 이어 적습니다 */
    if (typeof CLM !== 'undefined') CLM.tab = 'send';
    if (typeof go === 'function') go('claims');
  };
  /* 점검이 들여다보는 자리 */
  window.CLS_T = { fld: fld, docLay: docLay, srcShow: srcShow, clmDiff: clmDiff, newClm: newClm, recHtml: recHtml, wideOf: wideOf, rot: rot, filesHtml: filesHtml, scanCore: scanCore, scanOn: scanOn, handSave: handSave, handGet: handGet, handHtml: handHtml, handDone: handDone, faxMaxOf: faxMaxOf, faxOver: faxOver, preMiss: preMiss, formStamp: formStamp, madeStale: madeStale, madeRepaint: madeRepaint, preList: preList, preHtml: preHtml, bulkHtml: bulkHtml, bulkLoad: bulkLoad, bulkCos: bulkCos, appHtml: appHtml, appOk: appOk, appSheet: appSheet, fValT: fValT, view: view, presetApply: presetApply, presetF: presetF, tplGet: tplGet, tplSet: tplSet, rdOf: rdOf, rdText: rdText, rdHtml: rdHtml, formPaint: formPaint, fVal: fVal, fShow: fShow, pinfo: pinfo, pinfoMiss: pinfoMiss, FORM_F: FORM_F, FX_BLANK: FX_BLANK, photoList: photoList, faxWarn: faxWarn, upVal: upVal, makePdf: makePdf, birthOf: birthOf, careDue: careDue, careCanvas: careCanvas, careAsk: careAsk, bdCsv: bdCsv, bdExport: bdExport, BD: BD, bdLoad: bdLoad, bdSum: bdSum, bdList: bdList, boardView: boardView, resultLines: resultLines, resultText: resultText, resultShare: resultShare, sync: syncCustomer, claimRec: claimRec, afterSend: afterSend, guideLines: guideLines, guideText: guideText, keyOf: keyOf, coMatch: coMatch, faxFor: faxFor, CH: CH, DOC_T: DOC_T, S: S, FAX_KEY: FAX_KEY, LOG_KEY: LOG_KEY };
})();
