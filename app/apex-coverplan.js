/* ══ 🏠 보험 집 · 🧩 이분께 맞는 설계 (판 X961) ═══════════════════════════════
   사장님 말씀 2026-12-16 「보장분석+보험추천+전략+약관 지금 바로 사용할수 있도록」 → 「보험의 배치도를 어떻게 만들지도」
   → 「너무 복잡해질까봐 … 되게 단순화해야되 10대도 60대도 누구나 할수 있도록」 — 한 화면 · 큰 글씨 · 단추 둘.

   고객 창(🔎 이분 자세히 · 연락 탭 「📣 한 장 · 📆 4년 관리」) → 「🏠 보험 집」 한 화면
     ① 집 그림 — 1층 병원비 → 2층 수술·입원 → 3층 큰 병 → 4층 돌봄·장해 → 5층 가족. 방은 「✓ 있어요」(초록) / 「비어 있어요」(노랑) 둘뿐.
     ② 방을 누르면 아래 카드 하나 — 이번 달 상품 하나 · 큰 숫자 하나 · 쉬운 한 줄 · 약관 원문 한 줄(쪽까지 확인된 것만)
        [📜 고객에게 보내기] · [🗣 상담할 때 할 말](① 물어보기 ② 숫자 ③ 꼭 말할 것 · 거절 하나) · 「다른 상품 보기 ›」

   ★ 보장은 <b>풀리포트(FR · frMaster)를 읽기만</b> — 고객 창을 열면 frLoad 가 이미 그 고객 것을 불러옵니다.
     갈래(cat · pur)는 FR_DICT 그대로(새 사전 없음 · 5번).
   ★ <b>합치지 않습니다</b>(풀리포트 「단순 합산 금지」). 「부족하다」 는 말도 안 합니다 — 담보가 하나도 없는 방만 「비어 있어요」.
   ★ 상품 · 숫자 · 원문은 상품전략기(app/insight/news.js · terms.js) 그대로 — 새 숫자를 안 만듭니다. 보험료는 안 셉니다(설계서로).
   ★ 저장 0 · 서버 새 길 0 · AI 0. */
