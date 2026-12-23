/* ══ 📚 제안서 여러 개 — 한 판에 나란히 · 주황 칸은 원문 옆에서 고치기 (판 X894) ══════════════
   사장님 말씀 (2026-12-14) —
     「전후 비교자료 (제안서입력) 하는게 파일이 바뀌니까 어려운데? 이 부분 어떻게 개선할지 디자인 짜봐」
     → 시안 셋(A 파일 칩 · B 한 판에 나란히 · C 원문 옆에 대어 고치기) 중 「B+C로 만들고 PR올리고 머지해줘」.

   ── 예전에 어려웠던 것 ─────────────────────────────────────────────
   제안서 셋을 올리면 1/3 → 2/3 → 3/3 <b>하나씩</b> 떴습니다. 넘어가면 앞 파일이 사라지고, 되돌아갈 수 없고,
   한 파일마다 담보 열몇 줄이 설명까지 다 펴져 폰에서 6,000px 넘게 길었습니다.

   ── 이 파일이 하는 일 ───────────────────────────────────────────────
   B ① 둘 이상 올리면 <b>한 표</b>가 뜹니다 — 제안서가 <b>세로 줄 하나씩</b>, 같은 담보는 같은 가로줄(묶음별)에.
        파일을 넘기는 일이 없습니다. 읽는 동안에도 다 읽은 줄은 먼저 섭니다.
     ② 고칠 칸만 <b>주황</b> — 못 읽은 월 보험료 · 칸을 못 고른 담보 줄.
        칸을 못 고른 줄이 남은 제안서는 <b>안 들어갑니다</b>(사람이 고르거나 「넣지 않음」 을 눌러야 · 1번).
     ③ 이 중 몇 순위인가 — 「🥇 제안 순위」 와 <b>같은 셈</b>(rankScore)으로 (5번).
     ④ 고른 것만 한 번에 넣기 — 넣는 셈도 한 장씩 넣을 때와 <b>같은 것</b>(ppCov · ppPush · 5번).
   C ⑤ 주황 칸을 누르면 <b>왼쪽에 제안서 원문 그 줄</b>(앞뒤 몇 줄과 함께 · 그 줄에 밑줄), 오른쪽에 고를 칸.
        「고르고 다음 주황 칸 ▸」 으로 이어서 고칩니다.
     ⑥ 사람이 고른 칸은 <b>기억</b>합니다 — 다음에 같은 이름이 오면 그 칸으로(「지난번 고른 칸」 이라고 밝힘).
        앱이 짐작한 것이 아니라 사람이 고른 것을 되풀이할 뿐입니다. 담보 이름과 칸만 담고 고객 것은 안 담습니다.
   ⑦ 폰(좁은 화면) — 위에 제안서 칩, 표는 한 줄씩(시안 A 의 칩).

   ── 지키는 것 ─────────────────────────────────────────────────────
   ★ 「—」 는 그 제안서에 <b>없음</b>(0 아님) · 사진에서 짐작해 읽은 제안서는 「확인 전」 — 없다고 말하지 않습니다 (1번).
   ★ 하나하나 다 보고 싶으면 「한 장 자세히」 — 예전 자세한 확인 화면(ppPreview)으로 가서 넣으면 표로 돌아옵니다.
   ★ 보장 · 보험료는 「심사 결과에 따릅니다」. 고객 이름은 다루지 않습니다(제안서 이름 · 담보만).
   ★ 이름은 전부 ppb* · CSS 는 .ppb* 안에만 (CLAUDE.md 11번).
   ═════════════════════════════════════════════════════════════════ */
var PPB = null;                         /* { items:[…], cur, fix } — 파일은 저장할 수 없어 기억(메모리)에만 */
var PPB_LS = 'apex_pp_learn_v1';        /* 사람이 고른 칸 — { 담보이름(빈칸 지움): 칸 | '-'(넣지 않음) } */

function ppbOn() { return !!PPB; }

/* ── ⑥ 사람이 고른 칸 기억 ─────────────────────────────────────────── */
function ppbNorm(raw) {
  return ('' + (raw || '')).split(' · ')[0].replace(/^\s*[0-9]{1,4}\s+/, '').replace(/\([^)]*\)|（[^）]*）/g, '')
    .replace(/[\s·.,\-_/\[\]]/g, '').slice(0, 60);
}
function ppbLearnGet() { try { return JSON.parse(localStorage.getItem(PPB_LS) || '{}') || {}; } catch (e) { return {}; } }
function ppbTeach(raw, k) {
  var n = ppbNorm(raw); if (n.length < 2) return;
  var L = ppbLearnGet(); L[n] = k ? k : '-';
  try { localStorage.setItem(PPB_LS, JSON.stringify(L)); } catch (e) {}
}
function ppbApplyLearn(P) {
  var L = ppbLearnGet();
  (P.other || []).forEach(function (r) {
    if (r.k) return; var v = L[ppbNorm(r.raw)]; if (!v) return;
    if (v === '-') { r.skip = true; r.learned = true; r.on = false; return; }
    if (!MID[v] || !ppFits(v, r.v)) return;
    r.k = v; r.d = PP_K2D[v] || r.d; r.on = true; r.learned = true;
  });
}

/* ── 상태 ─────────────────────────────────────────────────────────── */
function ppbItem(f) { return { id: 'b' + Math.random().toString(36).slice(2, 8), name: f.name || '', file: f, st: 'wait', msg: '', P: null, err: '', use: true }; }
function ppbStart(list) {
  PPB = { items: [], cur: 0, fix: null, hide: false };
  ppbAdd(list);
}
function ppbAdd(list) {
  if (!PPB) { ppbStart(list); return; }
  [].slice.call(list || []).forEach(function (f) { if (f) PPB.items.push(ppbItem(f)); });
  PPB.hide = false; ppbDraw(); ppbPump();
}
/* 한 번에 하나씩 읽습니다(사진 글자 인식이 무거워서) — 다 읽은 줄은 먼저 섭니다 */
function ppbPump() {
  if (!PPB || PPB.items.some(function (x) { return x.st === 'run'; })) return;
  var it = PPB.items.filter(function (x) { return x.st === 'wait'; })[0]; if (!it) return;
  it.st = 'run'; it.msg = '읽는 중…'; ppbDraw();
  ppLoad(it.file, function (h) { it.msg = h; ppbDrawSoft(); }).then(function (P) {
    it.P = P; it.st = 'ok'; it.use = !P.ocr; ppbDraw(); ppbPump();
  }, function (e) {
    it.st = 'err'; it.err = (e && e.message) || '읽지 못했습니다'; it.use = false; ppbDraw(); ppbPump();
  });
}

/* ── 셈 — 넣을 때와 같은 것(ppCov) · 순위는 「🥇 제안 순위」 와 같은 것(rankScore) ── */
function ppbOpen1(it) { return (it.P && it.P.other || []).filter(function (r) { return r.v > 0 && !r.k && !r.skip; }); }   /* 칸을 골라야 할 줄 */
function ppbPremFix(it) { return !it.P.premMan && !it.P.premSeen ? 1 : 0; }   /* 못 읽은 보험료 — 한 번 보고 비워 두면 주황을 끕니다 */
function ppbReady(it) { return it.st === 'ok' && !it.P.ocr && !ppbOpen1(it).length && !ppbPremFix(it); }   /* 주황 칸이 하나라도 남으면 넣지 않습니다 — 보험료도 한 번은 보고 넘어갑니다 */
function ppbRanks() {
  var base = typeof rankBase === 'function' ? rankBase() : {}, L = [];
  PPB.items.forEach(function (it, i) {
    if (it.st !== 'ok' || it.P.ocr) return;
    var sc = typeof rankScore === 'function' ? rankScore(ppCov(it.P).cov, base).sc : 0, pm = parseFloat(it.P.premMan);
    L.push({ i: i, sc: Math.round(sc * 1000) / 1000, pm: isFinite(pm) ? pm : 1e9 });
  });
  L.sort(function (a, b) { return (b.sc - a.sc) || (a.pm - b.pm) || (a.i - b.i); });
  var R = {}; L.forEach(function (x, j) { if (x.sc > 0) R[x.i] = j + 1; });
  return R;
}
function ppbAmt(k, v) {
  if (!(v > 0)) return '—';
  var u = UNIT[k]; return man(v) + (u === 'D' ? '/일' : u === 'M' ? '/월' : '');
}
function ppbRawName(r) { return ('' + (r.raw || '')).split(' · ')[0].replace(/^\s*[0-9]{1,4}\s+/, '').slice(0, 40); }

