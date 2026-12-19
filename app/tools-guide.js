/* tools-guide.js — 🧭 도구 맨 위 「지금 할 일」 — 상황에 맞는 메뉴를 골라 주고 다음 길을 알려 줌 (판 X640)

   사장님 말씀 (2026-12-01) 「너무 메뉴가 많고, 이것들을 상황에 맞게 메뉴를 추천하고 방향성을 잡아주길 원하는거거든」

   무엇을 하나
     ① 길 한 줄 — 첫 연락 → TA → AP → PC → CS → 계약 뒤, 칸마다 <b>내 고객이 몇 분</b> 서 있나
     ② 그중 <b>지금 할 칸 하나</b>를 골라 줌 — 오늘 약속이 있는 분의 칸 → 없으면 계약에 가장 가까운 칸
        (왜 골랐는지 한 줄로 · 다른 칸을 눌러 바꿀 수 있음)
     ③ 그 칸의 목표 한 줄 + 먼저 열 메뉴 셋(①②③) + 나머지는 「더 보기」
     ④ 「다음 →」 그 다음 칸이 무엇인지 — 방향
     ⑤ 단계 밖의 상황(사후관리 · 언제나 찾아보는 것 · 법인 · 투자)은 아래 칩 한 줄
     ⑥ ✏️ 메뉴 배치(판 X641) — 칸마다 메뉴를 넣고 · 빼고 · 차례를 바꿈 · 「＋ 내 상황」 으로 내 칸을 새로 만듦

   ★ 새로 정한 것이 <b>없습니다</b> — 칸과 메뉴는 apex-stage.js 의 BOX(「언제 쓰는가」 표) · 목표 문장은 MAP.aim/way ·
     다음 칸은 APEX_STAGE.next · 고객 단계는 고객 목록과 같은 CUS_V2.clStage · 메뉴 이름은 navItemOf(등급에 막힌 화면은 안 섬).
     표를 고치면 여기도 따라 바뀝니다(베끼지 않음).
   ★ 고른 칸은 이 화면에서만 · 「접기」 는 이 기기(apex_tg_fold)에만 · ✏️ 메뉴 배치는 이 기기 + 내 계정 한 줄(아래 my/save).
   ★ 🙈 빼신 메뉴(tlp-my)는 여기서도 안 섬 · 찾는 중 · ✏️ 메뉴 정리 중에는 안 섬.
   ★ 자동 점검 브라우저(webdriver)는 예전 도구 화면 그대로 — 화면 점검이 재는 길이 · 단추 수가 안 바뀜.
   재는 자: scripts/check-toolsguide.js                                                                  */
