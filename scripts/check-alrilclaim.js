/* 🩺 고지체크 — CRM 메인 메뉴 한 곳 (판 X574·X582 · 사장님 말씀 2026-11-26 「CRM 메뉴 나누길 원해」 → 같은 날
   「예외질환 목록을 아예 없애고, 단숨에 고지체크가 메인메뉴가 되고 여기 안에서 예외질환에 맞는 상품까지 찾아서 연계해서 알려주라고」)

   고지체크 진료분석(jinryo.html)은 맨 위 메뉴 「📋 알릴의무 · 💰 보험금 찾아줌 · 🧾 청구 한 건」 을 가졌고,
   알릴의무 안에서 예외질환에 맞는 가입 가능한 회사 → 이번 달 소식지 상품 이름까지 바로 나온다(고지체크 v20).
   CRM 은 그 한 곳을 메인 메뉴 「🩺 고지체크」 로 연다.

   지키는 것
     1. 메뉴 「하루 시작」 홈 바로 아래에 「고지체크」 하나 — 보험금 찾아줌 · 예외질환 인수확인은 메뉴에서 숨김(화면은 그대로 열림)
     2. 화면 id 는 그대로(med_disclosure · ref_hidden · ref_underwrite) — 찾기 낱말·영업 한 바퀴·점검이 id 로 가리킨다
     3. 고지체크는 jinryo.html#goji, 보험금 찾아줌은 jinryo.html#claim 을 연다 (서로 바뀌면 안 된다)
     4. 원래 있던 것을 지우지 않는다 — AI 「알릴의무 필터」 · 「내보험찾아줌」 링크 그대로 (6번)
     5. 고객 PDF 는 그 기기 안에서만 읽는다고 화면이 말한다 (3번)
     6. index.html 에는 script 한 줄만
   node scripts/check-alrilclaim.js */
'use strict';
const fs = require('fs'), path = require('path');
const R = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
let bad = 0;
const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m.replace(/<\/?b>/g, '')); if (!c) bad++; };

const IDX = R('app/index.html');
const JS = R('app/apex-alril-claim.js');
const OPEN = R('app/apex-goji-open.js');

console.log('\n① 메뉴');
const tabsSrc = IDX.slice(IDX.indexOf('var TABS=['));
const groups = [];
tabsSrc.slice(0, tabsSrc.indexOf('\n];') > 0 ? tabsSrc.indexOf('\n];') : 200000).replace(/\{group:'([^']+)'[\s\S]*?items:\[([\s\S]*?)\n \]\}/g, (m, g, body) => {
  const ids = []; body.replace(/\{id:'([^']+)'[^}]*?title:'([^']+)'[^}]*\}/g, (x, id, t) => { ids.push({ id, t, hide: /hide:true/.test(x) }); }); groups.push({ g, ids });
});
const where = id => { for (const G of groups) { const k = G.ids.findIndex(x => x.id === id); if (k >= 0) return { G, k, t: G.ids[k].t, hide: G.ids[k].hide }; } return null; };
const A = where('med_disclosure'), B = where('ref_hidden'), U = where('ref_underwrite');
is(!!A && A.t === '알릴의무/보험금찾아줌', '  med_disclosure 메뉴 이름 = 「알릴의무/보험금찾아줌」 (' + (A && A.t) + ')');
/* ★ 판 X981 — 사장님이 「메인 메뉴」 결정(2026-11-26)을 바꾸셨다 (2026-12-16 「하루 시작 더 줄이기」 →
   메뉴 목록에서 빼고 고객 창 단계 도구 · 하루 도구 판에서 열기). 그래서 「메인 메뉴인가」 대신 <b>가는 길이 남았나</b>를 잽니다 (8번). */
