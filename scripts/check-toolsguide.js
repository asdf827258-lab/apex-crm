/* check-toolsguide.js — 🧭 도구 맨 위 「지금 할 일」 (판 X640 · app/tools-guide.js)

   사장님 말씀 (2026-12-01) 「너무 메뉴가 많고, 이것들을 상황에 맞게 메뉴를 추천하고 방향성을 잡아주길 원하는거거든」

   재는 것 (진짜 apex-stage.js + tools-guide.js 를 가짜 창에서 돌림 — 서버 안 부름)
     [1] 싣는 줄 한 줄 — tlp-my.js 뒤 · </body> 앞
     [2] 길 한 줄 = apex-stage 표(BOX)의 단계 칸 그대로 · 칸마다 내 고객 수(팀원 것 · 거절 · 소개완료는 안 셈)
     [3] 지금 할 칸 — 오늘 약속 → 계약에 가까운 칸 → 고객 없으면 첫 연락 · 왜 골랐는지 한 줄
     [4] 그 칸 메뉴 셋(①②③) = 표의 차례 · 등급에 막힌 것 · 🙈 뺀 것은 안 섬 · 다음 칸 길
     [5] 안 서는 때 — 자동 점검 브라우저 · 찾는 중 · ✏️ 메뉴 정리 중 · 접으면 한 줄
     [6] 서버 직접 호출 없음 · 담는 곳은 이 기기(apex_tg_fold · apex_tg_my_<나>) + 내 계정 한 줄(tg_my)뿐
     [7] ✏️ 메뉴 배치 (판 X641) — 차례 바꾸기 · 빼기 · 찾아 더하기 · 처음대로(두 번) · ＋ 내 상황 칸 · 다른 기기에서 더 새로 고친 것이 이김 · 안 바꾼 칸은 표 그대로
     [8] 🧭 흐름 한눈에 (판 X1001) — 사장님 말씀 (2026-12-17) 「TA부터 -CS까지 … 그 순서대로 메뉴들을 밑에 내려서 도구 들어가면 바로 확인할 수 있도록」
         기본이 흐름 판 · 길 칸이 차례대로 다 섬 · 칸마다 그 칸 메뉴가 <b>전부</b>(더 보기 없음) · 지금 칸 하나만 👉 · AP 에 🧩 보험추천 ·
         그 밖에 칸을 누르면 그 메뉴가 펴짐 · 칸마다 ✏️ → 고친 뒤 흐름으로 돌아옴 · 「한 칸씩」 은 이 기기에 기억
     [4]·[7] 은 「한 칸씩」 판을 잽니다(apex_tg_view=one). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
const IX = R('app/index.html'), JS = R('app/tools-guide.js'), STG = R('apex-stage.js');

head('[1] 싣는 줄');
const tags = IX.match(/<script src="tools-guide\.js[^"]*"><\/script>/g) || [];
const iTag = IX.indexOf('<script src="tools-guide.js'), iMy = IX.indexOf('<script src="tlp-my.js');
is(tags.length === 1 && iMy > 0 && iTag > iMy && iTag < IX.lastIndexOf('</body>'), '한 번만 · tlp-my.js 뒤 · </body> 앞');

const TODAY = '2026-12-01';
function mk(o) {
  o = o || {};
  const store = o.one ? { apex_tg_view: 'one' } : {}, put = [], w = {
    TLP_Q: '', painted: 0, navigator: { webdriver: !!o.robot },
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    osEsc: s => String(s), tlpPaint: () => { w.painted++; }, setTimeout: () => 0,
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild: () => 0 }, querySelector: () => null },
    OS: { profile: { id: 'me' } }, OSC: { list: o.rows || [] },
    cuwToday: () => TODAY, cuwApptDay: a => String(a).slice(0, 10),
    navItemOf: id => (o.locked || []).indexOf(id) >= 0 ? null : { id, icon: '•', title: 'T_' + id },
    TLP_MY: { my: () => ({ hide: o.hide || [] }), ed: { on: !!o.edit } },
    navWho: () => 'me', toast: () => 0, Date,
    HOME_V2: { prefGet: k => (k === 'tg_my' ? o.acc : undefined), prefPut: (k, v) => put.push([k, JSON.parse(JSON.stringify(v))]) },
    NAV_WHEN: Object.assign({ zz_tool: 'know', yy_tool: 'know' }, ...(o.extra || []).map(id => ({ [id]: 'know' }))),
    navHit: (it, q) => (it.title + ' ' + it.id).indexOf(q) >= 0
  };
  w.tlpBodyHtml = () => '<ORIG>';
  w.window = w;
  vm.createContext(w);
  vm.runInContext(STG, w);
  vm.runInContext(JS, w);
  return { w, store, put };
}
const row = (id, stage, x) => Object.assign({ id, name: id, stage, advisor_id: 'me' }, x || {});
const BASE = [row('a', '미접촉'), row('b', '미접촉'), row('c', 'TA'), row('d', 'AP'), row('e', 'PC'), row('f', '계약완료'),
  row('g', '거절'), row('h', '소개완료'), row('t', 'CS', { advisor_id: 'other' })];

head('[2] 길 한 줄 — 표 그대로 · 내 고객 수');
let A = mk({ rows: BASE });
const G = A.w.TOOLS_GUIDE, BOX = A.w.APEX_STAGE.box;
is(!!G && JSON.stringify(G.path().map(x => x.i)) === JSON.stringify(BOX.map((b, i) => (b.st && b.st.length) ? i : -1).filter(i => i >= 0)), '길 칸 = apex-stage BOX 의 단계 칸(베끼지 않음)');
is(G.side().length === BOX.filter(b => !(b.st && b.st.length)).length && G.side().length >= 1, '단계 밖 칸(사후관리 · 언제나 · 법인 · 투자)은 「그 밖에」 로');
const C = G.tally(), ix = s => G.path().find(x => x.b.st.indexOf(s) >= 0).i;
is(C.n[ix('미접촉')] === 2 && C.n[ix('TA')] === 1 && C.n[ix('PC')] === 1 && C.n[ix('계약완료')] === 1, '칸마다 내 고객 수(미접촉 2 · TA 1 · PC 1 · 계약 뒤 1)');
/* 판 X858 · 사장님 말씀 (2026-12-12) 「pc가 청약」 — 옛 뜻 「CS」(청약 중)는 PC(청약) 칸이 받습니다(표 BOX 의 그 칸 st) */
is(ix('CS') === ix('PC') && C.n[ix('PC')] === 1, '팀원 고객(advisor_id 다름 · 옛 CS)은 안 셈 · 거절 · 소개완료도 안 셈');
{ const C2 = mk({ rows: BASE.concat([row('u', 'CS')]) }).w.TOOLS_GUIDE.tally();
  is(C2.n[ix('PC')] === 2, '내 고객 중 옛 뜻 「CS」 로 적힌 분은 PC(청약) 칸에 같이 셈 (판 X858)'); }