/* ── 그리기 ───────────────────────────────────────────────────────── */
function ppbNarrow() { return (window.innerWidth || 1200) <= 720; }
function ppbDrawSoft() {   /* 읽는 중 글만 바꿉니다(표 전체를 다시 그리지 않게) */
  if (!PPB) return; var e = document.querySelectorAll('.ppb [data-ppbmsg]');
  [].forEach.call(e, function (n) { var it = PPB.items[+n.getAttribute('data-ppbmsg')]; if (it) n.innerHTML = it.msg; });
}
function ppbDraw() {
  ppbCss();
  var w = document.getElementById('ppbWrap'), pill = document.getElementById('ppbPill');
  var tb0 = document.getElementById('ppbTour');
  if (!PPB) { if (w) w.remove(); if (pill) pill.remove(); if (tb0) tb0.remove(); document.body.classList.remove('ppb-lock'); return; }
  if (PPB.hide || PPB.fix) { if (tb0) tb0.remove(); PPB.tour = null; }
  if (PPB.hide) {
    if (w) w.remove(); document.body.classList.remove('ppb-lock');
    if (!pill) { pill = document.createElement('div'); pill.id = 'ppbPill'; document.body.appendChild(pill); }
    var nOk = PPB.items.filter(function (x) { return x.st !== 'done'; }).length;
    var Np = ppbNext();
    pill.innerHTML = '<button class="ppb-pillb" onclick="ppbOpen()">📚 제안서 ' + nOk + '개 · 표 다시 열기' + (Np.st === 2 ? ' <em>· 주황 칸 남음</em>' : (Np.st === 3 && Np.btn ? ' <em>· 넣을 차례</em>' : '')) + '</button><button class="ppb-pillx" onclick="ppbStop()" aria-label="모두 그만">✕</button>';
    return;
  }
  if (pill) pill.remove();
  if (!w) { w = document.createElement('div'); w.id = 'ppbWrap'; w.className = 'ppb-bg'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '제안서 여러 개 — 한 판에 나란히'); document.body.appendChild(w); }
  document.body.classList.add('ppb-lock');
  w.innerHTML = '<div class="ppb">' + (PPB.fix ? ppbFixHtml() : ppbBoardHtml()) + '</div>';
  ppbPulse();
  if (PPB.tour != null) ppbTour(PPB.tour); else ppbTourAuto();
}
function ppbBoardHtml() {
  var I = PPB.items, R = ppbRanks(), narrow = ppbNarrow();
  if (PPB.cur >= I.length) PPB.cur = 0;
  var cols = narrow ? [PPB.cur] : I.map(function (x, i) { return i; });
  var nRun = I.filter(function (x) { return x.st === 'run' || x.st === 'wait'; }).length,
    nFix = 0, nOk = I.filter(function (x) { return x.st === 'ok'; }).length;
  I.forEach(function (it) { if (it.st !== 'ok') return; nFix += ppbOpen1(it).length + ppbPremFix(it); });
  var h = '<div class="ppb-hd"><div><h3>📚 제안서 ' + I.length + '개 — 한 판에 나란히</h3>' +
    '<div class="ppb-st">' + (nOk ? '<span class="ppb-b done">' + nOk + '개 읽음</span>' : '') +
    (nRun ? '<span class="ppb-b run">읽는 중 ' + nRun + '</span>' : '') +
    (nFix ? '<button class="ppb-b warn" data-ppbfixn="' + nFix + '" onclick="ppbFixFirst()" title="첫 주황 칸으로 갑니다">⚠ 고칠 칸 ' + nFix + ' ›</button><span class="ppb-tip">주황 칸을 누르면 원문 그 줄이 같이 뜹니다</span>' :
      (nOk && !nRun ? '<span class="ppb-b ok">✓ 고칠 칸 없음</span>' : '')) + '</div></div>' +
    '<div class="ppb-hr"><button class="ppb-btn sec" onclick="ppbTour(0)" data-ppbhelp>❓ 처음 쓰는 법</button><button class="ppb-btn sec" onclick="ppPick()">+ 제안서 더 올리기</button>' +
    '<button class="ppb-btn sec" onclick="ppbHide()" title="표를 접어 두고 만들기 화면을 봅니다 — 아래 단추로 다시 엽니다">접어 두기</button>' +
    '<button class="ppb-x" onclick="ppbStop()" aria-label="모두 그만">✕</button></div></div>';
  h += ppbCoachHtml();   /* 🧭 지금 할 일 (판 X904) */
  /* ⑦ 폰 — 칩으로 한 장씩 */
  if (narrow && I.length > 1) h += '<div class="ppb-chips">' + I.map(function (it, i) {
    return '<button class="ppb-chip' + (i === PPB.cur ? ' on' : '') + '" onclick="ppbCur(' + i + ')"><span class="n">' + (i + 1) + ' · ' + esc(it.name) + '</span>' +
      '<b>' + esc(ppbTitle(it)) + '</b>' + ppbBadge(it, R[i]) + '</button>';
  }).join('') + '</div>';
  /* 가로줄 — 묶음(STD 차례)별로, 어느 제안서에든 들어가는 칸만 */
  var covs = I.map(function (it) { return it.st === 'ok' ? ppCov(it.P).cov : {}; });
  var offs = I.map(function (it) { var o = {}; if (it.st === 'ok' && it.P.ocr) it.P.rows.concat(it.P.ext).forEach(function (r) { if (r.k && r.v > 0) o[r.k] = 1; }); return o; });
  var tb = '<table class="ppb-t' + (narrow ? ' one' : '') + '"><thead><tr>' + (narrow ? '' : '<th class="lb"></th>') + cols.map(function (i) { return ppbHead(I[i], i, R[i], narrow); }).join('') + '</tr></thead><tbody>';
  tb += '<tr><th class="lb">월 보험료</th>' + cols.map(function (i) {
    var it = I[i]; if (it.st !== 'ok') return '<td class="na"></td>';
    var pm = parseFloat(it.P.premMan);
    if (isFinite(pm) && pm > 0) return '<td class="c">' + fee(pm) + '</td>';
    if (it.P.premSeen) return '<td class="c unk" onclick="ppbFix(' + i + ',\'prem\')" title="눌러서 적기">모름 · 적기</td>';
    return '<td class="c fix" onclick="ppbFix(' + i + ',\'prem\')" data-ppbfix="prem" data-ppbfi="' + i + ':prem"><button>? 못 읽음 · 적기</button></td>';
  }).join('') + '</tr>';
  tb += '<tr><th class="lb">납입 · 만기</th>' + cols.map(function (i) {
    var it = I[i]; if (it.st !== 'ok') return '<td class="na"></td>';
    return '<td class="c">' + esc([(it.P.years ? it.P.years + '년' : ''), it.P.term || ''].filter(Boolean).join(' · ') || '—') + '</td>';
  }).join('') + '</tr>';
  STD.forEach(function (g) {
    var ks = g.rows.map(function (r) { return r.k; }).filter(function (k) { return cols.some(function (i) { return covs[i][k] > 0 || offs[i][k]; }); });
    if (!ks.length) return;
    tb += '<tr class="grp"><th colspan="' + (cols.length + 1) + '">' + (g.ic || '') + ' ' + esc(g.mid) + '</th></tr>';
    ks.forEach(function (k) {
      var vs = cols.map(function (i) { return parseFloat(covs[i][k]) || 0; }), mx = Math.max.apply(null, vs),
        many = vs.filter(function (v) { return v > 0; }).length > 1;
      tb += '<tr><th class="lb">' + esc(SNAME[k] || k) + '</th>' + cols.map(function (i, j) {
        if (I[i].st !== 'ok') return '<td class="na"></td>';
        if (!(vs[j] > 0)) return offs[i][k] ? '<td class="c unk" title="사진에서 짐작해 읽어 아직 확인 전입니다">확인 전</td>' : '<td class="c no">—</td>';
        return '<td class="c' + (many && vs[j] === mx ? ' best' : '') + '">' + ppbAmt(k, vs[j]) + '</td>';
      }).join('') + '</tr>';
    });
  });
  /* 칸을 골라야 할 줄 — 제안서마다 한 줄씩(이름은 원문 그대로) */
  var opens = [];
  cols.forEach(function (i) { var it = I[i]; if (it.st !== 'ok') return; it.P.other.forEach(function (r, ri) { if (r.v > 0 && !r.k && !r.skip) opens.push({ i: i, ri: ri, r: r }); }); });
  var learned = [];
  cols.forEach(function (i) { var it = I[i]; if (it.st !== 'ok') return; it.P.other.forEach(function (r) { if (r.learned) learned.push(r); }); });
  if (opens.length) {
    tb += '<tr class="grp warn"><th colspan="' + (cols.length + 1) + '">❓ 칸을 골라야 할 줄 — 앱이 짐작해 넣지 않습니다</th></tr>';
    opens.forEach(function (o) {
      tb += '<tr><th class="lb">' + esc(ppbRawName(o.r)) + '</th>' + cols.map(function (i) {
        if (i !== o.i) return '<td class="c no">—</td>';
        return '<td class="c fix" onclick="ppbFix(' + i + ',' + o.ri + ')" data-ppbfix="row" data-ppbfi="' + i + ':' + o.ri + '"><button>' + (o.r.v > 0 ? man(o.r.v) + ' · ' : '') + '? 칸 고르기</button></td>';
      }).join('') + '</tr>';
    });
  }
  tb += '</tbody></table>';
  h += '<div class="ppb-tw">' + tb + '</div>';
  if (learned.length) h += '<div class="ppb-note">🧠 <b>지난번 고르신 칸</b>으로 넣은 줄 ' + learned.length + '개 — ' + learned.slice(0, 4).map(function (r) { return esc(ppbRawName(r)) + ' → ' + (r.skip ? '넣지 않음' : esc(SNAME[r.k] || r.k)); }).join(' · ') + (learned.length > 4 ? ' …' : '') + ' (「한 장 자세히」 에서 바꿀 수 있습니다)</div>';
  h += '<div class="ppb-note">「—」 는 그 제안서에 <b>없음</b>입니다(0 이 아닙니다) · 순위는 지금 계약에서 비는 곳을 얼마나 채우나로(「🥇 제안 순위」 와 같은 셈) · 보장 · 보험료는 <b>심사 결과에 따릅니다</b></div>';
  /* 넣기 */
  var can = I.map(function (it, i) { return i; }).filter(function (i) { return I[i].use && ppbReady(I[i]); }),
    wait = I.map(function (it, i) { return i; }).filter(function (i) { return I[i].use && I[i].st === 'ok' && !ppbReady(I[i]); });
  h += '<div class="ppb-ft"><button class="ppb-btn pri" onclick="ppbGo()"' + (can.length ? '' : ' disabled') + ' data-ppbgo="' + can.length + '">☑ 고른 것 넣기 — ' +
    (can.length ? can.map(function (i) { return (i + 1) + '번'; }).join(' · ') : '아직 없음') +
    (wait.length ? ' (' + wait.map(function (i) { return (i + 1) + '번'; }).join(' · ') + '은 주황 칸 고른 뒤)' : '') + '</button>' +
    (nRun ? '<span class="ppb-tip">읽는 중인 제안서는 다 읽은 뒤 고를 수 있습니다</span>' : '') + '</div>';
  return h;
}
function ppbTitle(it) { return it.P && it.P.nm ? it.P.nm : it.name; }   /* 상품명을 못 읽으면 파일 이름 — 머리에 두 번 적지 않습니다 */
function ppbBadge(it, rk) {
  if (it.st === 'done') return '<span class="ppb-b done">✓ 넣음</span>';
  if (it.st === 'wait' || it.st === 'run') return '<span class="ppb-b run">읽는 중</span>';
  if (it.st === 'err') return '<span class="ppb-b bad">못 읽음</span>';
  if (it.P.ocr) return '<span class="ppb-b warn">📷 확인 전</span>';
  var n = ppbOpen1(it).length + ppbPremFix(it);
  return (rk ? '<span class="ppb-rk r' + Math.min(rk, 4) + '">' + rk + '순위</span>' : '') + (n ? '<span class="ppb-b warn">⚠ 고칠 칸 ' + n + '</span>' : '<span class="ppb-b ok">✓ 다 읽음</span>');
}
function ppbHead(it, i, rk, narrow) {
  var h = '<th' + (narrow ? ' colspan="2"' : '') + ' class="hd' + (it.st === 'done' ? ' done' : '') + '"><div class="t">' + (narrow ? '' : '<span class="no">' + (i + 1) + '</span>') + esc(ppbTitle(it)) + '</div>' +
    '<div class="f">' + (ppbTitle(it) === it.name ? (it.st === 'ok' ? '상품명은 못 읽었습니다' : '') : esc(it.name)) + (it.st === 'ok' && it.P.co ? ' · ' + esc(it.P.co) : '') + '</div><div class="bd">' + ppbBadge(it, rk) + '</div>';
  if (it.st === 'run' || it.st === 'wait') h += '<div class="m" data-ppbmsg="' + i + '">' + (it.msg || '차례를 기다리는 중') + '</div>';
  else if (it.st === 'err') h += '<div class="m bad">' + it.err + ' 넣지 않습니다.</div><div class="m">💡 글자가 없는 스캔이거나 담보 표가 없는 서류일 수 있어요 — 사진이면 밝은 곳에서 다시 찍어 올리시거나, 「바꾼 뒤 보험」 의 「+ 손으로」 로 적어 주세요.</div><div class="a"><button class="ppb-lnk" onclick="ppbDrop(' + i + ')">목록에서 빼기</button></div>';
  else if (it.st === 'done') h += '<div class="m">③ 추가 보험에 들어갔습니다</div>';
  else {
    var P = it.P, w = [];
    if (P.ocr) w.push('📷 사진에서 짐작해 읽어 <b>하나도 체크하지 않았습니다</b> — 「한 장 자세히」 에서 원문과 맞춰 넣으세요');
    if ((P.miss || []).length) w.push('❌ 못 읽은 줄 ' + P.miss.length + '개 — 「한 장 자세히」 에 원문 그대로');
    if (P.usd) w.push('💵 달러 상품 — 원화 금액은 직접');
    if (w.length) h += '<div class="m warn">' + w.join('<br>') + '</div>';
    h += '<div class="a">' + (P.ocr ? '' : '<label class="ppb-use"><input type="checkbox"' + (it.use ? ' checked' : '') + ' onchange="ppbUse(' + i + ',this.checked)"> 넣기</label>') +
      '<button class="ppb-lnk" onclick="ppbOne(' + i + ')" data-ppbone="' + i + '">한 장 자세히 ›</button></div>';
  }
  return h + '</th>';
}