(function (g) {
  'use strict';
  function E(s) { return ('' + (s == null ? '' : s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function Q(s) { return ('' + (s == null ? '' : s)).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }
  function T(fn, d) { try { var v = fn(); return (v === undefined || v === null) ? d : v; } catch (e) { return d; } }
  function A() { return g.INW_API || null; }
  function toast2(m) { try { g.toast(m, 3500); } catch (e) {} }

  /* ── 🏠 배치도 — 층과 방 (위층부터 그림) ── */
  var FLOORS = [
    { f: 5, t: '가족', ic: '🏠', c: '#7C3AED', rooms: ['death'] },
    { f: 4, t: '돌봄 · 장해', ic: '🤝', c: '#0E7490', rooms: ['care', 'dis'] },
    { f: 3, t: '큰 병 목돈', ic: '🎗️', c: '#C2410C', rooms: ['cancer', 'ctreat', 'brain', 'heart'] },
    { f: 2, t: '수술 · 입원', ic: '🩹', c: '#15803D', rooms: ['surg', 'hosp'] },
    { f: 1, t: '병원비', ic: '🏥', c: '#1A56DB', rooms: ['silson'] }
  ];
  /* kind = 상품전략기 갈래(news.js p.kind) · 비면 이 방은 상품을 권하지 않음 */
  var ROOM = {
    death:   { t: '사망', kind: 'life', why: '남은 가족이 버틸 돈', test: function (m) { return m.cat === 'DEATH'; } },
    care:    { t: '간병 · 요양', kind: 'care', why: '실손이 안 주는 돌봄 비용', test: function (m) { return m.cat === 'NURSING'; } },
    dis:     { t: '후유장해', kind: '', why: '장해가 남았을 때', test: function (m) { return m.cat === 'DISABILITY'; } },
    cancer:  { t: '암 진단', kind: 'cancer', why: '확진되면 나오는 목돈', test: function (m) { return m.cat === 'CANCER' && m.pur === 'DIAGNOSIS'; } },
    ctreat:  { t: '암 치료 · 수술', kind: 'cancer', why: '항암 · 표적 · 수술에 붙는 돈', test: function (m) { return m.cat === 'CANCER' && m.pur !== 'DIAGNOSIS'; } },
    brain:   { t: '뇌', kind: 'brainheart', why: '뇌출혈 · 뇌경색', test: function (m) { return m.cat === 'BRAIN'; } },
    heart:   { t: '심장', kind: 'brainheart', why: '심근경색 · 허혈성', test: function (m) { return m.cat === 'HEART'; } },
    surg:    { t: '수술비', kind: 'health', why: '수술 한 번마다 정액', test: function (m) { return m.cat === 'SURGERY'; } },
    hosp:    { t: '입원 · 통원', kind: 'health', why: '입원한 날 · 통원한 날', test: function (m) { return m.cat === 'HOSPITAL'; } },
    silson:  { t: '실손', kind: '', why: '실손은 바꾸기 전에 꼭 세대부터 비교해요', test: function (m) { return m.cat === 'SILSON'; } }
  };
  var GAP_ORDER = ['cancer', 'brain', 'heart', 'care', 'ctreat', 'surg', 'hosp', 'death'];
  var CP = { id: '', room: '', alt: 0, talk: false, show: false, tries: 0, timer: null };

  /* 풀리포트가 이 고객 것을 다 불러왔나 — 아니면 null(모름 · 「없음」 이 아님) */
  function frReady(id) {
    var F = T(function () { return g.FR; }, null);
    if (!F || F.cid !== id || F.busy || F.err || !F.state) return null;
    return T(function () { return g.frMaster(); }, null);
  }
  function nowItems(M) { return (M || []).filter(function (m) { return m && !m.isNew && (!m.hand || m.bWon !== null); }); }
  function won(v) {
    if (v === null || v === undefined || isNaN(+v)) return '금액 모름';
    v = +v;
    if (v >= 100000000 && v % 10000000 === 0) return (v / 100000000) + '억원';
    if (v >= 10000) return Math.round(v / 10000).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '만원';
    return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원';
  }
  /* 방마다 — 있음(담보들) · 비었어요 · 모름 */
  function roomsOf(M) {
    var N = nowItems(M), o = {}, k, R;
    for (k in ROOM) if (ROOM.hasOwnProperty(k)) {
      R = ROOM[k];
      if (!R.test) { o[k] = { k: k, st: 'unk', L: [] }; continue; }
      var L = N.filter(function (m) { return T(function () { return R.test(m); }, false); });
      o[k] = { k: k, st: L.length ? 'have' : 'gap', L: L };
    }
    return o;
  }
  function gapsOf(RM) { return GAP_ORDER.filter(function (k) { return RM[k] && RM[k].st === 'gap'; }); }

  /* ── 상품 · 약관 근거 ── */
  function termsLoad(cb) {
    if (g.INW_TERMS) { cb(g.INW_TERMS); return; }
    var v = (typeof g.APP_BUILD !== 'undefined' ? ('' + g.APP_BUILD) : '').replace(/\D/g, '');
    var s = g.document.createElement('script'); s.src = 'insight/terms.js?v=' + v;
    s.onload = function () { cb(g.INW_TERMS || null); }; s.onerror = function () { cb(null); };
    g.document.head.appendChild(s);
  }
  function tmOf(p, k) { var t = T(function () { return g.INW_TERMS[p.id].tm; }, []) || [], i; for (i = 0; i < t.length; i++) if (t[i][0] === k) return t[i]; return null; }
  function obOf(p) { return T(function () { return g.INW_TERMS[p.id].ob; }, []) || []; }
  function bigOf(p) { var a = A(); return a ? T(function () { return a.maxPick(p.numbers || []); }, null) : null; }
  function prodsFor(kind, D) {
    if (!kind) return [];
    return (((D && D.list) || []).filter(function (p) { return p.kind === kind; })).sort(function (x, y) {
      return ((y.isNew ? 1 : 0) - (x.isNew ? 1 : 0)) || ((bigOf(y) ? 1 : 0) - (bigOf(x) ? 1 : 0)) || ((tmOf(y, '얼마·몇 번') ? 1 : 0) - (tmOf(x, '얼마·몇 번') ? 1 : 0));
    });
  }
  function byId(D, id) { var L = (D && D.list) || [], i; for (i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  /* 담은 상품 — 비었으면 빈 방마다 맨 위 하나(셋까지) */
  /* 이 방에 권할 상품 하나 — 「다른 상품 ›」 으로 다음 것 */
  function pickOne(D) {
    var r = ROOM[CP.room]; if (!r || !r.kind) return null;
    var L = prodsFor(r.kind, D); if (!L.length) return null;
    return L[CP.alt % L.length];
  }
  function talkLines(p) {
    var mp = bigOf(p), t2 = tmOf(p, '안 주는 경우'), ob = obOf(p)[0], o = [];
    if (p.trust) o.push(['① 이렇게 물어보세요', p.trust]);
    if (mp) o.push(['② 이 숫자를 보여 주세요', (mp.label ? mp.label + ' ' : '') + (mp.pre ? mp.pre + ' ' : '') + mp.big]);
    if (t2) o.push(['③ 꼭 말해 주세요', t2[1]]);
    if (ob) o.push(['「' + ob.q + '」 하시면', ob.a]);
    return o;
  }

  /* ── 그리기 — 한 화면 · 큰 글씨 · 단추 둘 (사장님 말씀 「10대도 60대도 누구나 할수 있도록」) ── */
  function css() {
    if (g.document.getElementById('cvpCss')) return;
    var st = g.document.createElement('style'); st.id = 'cvpCss';
    st.textContent =
      '#cvpSheet .box{max-width:520px}' +
      '#cvpPicSheet .box{max-width:520px}#cvpPicSheet .cvp-go{display:block;width:100%;min-height:56px;margin-top:10px;border:0;border-radius:14px;background:#1A56DB;color:#fff;font-size:18px;font-weight:900;cursor:pointer}' +
      '#cvpPicSheet .cvp-go.s{background:#FEE500;color:#191F28}#cvpPicSheet .cvp-note{font-size:14px;color:#4E5968;line-height:1.55;margin-top:12px}' +   /* 📤 판 X1010 */
      '#cvpSheet .cvp-say{font-size:18px;font-weight:800;color:#191F28;line-height:1.45;margin:4px 0 10px}#cvpSheet .cvp-say em{font-style:normal;color:#B45309}' +
      '#cvpSheet .cvp-roof{height:34px;margin:0 8px -1px;background:#14264D;clip-path:polygon(50% 0,100% 100%,0 100%)}' +
      '#cvpSheet .cvp-fl{display:flex;gap:8px;align-items:stretch;border:1px solid #E5E8EB;border-radius:14px;background:#fff;padding:8px;margin-top:6px}' +
      '#cvpSheet .cvp-fl .no{flex:none;width:46px;border-radius:10px;color:#fff;font-weight:900;font-size:16px;display:flex;align-items:center;justify-content:center}' +
      '#cvpSheet .cvp-rms{flex:1;display:flex;flex-wrap:wrap;gap:6px}' +
      '#cvpSheet .cvp-rm{flex:1 1 120px;min-height:52px;border-radius:12px;border:2px solid #BFE5CB;background:#F1FBF4;font-size:16px;font-weight:800;color:#166534;cursor:pointer;padding:6px 8px;line-height:1.3}' +
      '#cvpSheet .cvp-rm small{display:block;font-size:13px;font-weight:700}' +
      '#cvpSheet .cvp-rm.gap{border-color:#F5B700;background:#FFF4CC;color:#7A4B00}#cvpSheet .cvp-rm.on{outline:3px solid #1A56DB;outline-offset:2px}' +
      '#cvpSheet .cvp-card{border:2px solid #1A56DB;border-radius:16px;background:#fff;padding:14px;margin-top:14px;color:#191F28}' +
      '#cvpSheet .cvp-card .lb{font-size:14px;font-weight:800;color:#1A56DB}#cvpSheet .cvp-card .pt{font-size:19px;font-weight:900;margin:4px 0;line-height:1.35}' +
      '#cvpSheet .cvp-card .big{font-size:30px;font-weight:900;color:#1A56DB;margin:4px 0}#cvpSheet .cvp-card .one{font-size:16px;line-height:1.55;color:#333D4B}' +
      '#cvpSheet .cvp-card .src{font-size:13px;color:#4E5968;margin-top:8px;line-height:1.5}' +
      '#cvpSheet .cvp-go{display:block;width:100%;min-height:56px;margin-top:10px;border:0;border-radius:14px;background:#1A56DB;color:#fff;font-size:18px;font-weight:900;cursor:pointer}' +
      '#cvpSheet .cvp-go.s{background:#F2F4F6;color:#191F28;border:1px solid #E5E8EB}' +
      '#cvpSheet .cvp-alt{display:block;margin:8px auto 0;background:none;border:0;color:#1A56DB;font-size:15px;font-weight:800;cursor:pointer;min-height:40px}' +
      '#cvpSheet .cvp-talk{background:#F7F9FA;border-radius:14px;padding:12px;margin-top:10px}#cvpSheet .cvp-talk .r{font-size:16px;line-height:1.55;color:#191F28;padding:8px 0;border-top:1px solid #E5E8EB}' +
      '#cvpSheet .cvp-talk .r:first-child{border-top:0}#cvpSheet .cvp-talk .r b{display:block;font-size:14px;color:#4E5968}' +
      '#cvpSheet .cvp-note{font-size:13px;color:#4E5968;line-height:1.5;margin-top:12px}' +
      '#cvpSheet .cvp-since{background:#EEF4FF;border-radius:12px;padding:10px 12px;margin:0 0 8px;font-size:15px;line-height:1.55;color:#191F28}#cvpSheet .cvp-since b{color:#166534}' +   /* 🏠 판 X1016 */
      /* 👀 판 X1009 — 고객에게 보여 주기(폰을 돌려 보여 줌): 집만 크게 · 있어요/비어 있어요만 */
      '#cvpSheet .cvp-show{display:block;margin:0 0 6px;background:none;border:0;color:#1A56DB;font-size:15px;font-weight:800;cursor:pointer;min-height:40px;padding:0}' +
      '#cvpSheet.cvp-sw .box{max-width:640px}#cvpSheet .cvp-sw-t{font-size:24px;font-weight:900;color:#191F28;text-align:center;line-height:1.4;margin:6px 0 12px}#cvpSheet .cvp-sw-t em{font-style:normal;color:#B45309}' +
      '#cvpSheet .cvp-sw-h .cvp-rm{cursor:default;min-height:72px;font-size:20px}#cvpSheet .cvp-sw-h .cvp-rm small{font-size:16px}#cvpSheet .cvp-sw-h .cvp-fl .no{width:56px;font-size:18px}' +
      '#cvpSheet .cvp-sw-b{font-size:20px;font-weight:800;text-align:center;color:#191F28;margin:16px 0 4px;line-height:1.45}';
    g.document.head.appendChild(st);
  }
  function nmOf(id) { return T(function () { var c = (g.OSC.list || []).filter(function (x) { return x.id === id; })[0]; return g.cmName(c); }, '') || '고객'; }
  function roomBtn(k, R) {
    var gap = R.st === 'gap';
    return '<button type="button" class="cvp-rm' + (gap ? ' gap' : '') + (CP.room === k ? ' on' : '') + '" onclick="cvpRoom(\'' + k + '\')">' +
      (gap ? '' : '✓ ') + E(ROOM[k].t) + '<small>' + (gap ? '비어 있어요' : '있어요') + '</small></button>';
  }
  function houseHtml(RM, show) {
    return '<div class="cvp-roof"></div>' + FLOORS.map(function (F) {
      return '<div class="cvp-fl"><div class="no" style="background:' + F.c + '">' + F.f + '층</div><div class="cvp-rms">' +
        F.rooms.map(function (k) { return show ? showRoom(k, RM[k]) : roomBtn(k, RM[k]); }).join('') + '</div></div>';
    }).join('');
  }
  /* 👀 판 X1009 — 보여 주기 방: 누르는 단추가 아니라 글자만(상품 · 금액 · 회사 이름 없음) */
  function showRoom(k, R) {
    var gap = R.st === 'gap';
    return '<div class="cvp-rm' + (gap ? ' gap' : '') + '">' + (gap ? '' : '✓ ') + E(ROOM[k].t) + '<small>' + (gap ? '비어 있어요' : '있어요') + '</small></div>';
  }
  function showHtml(RM, G) {
    return '<div class="cvp-sw-t">' + E(nmOf(CP.id)) + '님 보험 집이에요' + (G.length ? '<br>빈 방이 <em>' + G.length + '곳</em> 있어요' : '<br>방이 다 채워져 있어요 👍') + '</div>' +
      '<div class="cvp-sw-h">' + houseHtml(RM, 1) + '</div>' +
      (G.length ? '<div class="cvp-sw-b">빈 방, 같이 채워 볼까요?</div>' : '') +
      '<button type="button" class="cvp-go s" onclick="cvpShow()">↩ 돌아가기</button>';
  }
  function cardHtml(RM, D) {
    var k = CP.room, r = ROOM[k]; if (!r) return '';
    var R = RM[k], have = R.st === 'have';
    var head = '<div class="lb">' + E(r.t) + (have ? ' — 있어요' : ' — 비어 있어요') + '</div>';
    if (have) head += '<div class="one">' + R.L.slice(0, 3).map(function (m) { return '✓ ' + E(m.std || m.raw) + ' ' + E(won(m.bWon)); }).join('<br>') + (R.L.length > 3 ? '<br>외 ' + (R.L.length - 3) + '개' : '') + '</div>';
    var p = pickOne(D);
    if (!p) return '<div class="cvp-card">' + head + (r.kind ? '' : '<div class="src">' + E(r.why || '') + '</div>') + '</div>';
    var mp = bigOf(p), t1 = tmOf(p, '얼마·몇 번');
    return '<div class="cvp-card">' + head + '<div class="lb" style="margin-top:10px">' + (have ? '더 채우고 싶으면' : '이걸로 채워요') + '</div>' +
      '<div class="pt">' + E(p.ic || '📦') + ' ' + E(p.title) + '</div>' +
      (mp ? '<div class="big">' + E(mp.pre || '') + ' ' + E(mp.big) + '</div>' : '') +
      '<div class="one">' + E(p.one || '') + '</div>' +
      (t1 ? '<div class="src">📜 약관 「' + E(t1[2].length > 80 ? t1[2].slice(0, 80) + '…' : t1[2]) + '」 ' + E(t1[3]) + '</div>' : '') +
      '<button type="button" class="cvp-go" onclick="cvpOne(\'' + Q(p.id) + '\')">📜 고객에게 보내기</button>' +
      '<button type="button" class="cvp-go s" onclick="cvpTalk()">' + (CP.talk ? '🗣 할 말 접기' : '🗣 상담할 때 할 말') + '</button>' +
      (CP.talk ? '<div class="cvp-talk">' + talkLines(p).map(function (x) { return '<div class="r"><b>' + E(x[0]) + '</b>' + E(x[1]) + '</div>'; }).join('') + '</div>' : '') +
      (prodsFor(r.kind, D).length > 1 ? '<button type="button" class="cvp-alt" onclick="cvpAlt()">다른 상품 보기 ›</button>' : '') + '</div>';
  }
  /* 🏠 판 X1016 ② — 지난번 보낸 보험 집 사진(접촉 기록 한 줄)과 지금을 견줌 — 채워진 방 · 아직 빈 방 수(이름만 · 금액 없음) */
  function sinceHtml(G) {
    var a = A(), lh = a && a.lastHouse ? T(function () { return a.lastHouse(CP.id); }, null) : null;
    if (!lh) return '';
    var now = G.map(function (k) { return ROOM[k].t; }), d = E(T(function () { return a.kDay(lh.at); }, lh.at));
    if (!lh.names) return '<div class="cvp-since">📸 ' + d + ' 보낸 사진 — 그때 빈 방 ' + lh.n + '곳 · 지금 ' + now.length + '곳</div>';
    var filled = lh.names.filter(function (t) { return now.indexOf(t) < 0; }), fresh = now.filter(function (t) { return lh.names.indexOf(t) < 0; });
    if (!filled.length && !fresh.length) return '<div class="cvp-since">📸 ' + d + ' 보낸 사진과 같아요 — 빈 방 ' + now.length + '곳 그대로예요</div>';
    return '<div class="cvp-since">📸 ' + d + ' 보낸 사진보다' +
      (filled.length ? '<br><b>✓ 채워진 방: ' + E(filled.join(' · ')) + '</b>' : '') +
      (fresh.length ? '<br>새로 빈 방: ' + E(fresh.join(' · ')) : '') +
      (now.length ? '<br>아직 빈 방 ' + now.length + '곳' : '<br>이제 빈 방이 없어요 👍') + '</div>';
  }
  function bodyHtml() {
    var M = frReady(CP.id), D = g.INW_PRODUCTS || null;
    var hd = '<div class="hd"><b>🏠 ' + E(nmOf(CP.id)) + '님 보험 집</b><button onclick="cvpClose()">닫기</button></div>';
    if (M === null) {
      var F = T(function () { return g.FR; }, null);
      return hd + '<div class="cvp-say">' + (F && F.err && F.cid === CP.id ? '보장을 불러오지 못했어요.' : '불러오는 중이에요…') + '</div>';
    }
    if (!nowItems(M).length) return hd + '<div class="cvp-say">아직 넣은 보험이 없어요.<br>증권이나 KB 보장분석을 먼저 넣어 주세요.</div>' +
      '<button type="button" class="cvp-go" onclick="cvpClose();try{frMakeGo()}catch(e){}">📄 보험 넣으러 가기</button>';
    if (!D || !g.INW_TERMS) return hd + '<div class="cvp-say">불러오는 중이에요…</div>';
    var RM = roomsOf(M), G = gapsOf(RM);
    if (!CP.room) CP.room = G[0] || '';
    if (CP.show) return showHtml(RM, G);
    return hd + '<div class="cvp-say">' + (G.length ? '빈 방이 <em>' + G.length + '곳</em> 있어요.<br>노란 방을 눌러 보세요.' : '방이 다 채워져 있어요 👍<br>방을 누르면 더 볼 수 있어요.') + '</div>' +
      sinceHtml(G) +   /* 🏠 판 X1016 */
      '<button type="button" class="cvp-show" onclick="cvpShow()">👀 고객에게 보여 주기 — 집만 크게</button>' +
      '<button type="button" class="cvp-show" onclick="cvpPic()">📤 사진 한 장으로 카톡 보내기</button>' +   /* 📤 판 X1010 */
      houseHtml(RM) + cardHtml(RM, D) +
      '<div class="cvp-note">「비어 있어요」 = 넣은 증권에 그 보장이 없다는 뜻이에요(다른 증권이 있으면 더 넣어 주세요). 금액이 충분한지는 따로 봐요. 보험료는 설계서로 확인해요.</div>';
  }
  /* ══ 📤 판 X1010 — 보험 집 사진 한 장(고객에게 카톡으로) ══════════════════════
     사장님 말씀 2026-12-17 「① 보험 집 사진부터」. 👀 보여 주기 화면을 그대로 그림 한 장(1080px)으로:
     「○○님 보험 집 · 빈 방 n곳」 → 집(층 · 방마다 있어요/비어 있어요) → 「빈 방, 같이 채워 볼까요?」 → 본인인증 상자 → 내 사진·이름.
     ★ 상품 · 금액 · 회사 · 담보 이름 없음(방 이름만). 그리기 도구 · 저장 · 카톡 보내기는 한 장 창(INW_API.pic · cvSave · cvShare) 그대로.
     ★ 저장·보내기를 누르면 그 고객 접촉 기록에 「🏠 보험 집 — 사진 보냄 · 빈 방 n곳」 한 줄(하루 한 번 · houseSent · cmSave). */
  var PIC = { c: null, n: 0, names: [] };
  function picName() { var d = new Date(); return '보험집_' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
  function fitFont(x, t, w, big, wt, LF) { var s = big; x.font = wt + ' ' + s + 'px' + LF; while (s > 24 && x.measureText(t).width > w) { s -= 2; x.font = wt + ' ' + s + 'px' + LF; } return s; }
  function housePaint(x, dry, RM, G, K) {
    var LW = K.LW, P = K.LP, W = LW - P * 2, C = K.LC, LF = K.LF, y = 96;
    if (!dry) { x.textBaseline = 'top'; x.textAlign = 'center'; x.fillStyle = C.ink; x.font = '900 64px' + LF; x.fillText(nmOf(CP.id) + '님 보험 집', LW / 2, y); }
    y += 92;
    if (!dry) {
      x.font = '800 50px' + LF;
      if (G.length) { var a = '빈 방이 ', b = G.length + '곳', c = ' 있어요', wa = x.measureText(a).width, wb = x.measureText(b).width, wc = x.measureText(c).width, sx = LW / 2 - (wa + wb + wc) / 2;
        x.textAlign = 'left'; x.fillStyle = C.ink; x.fillText(a, sx, y); x.fillStyle = C.amber; x.fillText(b, sx + wa, y); x.fillStyle = C.ink; x.fillText(c, sx + wa + wb, y); }
      else { x.fillStyle = C.ink; x.fillText('방이 다 채워져 있어요 👍', LW / 2, y); }
      x.textAlign = 'left';
    }
    y += 100;
    if (!dry) { x.beginPath(); x.moveTo(P + 20, y + 90); x.lineTo(LW / 2, y); x.lineTo(LW - P - 20, y + 90); x.closePath(); x.fillStyle = '#14264D'; x.fill(); }
    y += 90;
    var LB = 124, GAP = 16, RH = 128, rx0 = P + 20 + LB + 20, rw2 = (W - 20 - LB - 20 - 20 - GAP) / 2;
    FLOORS.forEach(function (F) {
      var n = F.rooms.length, rows = Math.ceil(n / 2), fh = 20 + rows * RH + (rows - 1) * GAP + 20;
      if (!dry) {
        K.rr(x, P, y, W, fh, 28, '#E5E8EB'); K.rr(x, P + 3, y + 3, W - 6, fh - 6, 26, '#FFFFFF');
        K.rr(x, P + 20, y + 20, LB, fh - 40, 20, F.c);
        x.fillStyle = '#fff'; x.font = '900 42px' + LF; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(F.f + '층', P + 20 + LB / 2, y + fh / 2); x.textAlign = 'left'; x.textBaseline = 'top';
        F.rooms.forEach(function (k, i) {
          var gap = RM[k] && RM[k].st === 'gap', r = Math.floor(i / 2), col = i % 2, one = n === 1 || (i === n - 1 && n % 2 === 1);
          var rx = rx0 + (one ? 0 : col * (rw2 + GAP)), rw = one ? rw2 * 2 + GAP : rw2, ry = y + 20 + r * (RH + GAP);
          K.rr(x, rx, ry, rw, RH, 22, gap ? '#F5B700' : '#BFE5CB'); K.rr(x, rx + 4, ry + 4, rw - 8, RH - 8, 19, gap ? '#FFF4CC' : '#F1FBF4');
          var t = (gap ? '' : '✓ ') + ROOM[k].t, col2 = gap ? '#7A4B00' : '#166534';
          fitFont(x, t, rw - 56, 40, '800', LF); x.fillStyle = col2; x.fillText(t, rx + 28, ry + 22);
          x.font = '700 32px' + LF; x.fillText(gap ? '비어 있어요' : '있어요', rx + 28, ry + 76);
        });
      }
      y += fh + GAP;
    });
    y += 40;
    if (G.length) { if (!dry) { x.textAlign = 'center'; x.fillStyle = C.ink; x.font = '900 54px' + LF; x.fillText('빈 방, 같이 채워 볼까요?', LW / 2, y); x.textAlign = 'left'; } y += 100; }
    y += K.txt(x, dry, '※ 넣어 주신 증권으로 본 것이에요. 금액이 충분한지는 따로 봐 드려요.', P, y, W, '500 28px', C.sub, 42) + 48;
    y = K.cta(x, dry, y);
    return K.me(x, dry, y);
  }
  function houseCanvas(RM, G) {
    var a = A(), K = a && a.pic; if (!K) return null;
    var c = g.document.createElement('canvas'), x = c.getContext('2d');
    c.width = K.LW; c.height = 10; var H = Math.ceil(housePaint(x, true, RM, G, K));
    c.height = H; x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, K.LW, H);
    housePaint(x, false, RM, G, K); return c;
  }
  function picShow() {
    var a = A(), M = frReady(CP.id); if (!a || !M) return;
    var RM = roomsOf(M), G = gapsOf(RM), c = houseCanvas(RM, G); if (!c) return;
    PIC.c = c; PIC.n = G.length; PIC.names = G.map(function (k) { return ROOM[k].t; });   /* 판 X1016 — 빈 방 이름도 기록에 */
    var url = c.toDataURL('image/png'), K = a.pic;
    var el = a.sheet('cvpPicSheet', '<div class="hd"><b>📤 ' + E(nmOf(CP.id)) + '님 보험 집 사진</b><button onclick="cvpPicClose()">닫기</button></div>' +
      '<button type="button" class="cvp-go" onclick="cvpPicSave()">⬇ 이미지 저장</button>' +
      (g.navigator && g.navigator.share ? '<button type="button" class="cvp-go s" onclick="cvpPicShare()">📤 카톡으로 보내기</button>' : '') +
      '<img alt="보험 집 사진" src="' + url + '" style="display:block;width:100%;border:1px solid #E5E8EB;border-radius:14px;margin-top:12px">' +
      '<div class="cvp-note">상품 · 금액 없이 「있어요 / 비어 있어요」 만 들어가요. 맨 아래 사진 · 이름' + (K.meName() ? '' : '(아직 비어 있어요)') + '은 「고객에게 보낼 한 장」 창에서 바꿔요. 카톡 안에서 저장이 안 되면 그림을 <b>꾹 눌러 저장</b>하세요.</div>');
    if (el) el.onclick = function (e) { if (e.target === el) g.cvpPicClose(); };
  }
  g.cvpPic = function () {
    var a = A(); if (!a || !a.pic) { toast2('잠시 뒤 다시 눌러 주세요.'); return; }
    css();
    var go2 = function () { a.pic.loadMe(function () { try { picShow(); } catch (e) { toast2('사진을 그리지 못했어요 — ' + (e && e.message || e)); } }); };
    if (g.document.fonts && g.document.fonts.load) Promise.all([g.document.fonts.load('900 64px Pretendard'), g.document.fonts.load('500 30px Pretendard')]).then(go2, go2);
    else go2();
  };
  g.cvpPicSave = function () { var a = A(); if (!a || !PIC.c) return; a.cvSave(PIC.c, picName()); a.houseSent(CP.id, PIC.n, PIC.names); };
  g.cvpPicShare = function () { var a = A(); if (!a || !PIC.c) return; a.cvShare(PIC.c, picName(), function () { a.houseSent(CP.id, PIC.n, PIC.names); }); };
  g.cvpPicClose = function () { var a = A(); PIC.c = null; if (a) a.sheetClose('cvpPicSheet'); };
  function paint() {
    var a = A(); if (!a || !CP.id) return;
    a.flowCss(); css();
    var el = a.sheet('cvpSheet', bodyHtml());
    if (el) { el.onclick = function (e) { if (e.target === el) { if (CP.show) g.cvpShow(); else g.cvpClose(); } }; el.classList.toggle('cvp-sw', !!CP.show); }
  }
  function wait() {
    clearTimeout(CP.timer);
    if (frReady(CP.id) !== null || CP.tries > 20) return;
    CP.tries++; CP.timer = setTimeout(function () { if (g.document.getElementById('cvpSheet')) { paint(); wait(); } }, 700);
  }
  g.cvpOpen = function (id) {
    var a = A();
    if (!a) { toast2('잠시 뒤 다시 눌러 주세요.'); return; }
    if (CP.id !== id) { CP.room = ''; CP.alt = 0; CP.talk = false; }
    CP.show = false;
    CP.id = id; CP.tries = 0;
    /* 풀리포트가 다른 고객 것이면 이 고객 것으로(고객 창을 연 고객일 때만 — frLoad 는 OSC.current 를 읽음) */
    T(function () { if (g.FR.cid !== id && g.OSC.current && g.OSC.current.id === id && !g.FR.busy) g.frLoad(); return 1; }, 0);
    paint(); wait();
    a.prodLoad(function () { termsLoad(function () { paint(); }); });
  };
  g.cvpClose = function () { clearTimeout(CP.timer); var a = A(); if (a) a.sheetClose('cvpSheet'); };
  g.cvpRoom = function (k) { CP.room = k; CP.alt = 0; CP.talk = false; paint(); };
  g.cvpAlt = function () { CP.alt++; CP.talk = false; paint(); };
  g.cvpTalk = function () { CP.talk = !CP.talk; paint(); };
  g.cvpShow = function () { CP.show = !CP.show; paint(); var b = T(function () { return g.document.querySelector('#cvpSheet .box'); }, null); if (b) b.scrollTop = 0; };   /* 👀 판 X1009 */
  g.cvpOne = function (pid) {
    var a = A(), p = byId(g.INW_PRODUCTS, pid); if (!a || !p) return;
    g.cvpClose(); a.openP(a.toP(p)); T(function () { a.npAuto(a.LONG().P); return 1; }, 0);
    toast2('📜 보낸 뒤 「👤 보낸 고객 적기」 에서 ' + nmOf(CP.id) + '님을 눌러 주세요');
  };
  /* 점검용 */
  g._cvp = { CP: CP, FLOORS: FLOORS, ROOM: ROOM, roomsOf: roomsOf, gapsOf: gapsOf, nowItems: nowItems, won: won, prodsFor: prodsFor, pickOne: pickOne, talkLines: talkLines, bodyHtml: bodyHtml, frReady: frReady };
})(window);