head('[3] 지금 할 칸');
is(G.rec(C).i === ix('PC') && /계약에 가장 가까워요/.test(G.rec(C).why), '오늘 약속이 없으면 계약에 가장 가까운 칸(PC) · 까닭 한 줄');
A = mk({ rows: BASE.concat([row('z', 'TA', { next_appt: TODAY + 'T14:00:00+09:00' })]) });
is(A.w.TOOLS_GUIDE.rec(A.w.TOOLS_GUIDE.tally()).i === ix('TA') && /오늘 약속 1분/.test(A.w.TOOLS_GUIDE.rec(A.w.TOOLS_GUIDE.tally()).why), '오늘 약속이 있는 분의 칸(TA)이 먼저');
A = mk({ rows: [] });
const r0 = A.w.TOOLS_GUIDE.rec(A.w.TOOLS_GUIDE.tally());
is(r0.i === ix('미접촉') && /고객을 넣으면/.test(r0.why), '고객이 없으면 첫 연락 칸 · 「고객을 넣으면 골라 드려요」(없는 숫자를 지어내지 않음)');

head('[4] 그 칸 메뉴 · 다음 길 (한 칸씩)');
A = mk({ rows: BASE, one: 1 });
let h = A.w.tlpBodyHtml();
const pcItems = BOX[ix('PC')].items;
const first3 = (h.match(/onclick="go\('([^']+)'\)"/g) || []).slice(0, 3).map(s => s.match(/go\('([^']+)'/)[1]);
is(JSON.stringify(first3) === JSON.stringify(pcItems.slice(0, 3)), '①②③ = 표(BOX) 의 그 칸 앞 셋 — ' + first3.join(' · '));
is(/tgMore\(\)/.test(h) && /class="tg-next" onclick="tgPick\(\d+\)"><span>다음 → <b>CS 관리·청구<\/b>/.test(h) && !/AP 만남·제안|CS 청약/.test(h), '「더 보기」 · 다음 → CS 관리·청구(판 X950 — 제안·청약 다음은 증권전달 · 관리 · 청구)');
is(/<ORIG>$/.test(h) && /^<div class="tg" id="tgCard">/.test(h), '맨 위에 한 칸 + 원래 도구 화면 그대로 아래');
A = mk({ rows: BASE, hide: [pcItems[0]], locked: [pcItems[1]], one: 1 });
const f2 = (A.w.tlpBodyHtml().match(/onclick="go\('([^']+)'\)"/g) || []).slice(0, 1).map(s => s.match(/go\('([^']+)'/)[1]);
is(f2[0] === pcItems[2], '🙈 뺀 메뉴 · 등급에 막힌 메뉴는 안 섬(다음 것이 ①로)');
A = mk({ rows: BASE, one: 1 });
A.w.tgPick(ix('계약완료'));
h = A.w.tlpBodyHtml();
is(/✋ 고르신 칸/.test(h) && /tgPick\(-1\)/.test(h) && A.w.painted === 1, '다른 칸을 누르면 그 칸 · 「추천 칸으로」 돌아가는 길');

head('[5] 안 서는 때');
is(mk({ robot: true, rows: BASE }).w.tlpBodyHtml() === '<ORIG>', '자동 점검 브라우저 — 예전 도구 화면 그대로');
A = mk({ rows: BASE }); A.w.TLP_Q = '연금';
is(A.w.tlpBodyHtml() === '<ORIG>', '찾는 중에는 안 섬');
is(mk({ rows: BASE, edit: true }).w.tlpBodyHtml() === '<ORIG>', '✏️ 메뉴 정리 중에는 안 섬');
A = mk({ rows: BASE }); A.w.tgFold(true);
h = A.w.tlpBodyHtml();
is(/tgFold\(false\)/.test(h) && !/tgCard/.test(h) && A.store.apex_tg_fold === '1', '접으면 한 줄(「펴기」) · 이 기기에만 기억');
A.w.tgFold(false); is(!('apex_tg_fold' in A.store) && /tgCard/.test(A.w.tlpBodyHtml()), '펴면 다시 섬');

head('[6] 담는 곳');
is(!/sb\.|\.from\(|\.rpc\(|fetch\(/.test(JS), '서버 직접 호출 없음');
is((JS.match(/prefPut\('([^']+)'/g) || []).join() === "prefPut('tg_my'" && /apex_tg_my_/.test(JS) && /apex_tg_fold/.test(JS), '이 기기(apex_tg_fold · apex_tg_my_<나>) + 내 계정 한 줄(tg_my)뿐 — tlp-my 와 같은 자리');
is(/\.tg-fi\{[^}]*min-height:44px/.test(JS) && /\.tg-row\{[^}]*min-height:52px/.test(JS) && /\.tg-ib\{[^}]*min-width:44px;min-height:44px/.test(JS), '누르는 칸은 44px 이상(폰 손가락)');

head('[7] ✏️ 메뉴 배치');
A = mk({ rows: BASE, one: 1 });
const TA = ix('TA'), taBase = BOX[TA].items.slice();
A.w.tgPick(TA); A.w.tgEdit();
h = A.w.tlpBodyHtml();
is(/class="tg-ed"/.test(h) && (h.match(/tgMv\('/g) || []).length === taBase.length * 2 && /id="tgAddQ"/.test(h), '고치는 판 — 줄마다 ↑ ↓ 빼기 · 찾아 더하는 칸');
A.w.tgMv(taBase[1], -1);
let ids = A.w.TOOLS_GUIDE.items(BOX[TA]).map(x => x.id);
is(ids[0] === taBase[1] && ids[1] === taBase[0] && A.put.length === 1 && A.put[0][0] === 'tg_my', '↑ 로 차례 바꿈 → 내 계정 한 줄(tg_my)에 담음');
A.w.tgDrop(taBase[2]);
is(A.w.TOOLS_GUIDE.items(BOX[TA]).every(x => x.id !== taBase[2]), '빼기');
A.w.tgAddFind('zz');
A.w.tgAdd('zz_tool');
ids = A.w.TOOLS_GUIDE.items(BOX[TA]).map(x => x.id);
is(ids[ids.length - 1] === 'zz_tool', '찾아서 더하기(맨 뒤에)');
is(JSON.stringify(A.w.TOOLS_GUIDE.items(BOX[ix('AP')]).map(x => x.id)) === JSON.stringify(BOX[ix('AP')].items), '안 바꾼 칸(AP)은 표 그대로');
A.w.tgReset();
is(!!A.w.TOOLS_GUIDE.my().box['st:TA'], '처음대로 — 한 번 누르면 묻기만');
A.w.tgReset();
is(!A.w.TOOLS_GUIDE.my().box['st:TA'] && JSON.stringify(A.w.TOOLS_GUIDE.items(BOX[TA]).map(x => x.id)) === JSON.stringify(taBase), '두 번 누르면 표 그대로 돌아옴');
A.w.tgEditDone();
A.w.tgOwnStart(true);
A.w.document.getElementById = id => id === 'tgOwnName' ? { value: ' 개척 ' } : null;
A.w.tgOwnNew();
const own = A.w.TOOLS_GUIDE.my().own;
const ob = A.w.TOOLS_GUIDE.boxes()[BOX.length];
is(own.length === 1 && own[0].t === '개척' && ob && ob.own === own[0].k && A.w.TOOLS_GUIDE.S.edit && A.w.TOOLS_GUIDE.S.pick === BOX.length, '＋ 내 상황 「개척」 — 빈 칸이 생기고 바로 메뉴 배치로');
A.w.tgAdd('yy_tool');
h = A.w.tlpBodyHtml();
is(A.w.TOOLS_GUIDE.items(ob).map(x => x.id).join() === 'yy_tool' && /📁 개척/.test(h), '내 칸에 메뉴를 넣음 · 「그 밖에」 에 📁 개척');
is(A.w.TOOLS_GUIDE.rec(A.w.TOOLS_GUIDE.tally()).i === ix('PC'), '내 칸이 생겨도 추천 칸 고르기는 그대로');
A.w.tgOwnDel(); A.w.tgOwnDel();
is(!A.w.TOOLS_GUIDE.my().own.length && !A.w.TOOLS_GUIDE.my().box['own:' + own[0].k], '내 칸 지우기(두 번) — 칸과 그 배치가 같이 사라짐');
A = mk({ rows: BASE, acc: { box: { 'st:TA': ['zz_tool'] }, own: [], at: Date.now() + 1000 } });
is(A.w.TOOLS_GUIDE.items(BOX[TA]).map(x => x.id).join() === 'zz_tool' && /zz_tool/.test(A.store.apex_tg_my_me || ''), '다른 기기에서 더 새로 고친 배치가 이김(받아서 이 기기에도 둠)');

head('[8] 🧭 흐름 한눈에 (판 X1001)');
{
  /* 칸 하나 = <section …>…</section> · 그 안의 go('…') 차례가 그 칸 메뉴 */
  const cols = html => (html.match(/<section class="tg-col[^"]*" data-tg-col="[^"]*">[\s\S]*?<\/section>/g) || [])
    .map(x => ({ name: x.match(/data-tg-col="([^"]*)"/)[1], now: /class="tg-col now"/.test(x) || /👉 지금/.test(x),
      ids: (x.match(/go\('([^']+)'\)/g) || []).map(y => y.match(/go\('([^']+)'/)[1]) }));
  A = mk({ rows: BASE });
  const G8 = A.w.TOOLS_GUIDE, P8 = G8.path();
  let h8 = A.w.tlpBodyHtml(), K = cols(h8);
  is(/^<div class="tg tg-fl" id="tgCard">/.test(h8) && /<ORIG>$/.test(h8), '들어가면 바로 흐름 판(기본) — 원래 도구 화면은 그대로 아래');
  is(K.length === P8.length && K.length >= 5 && K.map(c => c.name).join('›') === P8.map(x => ({ '미접촉': '첫 연락', 'TA': 'TA 약속', 'AP': 'AP 만남·보장분석', 'PC': 'PC 제안·청약', '계약완료': 'CS 관리·청구' })[x.b.st[0]]).join('›'),
    '길 칸이 차례대로 다 섬 — ' + K.map(c => c.name).join(' › '));
  is(K.every((c, k) => JSON.stringify(c.ids) === JSON.stringify(G8.items(P8[k].b).map(x => x.id))) && K[2].ids.length >= 10 && !/tgMore\(\)/.test(h8),
    '칸마다 그 칸 메뉴가 전부 아래로(「더 보기」 없음) — ' + K.map(c => c.ids.length).join(' · ') + '개');
  is(K.filter(c => c.now).length === 1 && K[P8.findIndex(x => x.i === G8.rec(G8.tally()).i)].now, '👉 지금 — 추천 칸 하나만(오늘 약속 → 계약에 가까운 칸)');
  is(K.find(c => /^AP/.test(c.name)).ids.indexOf('reco') >= 0, 'AP 칸에 🧩 보험추천 · 가족 한 장');
  A = mk({ rows: BASE, hide: [pcItems[0]], locked: [pcItems[1]] });
  const pc8 = cols(A.w.tlpBodyHtml()).find(c => /^PC/.test(c.name)).ids;
  is(pc8.indexOf(pcItems[0]) < 0 && pc8.indexOf(pcItems[1]) < 0 && pc8[0] === pcItems[2], '🙈 뺀 메뉴 · 등급에 막힌 메뉴는 흐름 판에도 안 섬');
  A = mk({ rows: BASE });
  const sd = A.w.TOOLS_GUIDE.side()[0];
  A.w.tgPick(sd.i); h8 = A.w.tlpBodyHtml();
  const pk = (h8.match(/<div class="tg-pk">[\s\S]*$/) || [''])[0];
  is(/class="tg tg-fl"/.test(h8) && JSON.stringify((pk.match(/go\('([^']+)'\)/g) || []).map(y => y.match(/go\('([^']+)'/)[1])) === JSON.stringify(A.w.TOOLS_GUIDE.items(sd.b).map(x => x.id)),
    '「그 밖에」 칸을 누르면 흐름 판 아래에 그 칸 메뉴가 펴짐');
  A.w.tgPick(-1); is(!/class="tg-pk"/.test(A.w.tlpBodyHtml()), '한 번 더 누르면 접힘');
  const ta8 = P8.find(x => x.b.st[0] === 'TA').i;
  A.w.tgEditAt(ta8); h8 = A.w.tlpBodyHtml();
  is(/class="tg-ed"/.test(h8) && A.w.TOOLS_GUIDE.S.pick === ta8, '칸마다 ✏️ — 그 칸 메뉴 배치가 열림');
  A.w.tgMv(BOX[ta8].items[1], -1); A.w.tgEditDone(); h8 = A.w.tlpBodyHtml();
  is(/class="tg tg-fl"/.test(h8) && cols(h8).find(c => /^TA/.test(c.name)).ids[0] === BOX[ta8].items[1], '「다 했어요」 → 흐름 판으로 돌아오고 바꾼 차례가 그 칸에 섬');
  A.w.tgView(1); h8 = A.w.tlpBodyHtml();
  is(A.store.apex_tg_view === 'one' && /^<div class="tg" id="tgCard">/.test(h8) && /tgView\(0\)/.test(h8), '「한 칸씩」 — 예전 판 · 이 기기에 기억 · 「한눈에」 로 돌아가는 단추');
  A.w.tgView(0);
  is(!('apex_tg_view' in A.store) && /class="tg tg-fl"/.test(A.w.tlpBodyHtml()), '「한눈에」 — 다시 흐름 판');
}

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 상황 → 메뉴 셋 → 다음 길 · 칸마다 내 배치 · 내 상황 칸 · 표는 apex-stage 한 곳');
process.exit(bad ? 1 : 0);