/* ── C · 원문 옆에 대어 고치기 ─────────────────────────────────────── */
function ppbFix(i, what) { PPB.fix = { i: i, w: what }; ppbDraw(); var b = document.querySelector('.ppb-fx select,.ppb-fx input'); if (b) try { b.focus(); } catch (e) {} }
function ppbSrc(P, needle) {   /* 원문에서 그 줄과 앞뒤 몇 줄 — 못 찾으면 null(지어 보이지 않습니다) */
  var L = P.lines || [], n = ('' + needle).replace(/\s/g, ''), at = -1, i;
  if (n.length >= 2) for (i = 0; i < L.length; i++) if (L[i].replace(/\s/g, '').indexOf(n.slice(0, 14)) >= 0) { at = i; break; }
  if (at < 0) return null;
  return { at: at, rows: L.slice(Math.max(0, at - 3), at + 4), off: Math.max(0, at - 3) };
}
function ppbSrcHtml(it, needle, re) {
  var P = it.P, S2 = null, h = '<p class="ppb-lab">📄 ' + esc(it.name) + ' — 원문 그대로</p><div class="ppb-pdf">';
  if (re) { var L = (P.lines || []).map(function (l, i) { return { l: l, i: i }; }).filter(function (x) { return re.test(x.l); }).slice(0, 6);
    h += L.length ? L.map(function (x) { return '<div class="ln hl">' + esc(x.l.slice(0, 160)) + '</div>'; }).join('') : '<div class="ln">원문에서 「보험료」 줄을 못 찾았습니다 — 제안서를 보고 적어 주세요.</div>'; }
  else { S2 = ppbSrc(P, needle);
    h += S2 ? S2.rows.map(function (l, j) { return '<div class="ln' + (S2.off + j === S2.at ? ' hl' : '') + '">' + esc(l.slice(0, 160)) + '</div>'; }).join('') :
      '<div class="ln">원문에서 그 줄을 찾지 못했습니다 — 읽은 그대로: <b>' + esc(needle) + '</b></div>'; }
  return h + '</div>';
}
/* 고를 만한 칸 — 이름이 겹치는 표준 칸 몇 개(사람이 누를 때만 들어갑니다 · 앱이 고르지 않습니다) */
function ppbHints(name, v) {
  var n = ppbNorm(name), bi = function (s) { var o = {}; for (var j = 0; j < s.length - 1; j++) o[s.substr(j, 2)] = 1; return o; }, A = bi(n), out = [];
  STD.forEach(function (g) { g.rows.forEach(function (r) {
    var B = bi(('' + (SNAME[r.k] || r.n || '')).replace(/[\s·()]/g, '')), sc = 0, x; for (x in B) if (A[x]) sc++;
    if (sc >= 2 && ppFits(r.k, v)) out.push({ k: r.k, sc: sc });
  }); });
  out.sort(function (a, b) { return b.sc - a.sc; });
  return out.slice(0, 3).map(function (x) { return x.k; });
}
function ppbFixHtml() {
  var F = PPB.fix, it = PPB.items[F.i];
  if (!it || it.st !== 'ok') { PPB.fix = null; return ppbBoardHtml(); }
  var P = it.P, left, right, rest = ppbFixList().length;
  if (F.w === 'prem') {
    left = ppbSrcHtml(it, '', /보험료|합\s*계/);
    right = '<div class="big">' + esc(ppbTitle(it)) + ' — 월 보험료</div>' +
      '<div class="ppb-sp">① 왼쪽 원문에서 <b>보험료 · 합계</b> 줄을 찾아 → ② 적힌 그대로 <b>원</b>으로 적고 → ③ 「= …원」 되읽기가 맞는지 보세요</div>' +
      '<div class="ppb-f ppb-pmw" id="ppbPmW">' + wonBox('월 보험료 ', P.premMan, 'we_ppb_prem', "wonEchoPut('we_ppb_prem',this.value)", '예) 61,200') + '</div>' +
      '<label class="ppb-f">납입 <input id="ppbYr" inputmode="numeric" value="' + esc(P.years || '') + '" style="width:70px"> 년</label>' +
      '<label class="ppb-f">만기 <input id="ppbTm" value="' + esc(P.term || '') + '" placeholder="예) 100세만기" style="width:140px"></label>' +
      '<div class="ppb-hint">💡 비워 둬도 넣을 수 있습니다 — 그때는 순위 · 보험료 비교에서 빠집니다. 숫자를 지어 넣지 않습니다.</div>' +
      '<div class="ppb-fa"><button class="ppb-btn pri" onclick="ppbSet(\'prem\')">적고 ' + (rest > 1 ? '다음 주황 칸 ▸' : '표로 ▸') + '</button><button class="ppb-btn sec" onclick="ppbBack()">표로 돌아가기</button></div>';
  } else {
    var r = P.other[F.w]; if (!r) { PPB.fix = null; return ppbBoardHtml(); }
    var nm = ppbRawName(r), hs = ppbHints(nm, r.v);
    left = ppbSrcHtml(it, nm);
    right = '<div class="big">' + esc(nm) + (r.v > 0 ? ' · ' + man(r.v) + '원' : '') + '</div>' +
      '<div class="ppb-sp">① 왼쪽 밝은 줄이 이 담보예요 → ② 어느 칸인지 고르세요(아래 추천 단추를 눌러도 돼요) → ③ 금액이 맞는지 보고 「고르고 다음」</div>' +
      '<select id="ppbK" class="ppb-sel">' + ppOpts(r.k).replace('— 넣지 않음 —', '👉 칸을 골라 주세요') + '</select>' +
      (hs.length ? '<div class="ppb-hs">' + hs.map(function (k) { return '<button class="ppb-btn sec sm" onclick="document.getElementById(\'ppbK\').value=\'' + k + '\'">' + esc(SNAME[k]) + '</button>'; }).join('') + '</div>' : '') +
      '<label class="ppb-f">금액 <input id="ppbV" inputmode="decimal" value="' + (r.v > 0 ? Math.round(r.v * 100) / 100 : '') + '" style="width:110px" oninput="ppbVEcho(this.value)"> 만원 <em class="wec" id="ppbVe">' + (r.v > 0 ? '= ' + man(r.v) + '원' : '') + '</em></label>' +
      '<div class="ppb-hint">💡 앱이 짐작해서 넣지 않습니다 — 어느 칸인지 분명하지 않은 이름은 <b>사람이 고릅니다</b>. 한 번 고르면 다음부터 같은 이름은 그 칸으로 갑니다.<br>🤔 <b>어느 칸인지 모르겠으면</b> 「넣지 않음」 — 이 담보만 빼고 나머지는 그대로 들어갑니다. 나중에 「바꾼 뒤 보험」 카드에서 언제든 더할 수 있어요.</div>' +
      '<div class="ppb-fa"><button class="ppb-btn pri" onclick="ppbSet(\'row\')">고르고 ' + (rest > 1 ? '다음 주황 칸 ▸' : '표로 ▸') + '</button>' +
      '<button class="ppb-btn sec" onclick="ppbSet(\'skip\')">넣지 않음</button><button class="ppb-btn sec" onclick="ppbBack()">표로 돌아가기</button></div>';
  }
  return '<div class="ppb-hd"><div><h3>✏️ 주황 칸 고치기 <span class="ppb-tip">남은 주황 칸 ' + rest + '</span></h3></div><div class="ppb-hr"><button class="ppb-x" onclick="ppbBack()" aria-label="표로 돌아가기">✕</button></div></div>' +
    '<div class="ppb-fx"><div class="ppb-fl">' + left + '</div><div class="ppb-fr">' + right + '</div></div>';
}
function ppbFixList() {
  var L = [];
  PPB.items.forEach(function (it, i) {
    if (it.st !== 'ok' || it.P.ocr) return;
    if (ppbPremFix(it)) L.push({ i: i, w: 'prem' });
    it.P.other.forEach(function (r, ri) { if (r.v > 0 && !r.k && !r.skip) L.push({ i: i, w: ri }); });
  });
  return L;
}
function ppbSet(how) {
  var F = PPB.fix, it = PPB.items[F.i], P = it.P;
  if (how === 'prem') {
    /* 판 X904 — 원으로 받습니다(제안서에 적힌 그대로). 만원 칸이던 때는 61200 이 월 6억이 됐습니다 (4번) */
    var pm = (document.querySelector('#ppbPmW input') || {}).value || '', n = parseFloat(manOfWon(pm));
    if (isFinite(n) && n >= 1000 && !confirm('월 보험료가 ' + fee(n) + ' 로 읽힙니다 — 맞나요? (원 단위로 적어 주세요 · 예: 61,200)')) return;
    P.premMan = isFinite(n) && n > 0 ? String(n) : ''; P.premSeen = true;
    P.years = ((document.getElementById('ppbYr') || {}).value || '').replace(/[^0-9]/g, '') || P.years;
    P.term = (document.getElementById('ppbTm') || {}).value || P.term;
  } else {
    var r = P.other[F.w];
    if (how === 'skip') { r.skip = true; r.on = false; r.k = ''; ppbTeach(r.raw, ''); }
    else {
      var k = (document.getElementById('ppbK') || {}).value || '', v = parseFloat(covIn((document.getElementById('ppbV') || {}).value || ''));
      if (isFinite(v) && v >= 100000 && (UNIT[k] || 'L') === 'L' && !confirm(man(v) + '원으로 읽힙니다 — 맞나요? (금액 칸은 만원 단위 · 예: 400)')) return;
      if (isFinite(v)) r.v = v;
      if (!k) { r.skip = true; r.on = false; ppbTeach(r.raw, ''); }
      else { if (!ppFits(k, r.v)) { alert('이 칸에 맞지 않는 금액입니다 — 단위(하루 · 매달 · 목돈)를 확인해 주세요.'); return; }
        r.k = k; r.d = PP_K2D[k] || r.d; r.on = true; r.learned = false; ppbTeach(r.raw, k); }
    }
  }
  /* 한 번 고른 칸은 표에 이미 올라 있는 다른 제안서의 같은 이름에도 바로 — 다음 파일만 기다리지 않습니다 */
  if (how !== 'prem') PPB.items.forEach(function (x) { if (x.st === 'ok' && x.P && !x.P.ocr) ppbApplyLearn(x.P); });
  /* 다음 주황 칸 — 지금 고친 것 다음부터 */
  var L = ppbFixList();
  PPB.fix = L.length ? { i: L[0].i, w: L[0].w } : null;
  ppbDraw();
}
function ppbBack() { PPB.fix = null; ppbDraw(); }