is(!!A && A.G.g === '하루 시작' && A.hide, '  메뉴 목록에서는 숨김 — 「하루 시작」 갈래 안에 id 는 남음 (' + (A && A.G.g + ' hide=' + A.hide) + ')');
const DAYHUB = (IDX.match(/\n day_hub:\{[\s\S]*?\]\}\]\},/) || [''])[0];
is(/\{id:'med_disclosure',d:'[^']+'\}/.test(DAYHUB), '  「🗂 하루 도구」 판에 한 줄로 선다 (메뉴에서 한 번 눌러 가는 길)');
const STG = fs.readFileSync('apex-stage.js', 'utf8'), CUS = fs.readFileSync('app/cus-v2.js', 'utf8');
is(/\{when:'PC'[\s\S]*?items:\[[^\]]*'med_disclosure'/.test(STG), '  고객 창 PC(청약) 단계 도구에 있다 (apex-stage)');
is(/\{ tab: 'med_disclosure' \}/.test(CUS), '  고객 「건강 문제」 에서도 열린다 (cus-v2)');
is(!!B && B.hide, '  보험금 찾아줌은 메뉴에서 숨김(고지체크 안에 있음) · 화면 id 는 남음');
is(!!U && U.hide, '  예외질환 인수확인(목록) 메뉴는 숨김 · 화면 id 는 남음');
is(!IDX.includes("['ref_underwrite','⚠️'") && !IDX.includes("['ref_hidden','💰'"), '  안내 칩에도 숨긴 두 메뉴가 없다');
is(groups.filter(G => G.ids.some(x => x.id === 'med_disclosure')).length === 1, '  고지체크가 메뉴에 <b>한 번만</b>');

console.log('\n② 여는 곳');
is(/med_disclosure:\s*\{\s*hash:\s*'goji'/.test(JS), '  고지체크 → jinryo.html#goji');
is(/ref_hidden:\s*\{\s*hash:\s*'claim'/.test(JS), '  보험금 찾아줌 → jinryo.html#claim');
is(/https:\/\/apex-hb-goji\.netlify\.app\/jinryo\.html/.test(JS), '  고지체크 진료분석(한 곳)을 연다 — 앱에 복사본을 두지 않는다');
is(/CUSTOM\.unshift\(\{ tab: 'med_disclosure'/.test(JS) && /CUSTOM\.unshift\(\{ tab: 'ref_hidden'/.test(JS), '  두 화면 <b>맨 위</b>에 붙는다(CUSTOM.unshift)');
is(/target="_blank" rel="noopener"/.test(JS), '  「새 창으로 크게」 가 있다');
/* ▶ 판 X1027 — 사장님 「알릴의무/보험금 찾아줌 하면, 바로 들어가지도록 해 어디 안 거치고」 → 이제는 <b>바로</b> 섭니다.
   (전에는 「누를 때만」 을 쟀습니다 — 그 결정을 사장님이 바꾸셨고) */
is(/<iframe data-alc[^>]*src="' \+ src \+ '"/.test(JS) && !/<iframe data-alc[^>]*hidden/.test(JS) && !/alcOpen/.test(JS), '  메뉴를 누르면 진료분석이 <b>바로</b> 선다 — 「이 화면 안에서 열기」 를 한 번 더 누르지 않는다');
is(/ASK_BTN\s*=\s*'[^']*gojiOpen\(\\'ask\.html\\'\)[^']*상품찾아줌/.test(JS) && /GOJI_AUTH \+ ASK_BTN/.test(JS), '  🔎 상품찾아줌 단추 — CRM 로그인을 이어 고지체크 ask.html 을 엶(판 X1027)');
/* 판 X930 — 카드가 둘 서던 것을 한 장으로 합쳐, 본인인증 단추가 고지체크 카드 <b>안</b>에 섭니다. 어느 파일이 세우나가 아니라
   「그 화면에 그 길이 있나」 를 잽니다 (8번 · 자는 무엇을 지키는가) */
is(/GOJI_AUTH\s*=\s*'[^']*onclick="gojiOpen\(\)"/.test(JS) && /id === 'med_disclosure' \? GOJI_AUTH/.test(JS) && /id="gjo_msg"/.test(JS) && /window\.gojiOpen\s*=/.test(OPEN),
  '  고객 본인인증으로 여는 단추(gojiOpen)도 고지체크 화면에 — 고지체크 카드 안에 한 줄');

console.log('\n③ 지우지 않았나 (6번)');
is(/gen\('med_disclosure','med_disclosure','📋','알릴의무 필터'/.test(IDX), '  AI 「알릴의무 필터」 그대로');
is(/\{tab:'ref_hidden',icon:'💰',title:'숨은 보험금 찾기'/.test(IDX), '  「내보험찾아줌」 링크 카드 그대로');
is(/'알릴의무':'med_disclosure'/.test(IDX) && /'고지체크':'med_disclosure'/.test(IDX), '  찾기 낱말 「알릴의무」 그대로 + 「고지체크」');

console.log('\n④ 고객 자료 (3번)');
is(/이 기기 안에서만 읽고 서버로 보내지 않습니다/.test(JS), '  PDF 는 기기 안에서만 읽는다고 말한다');
is(!/fetch\(|localStorage|sessionStorage/.test(JS), '  이 파일은 서버를 부르지도, 아무것도 저장하지도 않는다');

console.log('\n⑤ index.html 은 한 줄');
is((IDX.match(/<script src="apex-alril-claim\.js\?v=\d+[a-z]?"><\/script>/g) || []).length === 1, '  script 한 줄');

console.log(bad ? `\n✗ ${bad}건 실패` : '\n✓ 전부 통과');
process.exit(bad ? 1 : 0);
