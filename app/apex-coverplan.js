/* ══ 🧩 이분께 맞는 설계 · 🏠 보험 배치도 (판 X961) ═══════════════════════════════
   사장님 말씀 2026-12-16 「보장분석+보험추천+전략+약관 이 세션에서, 지금 바로 사용할수 있도록」
   → 「순서대로 다 해줘 그리고, 저기에 있는 보험의 배치도를 어떻게 만들지도」

   고객 창(🔎 이분 자세히 · 연락 탭 「📣 한 장 · 📆 4년 관리」) → 「🧩 이분께 맞는 설계」 한 창 · 네 칸.
     🏠 배치도·추천 — 지금 보험을 집 한 채로(기초 → 1층 병원비 → 2층 수술·입원 → 3층 큰 병 목돈 → 4층 돌봄·장해 → 5층 가족·노후).
                      빈 방을 누르면 그 갈래의 이번 달 상품 + 「최대 얼마」 + 약관 원문 근거(쪽까지 확인된 것만).
     🎯 상담 전략 — 담은 상품마다 첫 질문 → 보여 줄 숫자 → 원문 한 줄 → 꼭 말할 것 → 예상 거절과 대답 (설계사용 · 📋 복사)
     💬 이렇게 물으면 — 고객 질문을 담은 상품들의 약관 원문에서만 찾음(없으면 「발췌에 없음」 — 보장 안 함이 아님)
     ⚖ 지금 vs 추천 — 방마다 지금(담보 몇 개 / 비었어요) → 추천 후(＋ 담은 상품)

   ★ 보장은 <b>풀리포트(FR · frMaster)를 읽기만</b> — 고객 창을 열면 frLoad 가 이미 그 고객 것을 불러옵니다.
     서버 계약·담보 + 손으로 적은 것 + KB 로 읽은 것이 한 목록이고, 갈래(cat · pur)는 FR_DICT 그대로(새 사전 없음 · 5번).
   ★ <b>합치지 않습니다</b> — 담보 금액은 하나하나만 보여 줍니다(풀리포트 「단순 합산 금지」 · 뇌경색에 뇌출혈을 더하지 않는 것과 같은 까닭).
     「부족하다」 는 말도 안 합니다 — 기준 금액이 이 창에 없습니다. 담보가 하나도 없는 방만 「비었어요」.
   ★ 상품 · 숫자 · 원문은 상품전략기(app/insight/news.js · terms.js) 그대로 — 새 숫자를 안 만듭니다. 보험료는 안 셉니다(설계서로).
   ★ 저장 0 · 서버 새 길 0 · 담은 상품은 이 창을 연 동안만(기기에도 안 남김). */