/* ── 단추 ─────────────────────────────────────────────────────────── */
function ppbCur(i) { PPB.cur = i; ppbDraw(); }
function ppbUse(i, on) { PPB.items[i].use = !!on; ppbDraw(); }
function ppbDrop(i) { PPB.items.splice(i, 1); if (!PPB.items.length) { ppbStop(); return; } ppbDraw(); }
function ppbHide() { if (PPB) { PPB.hide = true; ppbDraw(); } }
function ppbOpen() { if (PPB) { PPB.hide = false; PPB.fix = null; ppbDraw(); } }
function ppbStop() {
  if (!PPB) return;
  var left = PPB.items.filter(function (x) { return x.st === 'ok' && x.use; }).length;
  if (left && !confirm('아직 안 넣은 제안서 ' + left + '개가 있습니다 — 표를 닫을까요? (넣은 것은 ③ 추가 보험에 그대로 있습니다)')) return;
  PPB = null; ppbDraw();
}
/* 「한 장 자세히」 — 예전 자세한 확인 화면에서 넣으면 표로 돌아옵니다 (ppGo · ppCancel 이 X.bi 를 봅니다) */
function ppbOne(i) {
  var it = PPB.items[i]; if (!it || it.st !== 'ok') return;
  window.__PP = { P: it.P, name: it.name, bi: i };
  PPB.hide = true; ppbDraw(); ppSet(ppPreview());
  var b = document.getElementById('ppBox'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'start' });
}
function ppbDoneOne(i) { if (!PPB || !PPB.items[i]) return; PPB.items[i].st = 'done'; PPB.items[i].use = false; ppbEnd(); }
function ppbGo() {
  var I = PPB.items, got = [], none = [];
  I.forEach(function (it, i) {
    if (!it.use || !ppbReady(it)) return;
    var r = ppPush(it.P, it.name);
    if (r) { it.st = 'done'; it.use = false; got.push((i + 1) + '번 ' + (it.P.nm || it.name) + ' · 담보 ' + r.n); }
    else none.push((i + 1) + '번 ' + (it.P.nm || it.name));
  });
  if (!got.length) { alert('넣을 담보가 있는 제안서가 없습니다 — 「한 장 자세히」 에서 체크와 금액을 확인해 주세요.'); return; }
  save(); render();
  toast('③ 추가 보험에 넣었습니다 — ' + got.join(' / ') + (none.length ? ' · 담보가 없어 못 넣은 것: ' + none.join(' / ') : ''), 4200);
  ppbEnd();
}
/* 남은 것이 없으면 표를 닫고, 무엇을 넣고 무엇을 안 넣었는지 이름으로 말합니다 */
function ppbEnd() {
  var I = PPB.items, rest = I.filter(function (x) { return x.st !== 'done' && x.st !== 'err'; });
  if (rest.length) { PPB.hide = false; PPB.fix = null; ppbDraw(); return; }
  var done = I.filter(function (x) { return x.st === 'done'; }), bad = I.filter(function (x) { return x.st === 'err'; });
  PPB = null; ppbDraw();
  if (done.length) ppbDoneCard(done.length, bad.length);   /* 판 X904 — 화면 안에 「다음은 이렇게」 */
  ppSet('<div class="note i">📚 <b>제안서 ' + I.length + '개를 다 봤습니다</b> — 넣은 것 <b>' + done.length + '개</b>' +
    (done.length ? '(' + done.map(function (x) { return esc(x.P.nm || x.name); }).join(' · ') + ')' : '') +
    (bad.length ? ' · 못 읽어 안 넣은 것 <b>' + bad.length + '개</b>(' + bad.map(function (x) { return esc(x.name); }).join(' · ') + ')' : '') +
    ' · 넣은 것은 <b>③ 추가 보험</b>에서 언제든 고칠 수 있습니다.</div>');
}
/* ══ 🧭 도우미 (판 X904) ══════════════════════════════════════════════════════════════
   사장님 말씀 2026-12-14 「너가 사용하면서 어려울것들을 생각해봐. 그리고 정말 따라가면서 할수 있도록
   혹시 헤메지 않도록 도우미를 만들어줘」
   직접 써 보며 막힌 곳 —
     ① 처음 보면 이 표가 무엇인지 모른다 → 30초 따라하기(말풍선 넷 · 처음 한 번 저절로 · 「❓ 처음 쓰는 법」 으로 다시)
     ② 지금 무엇을 눌러야 하는지 모른다 → 「🧭 지금 할 일」 한 줄 + 단추 하나 + 누를 곳이 반짝 (ppbNext 한 곳이 답합니다 · 5번)
     ③ 주황 칸이 긴 표 맨 아래에 숨는다 → 「⚠ 고칠 칸」 을 누르면 첫 주황 칸으로
     ④ 보험료 칸이 「만원」 이라 제안서대로 61200 을 치면 월 6억 — <b>원으로 받고 되읽습니다</b>(wonBox · 4번)
     ⑤ 못 읽은 파일은 왜 · 이제 무엇을
     ⑥ 다 넣은 뒤 안내가 화면 밖(3,500px 아래)에 떴다 → 화면 안에 「다음은 이렇게」 카드
     ⑦ 표를 연 채 새로고침하면 다 날아간다 → 나가기 전에 한 번 묻습니다                                     */
