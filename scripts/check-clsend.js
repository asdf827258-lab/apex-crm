/* 📮 보험사로 청구 보내기 (판 X899 · ＋ 판 X901 📠 바로 팩스 · ＋ 판 X903 📠 도착 확인 · ＋ 판 X907 🧾 보낸 것 ↔ 청구 기록 · ＋ 판 X908 📮 보완 서류 · ＋ 판 X910 📮 청구 챙김 · ＋ 판 X911 📋 서류 부탁 · ＋ 판 X921 📝 양식 채우기 · ＋ 판 X935 📊 월별 현황 · ＋ 판 X938 🧾 보내면 청구 이력 · 💬 접수 안내 · ＋ 판 X941 📣 알림톡 문구 · ＋ 판 X944 💰 지급 결과 안내 · ＋ 판 X947 🗂 전체 청구 한 판 · ＋ 판 X957 ⏳ 오래 멈춘 청구 · ＋ 판 X960 🧪 시험 보내기 · ＋ 판 X964 ⬇ 청구 엑셀 · X965 📞 청구 후 안부 · ＋ 판 X968 🖼 안부 그림 · ＋ 판 X970 📅 점검 약속 · ＋ 판 X973 · ＋ 판 X999 👤 청구서에 들어갈 것 📌 결과 날짜  · ＋ 판 X1003 📐 맞춰 둔 칸 자리 · ＋ 판 X1005 📋 회사별 준비 현황 · ＋ 판 X1019 📐 생명보험 양식 8곳 · ＋ 판 X1025 📐 글자표 · 네모 칸 · 5곳 더 · ＋ 판 X1033 · ＋ 판 X1037 📱 폰 팩스앱 📐 NH · 미래에셋 · 한화 · ＋ 판 X1053 📐 현대해상 · 흥국 · 롯데 · 한화손보 · ＋ 판 X1055 📠 양식에 찍힌 팩스 · ＋ 판 X1056 📠 생명 양식 팩스 · 우편 · ＋ 판 X1057 📞 가상 팩스 안내 · ＋ 판 X1059 📐 예별 · 캐롯 · ＋ 판 X1062 📠 KB 팩스 · 메트라이프 · AXA 가상 팩스 · ＋ 판 X1068 📱 돌아온 자리에서 「보냈어요」 · ＋ 판 X1091 📝 진단명 → 청구 내용 칸 · ＋ 판 X1093 🩹 질병 · 다침 · ＋ 판 X1111 📠 내 팩스 앱 시험 · ＋ 판 X1157 🩹 하나생명 재해 칸 · ＋ 판 X1163 📂 양식 한꺼번에 넣기 · ＋ 판 X1166 📋 보내기 전 점검 · ＋ 판 X1168 🔄 넣은 뒤 바뀐 값 다시 그리기 · ＋ 판 X1169 👤 빈 값 짚기 · ＋ 판 X1174 💰 팩스 한도 · ＋ 판 X1191 📱 넘긴 청구 · ＋ 판 X1194 🖤 팩스용 또렷하게 · ＋ 판 X1195 ↻ 서류 돌리기 · ＋ 판 X1196 🆕 새 청구로 · ＋ 판 X1200 📏 출처 줄바꿈 · ＋ 판 X1205 📄 표지 서류 목록 · ＋ 판 X1213 🏷 칸 이름표 · ＋ 판 X1215 ✅ 보냈어요 한 묶음 · 사장님 말씀 2026-12-14 「자 이제 내 모든 보험사에게 보험금청구 자동화 프로그램을 만들거야」
   → 「회사별 청구접수내용을 모두 파악하고, 보낼수 있도록 만들어야지」)

   지키는 것
     1. 회사 자료는 한 곳(app/claim-desk-data.js)에만 — 보내기 화면이 번호를 따로 적지 않는다 (5번)
     2. 지어내지 않는다 (1번) — 값마다 출처(src)와 믿음(공식 · 2차)이 붙어 있고, 2차는 「한 번 더 확인」 딱지
        · 팩스번호 꼴이 번호답다 · 출처는 http 주소 · 확인한 날이 있다
     3. 메뉴의 회사(LINKS 의 생명 · 손해 · 공제)가 자료에 다 있다 — 빠진 회사는 「확인 못 함」 으로라도 선다
     4. 고객센터 번호가 증권전달(INS_LIFE · INS_GEN)과 같은 회사에서 두 말을 하지 않는다 (5번 · 한 물음 두 답)
     5. 찍은 서류는 기억에만 — 이 파일이 서류를 저장하거나 서버로 보내지 않는다 · 주민번호 칸이 없다 (3번)
     6. 표지의 이름은 가림이 기본 · 실명은 한 번 더 묻는다 (3번)
     7. 지급을 말하지 않는다 — 「심사 결과에 따릅니다」 · 「받으실 수 있」 0 (2번)
     8. 청구 화면 첫 탭이 「보험사로 보내기」 · 고객 창 「🧾 청구」 에서 그 분을 들고 온다
   ⚠ 되돌림 — 아래 RV 를 하나씩 켜면 그 줄이 운다 (8번)
   node scripts/check-clsend.js  ·  CLS_RV=<번호> 로 되돌림 시험                                  */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
let bad = 0;
const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };
const RV = +(process.env.CLS_RV || 0);

let IDX = R('app/index.html');
let JS = R('app/apex-claim-send.js');
let DATA = R('app/claim-desk-data.js');
const JG = R('app/증권전달/index.html');

