#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-tacombo.js — ☎️ TA 스크립트 「찾아줌 + 할인 8단계 · 이관/DB」 (판 X1006)

   사장님 말씀 (2026-12-17) — 「ta 스크립트 자료 하나로 만들건데」 · 「CRM 으로 해」
     · 「ta스크립트에 이관 db도 넣어주고」 · 「컴퓨터로 보면 한눈에 안들어와」
     · 「인쇄본은 너무 작아서 글씨 크기를 키워 누구나 보고 따라할수 있게」

   못 박는 것 —
     ① 글은 ta-combo.js 한 곳이고 ta-script.html 은 싣고 부르기만 한다 (5번)
     ② 고객이 둘(이관 · 보장분석 신청 DB)이고 둘 다 여덟 단계다. 이관 1단계는 「담당이 바뀌어」 를 말한다
     ③ 전화에서 약 · 병명 · 주민번호를 묻지 않고, 시간 길이 · 금액을 장담하지 않는다 (1번)
        「금감원이 할인」 은 하지 말라는 줄(⚠ · 꼭 지킵니다)에만 있다
     ④ 컴퓨터(1100px 이상)에서 두 칸 · 폰은 한 칸
     ⑤ 인쇄 고르기에 한 줄이 있고, 인쇄는 이관 · DB 두 벌 · 대사 13.5px 이상 · 쪽 나눔
     ⑥ 공통 거절 스물여덟(apex-stage.js)의 제목을 다시 적지 않는다 — 이관에만 나오는 말만 둔다
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const src = fs.readFileSync(path.join(ROOT, 'ta-combo.js'), 'utf8');
const html = fs.readFileSync(path.join(ROOT, 'ta-script.html'), 'utf8');
const box = { window: {} }; box.window = box;
vm.runInNewContext(src, box);
const C = box.TA_COMBO;
is(!!C && typeof C.build === 'function' && typeof C.print === 'function', '① ta-combo.js 가 TA_COMBO(build · print)를 내놓는다');
is(/<script src="ta-combo\.js"><\/script>/.test(html), '① ta-script.html 이 ta-combo.js 를 싣는다');
is(/data-v="combo"/.test(html) && /TA_COMBO\.build\(comboCtx\(\)\)/.test(html), '① 대본 보기에 「찾아줌+할인 8단계」 단추가 있고 TA_COMBO.build 를 부른다');
is(!/받으실 돈, 덜 내실 돈 두 가지/.test(html), '① ta-script.html 에 8단계 글을 베껴 두지 않았다');

const X = { c: '홍길동', me: '김설계', src: 'GA통합센터에', when: '지난 10일', age: '50' };
const ig = C.steps(Object.assign({ m: 'ig' }, X)), db = C.steps(Object.assign({ m: 'db' }, X));
is(ig.length === 8 && db.length === 8, '② 이관 · DB 둘 다 여덟 단계다 (이관 ' + ig.length + ' · DB ' + db.length + ')');
is(/이어서 맡게/.test(ig[0].say.concat(ig[0].then||[]).join(' ')), '② 이관 1단계가 「이어서 맡게 됐다」 를 말한다');
is(/두 가지/.test(ig[0].then.join(' ')) && /두 가지/.test(db[0].then.join(' ')) && /뉴스 보셨습니까/.test(db[1].say[0]), '② 첫 10초 훅 — 1단계에 「두 가지」 · 2단계가 「뉴스 보셨습니까?」 쉬운 질문 (사장님 말씀 「처음에 몰입도가 낮아서 고객이 거절할거 같아」)');
is(!/또 보험 바꾸라는 건가 싶으시잖아요|혹시 고객님도 그러셨습니까/.test(db.concat(ig).map(s => (s.say || []).join(' ')).join(' ')), '② 여는 말이 고객 입에 거절을 먼저 넣지 않는다(「바꾸라는 건가 싶으시죠?」 로 열지 않음)');
is(/GA통합센터에/.test((db[0].then || []).join(' ')) && /지난 10일/.test((db[0].then || []).join(' ')), '② DB 1단계에 고른 DB 의 신청 경로 · 신청일이 들어간다');
is(/홍길동/.test(ig[0].say[0]) && /김설계/.test(ig[0].say[0]), '② 고객명 · 내 이름이 대본에 들어간다');
const ages = ['20', '30', '40', '50', '60', '70'];
is(ages.every(a => C.steps(Object.assign({}, X, { m: 'db', age: a }))[2].say.length === 3), '② 나이대 여섯 모두 3단계 질문이 있다');