var PPB_TOUR_LS = 'apex_ppb_tour_v1';
var PPB_STEPS = ['올리기', '읽기', '주황 칸 고치기', '넣기', '전·후 보기'];
/* 지금 할 일 — 이 물음에 답하는 곳은 여기 하나입니다 (5번) */
function ppbNext() {
  var I = PPB.items, run = 0, ok = 0, pic = false;
  I.forEach(function (x) { if (x.st === 'run' || x.st === 'wait') { run++; if (/\.(png|jpe?g|heic|webp)$/i.test(x.name)) pic = true; } else if (x.st === 'ok') ok++; });
  if (run) return { st: 1, say: '읽는 중이에요 — <b>' + (I.length - run) + ' / ' + I.length + '</b>개 읽음. 먼저 읽은 것부터 보셔도 됩니다.' + (pic ? ' 사진은 글자를 짐작해 읽느라 조금 더 걸려요.' : '') };
  var F = ppbFixList();
  if (F.length) return { st: 2, say: '주황 칸 <b>' + F.length + '개</b>만 고르면 넣을 수 있어요 — 앱이 어느 칸인지 모르는 것이라 사람이 골라야 합니다.', btn: '첫 주황 칸 고치기 ▸', fn: 'ppbFixFirst()', tgt: '#ppbWrap td.fix[data-ppbfi="' + F[0].i + ':' + F[0].w + '"], #ppbWrap td.fix' };
  var oc = -1; I.forEach(function (x, i) { if (oc < 0 && x.st === 'ok' && x.use && x.P.ocr) oc = i; });
  if (oc >= 0) return { st: 2, say: '📷 <b>' + (oc + 1) + '번</b>은 사진에서 짐작해 읽었어요 — 숫자를 원문과 맞춰 본 뒤 넣어야 합니다.', btn: (oc + 1) + '번 맞춰 보기 ▸', fn: 'ppbOne(' + oc + ')', tgt: '#ppbWrap [data-ppbone="' + oc + '"]' };
  var can = I.filter(function (x) { return x.use && ppbReady(x); }).length, off = I.filter(function (x) { return x.st === 'ok' && !x.use; }).length;
  if (can) return { st: 3, say: '다 됐어요 — <b>' + can + '개</b>를 「바꾼 뒤 보험」 에 넣을게요.' + (off ? ' 「넣기」 체크를 뺀 ' + off + '개는 넣지 않습니다.' : ''), btn: can + '개 넣기 ▸', fn: 'ppbGo()', tgt: '#ppbWrap [data-ppbgo]' };
  if (ok) return { st: 3, say: '넣을 제안서의 <b>「넣기」</b> 를 체크해 주세요.', tgt: '#ppbWrap .ppb-use' };
  return { st: 0, say: '하나도 못 읽었어요 — 글자가 없는 스캔이거나 담보 표가 없는 서류일 수 있어요. 사진이면 밝은 곳에서 다시 찍어 올리시거나, 「바꾼 뒤 보험」 의 <b>「+ 손으로」</b> 로 적어 주세요.', btn: '+ 다시 올리기', fn: 'ppPick()' };
}
function ppbCoachHtml() {
  var N = ppbNext();
  return '<div class="ppb-coach" data-ppbstep="' + N.st + '"><ol class="ppb-steps">' + PPB_STEPS.map(function (s, i) {
    var c = i < N.st ? 'dn' : (i === N.st ? 'on' : '');
    return '<li class="' + c + '"><i>' + (i < N.st ? '✓' : i + 1) + '</i>' + s + '</li>';
  }).join('') + '</ol><div class="ppb-cr"><div class="sy">🧭 <b>지금 할 일</b> — ' + N.say + '</div>' +
    (N.btn ? '<button class="ppb-btn pri" onclick="' + N.fn + '" data-ppbnext>' + N.btn + '</button>' : '') + '</div></div>';
}
function ppbFixFirst() { var L = ppbFixList(); if (L.length) ppbFix(L[0].i, L[0].w); }
/* 누를 곳을 반짝 — 표를 다시 그릴 때마다 */
function ppbPulse() {
  [].forEach.call(document.querySelectorAll('.ppb-pulse'), function (e) { e.classList.remove('ppb-pulse'); });
  if (!PPB || PPB.hide || PPB.fix) return;
  var N = ppbNext(), e = null;
  (N.tgt || '').split(', ').some(function (q) { e = q && document.querySelector(q); return !!e; });   /* 앞의 것부터 — 단추가 여는 그 칸 */
  if (e) e.classList.add('ppb-pulse');
}