/* 되돌림 — 자가 정말 우는지 */
if (RV === 1) DATA = DATA.replace(/"src":\s*"https?:[^"]+"/, '"src":""');
if (RV === 2) DATA = DATA.replace(/"trust":\s*"2차"/, '"trust":"공식?"');
if (RV === 139) DATA = DATA.replace('"no": "02-2270-1577",', '"no": "02-2270-1577", "trust0": 1,').replace(/("no": "02-2270-1577"[^}]*"trust": )"2차"/, '$1"공식"');
if (RV === 140) JS = JS.replace("if (vf) return {", "if (false) return {");
if (RV === 142) DATA = DATA.replace(/("no": "0505-136-6500"[^}]*"trust": )"공식"/, '$1"2차"');
if (RV === 143) JS = JS.replace("'<div class=\"cls-acts\"><button type=\"button\" class=\"cls-btn\" onclick=\"clsLogAdd(\\'' + esc(k) + '\\',\\'fax\\')\">✅ 팩스로 보냈어요</button></div></div>'", "'</div>'");
if (RV === 144) JS = JS.replace("function memoDx(t) { return !!(", "function memoDx(t) { return false && !!(");
if (RV === 145) JS = JS.replace("if (m.r && S.kind !== 'acc') return;", "");
if (RV === 146) JS = JS.replace("appHtml() + bulkHtml() + '</div>';", "bulkHtml() + '</div>';");
if (RV === 148) JS = JS.replace("appHtml() + bulkHtml() + '</div>';", "appHtml() + '</div>';");
if (RV === 149) JS = JS.replace("var p = hash && P[hash];", "var p = P[nm];");
if (RV === 151) JS = JS.replace("    h += preHtml(k);\n", "");
if (RV === 152) JS = JS.replace("var made = mine.some(", "var made = false && mine.some(");
if (RV === 153) JS = JS.replace("var fresh = madeStale(k);", "var fresh = false;");
if (RV === 154) JS = JS.replace("'=' + (m.k === 'sign' ? '' : fValT(m.k, false, t))", "''");
if (RV === 155) JS = JS.replace("var pm = preMiss(k);", "var pm = { miss: [] };");
if (RV === 172) JS = JS.replace("'<div class=\"cls-sent\">", "'<div class=\"cls-acts\">");
if (RV === 170) JS = JS.replace('id="clsDx" placeholder="예: 손목 골절"', 'id="clsDx" placeholder=""예: 손목 골절"');
if (RV === 171) JS = JS.replace("fld(S.kind === 'acc' ? '사고일' : '치료일', '<input class=\"cls-in\" type=\"date\" id=\"clsTx\"", "('<input class=\"cls-in\" type=\"date\" id=\"clsTx\"");
if (RV === 168) JS = JS.replace("var bottom = H - 280, LAY = [[1, 52, 34], [2, 46, 30], [2, 38, 26], [3, 36, 24]]", "var bottom = H, LAY = [[1, 52, 34]]");
if (RV === 169) JS = JS.replace("if (txl) row(S.kind === 'acc' ? '사고 내용' : '치료 내용', txl);", "");
if (RV === 166) JS = JS.replace(";overflow-wrap:anywhere;word-break:break-all}", "}");
if (RV === 167) JS = JS.replace("try { t = decodeURIComponent(t); } catch (e) { }", "");
if (RV === 164) JS = JS.replace("if (S.tx && S.clmTx && S.tx !== S.clmTx) a.push(", "if (0) a.push(");
if (RV === 165) JS = JS.replace("S.clmId = ''; S.clmTx = null; S.clmDx = null; S.tx = '';", "S.clmTx = null; S.clmDx = null; S.tx = '';");
if (RV === 162) JS = JS.replace("(!f.made && wideOf(f) ?", "(false ?");
if (RV === 163) JS = JS.replace("return rotImg(im, dir < 0 ? -1 : 1);", "return rotImg(im, 1);");
if (RV === 160) JS = JS.replace("if (scan) { try { scanCanvas(cv); } catch (e) { } }", "");
if (RV === 161) JS = JS.replace("var v = Math.min(255, Math.round(g[i] * 255 / b));", "var v = g[i];");
if (RV === 158) JS = JS.replace("var h = '<div class=\"cls-box\">' + handHtml();", "var h = '<div class=\"cls-box\">';").replace("function handHtml() {\n    var h = handGet(); if (!h) return '';", "function handHtml() {\n    var h = handGet(); if (!h || 1) return '';");
if (RV === 159) JS = JS.replace("if (Date.now() - new Date(h.at).getTime() > 864e5) { handClear(); return null; }", "");
if (RV === 156) JS = JS.replace("function faxOver(m, amt) { return m.under ? amt >= m.man : amt > m.man; }", "function faxOver(m, amt) { return amt > m.man; }");
if (RV === 157) JS = JS.replace("var fm2 = faxMaxOf(k);", "var fm2 = null;");
if (RV === 150) JS = JS.replace("if (t.f.length && !t.pre) { r.hand.push(p.co); return; }", "");
if (RV === 138) DATA = DATA.replace('"no": "0507-333-9999",', '"no": "0507-333-9999", "side": 1,');
if (RV === 3) JS = JS.replace("S = { cid: '', cos: [], q: '', files: [], real: false", "S = { cid: '', cos: [], q: '', files: [], real: true");
if (RV === 4) JS = JS.replace("lsSet(LOG_KEY, L);", "lsSet(LOG_KEY, L); localStorage.setItem('apex_cls_files', JSON.stringify(S.files));");
if (RV === 5) JS = JS.replace(/보험사 심사 결과에 따릅니다/g, '보험사가 정합니다');
if (RV === 6) JS = JS.replace("var FAX_KEY", "var X_FAX={'삼성생명':'02-000-0000'};\n  var FAX_KEY");
if (RV === 7) IDX = IDX.replace("var CLM={tab:'send'", "var CLM={tab:'library'");
if (RV === 14) JS = JS.replace("'솔라피 답: ' + esc(", "(t.statusCode === '4000' ? '✅ 수신완료 · ' : '') + '솔라피 답: ' + esc(");
if (RV === 15) JS = JS.replace("L.forEach(function (x, i) { if (x.cid === cid) idx.push(i); });", "L.forEach(function (x, i) { idx.push(i); });");
if (RV === 16) JS = JS.replace("if (!look && typeof clmReady === 'function' && clmReady() === 'ok' && typeof clmOpen === 'function') clmOpen('');", "if (typeof clmOpen === 'function') clmOpen('');");
/* 👤 판 X999 — 청구서에 들어갈 것 · 바로 팩스 빈칸 · 회사마다 올릴 꼴 */
if (RV === 93) JS = JS.replace("makePdf(co, '', true).then(function (P) { return b64(P.blob); })", "makePdf(co, '').then(function (P) { return b64(P.blob); })");
if (RV === 94) JS = JS.replace("((fx && f.faxImgs) || f.imgs).forEach", "f.imgs.forEach");
if (RV === 95) JS = JS.replace("return (S.real && !fx) ? rrnFmt(pinfo().rrn) : '';", "return S.real ? rrnFmt(pinfo().rrn) : '';");
if (RV === 96) JS = JS.replace("return (S.real && !fx && a) ? a.no : '';", "return (!fx && a) ? a.no : '';");
if (RV === 97) JS = JS.replace("function mine(f, k) { return !f.co || f.co === k; }", "function mine(f, k) { return true; }");
if (RV === 98) JS = JS.replace("if (k === 'rrn') return rrnMask(pinfo().rrn);", "if (k === 'rrn') return rrnFmt(pinfo().rrn);");
if (RV === 99) JS = JS.replace("S.sign = cv.toDataURL('image/png');", "S.sign = cv.toDataURL('image/png'); lsSet('apex_cls_sign', S.sign);");
if (RV === 100) JS = JS.replace("o.rrnLocked = !r && !o.uidNo &&", "o.rrnLocked = false &&");
if (RV === 101) JS = JS.replace("o.uidNo = typeof cnsLocked === 'function' && cnsLocked(id, 'uid');", "o.uidNo = false;");
if (RV === 102) JS = JS.replace("'표지의 고객 이름은 가려져 있습니다.\\n') + faxWarn(k) +", "'표지의 고객 이름은 가려져 있습니다.\\n') +");
if (RV === 103) JS = JS.replace("S.hosp = ''; S.sign = '';", "S.hosp = '';");
if (RV === 104) JS = JS.replace("o.rrn = r.length === 13 ? r : '';", "o.rrn = r;");
if (RV === 105) JS = JS.replace("makePdf(co, no, true)", "makePdf(co, no)");
if (RV === 106) JS = JS.replace("row('생년월일', S.real ? pinfo().birth : '');", "row('생년월일', S.real ? rrnFmt(pinfo().rrn) : '');");
/* 📐 판 X1003 — 맞춰 둔 칸 자리 */
if (RV === 107) JS = JS.replace("if (keyOf(p.co) !== k) {", "if (false) {");
if (RV === 108) JS = JS.replace("var p = hash && presets()[hash], co = coByKey(k);", "var p = presetCo(k), co = coByKey(k);");
if (RV === 109) JS = JS.replace("if (m.b && !S.benSame) return;", "");
if (RV === 110) JS = JS.replace("if (t.f.length && !t.pre && !window.confirm(", "if (false && !window.confirm(");
if (RV === 111) JS = JS.replace("g.drawImage(sg, m.x * cv.width - w / 2, m.y * cv.height - h / 2, w, h)", "g.drawImage(sg, m.x * cv.width, m.y * cv.height, w, h)");
if (RV === 112) JS = JS.replace("['rrn1', '주민번호 앞자리', function (fx) { return (S.real && !fx)", "['rrn1', '주민번호 앞자리', function (fx) { return (S.real)");
if (RV === 114) JS = JS.replace("S.benSame = true;", "");
/* 📋 판 X1005 — 회사별 준비 현황 */
if (RV === 115) JS = JS.replace("fax: fx ? (fx.trust === '내가 확인' ? 'mine' : 'ok') : (sec.length ? 'check' : 'none'),", "fax: fx ? 'ok' : (sec.length ? 'check' : 'ok'),");
if (RV === 116) JS = JS.replace("form: presetCo(k) ? 'preset' :", "form: co.form ? 'preset' :");
if (RV === 117) JS = JS.replace("(r.sec.length ? ' — 후보 ' + r.sec.map(function (f) { return f.no; }).join(', ') + ' (확인 필요)' : ' — 번호 없음')", "(r.sec.length ? ' — 팩스 ' + r.sec.map(function (f) { return f.no; }).join(', ') : ' — 번호 없음')");
if (RV === 118) JS = JS.replace("var R = coList().map(rdOf).filter(rdNeedFax), out = [", "var R = coList().map(rdOf).filter(rdNeedFax).filter(function (r) { return r.g !== 'life'; }), out = [OSC.current.name, ");
if (RV === 119) JS = JS.replace("    h += rdHtml();   /* 📋 판 X1005 — 회사별 준비 현황 */\n", "");
if (RV === 120) JS = JS.replace("if (d.length === 11) return [d.slice(0, 3), d.slice(3, 7), d.slice(7)][i];", "if (d.length === 11) return [d.slice(0, 3), d.slice(3, 6), d.slice(6)][i];");
if (RV === 121) JS = JS.replace("    if (k === 'rrn2') return String(v).slice(0, 1) + '******';", "");
if (RV === 122) JS = JS.replace("return (S.real && !fx) ? pinfo().rrn.slice(6, 7) : '';", "return S.real ? pinfo().rrn.slice(6, 7) : '';");
if (RV === 123) JS = JS.replace("return m[i];\n    if (d.length === 11)", "return m[i];\n    if (d.length > 6) return [d.slice(0, 3), d.slice(3, 7), d.slice(7)][i];\n    if (d.length === 11)");
if (RV === 124) JS = JS.replace("lib.getDocument({ data: buf, cMapUrl: PDF_CMAP, cMapPacked: true, standardFontDataUrl: PDF_FONTS })", "lib.getDocument({ data: buf })");
if (RV === 125) JS = JS.replace("g.fillText(ch.charAt(ci), (m.x + ci * m.c) * cv.width", "g.fillText(ch.charAt(ci), (m.x) * cv.width");
if (RV === 126) JS = JS.replace("['tm0', '치료일 · 월(두 칸)', function () { var v = dpart(S.tx, 1); return v ? ('0' + v).slice(-2) : ''; }]", "['tm0', '치료일 · 월(두 칸)', function () { return dpart(S.tx, 1); }]");
if (RV === 127) JS = JS.replace("if (a[6]) m.c = a[6]; ", "");
if (RV === 129) JS = JS.replace("cp = fx ? copyNo(fx.no) : false;", "cp = false;");
if (RV === 130) JS = JS.replace("var co = coByKey(k), fx = co ? faxFor(co) : null,", "var co = coByKey(k), fx = co ? (faxFor(co) || (co.fax || [])[0]) : null,");
if (RV === 131) JS = JS.replace("navigator.share({ files: [f], title: b.name }).then(function () { b.shared = 1; redraw(); })", "navigator.share({ files: [f], title: b.name }).then(function () {})");
if (RV === 50) JS = JS.replace("var BD = { rows: null, busy: false, err: '', tried: false, st: 'all', real: false };", "var BD = { rows: null, busy: false, err: '', tried: false, st: 'all', real: true };");
if (RV === 17) IDX = IDX.replace("clsOpenFor('보완 서류 제출'+((p&&p.treated_at)?(' · 치료일 '+p.treated_at):''),id);", "clsOpenFor('보완 서류 제출 · '+(p&&p.diagnosis));");
if (RV === 18) IDX = IDX.replace("r.status==='supplement'&&typeof clsOpenFor==='function'", "typeof clsOpenFor==='function'");
if (RV === 20) JS = JS.replace("      if (seen[key]) continue;\n", "");
if (RV === 21) JS = JS.replace("      if (x.ok) continue;\n", "");
if (RV === 22) JS = JS.replace("pend: '', ask: [],", "pend: '', ask: ['진단서', '진료비 영수증'],");
if (RV === 23) JS = JS.replace("hi: '고객님, 보험금 청구를 도와드릴게요.'", "hi: (cur() ? cur().name : '고객') + '님, 보험금 청구를 도와드릴게요.'");
if (RV === 24) JS = JS.replace("return idbDo('readwrite', function (st) { return st.put(v, k); })", "lsSet('apex_cls_form_' + k, v); return idbDo('readwrite', function (st) { return st.put(v, k); })");
if (RV === 25) JS = JS.replace("(c && S.real) ? String(c.name || '') : ''", "c ? String(c.name || '') : ''");
if (RV === 31) JS = JS.replace("var row = { client_id: cid, status: 'intake',", "var row = { client_id: cid, name: (cur() || {}).name, status: 'intake',");
if (RV === 32) JS = JS.replace("var cid = S.cid, why = clmGate(cid);", "var cid = S.cid, why = '';");
if (RV === 33) JS = JS.replace("    if (S.clmId) {\n      var id = S.clmId;", "    if (false) {\n      var id = S.clmId;");
if (RV === 34) JS = JS.replace("hi: '고객님, 서류 챙겨 주셔서 고마워요.',", "hi: '고객님, ' + S.dx + ' 서류 챙겨 주셔서 고마워요.',");
if (RV === 35) JS = JS.replace("rows.push({ co: nm,", "rows.push({ co: nm + ' ' + ((cur() || {}).name || ''),");
if (RV === 36) JS = JS.replace("S.clmId = S.pendClm || ''; S.pendClm = '';", "S.pendClm = '';");
if (RV === 40) JS = JS.replace("    if (G.paid) {\n      R.push(['결과', G.res]);", "    if (true) {\n      R.push(['결과', G.res || '부지급']);");
if (RV === 41) JS = JS.replace("if (!resCan(row) || !resultSure(row)) return false;", "if (!resCan(row)) return false;");
if (RV === 42) JS = JS.replace("R.push(['지급액', G.amt != null ? G.amt.toLocaleString('ko-KR') + '원' : '보험사 안내문으로 확인해 주세요']);", "R.push(['지급액', (G.amt || 0).toLocaleString('ko-KR') + '원']);");
if (RV === 44) JS = JS.replace("var G = resultLines(row), t = '[' + G.title + ']\\n' + G.hi + '\\n';", "var G = resultLines(row), t = '[' + G.title + ']\\n' + G.hi + ' (' + (row.diagnosis || '') + ')\\n';");
if (RV === 45) JS = JS.replace("if (BD.busy || (BD.tried && !force)) return;", "if (BD.busy) return;");
if (RV === 46) JS = JS.replace("if (typeof clmReady === 'function' && clmReady() !== 'ok') { BD.err = 'rule'; return; }", "");
if (RV === 47) JS = JS.replace("if (r.payout_amount == null || r.payout_amount === '') unk++;\n        else sum", "sum");
if (RV === 48) JS = JS.replace("    if (real) return n;\n", "    return n;\n");
if (RV === 49) JS = JS.replace("  var BD_FIRST = ['supplement', 'reappeal', 'intake'];", "  var BD_FIRST = [];");
if (RV === 51) JS = JS.replace("if (STB.busy || o.day === today) return;", "if (STB.busy) return;");
if (RV === 52) JS = JS.replace("    if (typeof clmReady !== 'function' || clmReady() !== 'ok') return;\n    var sb = (typeof osClient === 'function') ? osClient() : null;\n    if (!sb) return;\n    STB.busy = true;", "    var sb = (typeof osClient === 'function') ? osClient() : null;\n    if (!sb) return;\n    STB.busy = true;");
if (RV === 53) JS = JS.replace("if (hide[x.id] && hide[x.id] === x.at) return;", "if (hide[x.id]) return;");
if (RV === 54) JS = JS.replace("STALE_ST = ['supplement', 'reappeal'], STALE_DAYS = 7", "STALE_ST = ['supplement', 'reappeal', 'paid'], STALE_DAYS = 7");
if (RV === 55) JS = JS.replace("select('id,client_id,status,updated_at,done:docs_json->>done_at').in('status', READ_ST)", "select('id,client_id,status,diagnosis,updated_at,done:docs_json->>done_at').in('status', READ_ST)");
if (RV === 56) JS = JS.replace("      o2.day = today; o2.err = err || '';", "      if (!err) o2.day = today; o2.err = err || '';");
if (RV === 57) JS = JS.replace("      if (rows) o2.rows = rows.map(", "      o2.rows = (rows || []).map(");
if (RV === 58) JS = JS.replace("      if (!ok) { end(null); return null; }\n      return call({ to: no, pdf: pdf, co: co.name + ' · 시험', dryRun: false });", "      return call({ to: no, pdf: pdf, co: co.name + ' · 시험', dryRun: false });");
if (RV === 59) JS = JS.replace("var no = testNo() || testSet();", "var no = (faxFor(co) || {}).no || testNo() || testSet();");
if (RV === 60) JS = JS.replace("say('시험 팩스를 보냈습니다');", "say('시험 팩스를 보냈습니다'); afterSend(k, 'fax', { via: 'app' });");
if (RV === 61) JS = JS.replace("    if (test) { g.fillStyle = '#F04452';", "    if (false) { g.fillStyle = '#F04452';");
if (RV === 62) JS = JS.replace("if (n.length < 8 || n.length > 12) { say(", "if (!n) { say(");
if (RV === 63) JS = JS.replace("      if (real) row.push(r.diagnosis || '');", "      row.push(r.diagnosis || '');");
if (RV === 64) JS = JS.replace("    if (real && !window.confirm(", "    if (false && !window.confirm(");
if (RV === 65) JS = JS.replace("((r.payout_amount == null || r.payout_amount === '') ? '모름' : String(Number(r.payout_amount) || 0))", "String(Number(r.payout_amount) || 0)");
if (RV === 68) JS = JS.replace("      if (d < CARE_DAYS || d > CARE_TILL) return;\n", "      if (d > CARE_TILL) return;\n");
if (RV === 69) JS = JS.replace("      if (open[cid] && open[cid] > t) return;", "");
if (RV === 70) JS = JS.replace("      if (!last[x.cid] || careT(last[x.cid]) < careT(x)) last[x.cid] = x;", "      last[x.cid + x.id] = x;");
if (RV === 71) JS = JS.replace("      if (hide[x.id] && hide[x.id] === x.at) return;      /* 연락함", "      /* 연락함");
if (RV === 72) JS = JS.replace("    var t = '[안부 인사]\\n고객님, 안녕하세요'", "    var t = '[안부 인사]\\n' + ((window.OSC && OSC.list[0]) || {}).name + '님, 안녕하세요'");
if (RV === 73) JS = JS.replace("      '\\n※ 추가 청구 · 가입 가능 여부와 보험료는 보험사 심사 결과에 따릅니다.';", "      '';");
if (RV === 74) JS = JS.replace("n: function () { staleWake(); return careList().length; }", "n: function () { return careList().length; }");
if (RV === 75) JS = JS.replace("window.clsCareGo = function (cid) { toClaim(cid, true); };", "window.clsCareGo = function (cid) { toClaim(cid); };");
if (RV === 76) JS = JS.replace("window.clsCareOk = function (id) { careTouch(id); careMark(id, 'chide'); };", "window.clsCareOk = function (id) { careMark(id, 'chide'); };");
if (RV === 77) JS = JS.replace("CARE_USED[id] ? '카톡' : '처리'", "'카톡'");
if (RV === 78) JS = JS.replace("cmTouchAdd(x.cid, '청구 후 안부 (청구 결과 「' + stName(x.st) + '」 · 석 달)'", "cmTouchAdd(x.cid, '청구 후 안부 · ' + x.st + ' · ' + (x.dx || '진단명')");
if (RV === 79) JS = JS.replace("    if (st === 'reduced' || st === 'denied') L.unshift('지난번 결과, 궁금한 점은 없으세요?');\n", "");
if (RV === 80) JS = JS.replace("    g.fillText('※ 추가 청구 · 가입 가능 여부와 보험료는 보험사 심사 결과에 따릅니다.', 72, y + 120);", "");
if (RV === 81) JS = JS.replace("g.fillText('고객님, 그동안', 72, 190);", "g.fillText(((window.OSC && OSC.list[0]) || {}).name + '님, 그동안', 72, 190);");
if (RV === 82) JS = JS.replace("    cmNextSave(x.cid, '보장 점검 (청구 후 안부)', due, { ok: function () { careTouch(id); careMark(id, 'chide'); } });", "    cmNextSave(x.cid, '보장 점검 (청구 후 안부)', due); careTouch(id); careMark(id, 'chide');");
if (RV === 83) JS = JS.replace("    if (!due) { say('날짜를 2026-12-23 처럼 적어 주세요'); return; }", "    if (!due) due = String(v);");
if (RV === 84) JS = JS.replace("    return (d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3]) ? m[1]", "    return true ? m[1]");
if (RV === 85) JS = JS.replace("    if (v == null) return;\n    var due = careDue(v);", "    var due = careDue(v) || careDue('2099-01-01');");
if (RV === 86) JS = JS.replace("    if (!id || fin === was) return Promise.resolve(false);", "    if (!id) return Promise.resolve(false);");
if (RV === 87) JS = JS.replace("      var dj = djOf(r.data.docs_json);\n      if (fin)", "      var dj = {};\n      if (fin)");
if (RV === 88) JS = JS.replace("      if (fin) dj.done_at = dayKey(); else delete dj.done_at;", "      if (fin) dj.done_at = dayKey();");
if (RV === 89) JS = JS.replace("      if (!last[x.cid] || careT(last[x.cid]) < careT(x)) last[x.cid] = x;\n    });\n    Object.keys(last).forEach(function (cid) {\n      var x = last[cid], t = careT(x),", "      if (!last[x.cid] || careT(last[x.cid]) < careT(x)) last[x.cid] = x;\n    });\n    Object.keys(last).forEach(function (cid) {\n      var x = last[cid], t = Date.parse(x.at),");
if (RV === 90) JS = JS.replace("(x.by === 'done' ? '결과를 적은 지 ' : '기록을 고친 지 ')", "'정리한 지 '");
if (RV === 91) IDX = IDX.replace("    try{ if(id0&&typeof clsDoneStamp==='function')clsDoneStamp(id0,row.status,old0); }catch(e4){}\n", "");
if (RV === 92) IDX = IDX.replace("if(!id0&&window.CLS_CARE&&window.CLS_CARE.isFin(row.status))row.docs_json={done_at:window.CLS_CARE.today()};", "");
if (RV === 66) JS = JS.replace("      if (/^[=+\\-@]/.test(v)) v = \"'\" + v;\n", "");
if (RV === 67) JS = JS.replace("var row = [stName(r.status), bdName(r.client_id, real),", "var row = [stName(r.status), bdName(r.client_id, true),");
if (RV === 27) JS = JS.replace("if (r.payout_amount == null) unk++; else sum +=", "sum += Number(r.payout_amount) || 0; if (false) unk++; else sum +=");
if (RV === 28) JS = JS.replace("if (x.st) b.asked++;", "if (x.st || x.via === 'app') b.asked++;");
if (RV === 29) JS = JS.replace("sb.from('claims').select('status,payout_amount,created_at')", "sb.from('claims').select('*')");
if (RV === 30) JS = JS.replace("    h += monHtml();\n", "    h += monHtml();\n    setInterval(monLoad, 60000);\n");
if (RV === 26) JS = JS.replace("['ph', '고객 연락처',", "['rrn', '주민번호', function () { return ''; }],\n    ['ph', '고객 연락처',");
if (RV === 9) JS = JS.replace("if (!ok) { end(null); return null; }", "").replace(/var ok = window\.confirm\(/, 'var ok = true || (');
if (RV === 8) DATA = DATA.replace(/"name":\s*"메리츠화재"/, '"name":"메리츠"');
/* ⚠ 판 X921 — 「image/*」 같은 글자 속 /* 를 주석 머리로 읽어 진짜 코드를 삼키던 구멍을 막습니다: 글자 · 숫자 바로 뒤의 /* 는 주석이 아닙니다 */
const JSC = JS.replace(/(^|[^\w])\/\*[\s\S]*?\*\//g, '$1');   /* 주석 말고 화면에 서는 글에서 */

console.log('\n① 자료는 한 곳');
const sb = { window: {} };
vm.runInNewContext(DATA, sb);
const D = sb.window.CLAIM_DESK;
is(!!D && Array.isArray(D.list) && D.list.length > 0, '  window.CLAIM_DESK.list 를 읽는다 (' + (D && D.list && D.list.length) + '곳)');
is(/^\d{4}-\d{2}-\d{2}$/.test(D && D.checked || ''), '  확인한 날 = ' + (D && D.checked));
is(!/X_FAX/.test(JS) && !/\b0\d{1,3}-\d{3,4}-\d{4}\b/.test(JS), '  보내기 화면에 손으로 적은 번호가 없다 — 번호는 자료에서만');
is((IDX.match(/<script src="claim-desk-data\.js\?v=\w+"><\/script>/g) || []).length === 1 &&
   (IDX.match(/<script src="apex-claim-send\.js\?v=\w+"><\/script>/g) || []).length === 1, '  index.html 에 script 두 줄 — 한 번씩');
is(IDX.indexOf('claim-desk-data.js') < IDX.indexOf('apex-claim-send.js'), '  자료가 화면보다 먼저 읽힌다');

console.log('\n② 지어내지 않는다 — 값마다 출처 · 믿음');
const TR = ['공식', '2차'];
let nVal = 0, noSrc = [], badTrust = [], badFax = [], badUrl = [];
const one = (co, k, x) => {
  if (!x) return; nVal++;
  if (!x.src || !/^https?:\/\//.test(x.src)) noSrc.push(co.name + '.' + k);
  if (TR.indexOf(x.trust) < 0) badTrust.push(co.name + '.' + k + '=' + x.trust);
};
(D.list.concat(D.silson24 ? [D.silson24] : [])).forEach(co => {
  (co.fax || []).forEach(f => { one(co, 'fax', f); if (!/^(0\d{1,3}|1\d{3}|050\d?)-?\d{3,4}-?\d{4}$|^1\d{3}-\d{4}$/.test(String(f.no).trim())) badFax.push(co.name + ' ' + f.no); });
  (co.email || []).forEach(e => one(co, 'email', e));
  ['app', 'web', 'kakao', 'post', 'form', 'call', 'vfax'].forEach(k => one(co, k, co[k]));
  ['web', 'form'].forEach(k => { if (co[k] && !/^https?:\/\//.test(co[k].url || '')) badUrl.push(co.name + '.' + k); });
  (co.notes || []).forEach(n => one(co, 'note', n));
});
is(nVal > 0 && !noSrc.length, '  값 ' + nVal + '개 모두 출처(http 주소)가 있다' + (noSrc.length ? ' — 없음: ' + noSrc.slice(0, 5).join(', ') : ''));
is(!badTrust.length, '  믿음은 「공식」 · 「2차」 둘뿐' + (badTrust.length ? ' — ' + badTrust.slice(0, 5).join(', ') : ''));
is(!badFax.length, '  팩스번호가 번호 꼴이다' + (badFax.length ? ' — ' + badFax.join(', ') : ''));
is(!badUrl.length, '  홈페이지 · 양식 주소가 http 주소' + (badUrl.length ? ' — ' + badUrl.join(', ') : ''));
is(/trust === '공식'/.test(JS) && /한 번 더 확인/.test(JS), '  2차 출처에는 「한 번 더 확인」 딱지가 붙는다');
is(/팩스번호를 확인하지 못했습니다/.test(JS) && /청구서 양식 주소를 확인하지 못했습니다/.test(JS), '  없는 값은 「확인하지 못했습니다」 로 선다 — 비워 두지도, 지어 넣지도 않는다');
is(/myFax\(k\)/.test(JS) && /apex_cls_fax_v1/.test(JS), '  사장님이 확인한 팩스번호로 고칠 수 있다(그것이 먼저 선다)');

console.log('\n③ 메뉴의 회사가 다 있나');
const key = n => String(n || '').replace(/\([^)]*\)/g, '').replace(/주식회사|\(주\)|㈜|\s+/g, '').trim();
const L0 = IDX.slice(IDX.indexOf('var LINKS=['), IDX.indexOf('\n];', IDX.indexOf('var LINKS=[')));
const menu = new Set();
L0.replace(/\{tab:'ref_jeonsan',fk:'(life|nl|coop|lifeH|nlH)'[\s\S]*?links:\[([\s\S]*?)\]\}/g, (m, fk, body) => {
  body.replace(/\{t:'([^']+)'/g, (x, t) => { menu.add(key(t)); });
});
const have = new Set(); D.list.forEach(co => { have.add(key(co.name)); (co.aka || []).forEach(a => have.add(key(a))); });
const miss = [...menu].filter(k => !have.has(k));
is(menu.size >= 30 && !miss.length, '  메뉴 회사 ' + menu.size + '곳이 자료에 다 있다' + (miss.length ? ' — 빠짐: ' + miss.join(', ') : ''));
const dup = D.list.map(c => key(c.name)).filter((k, i, a) => a.indexOf(k) !== i);
is(!dup.length, '  자료에 같은 회사가 두 번 없다' + (dup.length ? ' — ' + dup.join(', ') : ''));

console.log('\n④ 고객센터 번호 — 증권전달과 두 말 안 하나');
const jgSrc = JG.slice(JG.indexOf('const INS_LIFE=['), JG.indexOf('];', JG.indexOf('const INS_GEN=[')) + 2);
const jsb = {}; vm.runInNewContext(jgSrc.replace(/const /g, 'var '), jsb);
const jg = {}; (jsb.INS_LIFE || []).concat(jsb.INS_GEN || []).forEach(r => { jg[key(r[0])] = r[1]; (r[2] || []).forEach(a => { jg[key(a)] = r[1]; }); });
const digits = s => (String(s || '').match(/[0-9][0-9-]{6,}/) || [''])[0].replace(/[^0-9]/g, '');   /* 첫 번호만 — 「1588-9600 / 080-…」 처럼 여럿 적힌 칸 */
const two = [];
D.list.forEach(co => {
  if (!co.call) return;
  const j = jg[key(co.name)] || (co.aka || []).map(a => jg[key(a)]).find(Boolean);
  if (j && digits(j) !== digits(co.call.no)) two.push(co.name + ' 청구표 ' + co.call.no + ' ↔ 증권전달 ' + j);
});
is(Object.keys(jg).length > 20, '  증권전달 번호표를 읽었다 (' + Object.keys(jg).length + ')');
is(!two.length, '  같은 회사 고객센터 번호가 같다' + (two.length ? ' — ' + two.join(' · ') : ''));

console.log('\n⑤ 서류 · 주민번호 (3번)');
is(!/localStorage\.setItem\([^)]*files|S\.files\)/.test(JS.replace(/S\.files\.map\(function \(f\) \{ return f\.label; \}\)/g, '')), '  찍은 서류를 저장하지 않는다');
/* ⚠ 판 X901 — 예외 하나: 「📠 바로 팩스 보내기」 를 누를 때만 /api/claim-fax 를 지납니다(사장님 「그 다음것해」) */
const fetches = (JSC.match(/fetch\(/g) || []).length;
is(fetches === 1 && /return fetch\(FAX_API,/.test(JSC) && /var FAX_API = '\/api\/claim-fax';/.test(JS), '  서버를 부르는 곳은 「바로 팩스」 한 곳뿐 (/api/claim-fax) — 받은 수 ' + fetches);
/* ⚠ 판 X935 — 예외 하나 더: 「🧾 이 달 청구 기록 불러오기」 를 누를 때만 claims 를 한 번 읽습니다(monLoad 안 · 읽기만)
   ⚠ 판 X938 — 예외 하나 더: 보낸 뒤 그 분 청구 이력(claims)에 남깁니다(claimRec 안 · 보낼 때만) */
const fnOf = (n) => (JSC.match(new RegExp('function ' + n + '\\([^)]*\\) \\{[\\s\\S]*?\\n  \\}\\n')) || [''])[0];
const ML0 = fnOf('monLoad'), CR0 = fnOf('claimRec'), BL0 = fnOf('bdLoad'), SW0 = fnOf('staleWake'), DS0 = fnOf('doneStamp');
const JSX = JSC.replace(ML0, '').replace(CR0, '').replace(BL0, '').replace(SW0, '').replace(DS0, '');
/* ⚠ 판 X973 — 예외 하나 더: 「고쳐 적기」 로 끝난 상태가 될 때 결과 날짜를 찍습니다 (doneStamp 안 · claims 의 docs_json 하나만 · 지우기 0) */
is(DS0 && !/\.from\((?!'claims'\))/.test(DS0) && !/\.(insert|upsert|delete)\(/.test(DS0) && /update\(\{ docs_json: dj \}\)/.test(DS0) && /fin === was\) return/.test(DS0), '  결과 날짜는 claims 의 docs_json 하나만 고친다 · 진행 중 ↔ 끝남이 바뀔 때만');
/* ⚠ 판 X957 — 예외 하나 더: 오래 멈춘 청구를 하루 한 번 읽습니다 (staleWake 안 · 읽기만 · 날짜 도장) */
is(SW0 && !/\.from\((?!'claims'\))/.test(SW0) && !/\.(insert|update|upsert|delete)\(/.test(SW0) && /o\.day === today/.test(SW0) && /clmReady\(\) !== 'ok'/.test(SW0) && /document\.hidden/.test(SW0), '  오래 멈춘 청구는 claims 읽기만 · 하루 한 번 · 화면이 뒤에 있거나 서버 규칙이 옛 것이면 안 읽는다');
/* ⚠ 판 X947 — 예외 하나 더: 「🗂 전체 청구」 탭을 처음 열 때 한 번 · 다시 읽기는 누를 때만 (bdLoad 안 · 읽기만) */
is(BL0 && !/\.from\((?!'claims'\))/.test(BL0) && !/\.(insert|update|upsert|delete)\(/.test(BL0) && /BD\.tried && !force/.test(BL0) && /clmReady\(\) !== 'ok'/.test(BL0), '  전체 청구는 claims 읽기만 · 한 번만 · 서버 규칙이 옛 것이면 안 읽는다');
is(ML0 && CR0 && !/\.from\((?!'claims'\))/.test(ML0 + CR0) && !/\.(insert|update|upsert|delete)\(/.test(ML0) && !/\.(upsert|delete)\(/.test(CR0),
   '  서버 표는 claims 하나 — 월별 현황은 읽기만 · 청구 이력은 넣기 · 잇기만(지우기 0)');
is(!/XMLHttpRequest|osClient\(\)\.|\.from\(|setInterval/.test(JSX.replace(/osClient\(\)\)/g, '')), '  그 밖의 서버 길 · 되풀이 부름 0 (7번)');
const FX = (JSC.match(/function fax\(k\) \{[\s\S]*?\n  \}\n/) || [''])[0];
is(/window\.confirm\(/.test(FX) && FX.indexOf('window.confirm(') < FX.indexOf('dryRun: false'), '  ★★ 보내기 전에 한 번 더 묻는다 — 미리보기(dryRun) → 확인 → 보냄');
is(FX.indexOf("call({ to: fx.no, pdf: pdf, co: co.name })") >= 0, '  첫 부름은 미리보기다 (dryRun 을 안 적으면 서버가 미리보기로 받는다)');
is(/pre\.off/.test(FX) && /아직 안 켜졌습니다/.test(FX), '  안 켜졌으면 「아직 안 켜졌습니다」 와 필요한 것을 말한다 — 보낸 척 안 한다 (1번)');
/* 👤 판 X999 — 주민번호를 「받는」 칸은 여전히 없습니다. 이제는 고객 창에 담아 둔 것을 <b>불러와</b> 양식에만 적습니다 */
is(!/<input[^>]*(rrn|주민)/i.test(JS) && !/apex_cli_rrn_|vltOf\(|VLT\./.test(JS) && /cmRrnOf\(id\)/.test(fnOf('pinfo')), '  주민번호를 받는 칸이 없다 · 꺼내는 곳은 cmRrnOf 하나 (금고 · 5번)');
is(!/rrnFmt|rrnMask|pinfo\(\)\.rrn/.test(fnOf('cover')), '  표지에는 주민번호를 안 적는다 (생년월일만 · 실명 스위치를 켰을 때)');
is(/주민등록번호는 표지에 안 적습니다/.test(JS), '  화면이 「주민등록번호는 표지에 안 적습니다」 라고 말한다');
is(!/name|diagnosis|kcd/.test((JS.match(/L\.push\(\{[^}]*\}/) || [''])[0].replace(/name:/g, 'X')), '  보낸 기록에 이름 · 병명이 없다');

console.log('\n⑤-2 서버 함수 claim-fax — 지나가기만 한다');
let FN = R('netlify/functions/claim-fax.js');
if (RV === 10) FN = FN.replace('const dryRun = b.dryRun !== false;', 'const dryRun = b.dryRun === true;');
if (RV === 12) FN = FN.replace(', showMessageList: true }', ' }');
if (RV === 13) FN = FN.replace('if (!ID.test(mid) && !ID.test(gid)) return bad(400, "접수 번호가 없습니다.");', '');
if (RV === 11) FN = FN.replace('if (!(role === "admin" || role === "owner" || allow.indexOf(me.id) >= 0))', 'if (false)');
const FNC = FN.replace(/\/\*[\s\S]*?\*\//g, '');
is(!/console\.(log|error|warn)/.test(FNC), '  본문을 찍지 않는다 (console 0)');
is(!/\/rest\/v1\/(?!profiles)/.test(FNC) && !/writeFile|createWriteStream/.test(FNC), '  서류를 남기지 않는다 — 표에 안 쓰고 파일로 안 남긴다 (profiles 로 사람만 확인)');
is(!/rrn|주민/i.test(FNC), '  주민번호 칸이 없다');
is(/const dryRun = b\.dryRun !== false;/.test(FNC), '  미리보기가 기본 — 보내려면 dryRun:false 를 적어야 한다');
is((R('_redirects').match(/^\/api\/claim-fax\s+\/\.netlify\/functions\/claim-fax\s+200$/m) || []).length === 1, '  /api/claim-fax 주소가 한 줄');
/* 가짜 서버로 실제로 돌려 봅니다 — 진짜 솔라피 · Supabase 로는 한 번도 안 나갑니다 */
async function fnRun() {
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', 'process', 'Buffer', 'fetch', FN)(mod, mod.exports, require, fakeProc, Buffer, (u, o) => fakeFetch(u, o));
  return mod.exports.handler;
}
let calls = [], bodies = [], role = 'owner';
const fakeProc = { env: {} };
function fakeFetch(u, o) {
  calls.push(u); bodies.push((o && o.body) || '');
  const J = (x) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(x) });
  if (u.includes('/auth/v1/user')) return J({ id: 'u1' });
  if (u.includes('/rest/v1/profiles')) return J([{ role }]);
  if (u.includes('/storage/v1/files')) return J({ fileId: 'F1' });
  if (u.includes('/messages/v4/list?messageId=M4V20261214A1B2C3')) return J({ limit: 1, messageList: { M4V20261214A1B2C3: { messageId: 'M4V20261214A1B2C3', type: 'FAX', status: 'COMPLETE', statusCode: '4000', reason: '솔라피 문구' } } });
  if (u.includes('/messages/v4/list?groupId=G4V20261214D4E5F6')) return J({ limit: 1, messageList: { M9: { messageId: 'M9', type: 'FAX', status: 'PENDING', statusCode: '2000', reason: '' } } });
  if (u.includes('send-many')) return J({ groupInfo: { _id: 'G4V20261214D4E5F6' }, messageList: [{ messageId: 'M4V20261214A1B2C3' }], failedMessageList: [] });
  return Promise.reject(new Error('모르는 곳 ' + u));
}
const PDF = Buffer.from('%PDF-1.4\n1 0 obj<</Type /Page>>endobj\n' + 'x'.repeat(200)).toString('base64');
const ev = (b, t) => ({ httpMethod: 'POST', headers: t ? { authorization: 'Bearer t' } : {}, body: JSON.stringify(b) });
const fnDone = (async () => {
  const H = await fnRun();
  let r = await H(ev({ to: '0269441200', pdf: PDF }, true)); let j = JSON.parse(r.body);
  is(r.statusCode === 503 && j.off === true && j.need.length === 4 && calls.length === 0, '  키가 없으면 아무 데도 안 부르고 「안 켜짐」 + 필요한 것 넷');
  Object.assign(fakeProc.env, { SOLAPI_API_KEY: 'k', SOLAPI_API_SECRET: 's', FAX_SENDER: '0212345678', SUPABASE_SERVICE_ROLE_KEY: 'x' });
  r = await H(ev({ to: '0269441200', pdf: PDF })); is(r.statusCode === 401, '  로그인 없으면 401');
  role = 'member'; r = await H(ev({ to: '0269441200', pdf: PDF }, true)); is(r.statusCode === 403, '  관리자 · 대표가 아니면 403');
  role = 'owner'; calls = []; r = await H(ev({ to: '0269441200', pdf: PDF }, true)); j = JSON.parse(r.body);
  is(r.statusCode === 200 && j.dryRun === true && !calls.some(u => u.includes('solapi')), '  미리보기는 솔라피를 안 부른다');
  r = await H(ev({ to: '12', pdf: PDF }, true)); is(r.statusCode === 400, '  번호가 이상하면 400');
  r = await H(ev({ to: '0269441200', pdf: Buffer.from('hello').toString('base64') }, true)); is(r.statusCode === 400, '  PDF 가 아니면 400');
  calls = []; bodies = []; r = await H(ev({ to: '0269441200', pdf: PDF, dryRun: false }, true)); j = JSON.parse(r.body);
  is(r.statusCode === 200 && j.sent === true && calls.some(u => u.includes('/storage/v1/files')) && calls.some(u => u.includes('send-many')), '  보내면 파일을 올리고 FAX 로 보낸다');
  const sb = JSON.parse(bodies[calls.findIndex(u => u.includes('send-many'))] || '{}');
  is(sb.showMessageList === true && j.messageId === 'M4V20261214A1B2C3', '  ★ 판 X903 — 접수 번호가 돌아온다 (showMessageList:true · 없으면 도착 확인을 못 한다)');
  console.log('\n⑤-3 📠 도착 확인 (판 X903) — 누를 때 한 번 · 솔라피 말 그대로');
  r = await H(ev({ ask: 'status', messageId: 'M4V20261214A1B2C3' }, true)); j = JSON.parse(r.body);
  is(r.statusCode === 200 && j.status === 'COMPLETE' && j.statusCode === '4000' && j.reason === '솔라피 문구', '  솔라피가 돌려준 status · 코드 · 이유를 그대로 넘긴다');
  r = await H(ev({ ask: 'status', groupId: 'G4V20261214D4E5F6' }, true)); j = JSON.parse(r.body);
  is(r.statusCode === 200 && j.status === 'PENDING', '  접수 번호가 없던 옛 건은 묶음 번호(groupId)로 묻는다');
  calls = []; r = await H(ev({ ask: 'status', messageId: '../x' }, true));
  is(r.statusCode === 400 && !calls.some(u => u.includes('solapi')), '  이상한 번호는 솔라피에 안 묻는다 (400)');
  role = 'member'; r = await H(ev({ ask: 'status', messageId: 'M4V20261214A1B2C3' }, true)); role = 'owner';
  is(r.statusCode === 403, '  도착 확인도 관리자 · 대표만 (403)');
})();

const ST = (JSC.match(/function stHtml\(x, i\) \{[\s\S]*?\n  \}\n/) || [''])[0];
is(/솔라피가 돌려준 말 그대로/.test(ST) && !/'4000'|'3000'|'2000'|수신완료|도착했습니다/.test(JSC), '  화면은 솔라피 말을 그대로 적는다 — 코드 뜻을 지어 풀지 않는다 (1번)');
is(/onclick="clsFaxCheck\(/.test(JSC) && !/setTimeout\([^)]*faxCheck|setInterval/.test(JSC), '  누를 때만 묻는다 — 저절로 되풀이해 묻지 않는다 (7번)');

console.log('\n⑤-4 🧾 보낸 것 ↔ 청구 기록 (판 X907)');
const SH = (JSC.match(/function sentHtml\(cid\) \{[\s\S]*?\n  \}\n/) || [''])[0];
is(/lsGet\(LOG_KEY/.test(SH) && !/lsSet|fetch|call\(/.test(SH), '  고객 창의 「이 분께 보낸 것」 은 보낸 기록 한 곳을 읽기만 한다 — 다시 적지 않고 서버도 안 부른다 (5번 · 7번)');
is(/x\.cid === cid/.test(SH), '  그 분 것만 — 다른 고객의 보낸 기록이 섞이지 않는다');
is(/h\+=clsSentHtml\(c\.id\)/.test(IDX.slice(IDX.indexOf('function clmHtml('), IDX.indexOf('function clmHtml(') + 4000)), '  고객 창 「🧾 청구」 가 그것을 부른다');
const TC = (JSC.match(/function toClaim\(cid(?:, look)?\) \{[\s\S]*?\n  \}\n/) || [''])[0];
is(/clmReady\(\) === 'ok'/.test(TC) && /clmOpen\(''\)/.test(TC) && !/sb\.from|insert\(/.test(TC), '  「🧾 청구 기록에 적기」 는 칸을 열기만 — 서버 규칙이 섰을 때만 열고, 저절로 적지 않는다 (사람이 누른다)');

console.log('\n⑤-5 📮 보완 서류 보내기 (판 X908)');
const SUPP = (IDX.match(/function clmSupp\(id\)\{[\s\S]*?\n\}/) || [''])[0];
is(/clsOpenFor\('보완 서류 제출'/.test(SUPP) && !/diagnosis|kcd_code|treatment|surgery/.test(SUPP), '  표지에는 치료받은 날만 — 진단명 · 코드 · 치료를 보험사로 나가는 종이에 저절로 옮기지 않는다 (3번)');
is(/r\.status==='supplement'&&typeof clsOpenFor==='function'/.test(IDX), '  단추는 「보완 필요」 줄에만 선다');
is(/S\.memo = S\.pend \|\| ''; S\.pend = '';/.test(JSC), '  보내기 화면은 그 한 줄을 받아 한 번만 쓴다 (다음 고객에게 안 남는다)');

console.log('\n⑤-6 📮 청구 챙김 알림 (판 X910)');
let HV = R('app/home-v2.js');
if (RV === 19) HV = HV.replace("var cd = T(function () { return g.CLS_DUE ? g.CLS_DUE.n() : 0; }, 0);", "var cd = T(function () { return JSON.parse(g.localStorage.getItem('apex_cls_log_v1') || '[]').length; }, 0);");
is(/g\.CLS_DUE \? g\.CLS_DUE\.n\(\)/.test(HV) && /g\.CLS_DUE \? g\.CLS_DUE\.html\(\)/.test(HV) && !/apex_cls_log_v1/.test(HV), '  홈 카드의 수와 시트의 줄이 같은 자(CLS_DUE)를 부른다 — 홈이 보낸 기록을 따로 세지 않는다 (5번)');
const DU = (JSC.match(/function dueList\(\) \{[\s\S]*?\n  \}\n/) || [''])[0];
is(!/fetch|call\(|osClient/.test(DU + (JSC.match(/function dueHtml\(\) \{[\s\S]*?\n  \}\n/) || [''])[0]), '  서버를 안 부른다 — 보낸 기록 한 곳만 읽는다 (7번)');
is(/이 앱이 정한 알림 날짜/.test(JSC) && /보험사 처리 기한이 아닙니다/.test(JSC), '  며칠은 「이 앱이 정한 알림 날짜 — 보험사 처리 기한이 아님」 이라고 밝힌다 (1번 · 2번)');
is((JSC.match(/\bDUE_DAYS = \d+/g) || []).length === 1, '  알림 날짜는 한 곳(DUE_DAYS)에만');
/* 실제로 돌려 봅니다 — 가짜 기록 넷 */
(function () {
  const vm = require('vm'), store = {};
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } } };
  ctx.window = ctx; vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); return; }
  const D = n => new Date(Date.now() - n * 864e5).toISOString();
  store.apex_cls_log_v1 = JSON.stringify([
    { at: D(9), cid: 'a', co: '라이나생명', ch: 'fax' },
    { at: D(9), cid: 'a', co: 'DB생명', ch: 'fax' }, { at: D(2), cid: 'a', co: 'DB생명', ch: 'email' },
    { at: D(9), cid: 'b', co: 'AIA생명', ch: 'fax', ok: D(1) },
    { at: D(9), cid: 'c', co: 'AIA생명', ch: 'fax', later: new Date(Date.now() + 864e5).toISOString() },
    { at: D(9), co: 'AIA생명', ch: 'fax' }]);
  const L = ctx.CLS_DUE.list().map(x => x.cid + ':' + x.co);
  is(L.length === 1 && L[0] === 'a:라이나생명', '  ★ 셈이 맞다 — 오래된 것만 · 같은 회사로 다시 보냈으면 마지막 것 · 확인함 · 미룸 · 고객 없는 줄은 빼고 → ' + JSON.stringify(L));
})();

console.log('\n⑤-7 📋 고객에게 서류 부탁하기 (판 X911)');
const AL = (JSC.match(/function askLines\(\) \{[\s\S]*?\n  \}\n/) || [''])[0];
const AC = (JSC.match(/function askCanvas\(\) \{[\s\S]*?\n  \}\n/) || [''])[0];
is(/ask: \[\],/.test(JSC) && /S\.ask = \[\];/.test(JSC), '  앱이 서류를 미리 고르지 않는다 — 빈 채로 시작 · 다른 고객으로 가면 비운다 (1번)');
is(!/curName|cur\(\)|\.name\b(?!\))/.test(AL.replace(/OS\.profile\.name/g, '')) && /고객님/.test(AL), '  그림 · 글에 고객 이름을 안 넣는다 — 「고객님」 (밖으로 나가는 것 · 3번)');
is(/달라질 수 있어요/.test(AC) && /심사 결과에 따릅니다/.test(AC) && /달라질 수 있어요/.test(AL), '  그림과 글 둘 다 「회사 · 청구마다 다를 수 있음」 · 「지급은 심사 결과」 를 적는다 (1번 · 2번)');
is(!/fetch|call\(|lsSet/.test(AL + AC + (JSC.match(/function askImg\(\) \{[\s\S]*?\n  \}\n/) || [''])[0]), '  서버 0 · 저장 0');
is((JSC.match(/var DOC_WHERE = \[/g) || []).length === 1, '  서류가 어디서 나오나는 표 하나(DOC_WHERE)');

console.log('\n⑤-8 📝 회사 청구서 양식 채우기 (판 X921)');
const FL = (JSC.match(/function formLoad\(k, inp\) \{[\s\S]*?\n  \}\n/) || [''])[0];
const FF = (JSC.match(/var FORM_F = \[[\s\S]*?\n  \];/) || [''])[0];
const FT = (JSC.match(/function formTap\(ev, k\) \{[\s\S]*?\n  \}\n/) || [''])[0];
is(/idbDo\('readwrite', function \(st\) \{ return st\.put\(v, k\); \}\)/.test(FL) && !/lsSet|localStorage|fetch|call\(/.test(FL), '  회사 양식은 이 기기 서랍(IndexedDB)에만 — 서버 · localStorage(기기 나눔)로 안 간다 (9번)');
is(/\{ k: S\.fsel, x: [^,]+, y: [^,]+, pg: S\.fpg \|\| 0 \}/.test(FT), '  남기는 것은 칸 자리(k · x · y · 쪽)뿐');
/* 👤 판 X999 — 칸이 늘었습니다. 대신 「바로 팩스」 에서 빈칸이 되는 칸이 표(FX_BLANK)와 맞는지 봅니다 */
{
  const ent = FF.split('\n    [').slice(1).map(x => [(x.match(/^'([a-z0-9]+)'/) || [])[1], x]);
  const fxK = ent.filter(e => /!fx/.test(e[1])).map(e => e[0]).sort().join(',');
  const bl = ((JSC.match(/var FX_BLANK = \[([^\]]*)\]/) || [])[1] || '').replace(/[' ]/g, '').split(',').sort().join(',');
  is(fxK === bl && /rrn/.test(bl) && /acct/.test(bl), '  바로 팩스에서 빈칸인 칸 = FX_BLANK 표 (' + bl + ') — 주민번호 · 계좌가 들어 있다 (사장님 결정 「팩스는 빈칸으로」)');
  const pii = ent.filter(e => /^(nm|rrn|rrn1|rrn2|rrng|birth|addr|email|bank|acct|holder)$/.test(e[0]));
  is(pii.length === 11 && pii.every(e => /S\.real/.test(e[1])), '  사람을 알아보는 칸 열(주민번호 앞 · 뒷자리 포함)은 모두 「실명 · 인적사항 넣기」 를 켰을 때만');
}
is(/\(c && S\.real\) \? String\(c\.name/.test(FF), '  이름은 「실명 넣기」 를 켰을 때만');
is((JSC.match(/var FORM_F = \[/g) || []).length === 1 && !/apex_cls_forms/.test(R('app/apex-kv-sync.js')), '  칸 표는 하나 · 양식 서랍은 기기 나눔(apex-kv-sync)이 안 건드린다');

console.log('\n⑤-9 📊 월별 청구 현황 (판 X935)');
(function () {
  const vm = require('vm'), store = {};
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } } };
  ctx.window = ctx; vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); return; }
  const M = ctx.CLS_MON;
  if (!M) { is(false, '  CLS_MON 이 없습니다'); return; }
  const at = (y, m, d) => new Date(y, m - 1, d, 10).toISOString();
  store.apex_cls_log_v1 = JSON.stringify([
    { at: at(2026, 12, 1), cid: 'a', co: '메리츠화재', ch: 'fax', via: 'app', st: { statusCode: '4000' }, ok: at(2026, 12, 9) },
    { at: at(2026, 12, 5), cid: 'b', co: '메리츠화재', ch: 'email' },
    { at: at(2026, 12, 7), cid: 'c', co: '삼성화재', ch: 'fax', via: 'app' },
    { at: at(2026, 11, 30), cid: 'c', co: '삼성화재', ch: 'fax' }]);
  const A = M.sent('2026-12');
  const mz = A.rows.filter(r => r.co === '메리츠화재')[0] || {}, ss = A.rows.filter(r => r.co === '삼성화재')[0] || {};
  is(A.n === 3 && A.rows.length === 2 && mz.n === 2 && ss.n === 1, '  그 달 것만 센다 — 12월 3건 · 2곳 (11월 줄은 빠짐) → ' + A.n + '건');
  is(mz.asked === 1 && ss.asked === 0, '  「도착 물어봄」 은 솔라피에 물어본 것만 — 앱에서 보냈다고 닿았다고 세지 않는다 (1번)');
  is(mz.ok === 1 && ss.ok === 0, '  「결과 확인」 은 확인함을 누른 것만');
  is(M.ymMove('2026-12', 1) === '2027-01' && M.ymMove('2026-01', -1) === '2025-12', '  달 넘기기가 해를 넘는다');
  /* 서버 셈 — 금액 모름은 합에 안 넣고 따로 센다 */
  const S = ctx.CLS_T.S; S.mon['2026-12'] = { rows: [{ status: 'paid', payout_amount: 800000 }, { status: 'reduced', payout_amount: 300000 }, { status: 'paid', payout_amount: null }, { status: 'supplement' }, { status: 'denied', payout_amount: 0 }] };
  const V = M.server('2026-12');
  is(V && V.n === 5 && V.paidN === 3 && V.sum === 1100000 && V.unk === 1 && V.cnt.supplement === 1, '  지급 · 감액 합은 금액을 적은 것만(1,100,000원) · 금액 모름 1건 따로 · 부지급은 지급에 안 셈 (1번 · null ≠ 0) → ' + JSON.stringify(V));
})();
const MH = (JSC.match(/function monHtml\(\) \{[\s\S]*?\n  \}\n/) || [''])[0];
const ML = (JSC.match(/function monLoad\(force\) \{[\s\S]*?\n  \}\n/) || [''])[0];
const MC = (JSC.match(/function monCanvas\(\) \{[\s\S]*?\n  \}\n/) || [''])[0];
is(/onclick="clsMonLoad\(\)"/.test(MH) && !/monLoad\(|osClient|fetch/.test(MH) && !/setInterval|setTimeout\(monLoad/.test(JSC), '  서버 청구 기록은 누를 때만 · 되풀이 부름 없음 (7번)');
is(/select\('status,payout_amount,created_at'\)/.test(ML) && /gte\('created_at'/.test(ML) && /lt\('created_at'/.test(ML), '  그 달 것만 · 세는 데 쓰는 칸 셋만 받는다 (병명 · 고객 번호 안 받음 · 3번 · 7번)');
is(/회사 칸이 없어 <b>회사별로 나누지 않았습니다/.test(MH), '  서버 청구는 회사별로 나눈 척하지 않는다고 밝힌다 (1번)');
is(!/name|curName|cid/.test(MH.replace(/cls-mon-|\.co\b/g, '')) && !/name|curName|cid/.test(MC.replace(/\.co\b/g, '')), '  한 장 · 화면 어디에도 고객 이름이 없다 (3번)');
is(/닿았다는 뜻 아님/.test(MC) && /닿았다고 세지 않습니다/.test(MH), '  「도착 물어봄」 이 닿았다는 뜻이 아니라고 화면 · 한 장 둘 다 밝힌다');

console.log('\n⑤-10 🧾 보내면 청구 이력에 · 💬 접수 안내 (판 X938)');
const X973 = [];
const X1025 = [];   /* 판 X973 — 결과 날짜 찍기는 서버를 기다리므로 끝에서 함께 기다립니다 */
const X1037 = [];   /* 판 X1037 — 공유가 끝난 뒤를 끝에서 함께 기다립니다 */
const X938 = (async function () {
  const vm = require('vm'), store = {}, calls = [];
  let gate = 'ok', locked = false, dj = null;
  const sb = { from(t) {
    const q = { t, op: '', row: null };
    calls.push(q);
    return {
      insert(row) { q.op = 'insert'; q.row = row; dj = row.docs_json; return { select: () => ({ single: () => Promise.resolve({ data: { id: 'n1' } }) }) }; },
      select() { q.op = q.op || 'select'; return { eq: () => ({ maybeSingle: () => Promise.resolve({ data: { docs_json: dj } }) }) }; },
      update(o) { q.op = 'update'; q.row = o; dj = o.docs_json; return { eq: () => Promise.resolve({}) }; }
    };
  } };
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } },
    OSC: { current: { id: 'c1', name: '홍길동' } }, OS: { profile: { name: '설계사' }, session: { user: { id: 'me' } } },
    clmReady: () => gate, cnsLocked: () => locked, osClient: () => sb, clmLoad() {} };
  ctx.window = ctx; vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); return; }
  const T = ctx.CLS_T, S = T.S;
  S.cid = 'c1'; S.dx = '급성 충수염'; S.tx = '2026-12-03'; S.files = [{ label: '진단서' }];
  let r = await T.afterSend('메리츠화재', 'fax');
  const ins = calls.filter(c => c.op === 'insert')[0] || {};
  const okKeys = ['client_id', 'status', 'treated_at', 'diagnosis', 'docs_json', 'created_by'];
  is(r.ok && ins.t === 'claims' && ins.row && ins.row.status === 'intake' && ins.row.client_id === 'c1', '  보내면 그 분 청구 이력에 「접수」 한 줄이 선다');
  is(ins.row && Object.keys(ins.row).every(k => okKeys.indexOf(k) >= 0) && !JSON.stringify(ins.row).includes('홍길동'), '  ⛔ 이름 · 주민번호 칸이 없다 — 남기는 칸은 여섯 (3번) → ' + Object.keys(ins.row || {}).join(','));
  is(ins.row && ins.row.docs_json && ins.row.docs_json.sent[0].ch === 'fax' && ins.row.docs_json.sent[0].docs[0] === '진단서', '  보낸 것(회사 · 길 · 서류 이름)이 docs_json.sent 에');
  const log = JSON.parse(store.apex_cls_log_v1 || '[]');
  is(log.length === 1 && log[0].clm === 'n1', '  보낸 기록 줄이 청구 줄 번호를 기억한다');
  calls.length = 0;
  r = await T.afterSend('삼성화재', 'email');
  is(r.ok && r.again && !calls.some(c => c.op === 'insert') && calls.some(c => c.op === 'update') && dj.sent.length === 2, '  같은 청구에서 다른 회사로 보내면 한 줄에 이어 적는다 (새 줄 0)');
  /* 문이 닫혀 있으면 안 남기고 까닭을 말한다 */
  S.clmId = ''; calls.length = 0; gate = 'old';
  r = await T.afterSend('메리츠화재', 'fax');
  is(!r.ok && /47판/.test(r.why) && !calls.length, '  서버 규칙이 안 섰으면 안 남기고 까닭을 말한다 (팀장도 보던 때 · 3번)');
  gate = 'ok'; locked = true; calls.length = 0;
  r = await T.afterSend('메리츠화재', 'fax');
  is(!r.ok && /민감정보 동의/.test(r.why) && !calls.length, '  민감정보 동의가 없으면 안 남긴다');
  locked = false; S.cid = ''; calls.length = 0;
  r = await T.afterSend('메리츠화재', 'fax');
  is(!r.ok && !calls.length, '  고객을 안 열고 보냈으면 안 남긴다');
  /* 보완 서류 — 그 청구 줄에 */
  ctx.clsOpenFor('보완 서류 제출', 'old-7');
  ctx.OSC.current = { id: 'c2', name: '홍길동' };
  T.sync();
  is(S.clmId === 'old-7', '  「📮 보완 서류 보내기」 로 오면 그 청구 줄에 이어 적는다');
  /* 접수 안내 — 진단명 · 이름을 일부러 쥔 채로 */
  S.cid = 'c1'; S.dx = '급성 충수염'; ctx.OSC.current = { id: 'c1', name: '홍길동' };
  const G = T.guideLines(), txt = T.guideText();
  is(G.rows.length >= 2 && /메리츠화재/.test(txt) && /삼성화재/.test(txt), '  오늘 이 분께 보낸 회사가 안내에 선다');
  is(!/홍길동|충수염/.test(txt + JSON.stringify(G)), '  ⛔ 안내에 이름 · 진단명이 없다 — 「고객님」 (3번)');
  is(/심사 결과에 따릅니다/.test(txt) && !/지급됩니다|받으실 수 있/.test(txt) && /있으실까요\?/.test(txt), '  지급은 말하지 않고 「심사 결과에 따릅니다」 · 묻는 말로 끝맺는다 (2번)');
})().then(() => {}, e => is(false, '  돌리지 못했습니다 — ' + e.message));

console.log('\n⑤-11 📣 청구 알림톡 문구 (판 X941)');
{
  let AJ = R('config/alimtalk.json');
  if (RV === 37) AJ = AJ.replace('■ 보낸 방법 : #{보낸방법}', '■ 보낸 방법 : #{보낸방법}\\n■ 진단 : #{진단명}');
  if (RV === 38) AJ = AJ.replace(/\\n\\n※ 지급 여부와 금액은 보험사 심사 결과에 따릅니다\./g, '');
  if (RV === 43) AJ = AJ.replace('청구하신 보험금의 심사 결과가 #{보험사}에서 나왔습니다.', '청구하신 보험금이 #{보험사}에서 부지급되었습니다.');
  if (RV === 39) AJ = AJ.replace(/,\s*"#\{서류\}"/, '');
  let C = null; try { C = JSON.parse(AJ); } catch (e) { C = null; }
  const TT = C && C.templates ? ['claim', 'claimSupp', 'claimPaid', 'claimCall'].map(k => C.templates[k]) : [];
  const NOAMT = TT.filter((t, i) => i !== 2);
  is(TT.length === 4 && TT.every(t => t && t.body), '  틀 넷(접수 안내 · 보완 서류 · 지급 결과 · 통화 요청)이 config/alimtalk.json 한 곳에');
  is(TT.every(t => t && (t.body.match(/#\{[^}]+\}/g) || []).sort().join() === (t.vars || []).slice().sort().join()), '  글 속 변수와 vars 가 꼭 같다 (검수 글과 보내는 글이 어긋나지 않게)');
  is(TT.every(t => t && !/#\{[^}]*(이름|성함|고객|진단|병|금액|원)\}/.test(t.body)), '  ⛔ 이름 · 진단명 · 금액 변수가 없다 — 「고객님」 (3번)');
  is(TT.slice(0, 2).every(t => t && /지급 여부와 금액은 보험사 심사 결과에 따릅니다\./.test(t.body)) && TT.every(t => t && !/지급됩니다|받으실 수 있|무조건|할인|이벤트/.test(t.body)), '  접수 · 보완은 「심사 결과에 따릅니다」 · 넷 다 광고 말 없음 (2번)');
  is(NOAMT.every(t => t && !/#\{[^}]*(액|금)\}/.test(t.body)) && TT[2] && /#\{지급액\}/.test(TT[2].body) && /지급 안내문이 기준입니다/.test(TT[2].body), '  금액 변수는 지급 결과 틀 하나에만 · 그 틀은 「보험사 지급 안내문이 기준」 을 밝힌다');
  is(TT[3] && !/부지급|지급액|#\{결과\}/.test(TT[3].body) && /편하신 시간이 있으실까요\?/.test(TT[3].body), '  통화 요청 틀은 결과 · 금액 · 「부지급」 을 글로 적지 않는다');
  is(TT.every(t => t && t.templateId === '' || /^KA01TP/.test(t.templateId)), '  틀 번호는 비었거나 검수 번호(KA01TP…)');
}

console.log('\n⑤-12 💰 지급 결과 안내 (판 X944)');
{
  const vm = require('vm'), store = {}; let asked = 0, answer = true, copied = '';
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } },
    OS: { profile: { name: '설계사' } }, OSC: { current: { id: 'c1', name: '홍길동' } },
    copyText: t => { copied = t; } };
  ctx.window = ctx; ctx.window.confirm = () => { asked++; return answer; };
  vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T || {};
  const base = { diagnosis: '급성 충수염', docs_json: { sent: [{ co: '메리츠화재' }, { co: '메리츠화재' }] } };
  const P = Object.assign({ status: 'paid', payout_amount: 800000 }, base);
  const tP = T.resultText ? T.resultText(P) : '';
  is(/800,000원/.test(tP) && /메리츠화재/.test(tP) && (tP.match(/메리츠화재/g) || []).length === 1, '  지급 — 그 청구 줄의 지급액(원) · 보낸 보험사(한 번)');
  is(!/홍길동|충수염/.test(tP), '  ⛔ 이름 · 진단명 없음 — 「고객님」 (3번)');
  const tU = T.resultText ? T.resultText(Object.assign({ status: 'reduced', payout_amount: null }, base)) : '';
  is(/보험사 안내문으로 확인해 주세요/.test(tU) && !/0원/.test(tU) && /일부 지급/.test(tU), '  금액을 안 적었으면 0원이 아니라 「안내문으로 확인」 (1번 · null ≠ 0)');
  const tD = T.resultText ? T.resultText(Object.assign({ status: 'denied', payout_amount: 0 }, base)) : '';
  is(!/부지급|지급액|\d원|결과 :/.test(tD) && /편하신 시간이 있으실까요\?/.test(tD), '  부지급은 글로 통보하지 않고 통화를 여쭙는다');
  const tN = T.resultText ? T.resultText({ status: 'paid', payout_amount: 1000 }) : '';
  is(!/보험사 :/.test(tN), '  보낸 기록이 없으면 보험사 줄을 안 세운다 (지어 적지 않음)');
  answer = false; asked = 0; copied = '';
  const r1 = T.resultShare ? T.resultShare(P, 'copy') : true;
  is(asked === 1 && r1 === false && copied === '', '  금액이 나가면 「안내문 금액과 같나요?」 를 묻고, 아니라면 안 만든다');
  answer = true; asked = 0;
  const r2 = T.resultShare ? T.resultShare(Object.assign({ status: 'denied' }, base), 'copy') : false;
  is(asked === 0 && r2 === true, '  금액이 안 나가는 안내는 묻지 않는다');
  is(T.resultShare && T.resultShare({ status: 'intake' }, 'copy') === false, '  접수 · 보완 줄에서는 결과 안내를 안 만든다');
}
is(/'payout_amount,reduced_or_denied_reason,premium_waiver,docs_json'/.test(IDX) && /clsResultCan\(r\)/.test(IDX), '  고객 창 청구 줄에 「💬 결과 안내」 · 보험사는 그 줄의 보낸 기록에서');

console.log('\n⑤-13 🗂 전체 청구 한 판 (판 X947)');
{
  const vm = require('vm'); let calls = 0, ready = 'ok';
  const rows = [
    { id: 'a', client_id: 'c1', status: 'paid', payout_amount: 800000, updated_at: '2026-12-10', docs_json: { sent: [{ co: 'x' }] } },
    { id: 'b', client_id: 'c2', status: 'supplement', payout_amount: null, updated_at: '2026-12-01' },
    { id: 'c', client_id: 'c1', status: 'reduced', payout_amount: null, updated_at: '2026-12-12' },
    { id: 'd', client_id: 'c3', status: 'intake', updated_at: '2026-12-14' },
    { id: 'e', client_id: 'c2', status: 'denied', payout_amount: 0, updated_at: '2026-12-13' }];
  const q = { select() { return q; }, order() { return q; }, limit() { calls++; return { then(f) { f({ data: rows }); } }; } };
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: () => null, setItem() {} },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } },
    OS: { profile: { name: '설계사' } }, OSC: { list: [{ id: 'c1', name: '홍길동' }, { id: 'c2', name: '홍길순' }] },
    CLM_ST: [['intake', '접수'], ['supplement', '보완 필요'], ['paid', '지급'], ['reduced', '감액 지급'], ['denied', '부지급'], ['reappeal', '재심 청구'], ['closed', '마감']],
    clmReady: () => ready, osClient: () => ({ from: (t) => (t === 'claims' ? q : null) }),
    osMaskName: (n) => n.charAt(0) + '○○' };
  ctx.window = ctx; vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T || {};
  ready = 'old';
  const h0 = T.boardView ? T.boardView() : '';
  is(calls === 0 && /옛 것/.test(h0), '  서버 규칙이 옛 것이면 읽지 않고 그렇다고 말한다 (3번)');
  ready = 'ok'; T.BD.tried = false; T.BD.err = '';
  T.boardView(); T.boardView(); T.boardView();
  is(calls === 1, '  탭을 여러 번 그려도 서버는 한 번만 읽는다 (7번) — 읽은 수 ' + calls);
  const V = T.bdSum(rows);
  is(V.n === 5 && V.sum === 800000 && V.unk === 1 && V.cnt.supplement === 1, '  지급액 합은 적힌 줄만 · 감액 금액 모름은 합에 안 넣고 따로 센다 (1번 · null ≠ 0)');
  const L = T.bdList(rows, 'all').map(r => r.id).join('');
  is(L === 'bdace', '  보완 필요 → 접수가 위 · 그다음 지급 · 감액 · 부지급 (받은 줄 ' + L + ')');
  is(T.bdList(rows, 'paid').length === 1, '  칩으로 좁히면 그 상태만');
  const h1 = T.boardView();
  is(!/홍길동|홍길순/.test(h1) && /홍○○/.test(h1) && /명단에 없는 고객/.test(h1), '  이름은 가림이 기본 · 명단에 없으면 지어 적지 않는다 (3번)');
  T.BD.real = true;
  is(/홍길동/.test(T.boardView()), '  「👁 이름 보기」 를 누르면 벗긴다');
  T.BD.real = false;
  is(/금액 모름 1건/.test(h1) && /800,000원/.test(h1) && /심사 결과에 따릅니다/.test(h1), '  화면이 「금액 모름」 · 원 단위 · 「심사 결과에 따릅니다」 를 말한다');
  is(/clsBoardGo\(/.test(h1) && !/clsDueGo\(/.test(h1), '  줄을 누르면 그 분 청구로 가기만 (새 적기 칸을 안 연다)');
}
is(/CLM\.tab==='board'/.test(IDX) && /clsBoard\(\)/.test(IDX), '  청구 화면에 「🗂 전체 청구」 탭');

console.log('\n⑤-14 ⏳ 오래 멈춘 청구 (판 X957)');
{
  const vm = require('vm'), store = {}; let calls = 0, ready = 'ok', hidden = false, fail = false, sel = '', NOW = Date.now();
  const D = n => new Date(NOW - n * 864e5).toISOString();
  const srv = [
    { id: 's1', client_id: 'c1', status: 'supplement', updated_at: D(9) },
    { id: 's2', client_id: 'c2', status: 'reappeal', updated_at: D(8) },
    { id: 's3', client_id: 'c3', status: 'supplement', updated_at: D(2) },
    { id: 's4', client_id: 'c4', status: 'paid', updated_at: D(30) }];
  const q = { select(x) { sel = x; return q; }, in() { return q; }, limit() { calls++; return { then(f, g) { if (fail) f({ error: { message: 'boom' } }); else f({ data: srv }); } }; } };
  class FD extends Date { constructor(...a) { if (!a.length) super(NOW); else super(...a); } static now() { return NOW; } }
  const ctx = { console, Date: FD, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} }, get hidden() { return hidden; } },
    OSC: { list: [{ id: 'c1', name: '홍길동' }] },
    CLM_ST: [['intake', '접수'], ['supplement', '보완 필요'], ['paid', '지급'], ['reappeal', '재심 청구']],
    clmStName: v => ({ supplement: '보완 필요', reappeal: '재심 청구', paid: '지급' })[v] || v,
    clmReady: () => ready, osClient: () => ({ from: t => (t === 'claims' ? q : null) }) };
  ctx.window = ctx; vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const C = ctx.CLS_DUE || { n() { return -1; }, list() { return []; }, html() { return ''; } };
  ready = 'old'; C.n(); hidden = true; ready = 'ok'; C.n(); hidden = false;
  is(calls === 0 && !store.apex_cls_stale_v1, '  서버 규칙이 옛 것이거나 화면이 뒤에 있으면 안 읽고 도장도 안 찍는다');
  const n1 = C.n(); C.n(); C.n();
  is(calls === 1, '  홈을 여러 번 그려도 하루 한 번만 읽는다 (7번) — 읽은 수 ' + calls);
  is(!/diagnosis|payout|name/.test(sel) && /updated_at/.test(sel), '  받는 칸에 진단명 · 금액 · 이름이 없다 (3번) — ' + sel);
  const L = C.list().filter(x => x.srv).map(x => x.id).join(',');
  is(L === 's1,s2' && n1 === 2, '  보완 필요 · 재심만 · 7일 넘은 것만 센다 (받은 ' + L + ')');
  const H = C.html();
  is(/홍길동님 · 보완 필요/.test(H) && /9일째 그대로/.test(H) && /clsStaleGo\(/.test(H) && !/clsDueGo\('c1'/.test(H), '  줄이 「누구 · 상태 · 며칠째」 를 말하고, 열기는 보기만(새 적기 칸 안 엶)');
  ctx.clsStaleOk('s1');
  is(C.list().filter(x => x.srv).map(x => x.id).join(',') === 's2', '  「✓ 확인함」 을 누르면 빠진다');
  const o = JSON.parse(store.apex_cls_stale_v1); o.rows[0].at = D(8); store.apex_cls_stale_v1 = JSON.stringify(o);
  is(C.list().some(x => x.id === 's1'), '  그 뒤 청구가 고쳐졌는데도 그대로면 다시 선다 (확인함은 그때의 고친 때에만)');
  ctx.clsStaleLater('s2');
  is(!C.list().some(x => x.id === 's2'), '  「⏭ 3일 뒤 다시」 를 누르면 그동안 숨는다');
  NOW += 864e5; fail = true; C.n(); C.n();
  is(calls === 2 && JSON.parse(store.apex_cls_stale_v1).err === 'boom', '  다음 날에는 다시 읽는다 · 실패해도 그날은 다시 안 부른다');
  is(C.list().some(x => x.id === 's1'), '  읽기에 실패하면 어제 받은 것을 그대로 둔다 (지우지 않음)');
}

console.log('\n⑤-15 🧪 내 팩스로 시험 보내기 (판 X960)');
{
  const TF = fnOf('testFax'), CV = fnOf('cover'), MP = fnOf('makePdf'), BU = fnOf('build');
  is(TF && TF.indexOf('window.confirm(') > 0 && TF.indexOf('window.confirm(') < TF.indexOf('if (!ok) { end(null); return null; }') && TF.indexOf('if (!ok) { end(null); return null; }') < TF.indexOf('dryRun: false') && /call\(\{ to: no, pdf: pdf, co: co\.name \+ ' · 시험' \}\)/.test(TF),
     '  미리보기 → 한 번 더 묻기 → 보냄 — 보내기와 같은 길');
  is(/var no = testNo\(\) \|\| testSet\(\);/.test(TF) && !/faxFor/.test(TF), '  받는 번호는 내 시험 번호뿐 — 보험사 번호(faxFor)로 안 간다');
  is(!/afterSend|claimRec|LOG_KEY|lsSet/.test(TF), '  보낸 기록 · 청구 이력에 안 남긴다 — 청구가 아니므로 챙김 · 월별에 안 선다');
  is(/makePdf\(co, no, true\)/.test(TF) && /makePdf\(co, '', true\)/.test(fnOf('fax')) && /put\(cover\(co, pages, test, F\), true\)/.test(MP) && /makePdf\(co\)(\.then|; \}\)\.then)/.test(BU), '  묶음을 짓는 곳은 makePdf 하나 — 보내기 · 시험(바로 팩스판) · 내려받기(폰판)가 같이 부른다 (5번)');
  is(/if \(test\) \{[^}]*시험 발송 — 보험사로 가지 않습니다/.test(CV) && /fx = test \? \{ no: test \} : faxFor\(co\)/.test(CV) && /row\('받는 곳', test \?/.test(CV), '  시험 표지는 맨 위에 「🧪 시험 발송 — 보험사로 가지 않습니다」 · 받는 곳 · 받는 팩스도 내 번호');
  is(/clsTestFax\(/.test(fnOf('coCard')) && !/if \(faxFor\(co\)\) h \+= '<button type="button" class="cls-btn g" onclick="clsTestFax/.test(fnOf('coCard')), '  시험 단추는 회사에 팩스 번호가 없어도 선다 (삼성화재처럼)');
  const vm = require('vm'), store = {}; let ans = null;
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } }, toast() {} };
  ctx.window = ctx; ctx.prompt = () => ans; vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  ans = '02-12'; ctx.clsTestSet();
  is(!store.apex_cls_testfax_v1, '  이상한 번호(숫자 8자리 미만)는 안 받는다');
  ans = '0504-418-0366'; ctx.clsTestSet();
  is(JSON.parse(store.apex_cls_testfax_v1 || '""') === '0504-418-0366', '  내 시험 번호를 이 기기에 적어 둔다');
}

console.log('\n⑤-16 ⬇ 청구 기록 엑셀 (판 X964)');
{
  const vm = require('vm'); let asked = 0, ans = true, got = null;
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: () => null, setItem() {} },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} } },
    OSC: { list: [{ id: 'c1', name: '홍길동' }] },
    clmStName: v => ({ supplement: '보완 필요', paid: '지급', reduced: '감액 지급', intake: '접수' })[v] || v,
    osMaskName: n => n.charAt(0) + '○○', osCsvDown: (n, c) => { got = { n, c }; return true; } };
  ctx.window = ctx; ctx.confirm = () => { asked++; return ans; }; vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T || {};
  const rows = [
    { id: 'a', client_id: 'c1', status: 'paid', payout_amount: 800000, diagnosis: '=급성 충수염', treated_at: '2026-12-03', updated_at: '2026-12-10T01:00:00Z', docs_json: { sent: [{ co: '메리츠화재' }] } },
    { id: 'b', client_id: 'c1', status: 'reduced', payout_amount: null, diagnosis: '골절, 손목', updated_at: '2026-12-12' },
    { id: 'c', client_id: 'c9', status: 'supplement', updated_at: '2026-12-01' }];
  const m = T.bdCsv ? T.bdCsv(rows, 'all', false) : '';
  is(m && !/홍길동|충수염|골절|진단명/.test(m) && /홍○○/.test(m), '  가린 파일 — 실명 · 진단명 칸이 없다 (3번)');
  is(/모름/.test(m) && /,800000,/.test(m) && !/,0,/.test(m), '  지급액은 적힌 줄만 원 숫자 · 안 적었으면 「모름」 (1번 · null ≠ 0)');
  is(m.split('\r\n').length === 4 && /^상태,고객,치료일,보낸 보험사,지급액\(원\),고친 날$/.test(m.split('\r\n')[0]) && /명단에 없는 고객/.test(m), '  머리줄 + 세 줄 · 명단에 없으면 지어 적지 않는다');
  const r = T.bdCsv ? T.bdCsv(rows, 'all', true) : '';
  is(/홍길동/.test(r) && /,'=급성 충수염/.test(r) && /"골절, 손목"/.test(r), '  실명 파일 — 실명 · 진단명 · = 로 시작하는 칸은 식으로 안 읽히게 · 쉼표 칸은 따옴표로');
  is(T.bdCsv && T.bdCsv(rows, 'paid', false).split('\r\n').length === 2, '  칩으로 좁혔으면 보이는 것만');
  T.BD.rows = rows; T.BD.st = 'all'; T.BD.real = false; asked = 0; got = null;
  ctx.clsBoardCsv();
  is(asked === 0 && got && !/홍길동/.test(got.c) && !/_실명/.test(got.n), '  가린 파일은 묻지 않고 내려받는다');
  T.BD.real = true; ans = false; got = null; ctx.clsBoardCsv();
  is(asked === 1 && got === null, '  실명 파일은 한 번 더 묻고, 아니오면 아무것도 안 내려받는다');
  ans = true; ctx.clsBoardCsv();
  is(got && /_실명\.csv$/.test(got.n) && /홍길동/.test(got.c), '  예를 누르면 실명 파일 · 파일 이름에 「실명」');
  is(!/osClient|\.from\(|fetch/.test(fnOf('bdCsv') + fnOf('bdExport')), '  서버를 또 부르지 않는다 — 받아 둔 줄만 (7번)');
}

console.log('\n⑤-17 📞 청구 후 안부 (판 X965)');
{
  const vm = require('vm'), store = {}; let calls = 0, inSt = null, copied = '', went = null, NOW = Date.now();
  const D = n => new Date(NOW - n * 864e5).toISOString();
  const srv = [
    { id: 'a1', client_id: 'c1', status: 'paid', updated_at: D(95) },        /* 선다 */
    { id: 'a0', client_id: 'c1', status: 'paid', updated_at: D(140) },       /* 같은 분 옛 것 — 한 줄만 */
    { id: 'b1', client_id: 'c2', status: 'denied', updated_at: D(100) },     /* 선다 */
    { id: 'c1', client_id: 'c3', status: 'paid', updated_at: D(30) },        /* 아직 석 달 안 됨 */
    { id: 'd1', client_id: 'c4', status: 'paid', updated_at: D(200) },       /* 너무 지남 */
    { id: 'e1', client_id: 'c5', status: 'paid', updated_at: D(120) },
    { id: 'e2', client_id: 'c5', status: 'intake', updated_at: D(10) },      /* 그 뒤 새 청구 진행 중 */
    { id: 'f1', client_id: 'c6', status: 'supplement', updated_at: D(100) }];/* 끝난 청구가 아님 */
  const q = { select() { return q; }, in(k, v) { inSt = v; return q; }, limit() { calls++; return { then(f) { f({ data: srv }); } }; } };
  class FD extends Date { constructor(...a) { if (!a.length) super(NOW); else super(...a); } static now() { return NOW; } }
  const ctx = { console, Date: FD, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise,
    setTimeout: (f) => { f(); return 0; },
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild() {} }, hidden: false },
    OSC: { list: [{ id: 'c1', name: '홍길동' }, { id: 'c2', name: '홍길순' }] }, OS: { profile: { name: '윤설계' } },
    clmStName: v => ({ paid: '지급', denied: '부지급', supplement: '보완 필요', intake: '접수' })[v] || v,
    clmReady: () => 'ok', osClient: () => ({ from: t => (t === 'claims' ? q : null) }),
    copyText: t => { copied = t; }, cusGo: o => { went = o; }, clmOpen: () => { went = 'NEW'; } };
  ctx.window = ctx; vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const C = ctx.CLS_CARE || { n() { return -1; }, list() { return []; }, html() { return ''; }, text() { return ''; } };
  const n1 = C.n(); ctx.CLS_DUE && ctx.CLS_DUE.n(); C.n();
  is(calls === 1, '  안부도 「오래 멈춘 청구」 와 같은 하루 한 번 읽기 — 서버를 더 안 부른다 (7번) — 읽은 수 ' + calls);
  is(Array.isArray(inSt) && ['paid', 'reduced', 'denied', 'closed', 'intake', 'supplement', 'reappeal'].every(x => inSt.indexOf(x) >= 0), '  끝난 청구(지급 · 감액 · 부지급 · 종결)와 진행 중인 것을 같이 받는다');
  const L = C.list().map(x => x.id).join(',');
  is(L === 'b1,a1' && n1 === 2, '  정리한 지 90~150일 · 한 분에 한 줄 · 뒤에 새 청구가 진행 중이면 안 선다 (받은 ' + L + ')');
  const H = C.html();
  is(/📞 청구 후 안부 <small>2분/.test(H) && /홍길동님 · 지급/.test(H) && /95일/.test(H) && /마지막으로 고친 날/.test(H) && /상품을 고르지 않습니다/.test(H), '  줄이 「누구 · 결과 · 며칠」 을 말하고, 날짜를 무엇으로 세는지 · 앱이 상품을 안 고른다고 밝힌다 (1번)');
  const T1 = C.text('paid'), T2 = C.text('denied');
  is(/^\[안부 인사\]\n고객님/.test(T1) && !/홍길|원\b|만원|진단/.test(T1) && /\?/.test(T1), '  안부 글은 「고객님」 · 이름 · 금액 · 병명 없음 · 묻는 말 (3번)');
  is(/보험사 심사 결과에 따릅니다/.test(T1) && /점검해 봐도 좋을까요\?/.test(T1) && !/추천|가입하세요|보장됩니다/.test(T1), '  보장 점검은 묻기까지만 · 「심사 결과에 따릅니다」 를 뺀 적이 없다 (2번)');
  is(/궁금한 점이 남아/.test(T2) && !/궁금한 점이 남아/.test(T1), '  부지급 · 감액이면 「궁금한 점」 한 줄을 더한다');
  ctx.clsCareCopy('a1');
  is(copied === C.text('paid'), '  「💬 안부 글 복사」 는 그 글을 복사한다');
  ctx.clsCareGo('c1');
  is(went && went.cli === 'c1' && went.tab === 'cov', '  「🛡 보장 · 청구 보기」 는 그 분 고객 창 「보장」 칸으로 — 새 적기 칸은 안 연다');
  ctx.clsCareOk('a1');
  is(C.list().map(x => x.id).join(',') === 'b1', '  「✓ 연락함」 을 누르면 빠진다');
  ctx.clsCareLater('b1');
  is(C.list().length === 0, '  「⏭ 2주 뒤 다시」 를 누르면 그동안 숨는다');
  NOW += 15 * 864e5;
  is(C.list().map(x => x.id).join(',') === 'b1', '  2주가 지나면 다시 선다 (연락함은 그대로 빠져 있음)');
  /* 🖼 판 X968 — 안부 카톡 그림 · ✓ 연락함 → 접촉 기록 */
  const texts = [], touched = [];
  const g2 = { fillStyle: '', strokeStyle: '', lineWidth: 0, font: '', fillRect() {}, fillText(t) { texts.push(t); }, beginPath() {}, moveTo() {}, arcTo() {}, closePath() {}, fill() {}, stroke() {} };
  ctx.document.createElement = (t) => (t === 'canvas' ? { getContext: () => g2, toBlob(f) { f(null); } } : {});
  ctx.toast = () => {}; ctx.cmTouchAdd = (cid, note, how) => touched.push({ cid, note, how });
  NOW -= 15 * 864e5;
  store.apex_cls_stale_v1 = JSON.stringify(Object.assign(JSON.parse(store.apex_cls_stale_v1), { chide: {}, clater: {} }));
  ctx.clsCareImg('b1');
  const IT = texts.join('|');
  is(/^안부 인사\|고객님, 그동안\|몸은 좀 괜찮으세요\?/.test(IT) && !/홍길|만원|진단/.test(IT), '  그림은 세로 한 장 · 「고객님」 · 이름 · 금액 · 병명 없음 (3번)');
  is(/한 번 같이 짚어 볼 것/.test(IT) && /지난번 결과, 궁금한 점은/.test(IT) && /잠깐 같이 봐 드려도 될까요\?/.test(IT) && /보험사 심사 결과에 따릅니다/.test(IT), '  답을 다 주지 않고 짚어 볼 것만 묻는다 · 부지급이면 「지난번 결과」 · 「심사 결과에 따릅니다」 (2번)');
  { const o = JSON.parse(store.apex_cls_stale_v1); o.rows.push({ id: 'g1', cid: 'c7', st: 'closed', at: D(100) }); store.apex_cls_stale_v1 = JSON.stringify(o); }
  ctx.clsCareOk('b1'); ctx.clsCareOk('g1');   /* b1 은 그림을 꺼냈고 g1 은 아무것도 안 꺼냄 */
  is(touched.length === 2 && touched[0].cid === 'c2' && touched[0].how === '카톡' && touched[1].how === '처리', '  「✓ 연락함」 은 그 분 접촉 기록에 한 줄 — 글 · 그림을 꺼냈으면 카톡, 아니면 처리 (지어내지 않음 · 1번)');
  is(touched.every(t => /^청구 후 안부/.test(t.note) && !/진단|원\b|홍길/.test(t.note)), '  접촉 기록 글에 병명 · 금액 · 이름이 없다 — ' + (touched[0] || {}).note);
  /* 📅 판 X970 — 점검 약속 적기 */
  const nx = [], seq = []; let later = null;
  ctx.cmNextSave = (cid, what, due, cb) => { nx.push({ cid, what, due }); seq.push('next'); later = () => { seq.push('saved'); if (cb && cb.ok) cb.ok(due); }; };
  ctx.cmTouchAdd = (cid, note, how) => { seq.push('touch'); };
  const CT = ctx.CLS_T || {};
  is(CT.careDue && CT.careDue('2026-12-23') === '2026-12-23' && CT.careDue('2026.12.23') === '2026-12-23' && CT.careDue('2026-02-30') === '' && CT.careDue('다음주') === '', '  날짜는 진짜 날짜만 받는다 (2월 30일 · 「다음주」 는 안 받음)');
  { const o = JSON.parse(store.apex_cls_stale_v1); o.rows.push({ id: 'h1', cid: 'c8', st: 'paid', at: D(100) }); store.apex_cls_stale_v1 = JSON.stringify(o); }
  ctx.prompt = () => null; ctx.clsCareMeet('h1');
  is(nx.length === 0 && C.list().some(x => x.id === 'h1'), '  날짜 칸에서 「취소」 하면 아무것도 안 적고 줄도 그대로');
  ctx.prompt = () => '2026-02-30'; ctx.clsCareMeet('h1');
  is(nx.length === 0, '  틀린 날짜면 안 적는다');
  ctx.prompt = () => '2026-12-23'; ctx.clsCareMeet('h1');
  is(nx.length === 1 && nx[0].cid === 'c8' && nx[0].what === '보장 점검 (청구 후 안부)' && nx[0].due === '2026-12-23' && !/진단|원\b/.test(nx[0].what), '  그분 「다음 할 일」 에 「보장 점검 (청구 후 안부)」 · 적은 날짜로 (병명 · 금액 없음)');
  const before = seq.join(','); if (later) later();
  is(before === 'next' && seq.join(',') === 'next,saved,touch' && !C.list().some(x => x.id === 'h1'), '  약속 저장이 끝난 뒤에야 접촉 기록 · 줄은 빠진다 (차례로 저장) — ' + seq.join(','));
  /* 📌 판 X973 — 결과를 적은 날(done_at)부터 셉니다 */
  { const o = JSON.parse(store.apex_cls_stale_v1);
    const ymd = n => { const d = new Date(NOW - n * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    o.rows.push({ id: 'k1', cid: 'c9', st: 'paid', at: D(2), done: ymd(100) });    /* 정리 뒤 메모만 고침 → 결과 날짜로 선다 */
    o.rows.push({ id: 'k2', cid: 'c10', st: 'paid', at: D(100), done: ymd(20) });  /* 결과는 20일 전 → 아직 안 섬 */
    store.apex_cls_stale_v1 = JSON.stringify(o); }
  const K = C.list();
  is(K.some(x => x.id === 'k1' && x.by === 'done' && x.d >= 99 && x.d <= 101) && !K.some(x => x.id === 'k2'), '  결과를 적은 날이 있으면 그 날부터 센다 — 정리 뒤 메모를 고쳐도 석 달이 다시 시작되지 않는다');
  is(/결과를 적은 지 1\d\d일/.test(C.html()) && /기록을 고친 지/.test(C.html()), '  줄마다 무엇으로 셌는지 밝힌다 (결과 날짜 · 없으면 고친 날 · 1번)');
  /* 고객 창 「고쳐 적기 · 적어 넣기」 (index.html clmSave) 가 결과 날짜를 붙이나 */
  const CS = (IDX.match(/function clmSave\(\)\{[\s\S]*?\n\}\n/) || [''])[0];
  is(/if\(!id0&&window\.CLS_CARE&&window\.CLS_CARE\.isFin\(row\.status\)\)row\.docs_json=\{done_at:window\.CLS_CARE\.today\(\)\};/.test(CS) &&
     CS.indexOf("clsDoneStamp(id0,row.status,old0)") > CS.indexOf("if(r&&r.error){ toast('청구를 적지 못했습니다"),
     '  고객 창 저장 — 새 줄이 처음부터 끝난 상태면 오늘을 넣고, 고쳐 적은 줄은 저장이 끝난 뒤에 결과 날짜를 찍는다');
  /* 결과 날짜 찍기 (doneStamp) */
  let dbDj = { sent: [{ co: '삼성화재' }] }, ups = [], reads = 0;
  const q2 = { _id: null, select() { return q2; }, eq() { return q2; }, maybeSingle() { reads++; return Promise.resolve({ data: { docs_json: JSON.parse(JSON.stringify(dbDj)) } }); },
    update(v) { ups.push(v); dbDj = v.docs_json; return { eq() { return Promise.resolve({}); } }; } };
  ctx.osClient = () => ({ from: t => (t === 'claims' ? q2 : null) });
  const stamp = ctx.clsDoneStamp;
  const P = [stamp('z1', 'paid', 'intake').then(r => {
      is(r === true && ups.length === 1 && /^\d{4}-\d{2}-\d{2}$/.test(dbDj.done_at) && dbDj.sent && dbDj.sent.length === 1, '  진행 중 → 지급이 되면 결과 날짜를 찍는다 · 보낸 기록(sent)은 서버에서 새로 읽어 그대로 둔다');
      return stamp('z1', 'closed', 'paid');
    }).then(r => {
      is(r === false && ups.length === 1 && reads === 1, '  끝난 것끼리 바뀌면(지급 → 종결) 서버를 안 부르고 처음 날을 지킨다');
      return stamp('z1', 'reappeal', 'paid');
    }).then(r => {
      is(r === true && dbDj.done_at === undefined && dbDj.sent.length === 1, '  다시 진행 중(재심)으로 돌리면 결과 날짜를 지운다 — 다음에 끝날 때 새로 찍는다');
    })];
  X973.push(Promise.all(P));
}

console.log('\n⑤-18 👤 청구서에 들어갈 것 — 고객 창에서 불러와 회사마다 올릴 꼴로 (판 X999)');
{
  const vm = require('vm'), store = {};
  let rrn = '9001011234567', vOn = false, vOpen = true, uidNo = false, adds = [];
  const fakeG = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (k === 'measureText' ? () => ({ width: 0 }) : () => {})), set: (t, k, v) => { t[k] = v; return true; } });
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, head: { appendChild() {} }, createElement: () => ({ width: 0, height: 0, getContext: () => fakeG, toDataURL: () => 'data:cover' }) },
    OSC: { current: { id: 'c1', name: '홍길동', phone: '010-1234-5678' } },
    cmRrnOf: () => (vOn && !vOpen ? '' : rrn), vltOn: () => vOn, vltOpen: () => vOpen,
    cinOf: () => ({ addr: '서울시 중구 세종대로 1', email: 'hong@example.com' }),
    cinAcctOf: () => (vOn && !vOpen ? { locked: true } : { bank: '국민은행', no: '123-456-7890', holder: '' }),
    cnsLocked: (id, k) => uidNo && k === 'uid' };
  ctx.window = ctx;
  ctx.jspdf = { jsPDF: function () { this.addPage = () => {}; this.addImage = u => adds.push(u); this.output = () => 'blob'; } };
  vm.createContext(ctx);
  try { vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T, S = T && T.S;
  if (T && S) {
    S.real = false;
    is(T.fVal('rrn') === '' && T.fVal('nm') === '' && T.fVal('acct') === '' && T.fVal('addr') === '', '  스위치를 안 켜면 이름 · 주민번호 · 계좌 · 주소가 안 들어간다 (3번)');
    S.real = true; S.tx = '2026-12-10'; S.dx = '손목 골절'; S.hosp = '홍길동정형외과';
    is(T.fVal('rrn', false) === '900101-1234567' && T.fVal('acct', false) === '123-456-7890' && T.fVal('bank', false) === '국민은행' && T.fVal('holder', false) === '홍길동',
       '  ★ 켜면 고객 창에 담아 둔 주민번호 · 계좌를 불러와 적는다 (예금주가 비면 본인) → ' + T.fVal('rrn', false) + ' · ' + T.fVal('acct', false));
    is(T.fVal('rrn', true) === '' && T.fVal('acct', true) === '' && T.fVal('bank', true) === '' && T.fVal('holder', true) === '', '  ★★ 바로 팩스판에는 주민번호 · 계좌가 빈칸 (사장님 결정 「팩스는 빈칸으로」)');
    is(T.fVal('birth') === '1990. 1. 1.' && T.fVal('addr', true) === '서울시 중구 세종대로 1' && T.fVal('tx') === '2026. 12. 10.' && T.fVal('hosp') === '홍길동정형외과', '  생년월일(주민번호에서) · 주소 · 치료일 · 병원이 적힌다');
    is(T.fShow('rrn') === '900101-1******' && T.fShow('acct') === '끝 7890', '  화면에는 가려 보인다 — 주민번호 뒷자리 · 계좌는 끝 네 자리 (3번)');
    vOn = true; vOpen = false;
    const P1 = T.pinfo();
    is(P1.rrnLocked === true && P1.acctLocked === true && P1.rrn === '' && T.pinfoMiss(P1).indexOf('주민번호') >= 0 && /잠겨 있음/.test(T.S && JS), '  금고가 잠기면 「잠겨 있음」 — 없다고 하지 않는다 (1번)');
    vOn = false; vOpen = true; uidNo = true;
    is(T.fVal('rrn', false) === '' && T.pinfo().rrnLocked === false, '  고유식별 동의가 없다고 아는 분은 주민번호를 안 쓴다');
    uidNo = false;
    rrn = '90010112345';
    is(T.fVal('rrn', false) === '' && T.fVal('birth') === '', '  열세 자리가 아니면 적지 않는다 — 지어 맞추지 않는다 (1번)');
    rrn = '9001011234567';
    S.files = [{ label: '진단서', imgs: [{ url: 'data:dx', w: 1, h: 1 }], pages: 1 },
               { label: '신분증 사본', imgs: [{ url: 'data:id', w: 1, h: 1 }], pages: 1 },
               { label: '보험금 청구서', imgs: [{ url: 'data:full', w: 1, h: 1 }], faxImgs: [{ url: 'data:blank', w: 1, h: 1 }], pages: 1, made: 1, co: '삼성화재' }];
    const ph1 = T.photoList('삼성화재'), ph2 = T.photoList('현대해상');
    is(ph1.length === 3 && ph2.length === 2 && ph1.every(x => /\.jpg$/.test(x.name)) && !ph1.some(x => x.url === 'data:cover') && ph1.some(x => x.url === 'data:full'),
       '  📷 앱에 올릴 사진 — 서류만 한 장씩(표지 없이) · 그 회사 청구서는 그 회사에만 → ' + ph1.length + ' / ' + ph2.length);
    const w = T.faxWarn('삼성화재');
    is(/주민등록번호 · 은행 · 계좌번호 · 예금주 칸은 빈칸/.test(w) && /신분증 사본/.test(w) && !/보험금 청구서에 적힌/.test(w), '  바로 팩스 전에 무엇이 빈칸이고 무엇이 그대로 가나 말한다 — 찍어 넣은 신분증은 그대로 간다고 (1번)');
    const co = ctx.CLAIM_DESK ? null : { name: '삼성화재' };
    adds = [];
    T.makePdf({ name: '삼성화재' }, '', true).then(() => {
      const fxAdds = adds.slice(); adds = [];
      return T.makePdf({ name: '삼성화재' }).then(() => {
        const phAdds = adds.slice(); adds = [];
        return T.makePdf({ name: '현대해상' }).then(() => {
          is(fxAdds.indexOf('data:blank') > 0 && fxAdds.indexOf('data:full') < 0 && phAdds.indexOf('data:full') > 0 && phAdds.indexOf('data:blank') < 0,
             '  ★★ 바로 팩스 묶음은 빈칸판 · 폰 묶음(보내기 · 내려받기)은 다 적힌 판');
          is(adds.indexOf('data:full') < 0 && adds.indexOf('data:blank') < 0 && adds.indexOf('data:dx') > 0, '  다른 회사 묶음에는 그 회사 청구서가 안 들어간다');
        });
      });
    }).catch(e => is(false, '  묶음을 못 만들었습니다 — ' + e.message));
  }
  is(!/lsSet\([^)]*sign|setItem\([^)]*sign/i.test(JS) && /S\.sign = '';/.test(fnOf('syncCustomer')) && /고객님이 직접/.test(fnOf('signOpen')) && /대신 서명하면 안 됩니다/.test(fnOf('signOpen')),
     '  ✍ 서명은 고객이 직접 · 이 화면 기억에만(저장 0) · 다른 고객으로 가면 지운다 (3번)');
  is(/faxWarn\(k\)/.test(fnOf('fax')), '  바로 팩스 확인 창에 그 말이 들어간다');
  is(/upHtml\(k, co\)/.test(fnOf('coCard')) && /고객 본인 인증/.test(fnOf('upHtml')) && /끝 ' \+ String\(v\)/.test(fnOf('upHtml')), '  회사 카드에 「📱 앱으로 올리기」 — 본인 인증이라는 말 · 계좌는 끝 네 자리만 보인다');
  is(/pinfoHtml\(\)/.test(fnOf('view')) && /clsCusDoc\(\)/.test(fnOf('pinfoHtml')) && /지어 채우지 않습니다/.test(fnOf('pinfoHtml')), '  1에 「🧾 청구서에 들어갈 것」 — 빈 칸은 빈칸이라 말하고 고객 창으로 가는 길');
}

console.log('\n⑤-19 📐 맞춰 둔 칸 자리 — 양식을 넣으면 그 회사 · 그 판에만 저절로 (판 X1003)');
{
  /* 자리 파일 — 숫자뿐이어야 합니다. 양식 그림 · 글 · 주소가 섞이면 회사 양식이 저장소에 들어간 것 (9번) */
  let PRE = R('app/claim-form-presets.js');
  if (RV === 113) PRE = PRE.replace("f: [", "img: 'data:image/png;base64,iVBORw0KGgo', f: [");
  const vm = require('vm'), pc = { window: {} };
  try { vm.runInNewContext(PRE, pc); } catch (e) { is(false, '  자리 파일을 못 읽었습니다 — ' + e.message); }
  const P = pc.window.CLAIM_FORM_PRESET || {};
  const keys = Object.keys(P);
  const FK = (FF.match(/\n    \['([a-z0-9]+)'/g) || []).map(x => x.replace(/[\n \['"]/g, ''));
  const dw = { window: {} }; try { vm.runInNewContext(DATA, dw); } catch (e) {}
  const names = ((dw.window.CLAIM_DESK || {}).list || []).map(c => c.name);
  const bad1 = [];
  keys.forEach(h => {
    const p = P[h];
    if (!/^[0-9a-f]{64}$/.test(h)) bad1.push(h.slice(0, 12) + ' 열쇠');
    if (names.indexOf(p.co) < 0) bad1.push(p.co + ' 회사 이름');
    const dc = ((dw.window.CLAIM_DESK || {}).list || []).filter(c => c.name === p.co)[0];
    if (!dc || dc.g !== p.g) bad1.push(p.co + ' 갈래(g)');
    (p.f || []).forEach(a => {
      const ok = Array.isArray(a) && FK.indexOf(a[0]) >= 0 && a.slice(1).every(v => typeof v === 'number') &&
        a[1] > 0 && a[1] < 1 && a[2] > 0 && a[2] < 1 && (a[3] | 0) === a[3] && (a[4] == null || a[4] === 0 || a[4] === 1) && (a[5] == null || a[5] === 0 || (a[5] >= .5 && a[5] <= 1.2)) &&
        (a[7] == null || a[7] === 0 || a[7] === 1);   /* 판 X1093 — 8번째 값 1 = 다침(재해)일 때만 */
      if (!ok) bad1.push(p.co + ' ' + JSON.stringify(a));
    });
  });
  is(keys.length >= 7 && !bad1.length, '  맞춰 둔 자리 ' + keys.length + '곳 — 칸 이름 · 0~1 사이 숫자 · 회사 이름이 자료와 같다' + (bad1.length ? ' ✗ ' + bad1.slice(0, 3).join(' / ') : ''));
  is(!/data:|https?:|base64|[A-Za-z0-9+/]{120,}/.test(PRE.replace(/\/\*[\s\S]*?\*\//g, '')), '  자리 파일에 양식 그림 · 글 · 주소가 없다 — 칸 자리 숫자뿐 (9번)');
  is(/claim-form-presets\.js\?v=[^"]+"><\/script>\s*<script src="apex-claim-send\.js/.test(IDX), '  자리 파일은 청구 화면보다 먼저 싣는다');

  /* 돌려 봅니다 — 맞는 회사 · 맞는 판에만, 손으로 놓은 자리는 묻고, 수익자 줄은 본인일 때만 */
  const store = {}, fills = [], draws = [];
  let ok = true;
  const fakeG = new Proxy({}, { get: (t, k) => (k in t ? t[k] : (k === 'fillText' ? (v, x, y) => fills.push([v, x, y]) : k === 'drawImage' ? (im, x, y, w, h) => draws.push([im, x, y, w, h]) : k === 'measureText' ? () => ({ width: 0 }) : () => {})), set: (t, k, v) => { t[k] = v; return true; } });
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, head: { appendChild() {} }, createElement: () => ({ width: 0, height: 0, getContext: () => fakeG, toDataURL: () => 'data:x' }) },
    Image: function () { const o = this; Object.defineProperty(o, 'src', { set() { o.naturalWidth = 1000; o.naturalHeight = 1000; o.onload(); } }); },
    OSC: { current: { id: 'c1', name: '홍길동', phone: '010-1234-5678' } },
    cmRrnOf: () => '9001011234567', vltOn: () => false, vltOpen: () => true,
    cinOf: () => ({ addr: '서울시 중구 세종대로 1', email: '' }), cinAcctOf: () => ({ bank: '국민은행', no: '123-456-7890', holder: '' }), cnsLocked: () => false,
    confirm: () => ok };
  ctx.window = ctx;
  const H1 = 'a'.repeat(64), H2 = 'b'.repeat(64);
  ctx.CLAIM_FORM_PRESET = { [H1]: { co: '삼성생명', at: '2026-12-17', f: [['nm', .2, .1, 0], ['holder', .3, .5, 0, 1, .8], ['sign', .5, .9, 0, 1]] } };
  vm.createContext(ctx);
  try { vm.runInContext(DATA, ctx); vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T, S = T && T.S;
  if (T && T.presetApply) {
    is(T.presetApply('삼성생명', H2) === false && !T.tplGet('삼성생명').f.length, '  ★ 판이 다른 양식(지문이 다름)에는 자리를 안 얹는다 — 옛 자리를 새 판에 찍지 않는다 (1번)');
    is(T.presetApply('신한라이프', H1) === false && !T.tplGet('신한라이프').f.length, '  ★ 다른 회사 칸에 넣은 양식에는 자리를 안 얹는다');
    const r1 = T.presetApply('삼성생명', H1), t1 = T.tplGet('삼성생명');
    is(r1 === true && t1.f.length === 3 && t1.pre === H1.slice(0, 12) && t1.f[1].b === 1 && t1.f[1].s === .8 && !t1.f[0].b, '  맞는 회사 · 맞는 판이면 자리 셋이 그대로 얹힌다 (수익자 표시 · 글씨 크기까지)');
    T.tplSet('신한라이프', { f: [{ k: 'nm', x: .1, y: .1, pg: 0 }] });
    ctx.CLAIM_FORM_PRESET[H2] = { co: '신한라이프', at: '2026-12-17', f: [['ph', .4, .4, 0]] };
    ok = false;
    is(T.presetApply('신한라이프', H2) === false && T.tplGet('신한라이프').f[0].k === 'nm', '  손으로 놓은 자리가 있으면 묻고, 「아니오」 면 그대로 둔다');
    ok = true;
    S.real = true; S.benSame = false;
    const sg = { naturalWidth: 200, naturalHeight: 50 };
    T.formPaint({ pages: ['p'] }, t1, false, sg).then(() => {
      const f1 = fills.map(x => x[0]); const d1 = draws.length;
      fills.length = 0; draws.length = 0; S.benSame = true;
      return T.formPaint({ pages: ['p'] }, t1, false, sg).then(() => {
        is(f1.join() === '홍길동' && d1 === 1 && fills.length === 2 && draws.filter(d => d[0] === sg).length === 1,
           '  ★ 수익자 줄은 「받는 분 = 피보험자 본인」 일 때만 — 끄면 수익자 칸 · 수익자 서명이 비어 나간다 → ' + f1.length + '칸 / ' + fills.length + '칸');
        const s = draws.filter(d => d[0] === sg)[0];
        is(s && Math.abs(s[1] + s[3] / 2 - 500) < 1 && Math.abs(s[2] + s[4] / 2 - 900) < 1, '  서명은 놓은 자리 한가운데에 선다');
      });
    }).catch(e => is(false, '  양식을 못 채웠습니다 — ' + e.message));
  }
  is(/S\.benSame = true;/.test(fnOf('syncCustomer')) && /benSame: true/.test(JS), '  「받는 분 = 본인」 은 고객을 바꾸면 처음(본인)으로 돌아간다');
  is(/presetApply\(k, hash\)/.test(fnOf('formLoad')) && /then\(sha256,/.test(fnOf('formLoad')) && /sha: hash/.test(fnOf('formLoad')), '  양식을 넣으면 지문을 재고 자리를 찾아 본다');
}
console.log('\n⑤-20 📋 회사별 준비 현황 — 팩스 번호가 필요한 곳을 따로 (판 X1005)');
{
  const store = {};
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    document: { getElementById: () => null, head: { appendChild() {} }, createElement: () => ({ getContext: () => ({}) }) },
    OSC: { current: { id: 'c1', name: '홍길동', phone: '010-1234-5678' } }, confirm: () => true };
  ctx.window = ctx;
  vm.createContext(ctx);
  try { vm.runInContext(DATA, ctx); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'app/claim-form-presets.js'), 'utf8'), ctx); vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T, L = (ctx.CLAIM_DESK || {}).list || [];
  if (T && T.rdOf && L.length) {
    const R = L.map(T.rdOf);
    const off = L.filter(c => (c.fax || []).some(f => !f.side && f.trust === '공식')).map(c => c.name);
    const need = R.filter(r => r.fax === 'check' || r.fax === 'none').map(r => r.co.name);
    /* 📠 판 X1055 — 사장님이 받아 주신 회사 청구서 1쪽에 찍힌 팩스 — 그 회사 양식이 출처라 보낼 번호 */
    is(['현대해상', '롯데손해보험'].every(n => { const c = L.filter(x => x.name === n)[0], f = c && T.faxFor(c); return !!f && f.trust === '공식' && /청구서[^]{0,30}1쪽/.test(f.for) && /^https:\/\//.test(f.src); }) &&
       ['현대해상', '롯데손해보험'].every(n => off.indexOf(n) >= 0), '  현대해상 · 롯데손해보험 — 회사 청구서에 찍힌 팩스가 보낼 번호 (출처 · 「청구서 1쪽」 이 붙어 있다)');
    /* 📠 판 X1056 — 받아 주신 생명보험 양식에 찍힌 팩스 · 우편. 처브 · 푸본현대는 보낼 번호, IBK 는 사망보험금 신청서라 「확인 전」,
       흥국 · 하나는 새 양식이 가상 팩스(ARS)로 안내해 옛 고정 번호에 ⚠ (1번 — 어긋나면 어긋난다고 적는다) */
    const coN = n => L.filter(x => x.name === n)[0];
    is(['처브라이프생명', '푸본현대생명'].every(n => { const f = T.faxFor(coN(n)); return !!f && f.trust === '공식' && /청구서/.test(f.for); }) &&
       ['처브라이프생명', '푸본현대생명', '흥국생명', '하나생명', 'IBK연금보험'].every(n => coN(n).post && coN(n).post.trust === '공식' && /^https:\/\//.test(coN(n).post.src)),
      '  처브라이프 · 푸본현대생명 — 양식에 찍힌 팩스가 보낼 번호 · 다섯 곳 우편 주소가 공식');
    is(!T.faxFor(coN('IBK연금보험')) && (coN('IBK연금보험').fax || []).length === 1 && /사망보험금 신청서/.test(coN('IBK연금보험').fax[0].for),
      '  IBK연금보험 — 사망보험금 신청서에 찍힌 팩스는 「확인 전」 (보낼 번호로 안 쓴다)');
    is(['흥국생명', '하나생명'].every(n => !T.faxFor(coN(n)) && coN(n).fax.some(f => /^⚠/.test(f.for) && /가상|1588-2288/.test(f.for))),
      '  흥국 · 하나생명 — 새 양식이 가상 팩스(ARS)라 옛 고정 번호에 ⚠ 가 붙고 보낼 번호가 아니다');
    /* 📞 판 X1057 — 가상 팩스(ARS) 안내 · 받은 번호는 이번 청구에만 (저장하지 않음 — 청구마다 다를 수 있음) */
    is(['흥국생명', '하나생명'].every(n => { const v = coN(n).vfax; return !!v && /^1\d{3}-\d{4}$/.test(v.tel) && /번/.test(v.keys) && v.trust === '공식'; }),
      '  흥국 · 하나생명 — 가상 팩스 받는 길(콜센터 번호 → 누를 번호)이 양식 출처와 함께 있다');
    if (typeof ctx.clsVfax === 'function' && T.view) {
      const kH = T.keyOf('흥국생명');
      T.view(); T.S.cos = [kH]; let H0 = T.view();   /* 처음 그릴 때 고객을 맞추며 고른 회사를 비우므로 한 번 그린 뒤 고른다 */
      is(/가상 팩스번호 받기/.test(H0) && /href="tel:15882288"/.test(H0) && /9번 → 3번 → 2번/.test(H0) && /받은 가상 번호 적기/.test(H0), '  흥국생명 카드에 「📞 가상 팩스번호 받기 — 1588-2288 → 9 → 3 → 2」 와 적는 단추');
      const ls0 = JSON.stringify(store);
      ctx.prompt = () => '12345'; ctx.clsVfax(kH);
      is(!T.faxFor(coN('흥국생명')), '  팩스번호 꼴이 아니면 받지 않는다');
      ctx.prompt = () => '0505-123-4567'; ctx.clsVfax(kH);
      const fv = T.faxFor(coN('흥국생명'));
      is(!!fv && fv.no === '0505-123-4567' && fv.trust === '이번 청구' && T.rdOf(coN('흥국생명')).fax === 'mine', '  받은 가상 번호가 이번 청구의 보낼 번호가 된다');
      is(JSON.stringify(store) === ls0, '  가상 번호는 기기에 저장하지 않는다 (청구마다 다를 수 있음)');
      is(/S\.vfax = \{\}/.test(fnOf('syncCustomer')), '  고객을 바꾸면 가상 번호를 비운다');
      ctx.prompt = () => ''; ctx.clsVfax(kH);
      is(!T.faxFor(coN('흥국생명')), '  비우면 지워진다');
    } else is(false, '  clsVfax 를 못 찾았습니다');
    /* 📠 판 X1062 — 받아 주신 양식을 다시 다 훑어 찾은 것. KB손해보험 장기보험 팩스(0505-136-6500)가 양식에 찍혀 있어 보낼 번호,
       메트라이프 · AXA 는 고정 번호 없이 가상 팩스(웹팩스 · 문자)로 안내해 그 길을 적는다 — 번호는 지어 적지 않는다 (1번) */
    { const fk = T.faxFor(coN('KB손해보험'));
      is(!!fk && fk.no === '0505-136-6500' && fk.trust === '공식' && /100만원 미만/.test(fk.for) && coN('KB손해보험').post && coN('KB손해보험').post.trust === '공식',
        '  KB손해보험 — 양식에 찍힌 장기보험 팩스가 보낼 번호 (100만원 미만) · 우편 주소 공식'); }
    is(['메트라이프생명', 'AXA손해보험'].every(n => { const v = coN(n).vfax; return !!v && /^1\d{3}-\d{4}$/.test(v.tel) && v.trust === '공식' && /양식/.test(v.for) && !T.faxFor(coN(n)); }),
      '  메트라이프 · AXA — 가상 팩스 받는 길이 있고, 받기 전에는 보낼 번호가 없다');
    is(!T.faxFor(coN('ABL생명')) && coN('ABL생명').post.trust === '공식', '  ABL생명 — 청구서에 팩스 번호가 안 찍혀 「확인 전」 그대로 · 우편 주소는 공식');
    /* 📝 판 X1091 — 진단명 칸이 따로 없는 양식은 진단명을 「청구 내용」 칸에 함께 (전에는 그 양식 어디에도 안 들어갔음) */
    if (typeof T.fValT === 'function') {
      const d0 = T.S.dx, m0 = T.S.memo, tM = { f: [{ k: 'memo' }] }, tB = { f: [{ k: 'memo' }, { k: 'dx' }] };
      T.S.dx = '손목 골절'; T.S.memo = '';
      is(T.fValT('memo', false, tM) === '손목 골절' && T.fValT('memo', false, tB) === '', '  진단명 칸이 없는 양식은 「청구 내용」 칸에 진단명 · 둘 다 있는 양식은 따로 (같은 말 두 번 안 적음)');
      T.S.memo = '계단에서 넘어짐';
      is(T.fValT('memo', false, tM) === '손목 골절 · 계단에서 넘어짐' && T.fValT('memo', false, tB) === '계단에서 넘어짐' && T.fValT('dx', false, tB) === '손목 골절', '  둘 다 적으면 「진단명 · 청구 내용」 으로 한 칸에');
      T.S.dx = ''; is(T.fValT('memo', false, tM) === '계단에서 넘어짐', '  진단명이 비면 청구 내용만 (지어 채우지 않음)');
      T.S.dx = d0; T.S.memo = m0;
      const P1 = ctx.CLAIM_FORM_PRESET || {}, lone = Object.keys(P1).filter(h => { const ks = P1[h].f.map(a => a[0]); return ks.indexOf('memo') >= 0 && ks.indexOf('dx') < 0; });
      is(lone.length >= 10 && /fValT\(m\.k, fx, t\)/.test(fnOf('formPaint')), '  양식 그림을 그리는 곳이 이 값을 쓴다 — 진단명 칸 없는 맞춰 둔 양식 ' + lone.length + '판');
    } else is(false, '  fValT 를 못 찾았습니다');
    /* 🩹 판 X1093 — 질병 · 다침(재해). 「사고내용(질병제외)」 칸(8번째 값 1)은 다침일 때만 · 모르면 비움 (1번) */
    { const P2 = ctx.CLAIM_FORM_PRESET || {}, byCo = n => Object.keys(P2).map(h => P2[h]).filter(p => p.co === n)[0];
      is(['NH농협생명', '미래에셋생명', '한화생명'].every(n => { const p = byCo(n); return !!p && p.f.some(a => a[7] === 1 && a[0] === 'memo') && p.f.some(a => a[7] === 1 && /^t(x|yy)$/.test(a[0])); }),
        '  NH농협생명 · 미래에셋 · 한화생명 — 사고일 · 경위 칸이 「다침일 때만」 으로 있다');
      const FP = fnOf('formPaint');
      is(/if \(m\.r && S\.kind !== 'acc'\) return;/.test(FP) && /if \(a\[7\]\) m\.r = 1;/.test(fnOf('presetF')), '  그리는 곳이 다침(acc)이 아니면 그 칸을 건너뛴다 (안 고름 · 질병 = 비움)');
      if (typeof ctx.clsKind === 'function') {
        const k0 = T.S.kind; T.S.kind = '';
        ctx.clsKind('acc'); const a1 = T.S.kind; ctx.clsKind('acc'); const a2 = T.S.kind; ctx.clsKind('ill'); const a3 = T.S.kind;
        is(a1 === 'acc' && a2 === '' && a3 === 'ill', '  「🩹 다침」 을 누르면 다침 · 다시 누르면 안 고름 · 「🤒 질병」 은 질병');
        T.S.kind = k0;
      } else is(false, '  clsKind 를 못 찾았습니다');
      is(/S\.kind = ''/.test(fnOf('syncCustomer')), '  고객을 바꾸면 질병 · 다침을 비운다'); }
    /* 📠 판 X1111 — 내 팩스 앱 시험 · 설치 안내. 어느 팩스 앱이든(공유 창) · 견본 한 장 · 이 기기에만 · 서버 안 부름 */
    if (typeof T.appHtml === 'function') {
      delete store.apex_cls_faxapp_v1;
      const V0 = T.view();
      is(/🧪 내 팩스 앱 시험/.test(V0) && /어느 것이든/.test(V0) && /apps\.apple\.com\/kr\/app\/id1487591338/.test(V0) && /play\.google\.com\/store\/search/.test(V0) && /1장에 문자 1건/.test(V0),
        '  4 맨 위에 「🧪 내 팩스 앱 시험」 · 어느 팩스 앱이든 · 모바일팩스 설치 안내(1장에 문자 1건)가 선다');
      is(!T.appOk() && /clsAppTest\(\)/.test(T.appHtml()), '  시험 전에는 「시험 전」 — 모르면 됐다고 하지 않는다');
      store.apex_cls_faxapp_v1 = JSON.stringify({ ok: '2026-12-21' });
      is(T.appOk() && /내 팩스 앱 시험 ✓ \(2026-12-21/.test(T.appHtml()) && !/모바일팩스 i/.test(T.appHtml()), '  「✅ 글씨 잘 보여요」 뒤에는 한 줄로 접힌다 (그 기기에만)');
      delete store.apex_cls_faxapp_v1;
      const AT = fnOf('appTest');
      is(!!AT && !/call\(|fetch\(|osClient/.test(AT) && /appSheet\(no\)/.test(AT) && /navigator\.share/.test(AT), '  시험은 견본 한 장을 공유 창으로만 — 우리 서버를 부르지 않는다 (7번)');
      is(/🧪 시험 발송 — 보험사로 가지 않습니다/.test(fnOf('appSheet')) && /홍길동/.test(fnOf('appSheet')), '  견본에는 「🧪 시험 발송」 · 홍길동 · 가짜 번호뿐 (3번)');
      is(/아직 내 팩스 앱 시험 전/.test(fnOf('coCard')), '  회사 카드에도 「아직 내 팩스 앱 시험 전」 을 적는다');
    } else is(false, '  appHtml 을 못 찾았습니다');
    /* 📂 판 X1163 — 양식 한꺼번에 넣기. 파일 지문으로 회사를 알아냄 · 이름으로 판정 안 함(5-1) · 손으로 놓은 자리는 안 덮음 · 서버 안 부름(9번) */
    if (typeof T.bulkHtml === 'function') {
      const V1 = T.view(), BL = fnOf('bulkLoad');
      is(/📂 양식 여러 개 고르기/.test(V1) && /type="file" accept="application\/pdf" multiple[^>]*clsBulk\(this\)/.test(V1) && /이 기기 안에만/.test(V1), '  4 에 「📂 양식 여러 개 고르기」(여러 파일 한 번에) · 이 기기 안에만이라고 적는다');
      const pcos = Array.from(new Set(Object.keys(ctx.CLAIM_FORM_PRESET || {}).map(h => ctx.CLAIM_FORM_PRESET[h].co)));
      is(Object.keys(T.bulkCos()).length === pcos.length, '  넣을 수 있는 곳 = 칸 자리 맞춰 둔 회사 ' + pcos.length + '곳 (한 회사 판 둘도 하나로)');
      is(!!BL && /var p = hash && P\[hash\];/.test(BL) && BL.indexOf('sha256') >= 0 && BL.indexOf('sha256') < BL.indexOf('readPdf'), '  회사는 파일 지문(SHA-256)으로만 알아낸다 — 이름으로 판정 안 함 · 지문을 먼저 재고 맞는 것만 그림으로 읽는다 (5-1)');
      is(!!BL && /seenH\[hash\]/.test(BL) && /old\.sha === hash/.test(BL) && /r\.unk\.push\(nm\)/.test(BL), '  한 묶음 안의 똑같은 파일 · 이미 넣은 같은 양식은 다시 안 읽고, 모르는 판은 파일 이름을 대고 말한다');
      is(!!BL && /if \(t\.f\.length && !t\.pre\) \{ r\.hand\.push/.test(BL), '  손으로 놓은 칸 자리가 있는 회사는 묻지 않고 덮지도 않는다');
      is(!!BL && !/fetch\(|[^.]\bcall\(|osClient|apex_user_kv/.test(BL) && /idbDo\('readwrite'/.test(BL), '  양식은 이 기기 서랍(indexedDB)에만 — 서버로 안 간다 (9번)');
    } else is(false, '  bulkHtml 을 못 찾았습니다');
    /* 📋 판 X1166 — 보내기 전 점검. 채운 청구서를 묶음에 안 넣고 보내면 청구서 없이 서류만 나갔습니다 */
    if (typeof T.preList === 'function') {
      const S = T.S, k = T.keyOf('현대해상'), keep = { real: S.real, sign: S.sign, files: S.files, kind: S.kind, cos: S.cos.slice() };
      S.forms[k] = { pages: ['data:,'], sha: '' }; T.tplSet(k, { f: [{ k: 'nm', x: .1, y: .1, pg: 0 }, { k: 'memo', x: .1, y: .2, pg: 0, r: 1 }] });
      S.real = false; S.sign = ''; S.files = []; S.kind = '';
      const L0 = T.preList(k), t0 = L0.map(x => (x.ok ? 'O ' : 'X ') + x.t + (x.fix || '')).join('\n');
      is(L0.every(x => !x.ok) && /가린 이름/.test(t0) && /아직 묶음에 없습니다[^\n]*clsFormOut\('[^']+','add'\)/.test(t0) && /clsSign\(\)/.test(t0) && /서류\(/.test(t0) && /사고 칸은 <b>비워<\/b>/.test(t0),
        '  아무것도 안 했으면 실명 · 채운 청구서(「➕ 넣기」 단추) · 서명 · 서류 · 질병/다침을 빠짐없이 짚는다');
      const dx0 = S.dx, amt0 = S.amt; S.dx = '손목 골절'; S.amt = 50;   /* 판 X1174 — 팩스 한도 안의 금액 */
      S.real = true; S.sign = 'data:,'; S.kind = 'ill'; S.files = [{ made: 1, co: k, label: '보험금 청구서', pages: 1 }, { label: '진료비 영수증', pages: 1 }];
      is(T.preList(k).every(x => x.ok) && /보내기 전 점검 <b>(\d) \/ \1<\/b> ✓/.test(T.preHtml(k)), '  다 하면 한 줄 「✓」 로 접힌다');
      S.files = [{ made: 1, co: 'X다른회사', label: '보험금 청구서', pages: 1 }, { label: '진료비 영수증', pages: 1 }];
      is(T.preList(k).some(x => !x.ok && /아직 묶음에 없습니다/.test(x.t)), '  다른 회사 묶음에 넣은 청구서는 이 회사 것으로 안 센다');
      S.sign = ''; S.files = [{ label: '보험금 청구서', pages: 1 }, { label: '진단서', pages: 1 }];
      is(T.preList(k).every(x => x.ok), '  서명한 종이 청구서를 찍어 넣었으면 청구서 · 서명은 됐다고 본다');
      /* 👤 판 X1169 — 이 양식이 쓰는 칸 가운데 빈 것만 짚는다 */
      S.dx = ''; const pmL = T.preList(k).filter(x => !x.ok && /비어 있습니다/.test(x.t));
      is(pmL.length === 1 && /<b>진단명<\/b>/.test(pmL[0].t) && !/주민번호|주소|계좌/.test(pmL[0].t) && /1에서 적어/.test(pmL[0].fix), '  청구서에 들어갈 값 — 이 양식이 쓰는 칸(이름 · 청구 내용)만 보고 빈 진단명을 짚는다 · 안 쓰는 칸(주민번호 …)은 안 짚는다');
      T.tplSet(k, { f: [{ k: 'nm', x: .1, y: .1, pg: 0 }, { k: 'rrn', x: .1, y: .15, pg: 0 }, { k: 'memo', x: .1, y: .2, pg: 0, r: 1 }] }); S.dx = '손목 골절';
      const pmR = T.preList(k).filter(x => !x.ok && /비어 있습니다/.test(x.t));
      is(pmR.length === 1 && /<b>주민번호<\/b>/.test(pmR[0].t) && /clsCusDoc\(\)/.test(pmR[0].fix), '  양식에 주민번호 칸이 있는데 비었으면 짚고 「고객 창에서 적기」');
      S.dx = dx0; S.amt = amt0;
      /* 💰 판 X1174 — 팩스 한도. 자료(faxMax · 만원)에 있는 곳만 견준다 · 「미만」 과 「이하」 를 가른다 */
      const kb = T.keyOf('KB손해보험'), am0 = S.amt, fl = x => T.preList(x).filter(y => /팩스 한도|팩스로 <b>/.test(y.t));
      S.amt = ''; const a0 = fl(k);
      S.amt = 1000; const a1 = fl(k); S.amt = 1001; const a2 = fl(k);
      S.amt = 99; const b1 = fl(kb); S.amt = 100; const b2 = fl(kb);
      is(a0.length === 1 && !a0[0].ok && /안 적어/.test(a0[0].t) && a1[0].ok && /1,000만원 이하/.test(a1[0].t) && !a2[0].ok && /앱 · 홈페이지 · 우편/.test(a2[0].t), '  현대해상(1,000만원 이하) — 모르면 「안 적어 견주지 못했다」 · 1,000 은 안 · 1,001 은 넘는다');
      is(b1[0].ok && !b2[0].ok && /100만원 미만/.test(b2[0].t), '  KB손해보험(100만원 미만) — 99 는 안 · 100 은 넘는다 (「미만」 과 「이하」 를 가른다)');
      is(fl(T.keyOf('롯데손해보험')).length === 0, '  한도가 자료에 없는 곳(롯데)은 견주지 않는다 — 「안」 이라고도 안 한다 (1번)');
      const FM = (ctx.CLAIM_DESK.list || []).filter(c => c.faxMax);
      is(FM.length >= 9 && FM.every(c => c.faxMax.man > 0 && /^https:/.test(c.faxMax.src) && c.faxMax.q && /공식|2차/.test(c.faxMax.trust) && (c.fax || []).some(f => !f.side && f.trust === '공식' && f.src === c.faxMax.src)), '  한도는 그 회사 공식 팩스의 출처와 같은 곳에서 · 원문 글귀(q)를 단다 — ' + FM.length + '곳');
      is(/id="clsAmt" type="number"[^>]*만원|청구 금액 \(대략 · 만원\)/.test(fnOf('pinfoHtml')) && /S\.amt = ''/.test(fnOf('syncCustomer')), '  1 에 「청구 금액 (대략 · 만원)」 칸 · 고객을 바꾸면 비운다');
      S.amt = am0;
      /* 📱 판 X1191 — 「넘긴 청구」. 팩스 앱에 넘겼다 돌아와 화면이 새로 불렸어도 「✅ 보냈어요」 를 다시 세운다 */
      {
        const cid0 = S.cid, b0 = S.built[k], f0 = S.files;
        S.built[k] = { pages: 2 }; S.files = [{ label: '진료비 영수증', co: '' }]; S.tx = '2026-12-10'; S.dx = '손목 골절';
        T.handSave(k);
        const raw = store['apex_cls_hand_v1'] || '';
        is(/"co":"현대해상"/.test(raw) && /"docs":\["진료비 영수증"\]/.test(raw) && !/홍길동|rrn|dataUrl|data:image/.test(raw), '  넘길 때 회사 · 치료일 · 진단명 · 서류 종류만 적는다 — 이름 · 주민번호 · 서류 그림은 안 적는다 (3번)');
        S.built = {};   /* 새로 불린 것처럼 */
        const h1 = T.handHtml();
        S.cid = 'other'; const h2 = T.handHtml(); S.cid = cid0;
        is(/팩스 앱에 넘긴 청구/.test(h1) && /clsHandDone\(\)/.test(h1) && !/clsHandDone\(\)/.test(h2) && /지우기/.test(h2), '  돌아오면 「✅ 보냈어요」 가 다시 선다 — 다른 고객 창에서는 그 단추를 안 세운다');
        store['apex_cls_hand_v1'] = JSON.stringify(Object.assign(JSON.parse(raw), { at: new Date(Date.now() - 2 * 864e5).toISOString() }));
        is(T.handHtml() === '' && !store['apex_cls_hand_v1'], '  하루가 지난 「넘긴 청구」 는 버린다');
        S.built[k] = b0; S.files = f0;
      }
      is(/handSave\(k\);\s*navigator\.share/.test(fnOf('share')) && /handClear\(\)/.test(fnOf('afterSend')) && /afterSend\(h\.co, 'fax'/.test(fnOf('handDone')), '  넘기기 직전에 적고 · 「보냈어요」 로 이력에 남기면 지운다');
      /* 🖤 판 X1194 — 사진을 팩스용으로 또렷하게. 그림자 진 종이는 하얗게 · 흐린 글씨는 남기고 · 진한 도장은 검게 */
      {
        const w = 600, h = 800, g = new Uint8ClampedArray(w * h), tx = new Uint8Array(w * h), blk = (x, y) => x > 100 && x < 200 && y > 300 && y < 380;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const paper = 235 - 115 * (x / w) * (y / h), t = ((y % 40 < 6) && (x % 30 < 20) && y > 40) || blk(x, y);
          tx[y * w + x] = t ? 1 : 0; g[y * w + x] = Math.round(t ? paper * (x > 300 && y > 400 ? 0.7 : 0.4) : paper);
        }
        const o = T.scanCore(g, w, h), md = (sel, c) => { const r = []; for (let i = 0; i < w * h; i++) { const y = (i / w) | 0, x = i % w; if (tx[i] === sel && c(x, y)) r.push(o[i]); } r.sort((a, b) => a - b); return r[r.length >> 1]; };
        const dk = (x, y) => x > 450 && y > 600;
        const pS = md(0, dk), fT = md(1, dk), lg = md(1, blk);
        is(pS >= 225 && fT <= 120 && lg <= 20 && pS - fT >= 100, '  그림자 진 종이는 하얗게(' + pS + ') · 그 자리 흐린 글씨는 남고(' + fT + ') · 진한 도장은 검게(' + lg + ') — 찍은 그대로는 종이 147 · 글씨 105 라 팩스에서 같이 뭉개짐');
      }
      /* ✅ 판 X1215 — 「~로 보냈어요」 여섯 단추가 한 줄씩 서서 회사 하나에 화면 한 장을 먹던 것 */
      {
        const C = fnOf('coCard');
        is(/<div class="cls-sent">/.test(C) && /class="cls-chip" aria-label="' \+ lb \+ '" title="' \+ lb \+ '" onclick="clsLogAdd\(/.test(C) && /var lb = CH\[c\]\.t \+ roOf\(CH\[c\]\.t\) \+ ' 보냈어요'/.test(C)
           && !/class="cls-btn g" onclick="clsLogAdd\(\\'' \+ esc\(k\) \+ '\\',\\'' \+ c/.test(C) && /\.cls-sent\{/.test(JS),
           '  「보냈어요」 는 한 묶음의 작은 단추(팩스 · 이메일 · 앱 · 홈페이지 · 카카오톡 · 우편) — 무엇을 누르는지는 이름표가 「앱으로 보냈어요」 까지 말한다');
      }
      /* 🏷 판 X1213 — 칸 이름을 위에 · 진단명 칸의 자리글이 따옴표 하나 때문에 통째로 사라졌던 것 */
      {
        const P = fnOf('pinfoHtml'), V = fnOf('view');
        const broken = (JS.match(/(placeholder|title|value)=""[^\s>'+]/g) || []);
        is(broken.length === 0 && /id="clsDx" placeholder="예: 손목 골절"/.test(P), '  속성 따옴표가 겹쳐 자리글이 사라진 곳이 없다 — 진단명 칸에 「예: 손목 골절」' + (broken.length ? ' (겹친 곳 ' + broken.join(' / ') + ')' : ''));
        const lb = T.fld('치료일', '<input id="x">');
        is(/^<label class="cls-fld"><span class="cls-lb">치료일<\/span><input id="x"><\/label>$/.test(lb)
           && /fld\(S\.kind === 'acc' \? '사고일' : '치료일', '<input class="cls-in" type="date" id="clsTx"/.test(P)
           && /fld\('병원', '<input class="cls-in" id="clsHosp"/.test(P) && /fld\([^)]*'<input class="cls-in" id="clsDx"/.test(P)
           && /fld\('청구 금액 \(대략 · 만원\)', '<input class="cls-in" id="clsAmt"/.test(P),
           '  1 의 칸(치료일 · 병원 · 금액 · 진단명)마다 위에 이름 — 다침이면 「사고일」 (날짜 칸이 「연도-월-일」 만 보여 무슨 날인지 몰랐다)');
        is(/fld\('내 연락처 \(표지에\)', '<input class="cls-in" id="clsMeTel"/.test(V) && /fld\('회신 받을 내 팩스 \(선택\)', '<input class="cls-in" id="clsMeFax"/.test(V), '  표지 칸(연락처 · 회신 팩스)도 위에 이름 — 자리글은 폰 폭에서 잘렸다');
      }
      /* 📄 판 X1205 — 표지 「들어 있는 서류」 가 아래 안내 상자에 가려 일곱 번째부터 안 읽히던 것 */
      {
        const H = 1754, box = H - 250, cases = [[1, 1300], [4, 1300], [7, 1300], [7, 1392], [13, 1392], [30, 1392]];
        const R = cases.map(([n, y]) => ({ n, y, d: T.docLay(n, y, H) }));
        const okAll = R.every(({ n, d }) => d.last <= box - 30 && (d.cap >= n || d.cap >= 6));
        const r7 = R[2].d, r13 = R[4].d;
        is(okAll && R[0].d.cols === 1 && r7.cap >= 7 && r7.cols === 2 && r13.cap >= 9 && r13.cap < 13,
           '  서류 목록은 안내 상자 위에서 끝난다 — 4가지는 한 칸 · 7가지는 두 칸에 다 · 13가지는 세 칸 + 「외 n가지」 (마지막 줄 ' + R.map(r => r.d.last).join('/') + ' ≤ ' + (box - 30) + ')');
        is(/if \(show\.length < ks\.length\) \{ var rest = ks\.length - show\.length/.test(fnOf('cover')) && /외 ' \+ rest \+ '가지/.test(fnOf('cover')), '  다 못 적으면 「외 n가지 (m장)」 — 말없이 빠뜨리지 않는다');
        is(/if \(txl\) row\(S\.kind === 'acc' \? '사고 내용' : '치료 내용', txl\)/.test(fnOf('cover')) && /g\.measureText\(t\)\.width > 740/.test(fnOf('cover')), '  표지에 치료일 · 병원 · 진단명(적은 것만) · 긴 값은 글씨를 줄여 종이 안에');
      }
      /* 📏 판 X1200 — 긴 출처 주소가 폰 화면을 옆으로 밀던 것 */
      {
        const u = 'https://apps.apple.com/kr/app/%EC%8B%A4%EC%86%90%EB%B3%B4%ED%97%98-%EC%B2%AD%EA%B5%AC-%EC%A0%84%EC%82%B0%ED%99%94/id6503300000';
        const v = T.srcShow(u);
        is(/^apps\.apple\.com\/kr\/app\/실손보험/.test(v) && v.length <= 60 && !/%[0-9A-F]{2}/.test(v) && T.srcShow('https://x.kr/a%ZZ') === 'x.kr/a%ZZ',
           '  출처는 사람 글로 — %EC… 는 한글로 풀고 60자에서 끊는다(못 풀면 그대로) · 누르는 주소는 그대로');
        is(/\.cls-src\{[^}]*overflow-wrap:anywhere/.test(JS), '  긴 출처 주소는 줄을 바꾼다 — 폰 화면을 옆으로 밀지 않는다');
      }
      /* 🆕 판 X1196 — 같은 분 화면에서 다른 청구를 이어 하면 첫 청구 줄에 섞이던 것 */
      {
        const keep = { clmId: S.clmId, clmTx: S.clmTx, clmDx: S.clmDx, tx: S.tx, dx: S.dx, files: S.files, built: S.built, recMsg: S.recMsg };
        Object.assign(S, { clmId: 'c9', clmTx: '2026-12-10', clmDx: '손목 골절', tx: '2026-12-10', dx: '손목 골절', recMsg: '' });
        const r0 = T.recHtml(); S.tx = '2026-12-20'; const d1 = T.clmDiff(), r1 = T.recHtml(); S.clmTx = null; const d2 = T.clmDiff();
        is(r0 && !/cls-warn/.test(r0) && /clsNewClm\(\)/.test(r0) && /치료일\(2026-12-10 → 2026-12-20\)/.test(d1) && /cls-warn/.test(r1) && /섞여 적힙니다/.test(r1) && d2 === '',
           '  이어 가는 청구와 치료일이 다르면 알린다 · 「🆕 새 청구로 시작」 은 늘 선다 · 연 값을 모르면(고객 창에서 온 보완) 견주지 않는다');
        S.clmTx = '2026-12-10'; S.files = [{ label: 'x', imgs: [] }]; S.built = { a: 1 }; T.newClm();
        is(S.clmId === '' && S.clmTx === null && S.tx === '' && S.dx === '' && S.files.length === 0 && !Object.keys(S.built).length && !/clsNewClm/.test(T.recHtml()),
           '  「🆕 새 청구로 시작」 — 이어 가던 줄 · 치료일 · 진단명 · 서류 · 묶음을 비운다 (고객 · 고른 회사는 둠)');
        is(/if \(!again\) \{ S\.clmTx = S\.tx \|\| ''; S\.clmDx = S\.dx \|\| ''; \}/.test(fnOf('claimRec')) && /S\.clmTx = null; S\.clmDx = null;/.test(fnOf('syncCustomer')), '  새 청구 줄을 열 때 그 치료일 · 진단명을 기억 · 고객을 바꾸면 잊는다');
        Object.assign(S, keep);
      }
      /* ↻ 판 X1195 — 누운 서류 돌리기 · 가로 사진은 알려만 (저절로 안 돌림) */
      {
        const f0 = S.files;
        S.files = [{ name: '누운영수증.jpg', label: '진료비 영수증', pages: 1, imgs: [{ url: 'data:', w: 1200, h: 900 }] },
                   { name: '세운영수증.jpg', label: '진료비 영수증', pages: 1, imgs: [{ url: 'data:', w: 900, h: 1200 }] },
                   { name: '현대해상 청구서 (채움)', label: '보험금 청구서', pages: 1, made: 1, imgs: [{ url: 'data:', w: 1200, h: 900 }] }];
        const FH = T.filesHtml(), rows = FH.split('<div class="cls-file">').slice(1);
        is(T.wideOf(S.files[0]) && !T.wideOf(S.files[1]) && (rows[0].match(/가로로 찍혔어요/g) || []).length === 1 && !/가로로 찍혔어요/.test(rows[1]) && !/가로로 찍혔어요/.test(rows[2]),
           '  가로로 찍힌 사진에만 「가로로 찍혔어요」 — 세로 사진 · 앱이 채운 청구서엔 안 뜬다');
        is(/clsRot\(0,-1\)/.test(rows[0]) && /clsRot\(0,1\)/.test(rows[0]) && /clsRot\(1,-1\)/.test(rows[1]) && !/clsRot/.test(rows[2]), '  ↺ · ↻ 둘 다 선다 — 채운 청구서는 돌리지 않는다');
        is(/dir < 0 \? -1 : 1/.test(fnOf('rot')) && /if \(dir < 0\) \{ g\.translate\(0, im\.w\); g\.rotate\(-Math\.PI \/ 2\);/.test(fnOf('rotImg')) && /S\.built = \{\}/.test(fnOf('rot')), '  ↺ 는 왼쪽으로 · ↻ 는 오른쪽으로 · 돌리면 묶음을 다시 만들게');
        S.files = f0;
      }
      is(/scanCanvas\(cv\)/.test(fnOf('shrink')) && /readImg\(file, scanOn\(\)\)/.test(JS) && !/readPdf\(f\) : readImg\(f, /.test(JS), '  찍은 사진만 보정한다 — PDF · 양식 넣기는 그대로');
      is(T.scanOn() === true && (store['apex_cls_scan_v1'] = '0', T.scanOn() === false) && (delete store['apex_cls_scan_v1'], true), '  기본은 켬 · 끄면 찍은 그대로 (이 기기에 기억)');
      is(/'apex_cls_hand_v1'/.test(fs.readFileSync(path.join(__dirname, '..', 'app/apex-kv-sync.js'), 'utf8')), '  「넘긴 청구」 는 기기 나눔(apex-kv-sync)으로 안 간다 — 그 폰에서 넘긴 것');
      S.cos = [k]; S.sign = ''; S.files = [];
      is(/📋 보내기 전 점검/.test(T.view()) && /막지는 않습니다/.test(T.view()), '  회사 카드 「묶음 만들기」 위에 선다 · 막지는 않는다');
      T.tplSet(k, { f: [] }); delete S.forms[k]; Object.assign(S, { real: keep.real, sign: keep.sign, files: keep.files, kind: keep.kind, cos: keep.cos });
    } else is(false, '  preList 를 못 찾았습니다');
    /* 🔄 판 X1168 — 묶음에 넣은 채운 청구서는 그때 값의 그림. 넣은 뒤 고친 값은 묶음을 만들 때 지금 값으로 다시 그린다 */
    if (typeof T.formStamp === 'function') {
      const S = T.S, k = T.keyOf('현대해상'), keep = { dx: S.dx, sign: S.sign, files: S.files, kind: S.kind, forms: S.forms[k] };
      T.tplSet(k, { f: [{ k: 'dx', x: .1, y: .1, pg: 0 }, { k: 'sign', x: .5, y: .9, pg: 0 }] }); S.forms[k] = { pages: ['data:,'], sha: '' };
      S.dx = '손목 골절'; S.sign = 'data:image/png;base64,AAAA'; const st0 = T.formStamp(k);
      S.files = [{ made: 1, co: k, label: '보험금 청구서', pages: 1, stamp: st0 }];
      const s0 = T.madeStale(k); S.dx = '발목 염좌'; const s1 = T.madeStale(k); S.dx = '손목 골절'; S.sign = 'data:image/png;base64,BBBB'; const s2 = T.madeStale(k); S.sign = 'data:image/png;base64,AAAA'; S.kind = S.kind === 'acc' ? 'ill' : 'acc'; const s3 = T.madeStale(k);
      is(!s0 && s1 && s2 && s3, '  넣은 뒤 진단명 · 서명 · 질병/다침을 고치면 「옛 그림」 으로 안다 · 안 고쳤으면 그대로');
      const BU = fnOf('build');
      is(!!BU && /var fresh = madeStale\(k\);/.test(BU) && BU.indexOf('madeRepaint') >= 0 && BU.indexOf('madeRepaint') < BU.indexOf('makePdf(co)'), '  묶음을 만들 때 옛 그림이면 지금 값으로 다시 그린 뒤 묶는다');
      is(/formPaint\(fm, t, false, sg\)[^]*formPaint\(fm, t, true, sg\)/.test(fnOf('madeRepaint') || '') && !/fetch\(|osClient/.test(fnOf('madeRepaint') || ''), '  다시 그리는 것도 formPaint 하나로 (바로 팩스용 빈칸 그림까지) — 서버 안 부름');
      T.tplSet(k, { f: [] }); S.forms[k] = keep.forms; if (keep.forms === undefined) delete S.forms[k]; Object.assign(S, { dx: keep.dx, sign: keep.sign, files: keep.files, kind: keep.kind });
    } else is(false, '  formStamp 를 못 찾았습니다');
    is(/CH\[c\]\.t \+ roOf\(CH\[c\]\.t\)/.test(fnOf('coCard')) && /앱으로 보냈어요|roOf/.test(JS), '  「앱로」 가 아니라 「앱으로 보냈어요」');
    is(need.length + off.length === L.length && !need.some(n => off.indexOf(n) >= 0), '  공식 번호가 없는 곳은 빠짐없이 「팩스 번호 필요」 — ' + need.length + '곳 + 보낼 번호 있는 곳 ' + off.length + '곳 = ' + L.length + '곳');
    const life = L.filter(c => c.g === 'life').length, lifeNeed = R.filter(r => r.g === 'life' && (r.fax === 'check' || r.fax === 'none')).length;
    is(life >= 20 && lifeNeed > 0, '  생명보험 ' + life + '곳도 다 들어 있다 — 그중 팩스 번호 필요 ' + lifeNeed + '곳');
    const P = ctx.CLAIM_FORM_PRESET || {}, pc = Array.from(new Set(Object.keys(P).map(h => P[h].co)));   /* 판 X1052 — 한 회사에 판이 둘(AIG · DB)이어도 회사로는 하나 */
    is(R.filter(r => r.form === 'preset').map(r => r.co.name).sort().join() === pc.slice().sort().join(), '  「칸 자리 맞춰 둠」 은 자리 파일에 있는 회사와 꼭 같다 (' + pc.length + '곳)');
    const txt = T.rdText();
    const nums = (txt.match(/\d{2,4}-\d{3,4}-\d{4}/g) || []);
    const known = JSON.stringify(L);
    is(nums.length > 0 && nums.every(n => known.indexOf(n) >= 0), '  복사 목록의 번호는 모두 회사 자료에 있는 번호 — 지어 적지 않는다 (1번) · ' + nums.length + '개');
    is(need.every(n => txt.indexOf(n) >= 0) && !/홍길동|010-1234/.test(txt), '  복사 목록에 필요한 곳이 다 있고, 고객 이름 · 번호는 한 글자도 없다 (3번)');
    is(/후보 .*확인 필요/.test(txt) && /번호 없음/.test(txt), '  후보 번호는 「확인 필요」, 모르는 곳은 「번호 없음」 이라고 적는다');
    const k0 = T.keyOf(need[0]), m = {}; m[k0] = '02-0000-0000'; store.apex_cls_fax_v1 = JSON.stringify(m);
    is(T.rdOf(L.filter(c => c.name === need[0])[0]).fax === 'mine', '  「확인한 번호 적기」 로 적으면 그 곳은 「팩스 번호 필요」 에서 빠진다');
    const html = T.rdHtml();
    is(/<details/.test(html) && /팩스 번호 필요 <b>\d+곳<\/b>/.test(html) && /clsSetFax\(/.test(html) && /clsRdCopy\(\)/.test(html), '  현황 판 — 접이 머리에 수 · 「확인한 번호 적기」 · 「복사」 가 선다');
  }
  is(/h \+= rdHtml\(\);/.test(fnOf('view')), '  청구 화면 2(회사 고르기) 바로 밑에 선다');
}
console.log('\n⑤-21 📐 생명보험 양식 칸 — 연락처 세 칸 · 주민번호 뒷자리 첫 글자 (판 X1019)');
{
  const store = {}, cu = { current: { id: 'c1', name: '홍길동', phone: '010-1234-5678' } };
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, head: { appendChild() {} }, createElement: () => ({ getContext: () => ({}) }) },
    OSC: cu, confirm: () => true, cmRrnOf: () => '9001011234567' };
  ctx.window = ctx;
  vm.createContext(ctx);
  try { vm.runInContext(DATA, ctx); vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T;
  if (T && T.fVal) {
    const ph = n => { cu.current.phone = n; return [T.fVal('ph1'), T.fVal('ph2'), T.fVal('ph3')].join('|'); };
    is(ph('010-1234-5678') === '010|1234|5678' && ph('01012345678') === '010|1234|5678' && ph('0212345678') === '02|1234|5678' && ph('0311234567') === '031|123|4567',
       '  연락처를 양식의 「-  -」 세 칸으로 나눈다 (010 · 02 · 지역번호)');
    is(ph('12345') === '||' && ph('') === '||' && ph('+82 10 1234 5678') === '||', '  나눌 수 없는 번호는 세 칸 다 빈칸 — 짐작해 나누지 않는다 (1번)');
    cu.current.phone = '010-1234-5678';
    T.S.real = true;
    is(T.fVal('rrng') === '1' && T.fVal('rrng', true) === '', '  주민번호 뒷자리 첫 글자 칸 — 종이에는 한 글자 · 바로 팩스에서는 빈칸');
    is(T.fShow('rrn2') === '1******' && T.fShow('rrn1') === '900101', '  화면 미리보기에서 뒷자리는 가린다 (3번)');
    T.S.real = false;
    is(T.fVal('rrng') === '' && T.fVal('rrn2') === '', '  「실명 · 인적사항 넣기」 를 안 켜면 둘 다 빈칸');
  } else is(false, '  CLS_T 를 못 찾았습니다');
  const pc = { window: {} }; vm.runInNewContext(R('app/claim-form-presets.js'), pc);
  const P = pc.window.CLAIM_FORM_PRESET || {}, life = Object.keys(P).filter(h => P[h].g === 'life');
  /* 실손 간소화 · 사고연금 칸은 그 청구일 때만 적는 칸 — 일반 청구에서 진단명을 거기 넣으면 원하지 않은 청구가 됩니다 */
  is(life.length >= 13, '  생명보험 양식 ' + life.length + '곳 칸 자리');
}
console.log('\n⑤-22 📐 칸 이름이 그려지나 · 한 글자씩 네모 칸 (판 X1025)');
{
  /* 하나생명 · 푸본현대 · 삼성화재 양식은 한글 글꼴을 안 넣은 PDF 라, 글자표(CMap)를 안 주면 칸 이름이 통째로 빠진 빈 표가 그려져 팩스로 나갑니다 */
  const RP = fnOf('readPdf'), ver = (IDX.match(/pdf\.js\/(\d+\.\d+\.\d+)\/pdf\.min\.js/) || [])[1];
  is(/cMapUrl: PDF_CMAP, cMapPacked: true/.test(RP), '  청구 화면의 PDF 읽기가 글자표(CMap)를 넘긴다 — 한글 글꼴 없는 양식도 칸 이름이 그려진다');
  const cm = (JSC.match(/PDF_CMAP = '([^']+)'/) || [])[1] || '';
  is(!!ver && cm.indexOf('pdfjs-dist@' + ver + '/cmaps/') > 0 && !/cdnjs/.test(cm), '  글자표는 본체 pdf.js 와 같은 판(' + ver + ') — cdnjs 는 .bcmap 을 안 내줘 jsdelivr');
  const store = {}, calls = [];
  const ctx2d = { drawImage() {}, fillRect() {}, fillText(t, x, y) { calls.push([t, Math.round(x), Math.round(y)]); }, set font(v) {}, set textAlign(v) {}, set fillStyle(v) {}, set textBaseline(v) {} };
  class Img { set src(v) { this.naturalWidth = 1000; this.naturalHeight = 1400; setImmediate(() => this.onload && this.onload()); } }
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0, Image: Img,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: () => null, head: { appendChild() {} }, createElement: () => ({ getContext: () => ctx2d, toDataURL: () => 'data:x' }) },
    OSC: { current: { id: 'c1', name: '홍길동', phone: '010-1234-5678' } }, confirm: () => true, cmRrnOf: () => '9001011234567' };
  ctx.window = ctx; vm.createContext(ctx);
  try { vm.runInContext(DATA, ctx); vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T;
  if (T && T.formPaint) {
    T.S.real = true; T.S.tx = '2026-03-05';
    is(T.fVal('tm0') === '03' && T.fVal('td0') === '05' && T.fVal('tmm') === '3', '  두 칸 월 · 일은 「03 · 05」 — 한 칸짜리 양식은 그대로 「3」');
    const f = T.presetF({ f: [['rrn1', .5, .5, 0, 0, 1, .03], ['nm', .1, .2, 0]] });
    is(f[0].c === .03 && f[1].c === undefined, '  자리 표의 일곱째 수 = 한 글자씩 칸 사이');
    X1025.push(T.formPaint({ pages: ['data:x'] }, { f: f }, false, null).then(() => {
      const r = calls.filter(c => c[2] === 700 && c[1] >= 500 && c[1] < 700);
      is(r.map(c => c[0]).join('') === '900101' && r.every((c, i) => c[1] === 500 + i * 30), '  주민번호 앞자리가 네모 칸마다 한 글자씩 — 900101 이 30px 간격으로 (' + r.map(c => c[1]).join(',') + ')');
      is(calls.some(c => c[0] === '홍길동' && c[1] === 100), '  보통 칸은 그대로 한 줄');
    }).catch(e => is(false, '  양식을 못 그렸습니다 — ' + e.message)));
  } else is(false, '  CLS_T 를 못 찾았습니다');
  let PRE2 = R('app/claim-form-presets.js');
  if (RV === 132) PRE2 = PRE2.replace("co: '메리츠화재', g: 'nl'", "co: '메리츠', g: 'nl'");
  if (RV === 134) PRE2 = PRE2.replace("co: 'KB손해보험', g: 'nl'", "co: 'KB손보', g: 'nl'");
  if (RV === 135) PRE2 = PRE2.replace("['rrn1', .6024, .2085, 0, 0, 1, .0261]", "['rrn1', .6024, .2085, 0, 0, 1]");
  if (RV === 141) PRE2 = PRE2.replace("{ co: '캐롯손해보험', g: 'nl'", "{ co: '캐롯', g: 'nl'");
  if (RV === 136) PRE2 = PRE2.replace("co: '한화손해보험', g: 'nl'", "co: '한화손보', g: 'nl'");
  if (RV === 137) PRE2 = PRE2.replace("['acct', .541, .7194, 0, 1, 1, .0286]", "['acct', .541, .7194, 0, 1]");
  if (RV === 133) PRE2 = PRE2.replace("['acct', .1539, .7685, 0, 1, 1, .0399]", "['acct', .1539, .7685, 0, 1]");
  if (RV === 147) PRE2 = PRE2.replace(/,\s*\['tyy', \.2542[^\n]*?\['memo', \.231, \.3999, 1, 0, \.8, 0, 1\]/, '');
  if (RV === 128) PRE2 = PRE2.replace("{ co: 'NH농협생명', g: 'life', at: '2026-12-18', f: [", "{ co: 'NH농협생명', g: 'life', at: '2026-12-18', f: [['tyy', .315, .195, 0], ");
  const pc = { window: {} }; vm.runInNewContext(PRE2, pc);
  const P = pc.window.CLAIM_FORM_PRESET || {}, ibk = Object.keys(P).filter(h => P[h].co === 'IBK연금보험').map(h => P[h])[0];
  /* IBK 에서 받은 양식은 사망보험금 신청서 — 받는 분이 고객(피보험자) 본인이 아니라 상속인입니다. 고객 이름 · 계좌를 적으면 틀린 청구가 됩니다 */
  is(!!ibk && ibk.f.every(a => /^w(yy|y2|mm|dd|m0|d0)$/.test(a[0])), '  IBK 사망보험금 신청서에는 날짜만 — 고객 이름 · 주민번호 · 계좌를 안 적는다');
  /* 📐 판 X1033 — 사고일 · 장소 · 경위 칸이 「재해 때만」(질병 제외)인 양식 — 질병 청구에 날짜를 적으면 틀린 칸이 됩니다 */
  const onlyAcc = ['하나생명', 'NH농협생명', '미래에셋생명', '한화생명'];
  const leak = Object.keys(P).filter(h => onlyAcc.indexOf(P[h].co) >= 0 && P[h].f.some(a => /^(tx|tyy|ty2|tmm|tdd|tm0|td0|hosp|memo)$/.test(a[0]) && a[7] !== 1)).map(h => P[h].co);   /* 판 X1093 — 「다침일 때만」(8번째 값 1) 은 질병 청구에 안 적히므로 됨 */
  is(onlyAcc.every(c => Object.keys(P).some(h => P[h].co === c)) && !leak.length, '  「재해 때만」 사고 칸이 있는 양식(' + onlyAcc.join(' · ') + ')은 사고일 · 장소 · 경위를 비운다 — 적는 것은 「🩹 다침」 을 골랐을 때만' + (leak.length ? ' — 적힌 곳: ' + leak.join(',') : ''));
  /* 🩹 판 X1157 — 하나생명 2쪽 「재해사고 일자 · 경위」 칸도 다침일 때 채운다 (판 X1093 때 「아직 안 잼」 으로 남았던 자리) */
  const hana = Object.keys(P).map(h => P[h]).filter(p => p.co === '하나생명')[0];
  is(!!hana && ['tyy', 'tm0', 'td0', 'memo'].every(k => hana.f.some(a => a[0] === k && a[3] === 1 && a[7] === 1)), '  하나생명 2쪽 재해사고 일자(칸마다 한 글자) · 경위 — 「🩹 다침」 일 때만');
  const n = Object.keys(P).length, life = Object.keys(P).filter(h => P[h].g === 'life').length;
  is(n >= 23 && life >= 20, '  맞춘 양식 ' + n + '곳 (생명 ' + life + ')');
  /* 📐 판 X1041 — 손해보험 · 공제 다섯 곳. 회사 공식 자료실에서 받은 판의 지문으로만 붙습니다 */
  const nl5 = ['메리츠화재', '하나손해보험', 'AIG손해보험', '수협공제', '신협공제'], KF = (T && T.FORM_F || []).map(f => f[0]);
  const got5 = nl5.map(c => Object.keys(P).map(h => P[h]).filter(p => p.co === c)[0]);
  is(got5.every(Boolean), '  손해보험 · 공제 ' + nl5.length + '곳 칸 자리 — ' + nl5.filter((c, i) => !got5[i]).join(' · ') + (got5.every(Boolean) ? '모두 있음' : ' 없음'));
  is(got5.every(p => !p || (p.f.every(a => KF.indexOf(a[0]) >= 0) && p.f.some(a => a[0] === 'nm') && p.f.some(a => a[0] === 'acct' && a[4] === 1) && p.f.some(a => a[0] === 'sign'))),
    '  다섯 곳 모두 이름 · 수익자 계좌 · 서명이 있고, 없는 칸 이름을 안 쓴다');
  const mz = got5[0];
  is(!!mz && ['rrn1', 'rrn2', 'ph1', 'ph2', 'ph3', 'tyy', 'tm0', 'td0', 'acct'].every(k => mz.f.some(a => a[0] === k && a[6] > .03 && a[6] < .05)), '  메리츠화재는 숫자를 점선 칸마다 한 글자씩 (칸 사이 0.04 안팎)');
  is(Object.keys(P).filter(h => P[h].g === 'coop').length >= 2 && got5.slice(3).every(p => !p || p.g === 'coop'), '  수협 · 신협은 「공제」 갈래');
  /* 📐 판 X1052 — 사장님이 받아 주신 손해보험 다섯. AIG · DB 는 지문이 다른 판이 하나씩 더 — 첫 장이 같아 같은 자리 */
  const byCo = c => Object.keys(P).map(h => P[h]).filter(p => p.co === c);
  const same = (a, b) => !!a && !!b && JSON.stringify(a.f) === JSON.stringify(b.f);
  is(byCo('AIG손해보험').length >= 2 && same(byCo('AIG손해보험')[0], byCo('AIG손해보험')[1]) && byCo('DB손해보험').length >= 2 && same(byCo('DB손해보험')[0], byCo('DB손해보험')[1]),
    '  AIG · DB — 받아 주신 판(지문 다름)도 붙고, 첫 장이 같아 자리가 같다');
  const kb = byCo('KB손해보험')[0], nh = byCo('NH농협손해보험')[0], axa = byCo('AXA손해보험')[0];
  is(!!axa && !!kb && !!nh && [axa, kb, nh].every(p => p.f.every(a => KF.indexOf(a[0]) >= 0) && p.f.some(a => a[0] === 'acct' && a[4] === 1) && p.f.some(a => a[0] === 'sign')),
    '  AXA · KB · NH농협손해보험 — 이름 · 수익자 계좌 · 서명이 있고, 없는 칸 이름을 안 쓴다');
  is(!!kb && !!nh && ['rrn1', 'rrn2', 'ph1', 'ph2', 'ph3', 'tyy', 'tm0', 'td0'].every(k => kb.f.some(a => a[0] === k && a[6] > .03) && nh.f.some(a => a[0] === k && a[6] > .02)),
    '  KB · NH농협손해보험은 숫자를 칸마다 한 글자씩');
  /* 📐 판 X1053 — 받아 주신 현대해상 · 흥국화재 · 롯데손해보험 · 한화손해보험. 롯데는 글자 없는 그림 양식이라 칸을 그림에서 쟀습니다 */
  const four = ['현대해상', '흥국화재', '롯데손해보험', '한화손해보험'].map(c => byCo(c)[0]);
  is(four.every(p => !!p && p.g === 'nl' && p.f.every(a => KF.indexOf(a[0]) >= 0) && p.f.some(a => a[0] === 'nm') && p.f.some(a => a[0] === 'acct' && a[4] === 1) && p.f.some(a => a[0] === 'sign')),
    '  현대해상 · 흥국화재 · 롯데손해보험 · 한화손해보험 — 이름 · 수익자 계좌 · 서명이 있고, 없는 칸 이름을 안 쓴다');
  const [hd, , lt, hw] = four;
  is(!!hd && !!lt && !!hw && ['rrn1', 'rrn2', 'ph1', 'ph2', 'ph3'].every(k => [hd, lt, hw].every(p => p.f.some(a => a[0] === k && a[6] > .02 && a[6] < .05))),
    '  현대해상 · 롯데 · 한화 — 주민번호 · 연락처를 칸마다 한 글자씩');
  is(!!lt && !!hw && [lt, hw].every(p => p.f.some(a => a[0] === 'acct' && a[6] > .02)) && ['tyy', 'tm0', 'td0'].every(k => [lt, hw].every(p => p.f.some(a => a[0] === k && a[6] > .02))),
    '  롯데 · 한화 — 계좌번호 · 사고일도 네모 칸마다 한 글자씩 (칸에 걸쳐 한 줄로 쓰지 않는다)');
  /* 📐 판 X1059 — 남은 손해보험 두 곳. 캐롯은 「한화손보 캐롯」 — 받은 청구서가 한화손보 것(첫 장이 그림으로 같음)이라 같은 자리 */
  const cr = byCo('캐롯손해보험')[0], yb = byCo('예별손해보험')[0];
  is(!!cr && same(cr, byCo('한화손해보험')[0]) && cr.g === 'nl', '  캐롯손해보험 — 한화손보 청구서와 같은 자리');
  is(!!yb && yb.g === 'nl' && yb.f.every(a => KF.indexOf(a[0]) >= 0) && ['nm', 'rrn1', 'rrn2', 'ph1', 'tyy', 'memo', 'dx', 'hosp'].every(k => yb.f.some(a => a[0] === k)) && yb.f.some(a => a[0] === 'acct' && a[4] === 1) && yb.f.some(a => a[0] === 'sign'),
    '  예별손해보험 — 이름 · 주민번호 · 연락처 · 사고일 · 경위 · 진단 · 병원 · 수익자 계좌 · 서명');
  const nlCos = Array.from(new Set(Object.keys(P).filter(h => P[h].g === 'nl').map(h => P[h].co)));
  const nlAll = (ctx.CLAIM_DESK ? ctx.CLAIM_DESK.list : []).filter(c => c.g === 'nl').map(c => c.name);
  is(nlAll.length >= 15 && nlAll.every(n => nlCos.indexOf(n) >= 0), '  손해보험 ' + nlAll.length + '곳 모두 청구서 칸 자리가 있다 (' + nlAll.filter(n => nlCos.indexOf(n) < 0).join(', ') + ')');
}
console.log('\n⑤-23 📱 폰 팩스 앱으로 보내기 — 번호 복사 · 보낸 뒤 기록 (판 X1037)');
{
  /* 솔라피 없이 폰 팩스 앱(문자로 나감)으로 보내는 길이 기본 — 받는 번호를 손으로 치다 틀리면 남의 팩스로 서류가 갑니다.
     확인된 번호만 복사하고(2차는 안 넣음 · 1번), 보낸 뒤 「✅ 팩스로 보냈어요」 를 누르게 해 청구 이력에 남깁니다 */
  const copied = [], shared = [], store = {}, host = { innerHTML: '' };
  const ctx = { console, Date, Math, JSON, String, Number, Array, Object, isNaN, isFinite, parseInt, Promise, setTimeout: () => 0,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    document: { getElementById: id => (id === 'clsHost' ? host : null), head: { appendChild() {} }, createElement: () => ({}) },
    File: class { constructor(b, n, o) { this.name = n; this.type = o.type; } }, Blob: class {},
    navigator: { clipboard: { writeText: d => { copied.push(d); return Promise.resolve(); } }, canShare: () => true, share: o => { shared.push(o); return Promise.resolve(); } },
    toast: () => {}, confirm: () => true };
  ctx.window = ctx; vm.createContext(ctx);
  try { vm.runInContext(DATA, ctx); vm.runInContext(JS, ctx); } catch (e) { is(false, '  모듈을 돌리지 못했습니다 — ' + e.message); }
  const T = ctx.CLS_T, share = ctx.clsShare;
  if (T && share) {
    const L = ctx.CLAIM_DESK.list, off = L.filter(c => T.faxFor(c))[0], sec = L.filter(c => (c.fax || []).length && !T.faxFor(c))[0];
    const kOff = T.keyOf(off.name), kSec = T.keyOf(sec.name);
    T.S.built[kOff] = { blob: {}, name: 'a.pdf', pages: 3 }; T.S.built[kSec] = { blob: {}, name: 'b.pdf', pages: 3 };
    share(kOff);
    is(copied.length === 1 && copied[0] === String(T.faxFor(off).no).replace(/\D/g, ''), '  ' + off.name + ' — 공유 창을 열기 전에 확인된 팩스 번호를 숫자만 복사 (' + copied.join(',') + ')');
    is(shared.length === 1 && /pdf/.test(shared[0].files[0].type), '  묶음 PDF 를 폰 공유 창(팩스 앱)으로 넘긴다');
    share(kSec);
    is(copied.length === 1, '  ' + sec.name + ' — 2차 번호(' + sec.fax[0].no + ')는 복사하지 않는다');
    X1037.push(Promise.resolve().then(() => 0).then(() => {
      is(T.S.built[kOff].shared === 1, '  공유가 끝나면 그 묶음에 「보냈을 수 있음」 표시');
      const v = T.S.built[kOff];
      T.S.cos = [kOff]; const H = (typeof T.view === 'function') ? T.view() : host.innerHTML;
      is(/폰 팩스 앱으로 보내셨으면[^]*「✅ 팩스로 보냈어요」/.test(H) && /clsLogAdd\('[^']+','fax'\)/.test(H) && v.shared === 1, '  보낸 뒤 「✅ 팩스로 보냈어요」 를 누르라는 줄이 선다 — 그래야 청구 이력에 남는다');
      /* 판 X1068 — 그 줄 <b>안에</b> 단추가 있어야 팩스 앱에서 돌아온 자리에서 바로 누른다 (아래 줄 단추로는 안 된다) */
      const note = (H.match(/<div class="cls-note"[^>]*>📱 폰 팩스 앱으로 보내셨으면[^]*?<\/div><\/div>/) || [''])[0];
      is(/<button[^>]*onclick="clsLogAdd\('[^']+','fax'\)"[^>]*>✅ 팩스로 보냈어요<\/button>/.test(note), '  그 줄 안에 「✅ 팩스로 보냈어요」 단추가 있다 — 돌아온 자리에서 한 번에 (판 X1068)');
    }));
  } else is(false, '  CLS_T · clsShare 를 못 찾았습니다');
  is(/📱 폰 팩스앱으로 보내기 \(무료/.test(JSC) && !/📤 보내기/.test(JSC), '  단추 이름이 「📱 폰 팩스앱으로 보내기」 — 옛 「📤 보내기」 를 가리키는 말이 안 남았다');
}
console.log('\n⑥ 표지 이름은 가림이 기본');
is(/S = \{ cid: '', cos: \[\], q: '', files: \[\], real: false/.test(JS) && /var BD = \{[^}]*real: false \}/.test(JS), '  처음엔 가린 이름 — 표지(S.real) · 전체 청구(BD.real) 둘 다 false');
is(/window\.confirm\('청구서 · 표지에 고객 실명과 인적사항/.test(JS), '  실명 · 인적사항은 한 번 더 묻는다');

console.log('\n⑦ 지급을 말하지 않는다 (2번)');
is((JSC.match(/보험사 심사 결과에 따릅니다/g) || []).length >= 2, '  화면이 「보험사 심사 결과에 따릅니다」 라고 말한다 (머리 · 보낸 기록)');
is(!/받으실 수 있|지급됩니다|무조건/.test(JS + DATA), '  「받으실 수 있 · 지급됩니다 · 무조건」 0');

console.log('\n⑧ 자리');
is(/var CLM=\{tab:'send'/.test(IDX), '  청구 화면 첫 탭 = 보험사로 보내기');
is(/clmGo\(\\'send\\'\)">📮 보험사로 보내기/.test(IDX) && /CLM\.tab==='send'\)return h\+\(\(typeof clsView==='function'\)/.test(IDX), '  탭 단추와 그리는 자리');
is(/onclick="clsOpenFor\(\)">📮 보험사로 보내기/.test(IDX), '  고객 창 「🧾 청구」 에 「📮 보험사로 보내기」');
is(/intent: 'print'/.test(JS) && /pdfWait/.test(JS), '  PDF 는 intent:print · 시간 제한(4-1)');

Promise.all([fnDone, X938].concat(X973, X1025, X1037)).then(() => {
  console.log(bad ? '\n✗ ' + bad + '곳 틀림' : '\n✓ 보험사로 청구 보내기 — 모두 맞음');
  process.exit(bad ? 1 : 0);
}, (e) => { console.log('  ✗ 서버 함수를 돌리지 못했습니다 — ' + e.message); process.exit(1); });