(function (g) {
  'use strict';
  if (!g || typeof g.tlpBodyHtml !== 'function') return;          /* 도구 화면이 없는 판 — 아무것도 안 함 */
  var O = g.tlpBodyHtml;
  var S = { pick: -1, more: false, edit: false, ask: false, q: '', newOwn: false, focus: -1 };   /* 이 화면에서만(저장 안 함) */
  var FOLD = 'apex_tg_fold';
  /* 🧭 판 X1001 — 사장님 말씀 (2026-12-17) 「상황별로 사용할수 있도록 흐름 별로 정리해서 … TA부터 -CS까지 … 그 순서대로 메뉴들을 밑에 내려서
     도구 들어가면 바로 확인할 수 있도록」. 기본은 <b>한눈에</b>(길 칸이 차례로 서고 칸마다 메뉴가 <b>전부</b> 아래로) —
     예전 「한 칸씩」 판은 단추 하나로 돌아갑니다. 고른 판만 이 기기에 적어 둡니다(고객 값이 아님). */
  var VIEW = 'apex_tg_view';
  /* 길 칸 짧은 이름 — 칸의 첫 단계로 찾음(표 BOX 의 when 은 길어서 폰 한 줄에 안 들어감) */
  /* 판 X858 · 사장님 말씀 (2026-12-12) 「pc가 청약 / 증권전달 소개 고객관리가 cs야」 — 이름은 APEX_STAGE.pos 와 같은 말.
     PC 칸(표 BOX)은 옛 뜻 「CS」 로 적힌 분(청약 중)도 같이 받습니다 · 계약 뒤 칸이 CS(증권 · 소개 · 관리) */
  var SHORT = { '미접촉': '첫 연락', 'TA': 'TA 약속', 'AP': 'AP 만남·보장분석', 'PC': 'PC 제안·청약', '계약완료': 'CS 관리·청구' };
  /* 계약에 가까운 차례 — 오늘 약속이 없을 때 이 차례로 고름(앞이 먼저) */
  var NEAR = ['PC', 'AP', 'TA', '미접촉', '계약완료'];

  function T(f, d) { try { return f(); } catch (e) { return d; } }
  function esc(s) { return T(function () { return g.osEsc(s); }, String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; })); }
  function on() {
    if (T(function () { return !!g.navigator.webdriver; }, false)) return false;
    return !!(g.APEX_STAGE && g.APEX_STAGE.box && g.APEX_STAGE.box.length);
  }
  function folded() { return T(function () { return g.localStorage.getItem(FOLD) === '1'; }, false); }
  /* ✏️ 판 X641 — <b>칸마다 메뉴 배치(내 것)</b> + <b>내가 만든 상황 칸</b>
     사장님 말씀 (2026-12-01) 「ta 등 상황별로 메뉴 배치를 할수 있는 칸을 임의로 만들어 보면 어떠니」
     ★ 담는 곳 = 이 기기(apex_tg_my_<나>) + 내 계정 한 줄(user_prefs 의 tg_my · HOME_V2.prefPut — tlp-my 와 같은 자리).
       at 이 새로운 쪽이 이김(폰 · PC 같은 배치). 서버 표 · 규칙은 안 바뀜.
     ★ 바꾼 칸만 내 배치를 따르고, 안 바꾼 칸은 apex-stage 표 그대로(표가 바뀌면 따라감).
     ★ 이 칸(「지금 할 일」)에만 적용 — 고객 카드의 「손에 쥘 도구」 는 그대로(apex-stage boxIds 는 안 건드림). */
  function myKey() { return 'apex_tg_my_' + T(function () { return g.navWho(); }, 'local'); }
  function blank() { return { box: {}, own: [], at: 0 }; }
  function clean(o) {
    var b = blank();
    if (!o || typeof o !== 'object') return b;
    if (o.box && typeof o.box === 'object') Object.keys(o.box).forEach(function (k) {
      if (o.box[k] && o.box[k].push) b.box[k] = o.box[k].filter(function (x) { return typeof x === 'string'; }).slice(0, 40);
    });
    if (o.own && o.own.push) b.own = o.own.filter(function (x) { return x && typeof x.k === 'string' && typeof x.t === 'string'; })
      .slice(0, 12).map(function (x) { return { k: x.k, t: x.t.slice(0, 14) }; });
    b.at = +o.at || 0;
    return b;
  }
  function my() {
    var loc = clean(T(function () { return JSON.parse(g.localStorage.getItem(myKey()) || 'null'); }, null));
    var acc = clean(T(function () { return g.HOME_V2 && g.HOME_V2.prefGet('tg_my'); }, null));
    if (acc.at > loc.at) { T(function () { g.localStorage.setItem(myKey(), JSON.stringify(acc)); }); return acc; }
    return loc;
  }
  function save(m) {
    m.at = Date.now();
    T(function () { g.localStorage.setItem(myKey(), JSON.stringify(m)); });
    T(function () { if (g.HOME_V2 && typeof g.HOME_V2.prefPut === 'function') g.HOME_V2.prefPut('tg_my', m); });
  }
  function keyOf(b) { return b.own ? 'own:' + b.own : ((b.st && b.st.length) ? 'st:' + b.st[0] : 'w:' + b.when); }
  /* 표(BOX) 뒤에 내가 만든 칸을 붙임 — 표의 번호는 안 바뀜 */
  function boxes() {
    var B = T(function () { return g.APEX_STAGE.box; }, []) || [];
    return B.concat(my().own.map(function (o) { return { when: o.t, sub: '내가 만든 칸', st: [], items: [], own: o.k }; }));
  }
  /* 단계 칸(st 가 있는 것)과 단계 밖 칸(사후관리 · 언제나 · 법인 · 투자) */
  function path() { return boxes().map(function (b, i) { return { b: b, i: i }; }).filter(function (x) { return x.b.st && x.b.st.length; }); }
  function side() { return boxes().map(function (b, i) { return { b: b, i: i }; }).filter(function (x) { return !(x.b.st && x.b.st.length); }); }
  function label(b) { return (b.st && SHORT[b.st[0]]) || String(b.when || '').split(' — ')[0]; }
  function hidden() { return T(function () { return g.TLP_MY.my().hide; }, []) || []; }
  /* 그 칸의 메뉴 — 보이는 것만(등급 · 🙈 빼기) · 이름은 메뉴 한 곳(navItemOf) */
  /* 그 칸의 메뉴 번호표 — 내가 바꾼 칸이면 내 배치, 아니면 표(BOX) + 메뉴 옆에서 보낸 것(mineIds) */
  function rawIds(b) {
    var M = my().box[keyOf(b)];
    if (M) return M.slice(0);
    return (b.items || []).concat(T(function () { return b.st && b.st.length ? g.APEX_STAGE.mineIds(b.st[0]) : []; }, []) || []);
  }
  function items(b) {
    var H = hidden(), out = [];
    rawIds(b).forEach(function (id) {
      if (H.indexOf(id) >= 0 || out.some(function (x) { return x.id === id; })) return;
      var it = T(function () { return g.navItemOf(id); }, null);
      if (it) out.push({ id: id, icon: it.icon || '🧰', title: it.title || id });
    });
    return out;
  }
  /* 내 고객 — 고객 목록과 같은 줄(olRows) · 같은 단계 읽기(CUS_V2.clStage). 지점장이 팀원 것까지 받아 둔 줄은 뺌 */
  function rows() {
    var me = T(function () { return g.OS.profile.id; }, ''), L = T(function () { return g.olRows(g.OSC.list || []); }, null);
    if (!L) L = T(function () { return g.OSC.list; }, []) || [];
    return L.filter(function (x) { return x && (!x.advisor_id || !me || x.advisor_id === me); });
  }
  function stageOf(x) { return String(T(function () { return g.CUS_V2.clStage(x); }, '') || (x && (x.stage || x.tk)) || ''); }
  function todayOf(x) {
    var t = T(function () { return g.cuwToday(); }, ''), a = x && (x._db ? x.appt : x.next_appt);
    if (!t || !a) return false;
    return T(function () { return g.cuwApptDay(a); }, String(a).slice(0, 10)) === t;
  }
  /* 칸마다 몇 분 · 오늘 약속 몇 분 */
  function tally() {
    var P = path(), R = rows(), n = {}, td = {}, i, j, st;
    P.forEach(function (x) { n[x.i] = 0; td[x.i] = 0; });
    for (i = 0; i < R.length; i++) {
      st = stageOf(R[i]);
      if (!st || st === '거절' || st === '소개완료') continue;      /* 거절은 권하지 않음 · 소개완료는 끝난 분 */
      for (j = 0; j < P.length; j++) if (P[j].b.st.indexOf(st) >= 0) { n[P[j].i]++; if (todayOf(R[i])) td[P[j].i]++; break; }
    }
    return { n: n, td: td, all: R.length };
  }
  function idxOfStage(s) { var P = path(), j; for (j = 0; j < P.length; j++) if (P[j].b.st.indexOf(s) >= 0) return P[j].i; return -1; }
  /* 🧭 지금 할 칸 — 오늘 약속 → 계약에 가까운 칸 → (고객이 없으면) 첫 연락. 왜 골랐는지 한 줄과 같이 */
  function rec(C) {
    var k, i;
    for (k = 0; k < NEAR.length; k++) { i = idxOfStage(NEAR[k]); if (i >= 0 && C.td[i]) return { i: i, why: '오늘 약속 ' + C.td[i] + '분이 이 칸이에요' }; }
    for (k = 0; k < NEAR.length; k++) { i = idxOfStage(NEAR[k]); if (i >= 0 && C.n[i]) return { i: i, why: NEAR[k] === '미접촉' ? '아직 연락 전인 분이 ' + C.n[i] + '분 있어요' : (NEAR[k] === '계약완료' ? '계약하신 분 ' + C.n[i] + '분 — 증권 전달 · 소개 차례예요' : '이 칸 ' + C.n[i] + '분이 계약에 가장 가까워요') }; }
    i = idxOfStage('미접촉');
    return { i: i < 0 ? (path()[0] || { i: 0 }).i : i, why: C.all ? '지금 단계가 적힌 분이 없어요 — 칸을 눌러 고르세요' : '고객을 넣으면 단계에 맞춰 골라 드려요' };
  }
  function css() {
    if (!g.document || g.document.getElementById('tgCss')) return;
    var st = g.document.createElement('style'); st.id = 'tgCss';
    st.textContent =
      '.tg{margin-top:13px;border:1px solid var(--t-line);border-radius:var(--t-r);background:var(--t-card);padding:15px 15px 13px}' +
      '.tg-h{display:flex;align-items:center;gap:8px;font-size:var(--t4);font-weight:800;color:var(--t-ink)}' +
      '.tg-h .x{margin-left:auto;min-width:44px;min-height:44px;border:0;background:none;color:var(--t-sub);font-family:inherit;font-size:var(--t6);font-weight:700;cursor:pointer}' +
      '.tg-path{display:flex;gap:6px;overflow-x:auto;margin:8px -2px 0;padding:2px;scrollbar-width:none}.tg-path::-webkit-scrollbar{display:none}' +
      '.tg-st{flex:none;min-height:44px;padding:0 12px;border:1px solid var(--t-line);border-radius:var(--t-r-sm);background:var(--t-bg-2);font-family:inherit;font-size:var(--t6);font-weight:700;color:var(--t-sub2);cursor:pointer;white-space:nowrap}' +
      '.tg-st b{margin-left:5px;color:var(--t-ink)}.tg-st.rec{border-color:var(--t-point)}' +
      '.tg-st.on{background:var(--t-point);border-color:var(--t-point);color:#fff}.tg-st.on b{color:#fff}' +
      '.tg-ar{flex:none;align-self:center;color:var(--t-sub);font-size:var(--t6)}' +
      '.tg-why{display:flex;align-items:center;flex-wrap:wrap;gap:4px;min-height:24px;margin-top:10px;font-size:var(--t6);font-weight:700;color:var(--t-point)}' +
      '.tg-back{min-height:44px;margin:-10px 0;padding:0 10px;border:0;background:none;font-family:inherit;font-size:var(--t6);font-weight:800;color:var(--t-point);text-decoration:underline;cursor:pointer}' +
      '.tg-aim{margin-top:4px;font-size:var(--t5);font-weight:800;color:var(--t-ink);word-break:keep-all}' +
      '.tg-way{margin-top:3px;font-size:var(--t6);line-height:1.6;color:var(--t-sub);word-break:keep-all}' +
      '.tg-row{display:flex;align-items:center;gap:11px;width:100%;min-height:52px;margin-top:8px;padding:8px 12px;border:1px solid var(--t-line);border-radius:var(--t-r-sm);background:var(--t-bg-3);font-family:inherit;text-align:left;cursor:pointer}' +
      '.tg-row .k{flex:0 0 24px;height:24px;border-radius:50%;background:var(--t-point);color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
      '.tg-row .e{flex:none;font-size:var(--t4)}.tg-row .n{flex:1;min-width:0;font-size:var(--t5);font-weight:700;color:var(--t-ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.tg-row .o{flex:none;font-size:var(--t6);font-weight:700;color:var(--t-point)}' +
      '.tg-row.sm{min-height:46px;background:none}.tg-row.sm .k{background:var(--t-bg-2);color:var(--t-sub2)}' +
      '.tg-more,.tg-next,.tg-open{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:44px;margin-top:8px;border:0;border-radius:var(--t-r-sm);background:none;font-family:inherit;font-size:var(--t6);font-weight:700;color:var(--t-sub2);cursor:pointer}' +
      '.tg-next{justify-content:flex-start;padding:8px 12px;background:var(--t-point-l);color:var(--t-ink);text-align:left;line-height:1.5}.tg-next b{color:var(--t-point)}' +
      '.tg-open{border:1px dashed var(--t-line);margin-top:13px}' +
      '.tg-side{display:flex;flex-wrap:wrap;gap:6px;margin-top:11px;padding-top:11px;border-top:1px solid var(--t-line-2)}' +
      '.tg-side span{align-self:center;font-size:var(--t6);color:var(--t-sub);margin-right:2px}' +
      '.tg-act{display:flex;gap:6px}.tg-act .tg-more{flex:1}.tg-edb{color:var(--t-point)}' +
      '.tg-done{background:var(--t-point);color:#fff}' +
      '.tg-plus{border-style:dashed;color:var(--t-point)}' +
      '.tg-new{display:flex;gap:6px;width:100%}.tg-new .tg-in{flex:1;margin-top:0}' +
      '.tg-in{display:block;width:100%;box-sizing:border-box;min-height:44px;margin-top:10px;padding:0 12px;border:1px solid var(--t-line);border-radius:var(--t-r-sm);background:var(--t-card);font-family:inherit;font-size:16px;color:var(--t-ink)}' +
      '.tg-er{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;min-height:48px;margin-top:6px;padding:2px 4px 2px 10px;border:1px solid var(--t-line);border-radius:var(--t-r-sm);background:var(--t-bg-3);font-family:inherit;text-align:left}' +
      '.tg-er .k{flex:0 0 22px;height:22px;border-radius:50%;background:var(--t-bg-2);color:var(--t-sub2);font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
      '.tg-er .e{flex:none}.tg-er .n{flex:1;min-width:0;font-size:var(--t6);font-weight:700;color:var(--t-ink);line-height:1.35;word-break:keep-all}.tg-er .k.top{background:var(--t-point);color:#fff}' +
      '.tg-er.add{cursor:pointer;background:var(--t-card);border-style:dashed}.tg-er.add .k{background:var(--t-point-l);color:var(--t-point)}' +
      '.tg-ib{flex:none;min-width:44px;min-height:44px;padding:0 4px;border:0;border-radius:10px;background:none;font-family:inherit;font-size:var(--t5);font-weight:800;color:var(--t-sub2);cursor:pointer}' +
      '.tg-ib:disabled{opacity:.25;cursor:default}.tg-ib.x{font-size:var(--t6);color:#D14343}' +
      /* 🧭 흐름 한눈에 (판 X1001) — 넓으면 칸이 옆으로 차례, 좁으면 위에서 아래로 */
      '.tg{container-type:inline-size}' +
      '.tg-h .tg-sub{font-size:var(--t6);font-weight:700;color:var(--t-sub)}' +
      '.tg-vw{display:inline-flex;margin-left:auto;border:1px solid var(--t-line);border-radius:999px;padding:2px;background:var(--t-bg-2)}' +
      '.tg-vw button{min-height:36px;padding:0 12px;border:0;border-radius:999px;background:none;font-family:inherit;font-size:var(--t6);font-weight:800;color:var(--t-sub2);cursor:pointer}' +
      '.tg-vw button.on{background:var(--t-card);color:var(--t-point);box-shadow:0 1px 3px rgba(0,0,0,.12)}' +
      '.tg-vw+.x{margin-left:0}' +
      '.tg-flow{display:grid;grid-template-columns:repeat(var(--tgn,5),minmax(0,1fr));gap:8px;margin-top:8px;counter-reset:tg}' +
      '.tg-col{position:relative;display:flex;flex-direction:column;min-width:0;padding:10px 8px 6px;border:1px solid var(--t-line);border-radius:var(--t-r-sm);background:var(--t-bg-3)}' +
      '.tg-col.now{border:2px solid var(--t-point);background:var(--t-point-l)}' +
      '.tg-col+.tg-col:before{content:"›";position:absolute;left:-8px;top:12px;width:8px;text-align:center;color:var(--t-sub);font-weight:800}' +
      '.tg-ch{display:flex;align-items:center;flex-wrap:wrap;gap:5px;font-size:var(--t6);color:var(--t-ink);line-height:1.3}' +
      '.tg-ch b{font-size:var(--t5);font-weight:800;word-break:keep-all}' +
      '.tg-ch .no{flex:none;width:20px;height:20px;border-radius:50%;background:var(--t-ink);color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
      '.tg-ch .c{font-weight:700;color:var(--t-sub)}' +
      '.tg-ch .nw{font-size:12px;font-weight:800;color:#fff;background:var(--t-point);border-radius:999px;padding:2px 8px}' +
      '.tg-cs{margin:4px 0 6px;font-size:12.5px;line-height:1.45;color:var(--t-sub);word-break:keep-all}' +
      '.tg-cl{display:flex;flex-direction:column;gap:4px;flex:1}' +
      '.tg-fi{display:flex;align-items:center;gap:6px;width:100%;min-height:44px;padding:5px 7px;border:1px solid var(--t-line-2,var(--t-line));border-radius:10px;background:var(--t-card);font-family:inherit;text-align:left;cursor:pointer}' +
      '.tg-fi .k{flex:0 0 18px;height:18px;border-radius:50%;background:var(--t-point);color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
      '.tg-fi .e{flex:none;font-size:15px}.tg-fi .n{flex:1;min-width:0;font-size:13px;font-weight:700;color:var(--t-ink);line-height:1.3;word-break:keep-all}' +
      '.tg-fi.top{border-color:var(--t-point)}.tg-fi:hover{border-color:var(--t-point)}' +
      '.tg-ce{min-height:40px;margin-top:4px;border:0;background:none;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--t-point);cursor:pointer}' +
      '.tg-col.fo{animation:tgfo .8s ease 3}@keyframes tgfo{50%{box-shadow:0 0 0 5px var(--t-point-l),0 0 0 7px var(--t-point)}}' +
      '.tg-pk{margin-top:8px;padding:10px;border:1px solid var(--t-line);border-radius:var(--t-r-sm);background:var(--t-bg-3)}' +
      '.tg-pk .tg-cl{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}' +
      '@container (max-width:760px){.tg-flow{grid-template-columns:1fr;gap:10px}' +
        '.tg-col+.tg-col:before{content:"↓";left:50%;top:-11px;width:16px;margin-left:-8px;background:var(--t-card);line-height:12px}' +
        '.tg-cl{display:grid;grid-template-columns:1fr 1fr}.tg-ce{position:absolute;top:2px;right:4px;margin:0;min-height:44px;padding:0 8px}' +
        '.tg-h{flex-wrap:wrap}.tg-h .tg-sub{display:none}}';
    g.document.head.appendChild(st);
  }
  function oneMode() { return T(function () { return g.localStorage.getItem(VIEW) === 'one'; }, false); }
  function vwBtns(one) {
    return '<span class="tg-vw" role="group" aria-label="보는 방식">' +
      '<button type="button" class="' + (one ? '' : 'on') + '" onclick="tgView(0)" aria-pressed="' + !one + '">한눈에</button>' +
      '<button type="button" class="' + (one ? 'on' : '') + '" onclick="tgView(1)" aria-pressed="' + one + '">한 칸씩</button></span>';
  }
  /* 한 줄 메뉴 단추 — 흐름 판 · 그 밖에 판이 같이 씀 */
  function fi(it, k) {
    return '<button type="button" class="tg-fi' + (k < 3 ? ' top' : '') + '" onclick="go(\'' + esc(it.id) + '\')">' +
      (k < 3 ? '<span class="k">' + (k + 1) + '</span>' : '') + '<span class="e">' + it.icon + '</span><span class="n">' + esc(it.title) + '</span></button>';
  }
  /* 🧭 흐름 한눈에 — 길 칸(첫 연락 › TA › AP › PC › CS)이 차례로 서고, 칸마다 그 칸 메뉴가 <b>다</b> 아래로 내려옴(숨긴 것 없음).
     앞 셋은 ①②③(오늘 카드가 번호로 세우는 그 셋) · 지금 할 칸은 👉 지금 · 칸마다 ✏️ 로 내 배치 */
  function flow() {
    var C = tally(), R = rec(C), P = path(), B = boxes();
    var h = '<div class="tg tg-fl" id="tgCard"><div class="tg-h">🧭 상담 흐름 <span class="tg-sub">TA부터 CS까지 · 차례대로</span>' + vwBtns(false) +
      '<button type="button" class="x" onclick="tgFold(true)" aria-label="상담 흐름 접기">접기</button></div>';
    h += '<div class="tg-why">👉 ' + esc(R.why) + '</div>';
    h += '<div class="tg-flow" style="--tgn:' + Math.max(1, P.length) + '">';
    P.forEach(function (x, k) {
      var st = x.b.st[0], aim = T(function () { return g.APEX_STAGE.aimText(st); }, '') || x.b.sub || '', L = items(x.b), now = x.i === R.i;
      h += '<section class="tg-col' + (now ? ' now' : '') + (x.i === S.focus ? ' fo' : '') + '" data-tg-col="' + esc(label(x.b)) + '">' +
        '<div class="tg-ch"><span class="no">' + (k + 1) + '</span><b>' + esc(label(x.b)) + '</b><span class="c">' + (C.n[x.i] || 0) + '분</span>' +
        (now ? '<span class="nw">👉 지금</span>' : '') + '</div>' +
        '<div class="tg-cs">' + esc(aim) + '</div><div class="tg-cl">';
      L.forEach(function (it, j) { h += fi(it, j); });
      if (!L.length) h += '<div class="tg-cs">아직 메뉴가 없어요</div>';
      h += '</div><button type="button" class="tg-ce" onclick="tgEditAt(' + x.i + ')">✏️ 배치' + (my().box[keyOf(x.b)] ? ' · 내 것' : '') + '</button></section>';
    });
    h += '</div>';
    /* 단계 밖 상황 — 누르면 그 칸 메뉴가 바로 아래 펴짐 */
    var SD = side(), pk = (S.pick >= 0 && B[S.pick] && !(B[S.pick].st && B[S.pick].st.length)) ? S.pick : -1;
    h += '<div class="tg-side"><span>그 밖에</span>';
    SD.forEach(function (x) {
      h += '<button type="button" class="tg-st' + (x.i === pk ? ' on' : '') + '" onclick="tgPick(' + (x.i === pk ? -1 : x.i) + ')">' +
        (x.b.own ? '📁 ' : '') + esc(String(x.b.when || '').replace(' — ', ' · ')) + '</button>';
    });
    h += S.newOwn
      ? '<div class="tg-new"><input class="tg-in" id="tgOwnName" maxlength="14" placeholder="상황 이름 — 예) 개척 · 소개 받은 날" ' +
        'onkeydown="if(event.key===\'Enter\')tgOwnNew()"><button type="button" class="tg-st on" onclick="tgOwnNew()">만들기</button>' +
        '<button type="button" class="tg-st" onclick="tgOwnStart(false)">취소</button></div>'
      : '<button type="button" class="tg-st tg-plus" onclick="tgOwnStart(true)">＋ 내 상황</button>';
    h += '</div>';
    if (pk >= 0) {
      var PL = items(B[pk]);
      h += '<div class="tg-pk"><div class="tg-cs">' + esc(B[pk].sub || '') + '</div><div class="tg-cl">';
      PL.forEach(function (it, j) { h += fi(it, j); });
      if (!PL.length) h += '<div class="tg-cs">아직 메뉴가 없어요</div>';
      h += '</div><button type="button" class="tg-ce" onclick="tgEditAt(' + pk + ')">✏️ 배치</button></div>';
    }
    return h + '</div>';
  }
  function card() {
    if (folded()) return '<button type="button" class="tg-open" onclick="tgFold(false)">🧭 상담 흐름 — TA부터 CS까지 메뉴 펴기</button>';
    if (!S.edit && !oneMode()) return flow();
    var C = tally(), R = rec(C), P = path(), B = boxes();
    var cur = (S.pick >= 0 && B[S.pick]) ? S.pick : R.i, b = B[cur] || {}, stage = (b.st && b.st[0]) || '';
    var h = '<div class="tg" id="tgCard"><div class="tg-h">🧭 지금 할 일' + (S.edit ? '' : vwBtns(true)) + '<button type="button" class="x" onclick="tgFold(true)" aria-label="지금 할 일 접기">접기</button></div>';
    /* ① 길 한 줄 — 칸마다 내 고객 수 */
    h += '<div class="tg-path">';
    P.forEach(function (x, k) {
      if (k) h += '<span class="tg-ar">›</span>';
      h += '<button type="button" class="tg-st' + (x.i === cur ? ' on' : '') + (x.i === R.i ? ' rec' : '') + '" onclick="tgPick(' + x.i + ')">' +
        esc(label(x.b)) + '<b>' + (C.n[x.i] || 0) + '</b></button>';
    });
    h += '</div>';
    /* ② 왜 이 칸인가 · ③ 목표 한 줄 */
    h += '<div class="tg-why">' + (cur === R.i ? '👉 ' + esc(R.why) :
      '✋ 고르신 칸 <button type="button" class="tg-back" onclick="tgPick(-1)">👉 추천 칸으로</button>') + '</div>';
    var aim = stage ? T(function () { return g.APEX_STAGE.aimText(stage); }, '') : '', way = stage ? T(function () { return g.APEX_STAGE.wayText(stage); }, '') : '';
    h += '<div class="tg-aim">' + esc(aim || b.when || '') + '</div>' +
      '<div class="tg-way">' + esc(way || b.sub || '') + '</div>';
    /* 먼저 열 메뉴 셋 + 나머지 — ✏️ 고치는 중이면 고치는 판 */
    var L = items(b), i;
    if (S.edit) h += editHtml(b, cur);
    else {
      for (i = 0; i < L.length && (i < 3 || S.more); i++)
        h += '<button type="button" class="tg-row' + (i < 3 ? '' : ' sm') + '" onclick="go(\'' + esc(L[i].id) + '\')"><span class="k">' + (i + 1) + '</span>' +
          '<span class="e">' + L[i].icon + '</span><span class="n">' + esc(L[i].title) + '</span><span class="o">열기</span></button>';
      if (!L.length) h += '<div class="tg-way" style="margin-top:10px">아직 이 칸에 메뉴가 없어요 — 아래 「✏️ 메뉴 배치」 로 넣어 보세요.</div>';
      h += '<div class="tg-act">' +
        (L.length > 3 ? '<button type="button" class="tg-more" onclick="tgMore()">' + (S.more ? '▲ 접기' : '▼ 이 칸 메뉴 ' + (L.length - 3) + '개 더') + '</button>' : '') +
        '<button type="button" class="tg-more tg-edb" onclick="tgEdit()">✏️ 메뉴 배치' + (my().box[keyOf(b)] ? ' · 내 배치' : '') + '</button></div>';
    }
    /* ④ 다음 → 방향 */
    var nx = stage ? T(function () { return g.APEX_STAGE.next(stage); }, '') : '', ni = nx ? idxOfStage(nx) : -1;
    if (ni >= 0 && ni !== cur) {
      var nb = B[ni], nAim = T(function () { return g.APEX_STAGE.aimText(nx); }, '');
      h += '<button type="button" class="tg-next" onclick="tgPick(' + ni + ')"><span>다음 → <b>' + esc(label(nb)) + '</b> ' + esc(nAim || nb.sub || '') + '</span></button>';   /* 글을 한 덩어리로 — 길면 세 토막으로 갈라지던 것(판 X640 라이브 점검) */
    }
    /* ⑤ 단계 밖 상황 */
    var SD = side();
    h += '<div class="tg-side"><span>그 밖에</span>';
    SD.forEach(function (x) {
      h += '<button type="button" class="tg-st' + (x.i === cur ? ' on' : '') + '" onclick="tgPick(' + x.i + ')">' +
        (x.b.own ? '📁 ' : '') + esc(String(x.b.when || '').replace(' — ', ' · ')) + '</button>';
    });
    /* ＋ 내 상황 칸 — 이름만 적으면 빈 칸이 생기고 바로 메뉴 배치로 */
    h += S.newOwn
      ? '<div class="tg-new"><input class="tg-in" id="tgOwnName" maxlength="14" placeholder="상황 이름 — 예) 개척 · 소개 받은 날" ' +
        'onkeydown="if(event.key===\'Enter\')tgOwnNew()"><button type="button" class="tg-st on" onclick="tgOwnNew()">만들기</button>' +
        '<button type="button" class="tg-st" onclick="tgOwnStart(false)">취소</button></div>'
      : '<button type="button" class="tg-st tg-plus" onclick="tgOwnStart(true)">＋ 내 상황</button>';
    h += '</div>';
    return h + '</div>';
  }
  /* ✏️ 메뉴 배치 — 위에서부터 셋이 ①②③. ↑ ↓ 로 차례 · 빼기 · 찾아서 더하기 */
  function editHtml(b, cur) {
    var L = items(b), cust = !!my().box[keyOf(b)], i;
    var h = '<div class="tg-ed"><div class="tg-way" style="margin-top:10px">위에서부터 <b>세 개</b>가 ①②③ 으로 먼저 서요. 바꾼 것은 내 화면에만 — 폰 · PC 같이 따라가요.</div>';
    for (i = 0; i < L.length; i++)
      h += '<div class="tg-er"><span class="k' + (i < 3 ? ' top' : '') + '">' + (i + 1) + '</span><span class="e">' + L[i].icon + '</span><span class="n">' + esc(L[i].title) + '</span>' +
        '<button type="button" class="tg-ib" aria-label="위로" onclick="tgMv(\'' + esc(L[i].id) + '\',-1)"' + (i ? '' : ' disabled') + '>↑</button>' +
        '<button type="button" class="tg-ib" aria-label="아래로" onclick="tgMv(\'' + esc(L[i].id) + '\',1)"' + (i < L.length - 1 ? '' : ' disabled') + '>↓</button>' +
        '<button type="button" class="tg-ib x" onclick="tgDrop(\'' + esc(L[i].id) + '\')">빼기</button></div>';
    if (!L.length) h += '<div class="tg-way" style="margin-top:8px">비어 있어요 — 아래에서 찾아 더하세요.</div>';
    h += '<input class="tg-in" id="tgAddQ" value="' + esc(S.q) + '" placeholder="＋ 더할 메뉴 찾기 — 이름 · 초성" autocomplete="off" oninput="tgAddFind(this.value)">' +
      '<div id="tgAddList">' + addList(b) + '</div>';
    h += '<div class="tg-act">';
    if (b.own) h += '<button type="button" class="tg-more" onclick="tgOwnDel()">' + (S.ask ? '⚠ 한 번 더 누르면 이 칸을 지워요' : '🗑 이 칸 지우기') + '</button>';
    else if (cust) h += '<button type="button" class="tg-more" onclick="tgReset()">' + (S.ask ? '⚠ 한 번 더 누르면 처음대로' : '↺ 처음대로') + '</button>';
    h += '<button type="button" class="tg-more tg-done" onclick="tgEditDone()">✓ 다 했어요</button></div>';
    return h + '</div>';
  }
  /* 찾아서 더하기 — 메뉴 전부(NAV_WHEN) 중 이 칸에 없는 것 · 찾기는 메뉴 찾기와 같은 navHit(초성까지) */
  function addList(b) {
    var q = String(S.q || '').replace(/^\s+|\s+$/g, '');
    if (!q) return '';
    var have = rawIds(b), out = [], ids = Object.keys(T(function () { return g.NAV_WHEN; }, {}) || {}), i, it;
    for (i = 0; i < ids.length && out.length < 8; i++) {
      if (have.indexOf(ids[i]) >= 0) continue;
      it = T(function () { return g.navItemOf(ids[i]); }, null);
      if (!it) continue;
      if (!T(function () { return g.navHit(it, q); }, String(it.title || '').indexOf(q) >= 0)) continue;
      out.push('<button type="button" class="tg-er add" onclick="tgAdd(\'' + esc(ids[i]) + '\')"><span class="k">＋</span><span class="e">' + (it.icon || '🧰') + '</span><span class="n">' + esc(it.title || ids[i]) + '</span></button>');
    }
    return out.length ? out.join('') : '<div class="tg-way" style="margin-top:6px">「' + esc(q) + '」 — 더할 메뉴가 없어요.</div>';
  }
  function curBox() { var C = tally(), R = rec(C), B = boxes(), cur = (S.pick >= 0 && B[S.pick]) ? S.pick : R.i; return { b: B[cur], i: cur }; }
  /* 고친 칸의 번호표를 내 배치로 — 처음 고칠 때 지금 보이는 차례를 그대로 옮겨 시작 */
  function edit(fn) {
    var x = curBox(); if (!x.b) return;
    var m = my(), k = keyOf(x.b), L = (m.box[k] || items(x.b).map(function (o) { return o.id; })).slice(0);
    L = fn(L) || L;
    m.box[k] = L; save(m); S.pick = x.i; S.ask = false; repaint();
  }
  function show() {
    if (!on()) return false;
    if (String(T(function () { return g.TLP_Q; }, '') || '').replace(/^\s+|\s+$/g, '')) return false;   /* 찾는 중에는 안 섬 */
    if (T(function () { return g.TLP_MY.ed.on; }, false)) return false;                                  /* ✏️ 메뉴 정리 중에는 안 섬 */
    return true;
  }
  g.tlpBodyHtml = function () {
    var h = O.apply(this, arguments);
    if (!show()) return h;
    css();
    T(function () { g.setTimeout(align, 0); });
    return T(card, '') + h;
  };
  /* 고른 칸이 폰 한 줄 밖으로 밀려 안 보이지 않게 — 길 줄만 옆으로 밀어 맞춤(화면은 안 움직임) */
  function align() {
    T(function () {
      var p = g.document.querySelector('#tgCard .tg-path'), b = p && p.querySelector('.tg-st.on');
      if (p && b) p.scrollLeft = Math.max(0, b.offsetLeft - p.offsetLeft - (p.clientWidth - b.offsetWidth) / 2);
    });
    /* 🧭 판 X1002 — 오늘 화면에서 「흐름 전체 보기」 로 왔으면 그 칸을 화면 가운데로 · 한 번만(다시 그리면 안 움직임) */
    T(function () {
      if (S.focus < 0) return;
      var c = g.document.querySelector('#tgCard .tg-col.fo');
      if (c && c.scrollIntoView) c.scrollIntoView({ block: 'center' });
      S.focus = -1;
    });
  }
  function repaint() { T(function () { g.tlpPaint(); }); }
  /* 🧭 판 X1002 — 사장님 말씀 (2026-12-17) 「머지되면 오늘 화면에도 연결흐름 만들어줘」.
     오늘 화면이 흐름 칸을 물을 때는 <b>여기 한 곳</b>에 묻습니다(5번) — 칸 이름 · 메뉴 차례 · 🙈 · 내 배치가 도구 화면과 같음.
     col(단계 값) = { i, label, items } · tgFocus(단계 값) = 도구로 가서 그 칸을 보여 줌(한 칸씩 판이면 그 칸을 고름) */
  function col(s) { var i = idxOfStage(s), b = i >= 0 ? boxes()[i] : null; return b ? { i: i, label: label(b), items: items(b) } : null; }
  g.tgFocus = function (s) {
    var i = s ? idxOfStage(s) : -1;
    S.focus = i; S.pick = i; S.more = false; S.edit = false; S.ask = false; S.q = '';
    T(function () { g.go('tools'); });
  };
  g.tgPick = function (i) { S.pick = +i; S.more = false; S.edit = false; S.ask = false; S.q = ''; repaint(); };
  g.tgMore = function () { S.more = !S.more; repaint(); };
  g.tgView = function (one) { T(function () { if (one) g.localStorage.setItem(VIEW, 'one'); else g.localStorage.removeItem(VIEW); }); S.pick = -1; S.more = false; S.edit = false; repaint(); };
  /* 흐름 판에서 그 칸 ✏️ — 고치는 판은 한 칸 판이 맡고, 「다 했어요」 면 흐름 판으로 돌아옴 */
  g.tgEditAt = function (i) { S.pick = +i; S.edit = true; S.ask = false; S.q = ''; repaint(); };
  g.tgFold = function (v) { T(function () { if (v) g.localStorage.setItem(FOLD, '1'); else g.localStorage.removeItem(FOLD); }); S.pick = -1; S.edit = false; repaint(); };
  /* ✏️ 메뉴 배치 (판 X641) */
  g.tgEdit = function () { var x = curBox(); S.pick = x.i; S.edit = true; S.ask = false; S.q = ''; repaint(); };
  g.tgEditDone = function () { S.edit = false; S.ask = false; S.q = ''; repaint(); };
  g.tgMv = function (id, d) { edit(function (L) { var i = L.indexOf(id), j = i + d; if (i < 0 || j < 0 || j >= L.length) return L; L.splice(j, 0, L.splice(i, 1)[0]); return L; }); };
  g.tgDrop = function (id) { edit(function (L) { return L.filter(function (x) { return x !== id; }); }); };
  g.tgAdd = function (id) { edit(function (L) { if (L.indexOf(id) < 0) L.push(id); return L; }); };
  /* 찾는 칸은 그대로 두고 아래 목록만 다시 그림 — 칸을 새로 세우면 한글 조합이 끊김(tlpSetQ 와 같은 규칙) */
  g.tgAddFind = function (v) {
    S.q = String(v || '');
    var el = T(function () { return g.document.getElementById('tgAddList'); }, null), x = curBox();
    if (el && x.b) el.innerHTML = addList(x.b);
  };
  /* ↺ 처음대로 · 🗑 이 칸 지우기 — 두 번 눌러야 */
  g.tgReset = function () {
    if (!S.ask) { S.ask = true; repaint(); return; }
    var x = curBox(), m = my(); if (x.b) delete m.box[keyOf(x.b)];
    save(m); S.ask = false; S.pick = x.i; repaint();
  };
  g.tgOwnStart = function (v) {
    S.newOwn = !!v; repaint();
    if (v) T(function () { g.setTimeout(function () { var el = g.document.getElementById('tgOwnName'); if (el) el.focus(); }, 0); });
  };
  g.tgOwnNew = function () {
    var el = T(function () { return g.document.getElementById('tgOwnName'); }, null), t = String((el && el.value) || '').replace(/^\s+|\s+$/g, '').slice(0, 14);
    if (!t) { T(function () { g.toast('상황 이름을 적어 주세요'); }); return; }
    var m = my(); if (m.own.length >= 12) { T(function () { g.toast('내 상황 칸은 12개까지예요'); }); return; }
    var k = 'o' + Date.now().toString(36);
    m.own.push({ k: k, t: t }); m.box['own:' + k] = []; save(m);
    S.newOwn = false; S.pick = (T(function () { return g.APEX_STAGE.box.length; }, 0) || 0) + m.own.length - 1;
    S.edit = true; S.q = ''; S.ask = false; repaint();
  };
  g.tgOwnDel = function () {
    if (!S.ask) { S.ask = true; repaint(); return; }
    var x = curBox(), m = my();
    if (x.b && x.b.own) { m.own = m.own.filter(function (o) { return o.k !== x.b.own; }); delete m.box['own:' + x.b.own]; save(m); }
    S.ask = false; S.edit = false; S.pick = -1; repaint();
  };
  g.TOOLS_GUIDE = { col: col, flow: flow, oneMode: oneMode, on: on, show: show, tally: tally, rec: rec, items: items, rawIds: rawIds, path: path, side: side, card: card, my: my, keyOf: keyOf, boxes: boxes, S: S };
})(typeof window !== 'undefined' ? window : this);