/* ── 30초 따라하기 ─────────────────────────────────────────────────── */
function ppbTourSteps() { return [
  { sel: '#ppbWrap thead th.hd', t: '세로 줄 하나가 <b>제안서 한 장</b>이에요', d: '올린 제안서가 1번 · 2번 … 으로 나란히 섭니다. 순위는 지금 보험에서 비는 곳을 얼마나 채우는지로 매겨요.' },
  { sel: '#ppbWrap tbody tr:not(.grp) th.lb', t: '가로 줄은 <b>담보</b>예요', d: '같은 담보는 같은 줄에 서서 바로 견줘집니다. 금액이 큰 쪽이 보라색, 「—」 는 그 제안서에 <b>없다</b>는 뜻이에요(0 이 아닙니다).' },
  { sel: '#ppbWrap .ppb-coach', t: '<b>지금 할 일</b>을 늘 여기서 알려 드려요', d: '주황 칸(못 읽은 보험료 · 어느 칸인지 모르는 담보)만 손보면 됩니다. 단추를 누르면 원문 그 줄 옆에서 고릅니다. 한 번 고르면 다음부터 같은 이름은 저절로 가요.' },
  { sel: '#ppbWrap [data-ppbgo]', t: '마지막에 <b>이 단추 한 번</b>', d: '주황 칸이 없는 제안서만 「바꾼 뒤 보험」 에 들어갑니다. 넣은 뒤에도 카드에서 언제든 고칠 수 있어요.' }]; }
function ppbTour(n) {
  if (!PPB) return; var S = ppbTourSteps();
  [].forEach.call(document.querySelectorAll('.ppb-tour-on'), function (e) { e.classList.remove('ppb-tour-on'); });
  var b = document.getElementById('ppbTour');
  if (n == null || n >= S.length || PPB.hide || PPB.fix) { PPB.tour = null; if (b) b.remove(); try { localStorage.setItem(PPB_TOUR_LS, '1'); } catch (e) {} return; }
  PPB.tour = n;
  var s = S[n], t = document.querySelector(s.sel); if (!t) { ppbTour(n + 1); return; }
  if (!b) { b = document.createElement('div'); b.id = 'ppbTour'; b.setAttribute('role', 'dialog'); document.body.appendChild(b); }
  t.classList.add('ppb-tour-on');
  try { t.scrollIntoView({ block: 'center' }); } catch (e) {}
  b.innerHTML = '<div class="k">따라하기 ' + (n + 1) + ' / ' + S.length + '</div><div class="t">' + s.t + '</div><div class="d">' + s.d + '</div>' +
    '<div class="a"><button class="ppb-btn sec sm" onclick="ppbTour(null)">그만 보기</button><button class="ppb-btn pri sm" onclick="ppbTour(' + (n + 1) + ')">' + (n + 1 < S.length ? '다음 ▸' : '알겠어요') + '</button></div>';
  ppbTourPlace();
}
function ppbTourPlace() {
  var b = document.getElementById('ppbTour'); if (!b || !PPB || PPB.tour == null) return;
  var t = document.querySelector('.ppb-tour-on'); if (!t) return;
  var r = t.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight, bw = Math.min(340, W - 24), bh = b.offsetHeight || 170;
  var top = r.bottom + 12; if (top + bh > H - 8) top = Math.max(8, r.top - bh - 12);
  b.style.width = bw + 'px'; b.style.top = Math.round(top) + 'px';
  b.style.left = Math.round(Math.max(12, Math.min(W - bw - 12, r.left + r.width / 2 - bw / 2))) + 'px';
}
/* 처음 한 번 — 다 읽은 제안서가 서면 저절로 */
function ppbTourAuto() {
  if (!PPB || PPB.hide || PPB.fix || PPB.tour != null || PPB.toured) return;
  var seen = ''; try { seen = localStorage.getItem(PPB_TOUR_LS) || ''; } catch (e) {}
  if (seen || !PPB.items.some(function (x) { return x.st === 'ok'; })) return;
  PPB.toured = true; setTimeout(function () { ppbTour(0); }, 250);
}