/* ③ 말하는 줄(say · then · cust · 첫마디)만 모아 본다 — ⚠ 줄 · 귀띔은 「하지 말 것」 을 적는 자리라 뺀다 */
const spoken = [];
for (const m of ['ig', 'db']) for (const a of ages) {
  const y = Object.assign({}, X, { m, age: a });
  C.steps(y).forEach(s => spoken.push(...(s.say || []), ...(s.then || []), s.cust || ''));
  C.first(y).forEach(f => spoken.push(...f.say));
  spoken.push(...C.direct(y));
}
C.MX.forEach(x => spoken.push(x.say)); C.IG_OBJ.forEach(o => spoken.push(o.one, o.say));
const said = spoken.join('\n');
is(!/고혈압|고지혈증|당뇨|복용|드시는 약|떼어 내|정형외과|한의원|용종/.test(said), '③ 전화에서 약 · 병명 · 검사를 묻지 않는다');
is(!/주민(등록)?번호를? (알려|불러|말씀해)|주민번호가 필요/.test(said) && /주민번호는 전화로 여쭙지 않습니다/.test(said), '③ 주민번호를 묻지 않고, 묻지 않는다고 말한다');
is(!/\d+\s*분이면|금방|\d+초만|\d+분만|잠깐이면/.test(said), '③ 시간 길이를 말하지 않는다');
is(!/무조건|100%|확실히 받|분명히|만\s*원은 나와|몇십만|대상이십니다/.test(said), '③ 금액 · 대상을 장담하지 않는다');
is(!/금감원이 할인|금융감독원이 할인/.test(said), '③ 「금감원이 할인」 은 말하는 줄에 없다(하지 말라는 줄에만)');
is(/갈아타/.test(db[6].tip) && /제97조/.test(db[6].warn || ''), '③ 점검 약속에 「갈아타기가 아님」 · 보험업법 제97조가 붙어 있다');

is(/min-width:1100px\)\{\.cb-g\{grid-template-columns:1fr 1fr/.test(src), '④ 컴퓨터(1100px 이상)에서 두 칸');
is(/\.cb-g\{display:grid;grid-template-columns:1fr;/.test(src), '④ 폰은 한 칸');
const scr = src.match(/\.cb-l\{[^}]*font-size:([\d.]+)px/); 
is(scr && +scr[1] >= 14, '④ 화면 대사 글씨가 14px 이상 (' + (scr && scr[1]) + 'px)');

is(/data-mode=\\?"combo\\?"/.test(html) && /PRINT_MODE==='combo'/.test(html), '⑤ 인쇄 고르기에 「찾아줌 + 할인 8단계 — 큰 글씨」 한 줄이 있고 buildPrint 가 그것을 그린다');
const P = C.print(Object.assign({}, X));
is(/이관 고객 — 찾아줌/.test(P) && /보장분석 신청 DB — 찾아줌/.test(P), '⑤ 인쇄에 이관 · DB 두 벌이 다 나온다');
const pl = src.match(/\.cp-l\{[^}]*font-size:([\d.]+)px/);
is(pl && +pl[1] >= 13.5, '⑤ 인쇄 대사 글씨가 13.5px 이상 (' + (pl && pl[1]) + 'px · 전에 정리본은 9pt)');
is(/\.cp\+\.cp\{break-before:page\}/.test(src), '⑤ 두 벌이 쪽을 나눠 시작한다');

const sb = { window: {} }; sb.window = sb;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'apex-stage.js'), 'utf8'), sb);
const titles = sb.APEX_STAGE.objList().map(o => String(o.title || '').replace(/\s/g, ''));
is(C.IG_OBJ.every(o => !titles.includes(o.q.replace(/[「」\s]/g, ''))), '⑥ 이관에만 나오는 말이 공통 거절 제목과 겹치지 않는다 (' + C.IG_OBJ.length + '가지)');

/* ⑦ 바로 본론 · 거절 창 (판 X1006 · 사장님 말씀 「앞에 이렇게 길면 … 바로 본론으로 딱 갈수 있도록 · 거절처리 창은 어디있어」) */
const keys = new Set(sb.APEX_STAGE.objList().map(o => o.key));
const sk = [].concat(...['db', 'ig'].map(m => [].concat(...C.STEP_OB[m])));
is(C.STEP_OB.db.length === 8 && C.STEP_OB.ig.length === 8 && sk.every(k => keys.has(k)), '⑦ 단계마다 거절 칩이 있고 모두 공통 거절 스물여덟의 열쇠다 (' + [...new Set(sk)].length + '가지 · 글은 다시 안 적음)');
const B = C.build(Object.assign({ m: 'db' }, X));
is(/data-cbo="1"[^>]*>🛡 거절 나왔어요/.test(B) && /TA_COMBO\.objOpen=function\(\)\{ objPicker\(\); \}/.test(html), '⑦ 맨 위 「🛡 거절 나왔어요」 가 거절 쪽지(objPicker)를 연다');
is(/id="cb-s0"/.test(B) && B.indexOf('id="cb-s0"') < B.indexOf('id="cb-s1"') && C.direct(Object.assign({ m: 'ig' }, X)).length === 3, '⑦ ⚡ 바로 본론 세 줄이 1단계보다 먼저 선다');
is((B.match(/data-cbj="\d"/g) || []).length === 9, '⑦ 바로 가기 단추가 본론 + 여덟 단계로 아홉');
is(/S\.view==='combo' \? 'none'/.test(html) && /if\(S\.view==='combo'\)\{ S\.infoOpen=false;/.test(html), '⑦ 8단계를 고르면 상담 정보 · 첫 화제 줄이 접혀 대본이 바로 선다');

console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 찾아줌 + 할인 8단계 · 이관/DB 가 섭니다');
process.exit(bad ? 1 : 0);