(function (g) {
  'use strict';
  function E(s) { return ('' + (s == null ? '' : s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function Q(s) { return ('' + (s == null ? '' : s)).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }
  function T(fn, d) { try { var v = fn(); return (v === undefined || v === null) ? d : v; } catch (e) { return d; } }
  function A() { return g.INW_API || null; }
  function toast2(m) { try { g.toast(m, 3500); } catch (e) {} }

  /* ── 🏠 배치도 — 층과 방 (위층부터 그림) ── */
  var FLOORS = [
    { f: 5, t: '가족 · 노후', ic: '🏠', c: '#7C3AED', rooms: ['death', 'pension'] },
    { f: 4, t: '돌봄 · 장해', ic: '🤝', c: '#0E7490', rooms: ['care', 'dis'] },
    { f: 3, t: '큰 병 목돈', ic: '🎗️', c: '#C2410C', rooms: ['cancer', 'ctreat', 'brain', 'heart'] },
    { f: 2, t: '수술 · 입원', ic: '🩹', c: '#15803D', rooms: ['surg', 'hosp'] },
    { f: 1, t: '병원비', ic: '🏥', c: '#1A56DB', rooms: ['silson'] },
    { f: 0, t: '기초 · 나라가 깐 바닥', ic: '🏛️', c: '#4E5968', rooms: ['nps'] }
  ];
  /* kind = 상품전략기 갈래(news.js p.kind) · 비면 이 방은 상품을 권하지 않음 */
  var ROOM = {
    death:   { t: '사망', kind: 'life', why: '남은 가족이 버틸 돈', test: function (m) { return m.cat === 'DEATH'; } },
    pension: { t: '노후 연금', kind: 'annuity', unk: '연금·저축은 보장 담보로 안 읽혀요 — 증권 · 연금 앱으로 확인' },
    care:    { t: '간병 · 요양', kind: 'care', why: '실손이 안 주는 돌봄 비용', test: function (m) { return m.cat === 'NURSING'; } },
    dis:     { t: '후유장해', kind: '', why: '장해가 남았을 때', test: function (m) { return m.cat === 'DISABILITY'; } },
    cancer:  { t: '암 진단', kind: 'cancer', why: '확진되면 나오는 목돈', test: function (m) { return m.cat === 'CANCER' && m.pur === 'DIAGNOSIS'; } },
    ctreat:  { t: '암 치료 · 수술', kind: 'cancer', why: '항암 · 표적 · 수술에 붙는 돈', test: function (m) { return m.cat === 'CANCER' && m.pur !== 'DIAGNOSIS'; } },
    brain:   { t: '뇌', kind: 'brainheart', why: '뇌출혈 · 뇌경색', test: function (m) { return m.cat === 'BRAIN'; } },
    heart:   { t: '심장', kind: 'brainheart', why: '심근경색 · 허혈성', test: function (m) { return m.cat === 'HEART'; } },
    surg:    { t: '수술비', kind: 'health', why: '수술 한 번마다 정액', test: function (m) { return m.cat === 'SURGERY'; } },
    hosp:    { t: '입원 · 통원', kind: 'health', why: '입원한 날 · 통원한 날', test: function (m) { return m.cat === 'HOSPITAL'; } },
    silson:  { t: '실손', kind: '', why: '쓴 병원비를 돌려받는 기본 — 바꾸기 전에 꼭 세대부터 비교', test: function (m) { return m.cat === 'SILSON'; } },
    nps:     { t: '국민연금 · 건강보험', kind: '', unk: '국민연금 예상액은 「내 곁에 국민연금」 앱으로 확인' }
  };
  var GAP_ORDER = ['cancer', 'brain', 'heart', 'care', 'ctreat', 'surg', 'hosp', 'death'];
  var CP = { id: '', tab: 'map', room: '', pick: {}, q: '', tries: 0, timer: null };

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
  function picks(RM, D) {
    var o = [], k;
    for (k in CP.pick) if (CP.pick.hasOwnProperty(k)) { var p = byId(D, k); if (p) o.push({ p: p, room: CP.pick[k] }); }
    if (o.length) return o;
    gapsOf(RM).forEach(function (r) {
      if (o.length >= 3) return;
      var L = prodsFor(ROOM[r].kind, D), i;
      for (i = 0; i < L.length; i++) if (!o.some(function (x) { return x.p.id === L[i].id; })) { o.push({ p: L[i], room: r, auto: 1 }); break; }
    });
    return o;
  }

  /* ── 그리기 ── */
  function css() {
    if (g.document.getElementById('cvpCss')) return;
    var st = g.document.createElement('style'); st.id = 'cvpCss';
    st.textContent =
      '#cvpSheet .box{max-width:560px}#cvpSheet .tabs{display:flex;gap:6px;overflow-x:auto;margin:6px 0 10px}#cvpSheet .tabs button{flex:none;min-height:40px;padding:0 12px;border-radius:999px;border:1px solid #E5E8EB;background:#fff;color:#333D4B;font-weight:800;font-size:14px;cursor:pointer}' +
      '#cvpSheet .tabs button.on{background:#191F28;border-color:#191F28;color:#fff}' +
      '.cvp-roof{height:38px;margin:0 6px -1px;background:linear-gradient(180deg,#2B4C8C,#14264D);clip-path:polygon(50% 0,100% 100%,0 100%);display:flex;align-items:flex-end;justify-content:center;color:#F3C96B;font-weight:800;font-size:13px;padding-bottom:4px}' +
      '.cvp-fl{display:grid;grid-template-columns:54px 1fr;border:1px solid #E5E8EB;border-radius:12px;overflow:hidden;background:#fff;margin-top:6px}.cvp-fl .no{display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:13px;line-height:1.2;text-align:center;padding:4px}' +
      '.cvp-fl .no b{font-size:18px}.cvp-fl .bd{padding:8px}.cvp-fl .ft{font-size:13px;font-weight:800;color:#4E5968;margin-bottom:6px}.cvp-rms{display:flex;flex-wrap:wrap;gap:6px}' +
      '.cvp-rm{flex:1 1 140px;text-align:left;border-radius:10px;border:1.5px solid #CDEBD5;background:#F1FBF4;padding:8px 10px;font-size:14px;color:#191F28;cursor:pointer;line-height:1.4}' +
      '.cvp-rm b{display:block;font-size:15px}.cvp-rm small{display:block;font-size:12.5px;color:#4E5968}.cvp-rm.gap{border-color:#F5B700;background:#FFF8E1}.cvp-rm.gap b:after{content:" · 비었어요";color:#9A6700;font-size:13px}' +
      '.cvp-rm.unk{border-color:#E5E8EB;background:#F7F9FA;cursor:default}.cvp-rm.on{outline:3px solid #1A56DB;outline-offset:1px}' +
      '.cvp-sum{background:#F7F9FA;border:1px solid #E5E8EB;border-radius:12px;padding:10px 12px;font-size:14px;color:#333D4B;line-height:1.55;margin:8px 0}' +
      '.cvp-pc{border:1px solid #E5E8EB;border-radius:14px;background:#fff;padding:12px;margin-top:8px;font-size:14px;color:#191F28;line-height:1.5}.cvp-pc .pt{font-weight:800;font-size:16px}.cvp-pc .pm{color:#4E5968;font-size:13px}' +
      '.cvp-pc .big{font-size:22px;font-weight:900;color:#1A56DB;margin:4px 0}.cvp-pc .tm{background:#F7F9FA;border-left:4px solid #1A56DB;border-radius:8px;padding:6px 9px;margin-top:6px;color:#333D4B}.cvp-pc .tm.no{border-left-color:#F59E0B;background:#FFFBEB}' +
      '.cvp-pc .tm i{display:block;font-style:normal;color:#4E5968;font-size:13px;margin-top:2px}.cvp-pc .bt{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.cvp-pc .bt button,.cvp-w{flex:1 1 140px;min-height:44px;border-radius:12px;border:1px solid #E5E8EB;background:#F2F4F6;color:#191F28;font-weight:800;font-size:14px;cursor:pointer}' +
      '.cvp-pc .bt button.p,.cvp-w.p{background:#1A56DB;border-color:#1A56DB;color:#fff}.cvp-w{display:block;width:100%;margin-top:8px}' +
      '.cvp-st{border:1px solid #E5E8EB;border-radius:14px;background:#fff;padding:12px;margin-top:8px;font-size:14.5px;line-height:1.55;color:#191F28}.cvp-st h4{margin:0 0 6px;font-size:16px}.cvp-st .r{padding:6px 0;border-top:1px solid #EEF0F3}.cvp-st .r b{display:block;font-size:13px;color:#4E5968}' +
      '.cvp-ch{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.cvp-ch button{min-height:40px;padding:0 12px;border-radius:999px;border:1px solid #D6E4FB;background:#E8F0FE;color:#1A56DB;font-weight:800;font-size:14px;cursor:pointer}' +
      '.cvp-ba{width:100%;border-collapse:collapse;font-size:14px;margin-top:6px}.cvp-ba td,.cvp-ba th{border-bottom:1px solid #EEF0F3;padding:7px 4px;text-align:left;vertical-align:top;color:#191F28}.cvp-ba th{color:#4E5968;font-size:13px}.cvp-ba .g{color:#9A6700;font-weight:800}.cvp-ba .a{color:#15803D;font-weight:800}' +
      '.cvp-note{font-size:13px;color:#4E5968;line-height:1.5;margin-top:10px}';
    g.document.head.appendChild(st);
  }
  function nmOf(id) { return T(function () { var c = (g.OSC.list || []).filter(function (x) { return x.id === id; })[0]; return g.cmName(c); }, '') || '고객'; }
  function roomBtn(k, R) {
    var r = ROOM[k], st = R.st, sel = CP.room === k ? ' on' : '';
    var sub = st === 'have' ? R.L.slice(0, 2).map(function (m) { return E(m.std || m.raw) + ' ' + E(won(m.bWon)); }).join('<br>') + (R.L.length > 2 ? '<br>외 ' + (R.L.length - 2) + '개' : '') :
      st === 'gap' ? E(r.why || '') : E(r.unk || '');
    return '<button type="button" class="cvp-rm ' + (st === 'have' ? 'have' : st) + sel + '"' + (st === 'unk' ? '' : ' onclick="cvpRoom(\'' + k + '\')"') + '><b>' + (st === 'have' ? '✓ ' : '') + E(r.t) + '</b><small>' + sub + '</small></button>';
  }
  function mapHtml(RM) {
    return '<div class="cvp-roof">' + E(nmOf(CP.id)) + '님 보험 집</div>' + FLOORS.map(function (F) {
      return '<div class="cvp-fl"><div class="no" style="background:' + F.c + '"><b>' + (F.f ? F.f + '층' : '기초') + '</b>' + F.ic + '</div><div class="bd"><div class="ft">' + E(F.t) + '</div><div class="cvp-rms">' +
        F.rooms.map(function (k) { return roomBtn(k, RM[k]); }).join('') + '</div></div></div>';
    }).join('');
  }
  function tmHtml(p, k, cls) {
    var t = tmOf(p, k); if (!t) return '';
    return '<div class="tm' + (cls ? ' ' + cls : '') + '">' + (cls ? '⚠ ' : '📜 ') + '<b>' + E(t[0]) + '</b> — ' + E(t[1]) + '<i>「' + E(t[2]) + '」 · ' + E(t[3]) + '</i></div>';
  }
  function pcHtml(p, room) {
    var mp = bigOf(p), on = !!CP.pick[p.id];
    return '<div class="cvp-pc"><div class="pt">' + E(p.ic || '📦') + ' ' + E(p.title) + '</div><div class="pm">' + E(p.cat) + (p.co ? ' · ' + E(p.co) : '') + (p.nm ? ' · ' + E(p.nm) : '') + (p.isNew ? ' · 이번 달 새로' : '') + '</div>' +
      (mp ? '<div class="big">' + E(mp.pre || '') + ' ' + E(mp.big || '') + '</div>' : '') +
      '<div>' + E(p.one || '') + '</div>' + tmHtml(p, '얼마·몇 번') + tmHtml(p, '안 주는 경우', 'no') +
      '<div class="bt"><button type="button" class="' + (on ? '' : 'p') + '" onclick="cvpPick(\'' + Q(p.id) + '\',\'' + room + '\')">' + (on ? '✓ 담았어요 (빼기)' : '＋ 추천에 담기') + '</button>' +
      '<button type="button" onclick="cvpOne(\'' + Q(p.id) + '\')">📜 고객에게 보낼 한 장</button></div></div>';
  }
  function recHtml(RM, D) {
    var k = CP.room, r = ROOM[k];
    if (!k || !r) return '';
    var L = prodsFor(r.kind, D).slice(0, 3);
    var head = '<div class="cvp-sum"><b>' + E(r.t) + '</b> — ' + (RM[k].st === 'have' ? '지금 담보 ' + RM[k].L.length + '개가 있어요. 금액이 충분한지는 풀리포트 치료 시나리오로 보세요.' : '지금 이 방에 담보가 없어요.') + '</div>';
    if (!r.kind) return head + '<div class="cvp-note">이 방은 상품을 따로 권하지 않아요 — ' + E(r.why || r.unk || '') + '</div>';
    if (!L.length) return head + '<div class="cvp-note">이번 달 상품전략기에 이 갈래 상품이 없어요.</div>';
    return head + L.map(function (p) { return pcHtml(p, k); }).join('');
  }
  function stratText(P) {
    return P.map(function (x, i) {
      var p = x.p, mp = bigOf(p), t1 = tmOf(p, '얼마·몇 번'), t2 = tmOf(p, '안 주는 경우'), ob = obOf(p);
      return (i + 1) + '. ' + p.title + ' (' + ROOM[x.room].t + ' 방)\n' +
        '· 첫 질문: ' + (p.trust || '—') + '\n' +
        (mp ? '· 보여 줄 숫자: ' + (mp.label ? mp.label + ' ' : '') + (mp.pre ? mp.pre + ' ' : '') + mp.big + '\n' : '') +
        (t1 ? '· 원문: 「' + t1[2] + '」 (' + t1[3] + ')\n' : '') +
        (t2 ? '· 꼭 말할 것: ' + t2[1] + '\n' : '') +
        ob.map(function (o) { return '· 거절 「' + o.q + '」 → ' + o.a + '\n'; }).join('');
    }).join('\n');
  }
  function stratHtml(RM, D) {
    var P = picks(RM, D);
    if (!P.length) return '<div class="cvp-sum">담은 상품이 없어요 — 🏠 배치도에서 방을 눌러 「＋ 추천에 담기」 를 해 주세요.</div>';
    return '<div class="cvp-sum">🎯 <b>상담 순서</b> — 빈 곳을 고객이 먼저 말하게 묻고 → 숫자 하나 → 원문 한 줄 → 안 주는 경우까지 정직하게.' + (P[0].auto ? ' <br>(아직 담은 상품이 없어 빈 방마다 맨 위 상품으로 채웠어요)' : '') + '</div>' +
      P.map(function (x, i) {
        var p = x.p, mp = bigOf(p), t1 = tmOf(p, '얼마·몇 번'), t2 = tmOf(p, '안 주는 경우'), ob = obOf(p);
        return '<div class="cvp-st"><h4>' + (i + 1) + '. ' + E(p.ic || '') + ' ' + E(p.title) + ' <small>· ' + E(ROOM[x.room].t) + ' 방</small></h4>' +
          '<div class="r"><b>🙋 첫 질문</b>' + E(p.trust || '—') + '</div>' +
          (mp ? '<div class="r"><b>🔢 보여 줄 숫자(약관 근거)</b>' + E(mp.label || '') + ' ' + E(mp.pre || '') + ' <b style="display:inline;color:#1A56DB;font-size:15px">' + E(mp.big) + '</b></div>' : '') +
          (t1 ? '<div class="r"><b>📜 원문 한 줄</b>「' + E(t1[2]) + '」 · ' + E(t1[3]) + '</div>' : '') +
          (t2 ? '<div class="r"><b>⚠ 꼭 말할 것</b>' + E(t2[1]) + '</div>' : '') +
          ob.map(function (o) { return '<div class="r"><b>🛡 「' + E(o.q) + '」 하시면</b>' + E(o.a) + '</div>'; }).join('') + '</div>';
      }).join('') + '<button type="button" class="cvp-w p" onclick="cvpCopy()">📋 상담 전략 전체 복사</button>' +
      '<div class="cvp-note">설계사 준비용이에요 — 고객에게 그대로 보내지 마세요. 보험료는 여기서 안 셉니다(설계서로).</div>';
  }
  var ASK = [
    ['요양병원도 돼요?', /요양병원/], ['재발 · 전이도 줘요?', /재발|재진단|전이/], ['언제부터 보장돼요?', /90일|보장개시|책임개시|면책|감액/],
    ['몇 번까지 줘요?', /최초\s*1회|1회|횟수|연간|매년|최대/], ['갱신되면 오르나요?', /갱신/], ['유사암 · 갑상선은요?', /유사암|갑상선|제자리|경계성|기타피부/],
    ['통원도 줘요?', /통원/], ['간병인 써도 줘요?', /간병|요양|장기요양/], ['안 주는 경우는요?', /지급하지\s*않|제외|보상하지/]
  ];
  function askHtml(RM, D) {
    var P = picks(RM, D);
    var h = '<div class="cvp-sum">💬 고객이 이렇게 물으면 — <b>담은 상품 ' + P.length + '개</b>의 약관 원문에서만 찾아요.</div><div class="cvp-ch">' +
      ASK.map(function (a, i) { return '<button type="button" onclick="cvpAsk(' + i + ')">' + E(a[0]) + '</button>'; }).join('') + '</div>';
    if (CP.q === '') return h;
    var a = ASK[+CP.q]; if (!a) return h;
    h += '<div class="cvp-sum"><b>「' + E(a[0]) + '」</b></div>';
    P.forEach(function (x) {
      var t = (T(function () { return g.INW_TERMS[x.p.id].tm; }, []) || []).filter(function (r) { return a[1].test(r[1] + ' ' + r[2]); });
      h += '<div class="cvp-pc"><div class="pt">' + E(x.p.title) + '</div>' + (t.length ? t.map(function (r) {
        return '<div class="tm' + (r[0] === '안 주는 경우' ? ' no' : '') + '"><b>' + E(r[0]) + '</b> — ' + E(r[1]) + '<i>「' + E(r[2]) + '」 · ' + E(r[3]) + '</i></div>';
      }).join('') : '<div class="cvp-note">발췌한 원문에는 이 말이 없어요 — 「보장 안 함」 이라는 뜻이 아니에요. 상품전략기 약관 탭에서 전체를 찾아 보세요.</div>') + '</div>';
    });
    return h;
  }
  function baHtml(RM, D) {
    var P = picks(RM, D), by = {};
    P.forEach(function (x) { (by[x.room] = by[x.room] || []).push(x.p); });
    var rows = [];
    FLOORS.forEach(function (F) {
      F.rooms.forEach(function (k) {
        var R = RM[k], r = ROOM[k]; if (R.st === 'unk' && !by[k]) return;
        var now = R.st === 'have' ? '<span class="a">✓ 담보 ' + R.L.length + '개</span>' : '<span class="g">비었어요</span>';
        var aft = by[k] ? by[k].map(function (p) { var mp = bigOf(p); return '<span class="a">＋ ' + E(p.title) + (mp ? ' (' + E(mp.big) + ')' : '') + '</span>'; }).join('<br>') : (R.st === 'have' ? '그대로' : '<span class="g">그대로 비어 있음</span>');
        rows.push('<tr><td><b>' + E(r.t) + '</b><br><small>' + (F.f ? F.f + '층' : '기초') + '</small></td><td>' + now + '</td><td>' + aft + '</td></tr>');
      });
    });
    return '<div class="cvp-sum">⚖ <b>지금 vs 추천 후</b> — 방마다 담보가 있는지만 봐요(금액 합치기 · 보험료 계산 없음).</div>' +
      '<table class="cvp-ba"><tr><th>방</th><th>지금</th><th>추천 후</th></tr>' + rows.join('') + '</table>' +
      '<div class="cvp-note">숫자는 상품전략기 약관 근거 그대로예요. 기존 계약을 해지하고 새로 가입하면 보험료 인상 · 보장 제한 같은 불이익이 있을 수 있어요 — 해지는 따로 비교한 뒤에.</div>';
  }
  function bodyHtml() {
    var M = frReady(CP.id), D = g.INW_PRODUCTS || null;
    var hd = '<div class="hd"><b>🧩 ' + E(nmOf(CP.id)) + '님께 맞는 설계</b><button onclick="cvpClose()">닫기</button></div>';
    if (M === null) {
      var F = T(function () { return g.FR; }, null);
      return hd + '<div class="cvp-sum">' + (F && F.err && F.cid === CP.id ? '보장을 불러오지 못했어요 — ' + E(F.err) : '이분 보장을 불러오는 중이에요… 잠시만요.') + '</div>';
    }
    if (!nowItems(M).length) return hd + '<div class="cvp-sum">아직 읽은 보장이 없어요 — 고객 창 「서류」 탭에서 증권이나 KB 보장분석을 넣으면 보험 배치도가 그려져요.</div>' +
      '<button type="button" class="cvp-w p" onclick="cvpClose();try{frMakeGo()}catch(e){}">📄 보장 넣으러 가기</button>';
    if (!D || !g.INW_TERMS) return hd + '<div class="cvp-sum">상품전략기 상품 · 약관 근거를 싣는 중이에요…</div>';
    var RM = roomsOf(M), G = gapsOf(RM);
    if (!CP.room) CP.room = G[0] || '';
    var tabs = [['map', '🏠 배치도 · 추천'], ['str', '🎯 상담 전략'], ['ask', '💬 이렇게 물으면'], ['ba', '⚖ 지금 vs 추천']];
    var h = hd + '<div class="tabs">' + tabs.map(function (t) { return '<button type="button" class="' + (CP.tab === t[0] ? 'on' : '') + '" onclick="cvpTab(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</div>';
    if (CP.tab === 'str') return h + stratHtml(RM, D);
    if (CP.tab === 'ask') return h + askHtml(RM, D);
    if (CP.tab === 'ba') return h + baHtml(RM, D);
    return h + '<div class="cvp-sum">지금 담보 <b>' + nowItems(M).length + '개</b> · 빈 방 <b>' + G.length + '곳</b>' + (G.length ? '(' + G.map(function (k) { return E(ROOM[k].t); }).join(' · ') + ')' : '') + ' — 방을 누르면 맞는 이번 달 상품과 약관 근거가 나와요.</div>' +
      mapHtml(RM) + recHtml(RM, D) +
      '<div class="cvp-note">✓ 방의 금액은 담보 하나하나의 금액이에요(갈래끼리 안 더함). 「비었어요」 는 읽은 증권에 그 담보가 없다는 뜻 — 다른 증권이 더 있으면 넣어 주세요.</div>';
  }
  function paint() {
    var a = A(); if (!a || !CP.id) return;
    a.flowCss(); css();
    var el = a.sheet('cvpSheet', bodyHtml());
    if (el) el.onclick = function (e) { if (e.target === el) g.cvpClose(); };
  }
  function wait() {
    clearTimeout(CP.timer);
    if (frReady(CP.id) !== null || CP.tries > 20) return;
    CP.tries++; CP.timer = setTimeout(function () { if (g.document.getElementById('cvpSheet')) { paint(); wait(); } }, 700);
  }
  g.cvpOpen = function (id) {
    var a = A();
    if (!a) { toast2('상품 뉴스 부품을 아직 못 실었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    if (CP.id !== id) { CP.pick = {}; CP.room = ''; CP.q = ''; CP.tab = 'map'; }
    CP.id = id; CP.tries = 0;
    /* 풀리포트가 다른 고객 것이면 이 고객 것으로(고객 창을 연 고객일 때만 — frLoad 는 OSC.current 를 읽음) */
    T(function () { if (g.FR.cid !== id && g.OSC.current && g.OSC.current.id === id && !g.FR.busy) g.frLoad(); return 1; }, 0);
    paint(); wait();
    a.prodLoad(function () { termsLoad(function () { paint(); }); });
  };
  g.cvpClose = function () { clearTimeout(CP.timer); var a = A(); if (a) a.sheetClose('cvpSheet'); };
  g.cvpTab = function (t) { CP.tab = t; paint(); };
  g.cvpRoom = function (k) { CP.room = k; CP.tab = 'map'; paint(); };
  g.cvpPick = function (pid, room) { if (CP.pick[pid]) delete CP.pick[pid]; else CP.pick[pid] = room; paint(); };
  g.cvpAsk = function (i) { CP.q = '' + i; paint(); };
  g.cvpOne = function (pid) {
    var a = A(), p = byId(g.INW_PRODUCTS, pid); if (!a || !p) return;
    g.cvpClose(); a.openP(a.toP(p)); T(function () { a.npAuto(a.LONG().P); return 1; }, 0);
    toast2('📜 ' + nmOf(CP.id) + '님께 보낼 한 장이에요 — 보낸 뒤 「👤 보낸 고객 적기」 에서 ' + nmOf(CP.id) + '님을 눌러 주세요');
  };
  g.cvpCopy = function () {
    var RM = roomsOf(frReady(CP.id) || []), t = '🎯 ' + nmOf(CP.id) + '님 상담 전략\n\n' + stratText(picks(RM, g.INW_PRODUCTS));
    var ok = function () { toast2('📋 상담 전략을 복사했어요'); };
    try { g.navigator.clipboard.writeText(t).then(ok, function () { fb(); }); } catch (e) { fb(); }
    function fb() { try { var ta = g.document.createElement('textarea'); ta.value = t; g.document.body.appendChild(ta); ta.select(); g.document.execCommand('copy'); ta.parentNode.removeChild(ta); ok(); } catch (e2) {} }
  };
  /* 점검용 */
  g._cvp = { CP: CP, FLOORS: FLOORS, ROOM: ROOM, roomsOf: roomsOf, gapsOf: gapsOf, nowItems: nowItems, won: won, prodsFor: prodsFor, picks: picks, stratText: stratText, bodyHtml: bodyHtml, ASK: ASK, frReady: frReady };
})(window);