/* ── 다 넣은 뒤 — 화면 안에 「다음은 이렇게」 ───────────────────────── */
function ppbDoneCard(n, bad) {
  var c = document.getElementById('ppbDone'); if (!c) { c = document.createElement('div'); c.id = 'ppbDone'; c.setAttribute('role', 'status'); document.body.appendChild(c); }
  var tt = document.getElementById('baToast'); if (tt) { clearTimeout(tt._t); tt.style.opacity = '0'; }   /* 같은 말 — 카드가 대신합니다(폰에서 겹쳤습니다) */
  var go = function (id, lb, sub) { return '<button onclick="ppbDoneGo(\'' + id + '\')"><b>' + lb + '</b><small>' + sub + '</small></button>'; };
  c.innerHTML = '<div class="hh">✅ 제안서 ' + n + '개를 「바꾼 뒤 보험」 에 넣었어요' + (bad ? ' <em>· 못 읽은 ' + bad + '개는 안 넣음</em>' : '') + '</div>' +
    '<div class="tx">이제 이렇게 이어 가세요 — 누르면 그 자리로 갑니다</div><div class="gs">' +
    go('bwkNew', '① 넣은 것 보기', '상품 · 보험료 · 담보를 카드에서 고칩니다') +
    go('bwkHave', '② 지금 보험 유지 · 배서 · 해지', '누르면 결과가 바로 바뀝니다') +
    go('bsgBoard', '③ 전 · 후 한눈에', '고객에게 보여 줄 판') + '</div>' +
    '<button class="x" onclick="ppbDoneGo(null)" aria-label="닫기">✕</button>';
}
function ppbDoneGo(id) {
  var c = document.getElementById('ppbDone');
  if (!id) { if (c) c.remove(); return; }
  var e = document.getElementById(id) || document.getElementById('ppBox'); if (!e) return;
  e.scrollIntoView({ behavior: 'smooth', block: 'start' });
  e.classList.remove('ppb-flash'); void e.offsetWidth; e.classList.add('ppb-flash');
}
/* 금액 칸 되읽기 — 「= 400만원」 (만원 칸이라 4000000 을 치면 400억이 됩니다) */
function ppbVEcho(v) { var e = document.getElementById('ppbVe'); if (!e) return; var n = parseFloat(covIn(v)); e.textContent = isFinite(n) && n > 0 ? '= ' + man(n) + '원' : ''; }
/* 표를 연 채로 떠나면 읽은 것이 다 날아갑니다 — 한 번 묻습니다 */
window.addEventListener('beforeunload', function (e) {
  if (PPB && PPB.items.some(function (x) { return x.st === 'ok' && x.use; })) { e.preventDefault(); e.returnValue = ''; }
});
window.addEventListener('resize', ppbTourPlace);
document.addEventListener('scroll', ppbTourPlace, true);

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape' || !PPB || PPB.hide) return;
  if (PPB.tour != null) { ppbTour(null); return; }   /* 따라하기부터 닫습니다 */
  if (PPB.fix) ppbBack(); else ppbHide();
});
var PPB_NW = null;
window.addEventListener('resize', function () { if (!PPB || PPB.hide) return; var n = ppbNarrow(); if (n !== PPB_NW) { PPB_NW = n; ppbDraw(); } });

