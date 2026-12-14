/* 📮 보험사로 청구 보내기 (판 X898 · 사장님 말씀 2026-12-14 「자 이제 내 모든 보험사에게 보험금청구 자동화 프로그램을 만들거야」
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
if (RV === 3) JS = JS.replace("S = { cid: '', cos: [], q: '', files: [], real: false", "S = { cid: '', cos: [], q: '', files: [], real: true");
if (RV === 4) JS = JS.replace("lsSet(LOG_KEY, L);", "lsSet(LOG_KEY, L); localStorage.setItem('apex_cls_files', JSON.stringify(S.files));");
if (RV === 5) JS = JS.replace(/보험사 심사 결과에 따릅니다/g, '보험사가 정합니다');
if (RV === 6) JS = JS.replace("var FAX_KEY", "var X_FAX={'삼성생명':'02-000-0000'};\n  var FAX_KEY");
if (RV === 7) IDX = IDX.replace("var CLM={tab:'send'", "var CLM={tab:'library'");
if (RV === 8) DATA = DATA.replace(/"name":\s*"메리츠화재"/, '"name":"메리츠"');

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
  ['app', 'web', 'kakao', 'post', 'form', 'call'].forEach(k => one(co, k, co[k]));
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
is(!/fetch\(|XMLHttpRequest|osClient\(|\.from\(/.test(JS), '  서버를 부르지 않는다 (서류 · 기록 모두 기기 안)');
is(!/rrn|주민등록번호'|주민번호 칸/i.test(JS.replace(/주민등록번호는 표지에 안 적습니다|주민등록번호는 표지 어디에도 안 적습니다/g, '')), '  주민번호를 받는 칸이 없다');
is(/주민등록번호는 표지에 안 적습니다/.test(JS), '  화면이 「주민등록번호는 표지에 안 적습니다」 라고 말한다');
is(!/name|diagnosis|kcd/.test((JS.match(/L\.push\(\{[^}]*\}/) || [''])[0].replace(/name:/g, 'X')), '  보낸 기록에 이름 · 병명이 없다');

console.log('\n⑥ 표지 이름은 가림이 기본');
is(/real: false/.test(JS), '  처음엔 가린 이름(S.real=false)');
is(/window\.confirm\('표지에 고객 실명을 넣을까요/.test(JS), '  실명은 한 번 더 묻는다');

console.log('\n⑦ 지급을 말하지 않는다 (2번)');
const JSC = JS.replace(/\/\*[\s\S]*?\*\//g, '');   /* 주석 말고 화면에 서는 글에서 */
is((JSC.match(/보험사 심사 결과에 따릅니다/g) || []).length >= 2, '  화면이 「보험사 심사 결과에 따릅니다」 라고 말한다 (머리 · 보낸 기록)');
is(!/받으실 수 있|지급됩니다|무조건/.test(JS + DATA), '  「받으실 수 있 · 지급됩니다 · 무조건」 0');

console.log('\n⑧ 자리');
is(/var CLM=\{tab:'send'/.test(IDX), '  청구 화면 첫 탭 = 보험사로 보내기');
is(/clmGo\(\\'send\\'\)">📮 보험사로 보내기/.test(IDX) && /CLM\.tab==='send'\)return h\+\(\(typeof clsView==='function'\)/.test(IDX), '  탭 단추와 그리는 자리');
is(/onclick="clsOpenFor\(\)">📮 보험사로 보내기/.test(IDX), '  고객 창 「🧾 청구」 에 「📮 보험사로 보내기」');
is(/intent: 'print'/.test(JS) && /pdfWait/.test(JS), '  PDF 는 intent:print · 시간 제한(4-1)');

console.log(bad ? '\n✗ ' + bad + '곳 틀림' : '\n✓ 보험사로 청구 보내기 — 모두 맞음');
process.exit(bad ? 1 : 0);