/* ── 옷 — 시그널플래너(흰 카드 · 보라 하나 · Pretendard) ─────────────── */
function ppbCss() {
  if (document.getElementById('ppbCss')) return;
  var s = document.createElement('style'); s.id = 'ppbCss';
  s.textContent = [
    'body.ppb-lock{overflow:hidden}',
    '.ppb-bg{position:fixed;inset:0;z-index:1500;background:rgba(25,31,40,.48);display:flex;align-items:flex-start;justify-content:center;padding:3vh 2vw;overflow:auto}',
    '.ppb{background:#fff;border-radius:20px;width:min(1180px,100%);padding:20px 22px 22px;font-family:"Pretendard Variable",Pretendard,-apple-system,sans-serif;letter-spacing:var(--ls3,-.02em);color:#191F28;box-shadow:0 20px 60px rgba(0,0,0,.18)}',
    '.ppb-hd{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;margin-bottom:12px}',
    '.ppb-hd h3{margin:0 0 6px;font-size:20px;font-weight:800}',
    '.ppb-hr{display:flex;gap:8px;align-items:center}',
    '.ppb-st{display:flex;gap:6px;flex-wrap:wrap;align-items:center}',
    '.ppb-b{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:800;border-radius:999px;padding:3px 9px;white-space:nowrap}',
    '.ppb-b.ok{background:#E8F7EE;color:#1B7A43}.ppb-b.warn{background:#FFF4E5;color:#B45309}.ppb-b.run{background:#EEF2F6;color:#4E5968}.ppb-b.done{background:#EEEAFF;color:#4B23E8}.ppb-b.bad{background:#FFECEC;color:#C92A2A}',
    '.ppb-rk{display:inline-block;font-size:12px;font-weight:800;border-radius:999px;padding:3px 9px;color:#fff;background:#5025FF;margin-right:4px}.ppb-rk.r2{background:#7B61FF}.ppb-rk.r3,.ppb-rk.r4{background:#8B95A1}',
    '.ppb-tip{font-size:13px;color:#6B7684;font-weight:600}',
    '.ppb-btn{appearance:none;border:0;border-radius:12px;padding:11px 16px;font:inherit;font-size:15px;font-weight:800;cursor:pointer;min-height:44px}',
    '.ppb-btn.pri{background:#5025FF;color:#fff}.ppb-btn.pri[disabled]{background:#C9C2F5;cursor:not-allowed}',
    '.ppb-btn.sec{background:#F2F4F6;color:#333D4B}.ppb-btn.sm{padding:7px 11px;font-size:13px;min-height:34px}',
    '.ppb-x{appearance:none;border:0;background:#F2F4F6;border-radius:12px;width:44px;height:44px;font-size:18px;cursor:pointer}',
    '.ppb-lnk{appearance:none;border:0;background:none;color:#5025FF;font:inherit;font-size:13px;font-weight:800;cursor:pointer;padding:4px 0}',
    '.ppb-tw{overflow-x:auto;border:1px solid #E5E8EB;border-radius:16px}',
    '.ppb-t{width:100%;border-collapse:collapse;font-size:14.5px;min-width:560px}.ppb-t.one{min-width:0}',
    '.ppb-t th,.ppb-t td{padding:10px 12px;border-bottom:1px solid #F2F4F6;vertical-align:top}',
    '.ppb-t th.lb{position:sticky;left:0;z-index:1;background:#FAFBFC;color:#4E5968;font-weight:700;text-align:left;width:150px;min-width:110px}',
    '.ppb-t thead th{background:#F7F5FF;text-align:left;font-weight:800}.ppb-t thead th.lb{background:#F7F5FF}',
    '.ppb-t .hd .t{font-size:15px;line-height:1.35}.ppb-t .hd .no{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#191F28;color:#fff;font-size:12px;margin-right:6px}',
    '.ppb-t .hd .f{font-size:12px;color:#6B7684;font-weight:600;margin:2px 0 6px;word-break:break-all}',
    '.ppb-t .hd .m{font-size:12.5px;color:#4E5968;font-weight:600;margin-top:6px;line-height:1.45}.ppb-t .hd .m.warn{color:#B45309}.ppb-t .hd .m.bad{color:#C92A2A}',
    '.ppb-t .hd .a{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:6px;white-space:nowrap}.ppb-t .hd.done{opacity:.6}',
    '.ppb-t thead th.hd{min-width:190px}.ppb-t.one thead th.hd{min-width:0}',
    '.ppb-use{font-size:13px;font-weight:800;display:inline-flex;gap:5px;align-items:center}.ppb-use input{width:18px;height:18px;accent-color:#5025FF}',
    '.ppb-t tr.grp th{background:#F2F4F6;color:#333D4B;font-size:13px;font-weight:800;text-align:left;padding:7px 12px}.ppb-t tr.grp.warn th{background:#FFF4E5;color:#B45309}',
    '.ppb-t td.c{text-align:right;font-weight:700;white-space:nowrap}.ppb-t td.c.no{color:#B0B8C1}.ppb-t td.c.best{color:#5025FF}.ppb-t td.c.unk{color:#8B95A1;font-weight:600}',
    '.ppb-t td.fix{padding:5px 8px}.ppb-t td.fix button{appearance:none;width:100%;border:2px solid #FFB54D;background:#FFF4E5;color:#B45309;border-radius:10px;padding:8px 10px;font:inherit;font-size:14px;font-weight:800;cursor:pointer;text-align:right}',
    '.ppb-t td.na{background:#FAFBFC}',
    '.ppb-note{font-size:13px;color:#6B7684;margin-top:10px;line-height:1.55}',
    '.ppb-ft{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:14px}.ppb-ft .ppb-btn.pri{flex:1;min-width:240px}',
    '.ppb-chips{display:flex;gap:8px;overflow-x:auto;margin:0 0 12px;padding-bottom:2px}',
    '.ppb-chip{appearance:none;flex:0 0 auto;max-width:220px;text-align:left;border:1.5px solid #E5E8EB;background:#fff;border-radius:14px;padding:9px 11px;font:inherit;cursor:pointer}',
    '.ppb-chip.on{border-color:#5025FF;box-shadow:0 0 0 3px #EEEAFF}.ppb-chip .n{display:block;font-size:11px;color:#6B7684;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ppb-chip b{display:block;font-size:14px;margin:2px 0 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ppb-fx{display:grid;grid-template-columns:1fr 1fr;gap:16px}',
    '.ppb-lab{font-size:13px;font-weight:800;color:#6B7684;margin:0 0 8px}',
    '.ppb-pdf{border:1px solid #E5E8EB;border-radius:12px;padding:14px 16px;font-size:13.5px;line-height:1.75;color:#333D4B;background:#fff;word-break:break-all}',
    '.ppb-pdf .ln.hl{background:#FFE9C2;border-radius:6px;outline:2px solid #FF9A1F;padding:0 6px;margin:2px -6px;font-weight:700;color:#191F28}',
    '.ppb-fr{background:#FAFBFC;border:1px solid #E5E8EB;border-radius:16px;padding:16px 18px}.ppb-fr .big{font-size:17px;font-weight:800;margin-bottom:10px}',
    '.ppb-sel{width:100%;border:2px solid #FF9A1F;border-radius:10px;padding:10px;font:inherit;font-size:15px;background:#fff;margin-bottom:10px}',
    '.ppb-hs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}',
    '.ppb-f{display:flex;gap:8px;align-items:center;font-size:14px;font-weight:700;margin:8px 0}.ppb-f input{border:1.5px solid #D1D6DB;border-radius:10px;padding:9px 10px;font:inherit;font-size:15px;width:120px}',
    '.ppb-hint{background:#F7F5FF;color:#3D2BB8;border-radius:12px;padding:11px 13px;font-size:13.5px;line-height:1.55;margin-top:10px}',
    '.ppb-fa{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.ppb-fa .ppb-btn.pri{flex:1;min-width:180px}',
    '#ppbPill{position:fixed;right:16px;bottom:100px;z-index:1400;display:flex;gap:6px;font-family:"Pretendard Variable",Pretendard,sans-serif}',
    '.ppb-pillb{appearance:none;border:0;border-radius:999px;background:#191F28;color:#fff;font:inherit;font-size:14px;font-weight:800;padding:12px 18px;box-shadow:0 8px 24px rgba(0,0,0,.2);cursor:pointer}',
    '.ppb-pillx{appearance:none;border:0;border-radius:50%;width:44px;height:44px;background:#fff;color:#333D4B;font-size:16px;box-shadow:0 8px 24px rgba(0,0,0,.15);cursor:pointer}',
    /* 🧭 도우미 (판 X904) */
    '.ppb-coach{background:#F7F5FF;border:1.5px solid #DCD3FF;border-radius:16px;padding:12px 14px;margin:0 0 14px}',
    '.ppb-steps{display:flex;gap:6px;list-style:none;margin:0 0 10px;padding:0;flex-wrap:wrap}',
    '.ppb-steps li{display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;color:#8B95A1;background:#fff;border-radius:999px;padding:4px 10px 4px 4px}',
    '.ppb-steps li i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#E5E8EB;color:#6B7684;font-size:11px}',
    '.ppb-steps li.dn{color:#4B23E8}.ppb-steps li.dn i{background:#5025FF;color:#fff}.ppb-steps li.on{color:#191F28;box-shadow:0 0 0 2px #5025FF inset}.ppb-steps li.on i{background:#191F28;color:#fff}',
    '.ppb-cr{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.ppb-cr .sy{flex:1;min-width:220px;font-size:15px;line-height:1.55;color:#191F28}.ppb-cr .ppb-btn{flex:0 0 auto}',
    'button.ppb-b{appearance:none;border:0;cursor:pointer;font:inherit;font-size:12px;font-weight:800}',
    '@keyframes ppbPulse{0%{box-shadow:0 0 0 0 rgba(80,37,255,.55)}70%{box-shadow:0 0 0 10px rgba(80,37,255,0)}100%{box-shadow:0 0 0 0 rgba(80,37,255,0)}}',
    '.ppb-pulse{animation:ppbPulse 1.6s ease-out infinite;border-radius:12px}',
    '.ppb-tour-on{outline:3px solid #5025FF!important;outline-offset:3px;border-radius:10px;position:relative;z-index:2}',
    '#ppbTour{position:fixed;z-index:1600;background:#191F28;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 12px 32px rgba(0,0,0,.28);font-family:"Pretendard Variable",Pretendard,sans-serif}',
    '#ppbTour .k{font-size:12px;color:#B0A3FF;font-weight:800}#ppbTour .t{font-size:16px;font-weight:800;margin:4px 0 6px;line-height:1.4}#ppbTour .d{font-size:13.5px;line-height:1.6;color:#E5E8EB}',
    '#ppbTour .a{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}#ppbTour .ppb-btn.sec{background:#333D4B;color:#fff}',
    '.ppb-sp{background:#FFF8EC;color:#7A4A06;border-radius:12px;padding:10px 12px;font-size:13.5px;line-height:1.55;margin:0 0 12px}',
    '.ppb-pmw .uw{margin:0}.ppb-pmw .uw label{font-weight:800}.ppb .wec{font-style:normal;color:#5025FF;font-weight:800;margin-left:6px}',
    '#ppbDone{position:fixed;left:50%;bottom:132px;transform:translateX(-50%);z-index:1450;width:min(560px,calc(100vw - 24px));background:#fff;border:2px solid #5025FF;border-radius:18px;padding:14px 16px 14px;box-shadow:0 14px 36px rgba(25,31,40,.22);font-family:"Pretendard Variable",Pretendard,sans-serif}',
    '#ppbDone .hh{font-size:16px;font-weight:800;padding-right:36px;line-height:1.4}#ppbDone .hh em{font-style:normal;color:#8B95A1;font-size:13px}#ppbDone .tx{font-size:13px;color:#6B7684;margin:4px 0 10px}',
    '#ppbDone .gs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#ppbDone .gs button{appearance:none;border:1.5px solid #E5E8EB;background:#F9FAFB;border-radius:12px;padding:10px;text-align:left;cursor:pointer;font:inherit}',
    '#ppbDone .gs button:first-child{border-color:#5025FF;background:#F7F5FF}#ppbDone .gs b{display:block;font-size:14px}#ppbDone .gs small{display:block;font-size:12px;color:#6B7684;margin-top:3px;line-height:1.4}',
    '#ppbDone .x{position:absolute;right:10px;top:10px;appearance:none;border:0;background:#F2F4F6;border-radius:10px;width:34px;height:34px;cursor:pointer}',
    '@keyframes ppbFlash{0%,60%{box-shadow:0 0 0 4px #5025FF}100%{box-shadow:0 0 0 0 transparent}}.ppb-flash{animation:ppbFlash 2.2s ease-out 1}',
    '@media (max-width:720px){#ppbDone{bottom:84px}#ppbDone .gs{grid-template-columns:1fr}.ppb-cr .ppb-btn{width:100%}}',
    '@media (max-width:720px){.ppb-bg{padding:0}.ppb{border-radius:0;min-height:100%;padding:14px 14px 20px}.ppb-hd h3{font-size:18px}.ppb-fx{grid-template-columns:1fr}.ppb-t th.lb{width:42%}}',
    '@media print{.ppb-bg,#ppbPill,#ppbTour,#ppbDone{display:none!important}}'
  ].join('\n');
  document.head.appendChild(s);
}
