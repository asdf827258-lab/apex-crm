/* 🧠 보장분석 전&후 만들기 › 제안서 설명자료 (판 X553 · app/ba-pd.js)
 * 사장님 말씀 2026-11-24 「AI 보장분석 이름을 없애고 보장분석 전후 만들기 안에 넣어서 관리하자」
 *
 * 브라우저 없이 vm 으로 ba-pd.js 를 실제로 돌려 봅니다 — 글자를 세지 않습니다.
 *  ★★ 막대 합계를 <b>앱이</b> 더하나 (AI 가 적은 합계를 안 믿는다 — 11-23 1,000원 오류)
 *  ★★ 자료에 없는 숫자를 「확인할 숫자」 로 올리나 · 자료에 있는 숫자는 안 올리나(헛것 금지 · 8번)
 *  ★★ 세금 장에 한도·세율 숫자가 서면 잡나 (CLAUDE.md 2번)
 *  ★★ 고객용 덱에는 대본·귀띔이 한 글자도 없나 · 설계사용에는 있나
 *  ★  고객 이름은 AI 주문에 안 들어가고 {고객} 자리표로 가나 (3번)
 *  ★  AI 가 쓴 <script> 같은 태그는 글자로만 서나
 *  ★  index.html — AI 보장분석이 목록에서 숨고 이름이 바뀌었나 · 세 칸 띠가 붙나 · 스크립트 한 줄
 *  ★★ [10] 판 X787 — 🧠 두뇌(팩트파인딩 → 상담 방향) · 📄 요약 · 💬 카톡 세 칸만 · 걷은 칸은 TAB_MOVED 로
 *  ⚠ 되돌림: 앱 합계를 AI 합계로 바꾸거나, 감사(audit)를 비우면 운다 — 아래 [되돌림] 이 직접 해 봅니다.
 */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SRC = fs.readFileSync(path.join(ROOT, 'app/ba-pd.js'), 'utf8');
const IDX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
let fail = 0;
const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fail++; };

function boot(code) {
  const ctx = { window: {}, CUSTOM: [], TAB_ELSEWHERE: {}, TAB_META: {}, console,
    document: { getElementById: () => null, addEventListener() {} }, setTimeout: () => 0 };
  ctx.window = ctx; vm.createContext(ctx); vm.runInContext(code, ctx);
  return ctx;
}
const PLAN = { title: '{고객}님 시험', slides: [
  { kind: 'cover', kick: '{고객}님', h1: '운전자보험 <em>4만 9천 원</em> 하나로', say: '{고객}님 안녕하세요?', tip: '★귀띔비밀', src: '', data: { lead: '정리', chips: ['🚗 운전'] } },
  { kind: 'money', kick: '돈', h1: '운전+집', say: '보세요?', tip: '★귀띔비밀2', src: '제안서',
    data: { rows: [{ label: '지금', sub: '1건', segs: [{ t: '삼성', v: 49000, c: 'old' }] },
                   { label: '바꾸면', sub: '2건', segs: [{ t: '운전', v: 11730, c: 'blue' }, { t: '집', v: 11590, c: 'teal' }] }],
            punch: { num: '-25,680', unit: '원', text: '적게' } } },
  { kind: 'table', kick: '세금', h1: '비과세 <script>alert(1)</script>', say: '?', tip: '', src: '',
    data: { head: ['', '요건'], rows: [['월적립식', '월 150만 원 이하']] } },
  { kind: 'steps', kick: '순서', h1: '순서', say: '?', tip: '', src: '약관을 따릅니다', data: { steps: [{ title: '심사', text: '…' }], qs: ['괜찮으세요?'] } }
] };

console.log('\n[1] 막대 합계는 앱이 더한다');
let C = boot(SRC);
const T = C.bapdT;
is(!!T && typeof T.deck === 'function' && typeof T.audit === 'function', 'ba-pd.js 가 vm 에서 돈다 · 들여다보는 문(bapdT)이 있다');
T.S.nameShow = '홍길동'; T.S.who = '담당';
T.S.src = '삼성 상해보험 월 49,000원 · 메리츠 운전자 11,730원';   /* 11,590 · 23,320 은 자료에 없다 */
const deckA = T.deck(PLAN, false), deckC = T.deck(PLAN, true);
is(deckA.indexOf('23,320원') >= 0, '「바꾸면」 줄 합계 23,320원 을 앱이 계산해 적는다 (11,730 + 11,590)');
is(/width:100\.0%[^>]*>삼성/.test(deckA), '가장 큰 줄(49,000)이 막대 100% 다 — 너비도 앱이 계산');

console.log('\n[2] 자료에 없는 숫자를 올리고, 있는 숫자는 안 올린다');
const F = T.audit(PLAN), ft = F.map(f => f.t).join('\n');
is(/「11,590」/.test(ft) || /11590/.test(ft), '자료에 없는 11,590 을 「확인할 숫자」 로 올린다');
is(!/「49,000」|「11,730」/.test(ft), '자료에 있는 49,000 · 11,730 은 안 올린다 (헛것 금지 · 8번)');
is(/세금 이야기에 숫자/.test(ft), '세금 장의 「월 150만 원」 을 잡는다 (CLAUDE.md 2번)');
is(F.some(f => f.k === 'last'), '마지막 칸 「장끼리 숫자가 같은지」 를 사람이 누르게 한다');
is(!/「-?25,680」/.test(ft) && !F.some(f => /^pn/.test(f.k)), '막대 합계의 차이(25,680)는 앱이 맞춘 값이라 안 올린다');
{
  /* 11-23 의 1,000원 어긋남 — 큰 글씨 차액이 막대와 다르면 잡아야 한다 */
  const P2 = JSON.parse(JSON.stringify(PLAN)); P2.slides[1].data.punch.num = '-24,680';
  const F2 = T.audit(P2);
  is(F2.some(f => /^pn/.test(f.k) && /25,680/.test(f.t)), '큰 글씨 차액을 1,000원 틀리게 적으면 잡고, 앱이 더한 25,680 을 알려 준다');
}

console.log('\n[3] 고객용에는 대본·귀띔이 없다');
is(deckA.indexOf('id="cheat"') >= 0 && deckA.indexOf('id="drawer"') >= 0, '설계사용에는 대본 서랍·대본 요약이 있다');
is(deckC.indexOf('id="cheat"') < 0 && deckC.indexOf('id="drawer"') < 0 && deckC.indexOf('대본 (S)') < 0, '고객용에는 대본 서랍·대본 요약·대본 단추가 없다');
is(/#cheat,#drawer\{display:none!important\}/.test(deckC), '고객용은 인쇄에서도 대본을 숨긴다');

console.log('\n[4] 이름 · 태그');
is(deckA.indexOf('홍길동님') >= 0 && deckA.indexOf('{고객}') < 0, '{고객} 자리표를 이 브라우저에서 이름으로 바꾼다');
is(/\[고객 이름\] 쓰지 않는다/.test(SRC) && !/user\s*=.*nameShow/.test(SRC), 'AI 주문에는 이름 대신 {고객} 만 간다 (3번)');
is(deckA.indexOf('<script>alert(1)') < 0 && deckA.indexOf('&lt;script&gt;') >= 0, 'AI 가 쓴 <script> 는 글자로만 선다');
is(/요건 충족 시/.test(T.brain) && /한도·나이·개월·세율 숫자는 화면에 적지 않는다/.test(T.brain), '두뇌 규칙에 세금 2번(요건만 · 숫자 금지)이 들어 있다');
is(/연금은 상품부터 시작하지 않는다/.test(T.brain), '두뇌 규칙에 연금 풀어가는 순서가 들어 있다');

console.log('\n[5] 본체 — AI 보장분석이 전&후 만들기 안으로');
is(/\{id:'bojang',icon:'📑',title:'보장분석 AI 리포트',cnt:'',hide:true/.test(IDX), 'AI 보장분석은 목록에서 숨고 이름이 「보장분석 AI 리포트」 다 (지운 게 아니다 · 6번 · 판 X1123 옛 이름 「전&후 만들기」 걷음)');
is(/\{id:'bapd',[^}]*hide:true/.test(IDX), '제안서 설명자료 칸이 있다 (찾기·주소로 열린다)');
is(IDX.indexOf("title:'AI 보장분석'") < 0 && IDX.indexOf("'bojang','📑','AI 보장분석'") < 0, '메뉴·칩에 「AI 보장분석」 이름표가 안 남았다');
is(/onclick="bapdSw\('bapd:brain'\)"/.test(IDX) && /onclick="bapdSw\('bapd:sum'\)"/.test(IDX) && /onclick="bapdSw\('bapd:kakao'\)"/.test(IDX) && !/bapdSw\('bojang'\)/.test(IDX), '전·후 만들기 떠 있는 띠에 🧠 · 📄 · 💬 세 칸이 있다 (판 X787 — 📑 AI 리포트는 걷음)');
is(/if\(typeof e\.html==='function'\)return e\.html\(\);/.test(IDX), '머리띠 표(TAB_ELSEWHERE)가 세 칸 띠를 그릴 수 있다');
is((IDX.match(/<script src="ba-pd\.js"><\/script>/g) || []).length === 1, 'ba-pd.js 는 한 줄로 한 번만 싣는다');
is(C.CUSTOM.length === 1 && C.CUSTOM[0].tab === 'bapd' && typeof C.TAB_ELSEWHERE.bapd.html === 'function' && !C.TAB_ELSEWHERE.bojang, '화면 등록은 CUSTOM 한 줄 · 머리띠는 bapd 하나 (판 X787 — bojang 은 TAB_MOVED 로)');
const sw = C.TAB_ELSEWHERE.bapd.html();
is(/🔀 컨설팅 자료/.test(sw) && /🧠 윤시현의 두뇌/.test(sw) && /📄 AI 제안서 요약/.test(sw) && /💬 카카오톡용 요약/.test(sw) && !/📑 AI 리포트|제안서 설명자료/.test(sw) && /bapd-sw-b on[^>]*>🧠/.test(sw), '머리 띠 = 🔀 · 🧠 · 📄 · 💬 네 칸 · 처음은 🧠 두뇌에 불 (판 X787)');

console.log('\n[되돌림] 일부러 망가뜨리면 우나');
{
  /* ① 앱 합계를 빼고 AI 가 준 punch 만 믿게 하면 23,320 이 사라져야 한다 */
  const bad1 = SRC.replace("won(tot[i]) + '원</small>", "'</small>"); if (bad1 === SRC) is(false, '① 되돌림 자리를 못 찾았다');
  const B1 = boot(bad1).bapdT; B1.S.src = T.S.src;
  is(B1.deck(PLAN, false).indexOf('23,320원') < 0, '① 앱 합계를 지우면 [1] 이 운다');
  /* ② 감사를 비우면 11,590 을 못 잡아야 한다 */
  const bad2 = SRC.replace("if (src.indexOf(d) < 0) F.push(", "if (false) F.push(");
  const B2 = boot(bad2).bapdT; B2.S.src = T.S.src;
  is(!/11590|11,590/.test(B2.audit(PLAN).map(f => f.t).join('')), '② 숫자 대조를 끄면 [2] 가 운다');
  /* ③ 고객용 가림을 빼면 대본 서랍이 남아야 한다 */
  const bad3 = SRC.replace("(client ? '' : '<aside id=\"drawer\">", "('' + '<aside id=\"drawer\">");
  const B3 = boot(bad3).bapdT;
  is(B3.deck(PLAN, true).indexOf('id="drawer"') >= 0, '③ 고객용 가림을 빼면 [3] 이 운다');
}

console.log('\n[6] 전·후 만들기 <b>안에</b> 연다 (판 X556 · 사장님 말씀 2026-11-25 「보장분석 전후 만들기 클릭하면 그 안에 배치해줘」)');
{
  const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');
  is(/id="tabDir" onclick="baParentSub\('bapd:brain'\)"/.test(BA) && /id="tabPd" onclick="baParentSub\('bapd:sum'\)"/.test(BA) && /id="tabKk" onclick="baParentSub\('bapd:kakao'\)"/.test(BA) && !/tabAiRep/.test(BA),
     '전·후 만들기 위 띠에 🧠 윤시현의 두뇌 · 📄 제안서 요약 · 💬 카톡 요약 세 칸이 선다 (판 X787)');
  is(/function baTabsPaint\(\)/.test(BA) && /baTabsPaint\(\);/.test(BA) && !/getElementById\('tabEdit'\)\.className=/.test(BA),
     '위 띠 불 켜기는 baTabsPaint 한 곳 — 두 칸이 열리면 만들기·보여주기·요청서는 꺼진다 (5번)');
  is(/if\(window\.BA_SUB\)\{window\.BA_SUB='';[\s\S]{0,120}parent\.baSubClose\(1\)/.test(BA),
     '만들기·보여주기·요청서를 누르면 열린 두 칸이 닫힌다');
  is(/<div id="baSub" class="ba-sub"/.test(IDX) && /#baScreen \.ba-sub\.on\{display:block\}/.test(IDX),
     '본체 껍데기(#baScreen) 안에 두 칸이 열릴 자리(#baSub)가 있다');
  is(/if\(typeof baSubClose==='function'\)baSubClose\(\);/.test(IDX), '← 워크스페이스 로 나가면 안에서 연 것도 닫힌다');
  is(/\['tabDir','tabPd','tabKk'\]\.forEach\(function\(id\)\{var b=document\.getElementById\(id\);if\(b\)b\.style\.display=\(S\.mode==='show'&&!sub\)\?'none':'';\}\);/.test(BA),
     '👤 고객에게 보여주기에서는 두 칸을 숨긴다 — 발표 무대 크기를 안 줄인다 (check-bafix12)');
  const OPEN = "if (baOn()) { if (id === 'frmake') window.baSubClose(); else window.baSubOpen(id); return; }";
  is(SRC.indexOf(OPEN) >= 0 && /window\.baSubOpen = function/.test(SRC),
     '껍데기가 떠 있으면 📑·🧠 는 밖으로 안 나가고 그 안에 그린다 · 없으면 예전처럼 제 화면');
  is(/d\.querySelector\('\.bapd-sw'\)\) d\.innerHTML = ''/.test(SRC), '바깥에 같은 화면이 그려져 있으면 비운다 — id 두 벌 막기');
  const bad4 = SRC.replace(OPEN, '');
  is(bad4 !== SRC && bad4.indexOf(OPEN) < 0, '④ 안에서 여는 길을 끊으면 [6] 이 운다');
}

console.log('\n[7] 👂 고객이 한 말 · 📄 제안서 6개 · 💬 카톡 설명 (판 X566 · 사장님 말씀 2026-11-25 「질문을 선택할수 있도록 … 가입설계서 갯수를 더 늘려줘 … 고객이 한말들을 인식하는지가 중요 … 제안서 별로 카카오톡으로」)');
{
  const K = boot(SRC), Q = K.bapdT;
  is(Q.maxpr === 6, '제안서는 6개까지 받는다 (예전 3)');
  for (let i = 0; i < 8; i++) K.bapdAdd('pr', { files: [{ name: '제안' + i + '.pdf', size: 1024, type: 'application/pdf' }], value: '' });
  is(Q.S.files.pr.length === 6, '여덟 개를 넣으면 여섯 개만 들어간다 — 지금 ' + Q.S.files.pr.length + '개');
  const chips = [].concat.apply([], Q.said.map(g => g[1]));
  is(chips.length >= 12 && chips.indexOf('보험료가 부담돼요') >= 0 && chips.indexOf('해지하면 손해 아니에요?') >= 0, '고를 수 있는 고객 말이 ' + chips.length + '개 — 걱정·보험료·지금 보험·가입 네 갈래');
  is(/\[고객이 한 말 — 하나도 빼지 말고 각각 답한다/.test(SRC) && /"heard":\[\{"said"/.test(SRC), 'AI 주문에 고른 말을 하나씩 넣고, 말마다 「몇 장에서 어떻게」 를 받는다');
  /* 고른 말 둘 중 하나만 답했으면 빠진 말을 확인 칸으로 */
  Q.S.src = T.S.src; Q.S.saidUsed = ['보험료가 부담돼요', '해지하면 손해 아니에요?'];
  Q.S.concept = { heard: [{ said: '보험료가 부담돼요', where: '2장', how: '하루로 치면 얼마인지' }] };
  const H = Q.audit(PLAN).map(f => f.t).join('\n');
  is(/「해지하면 손해 아니에요\?」 — 답한 장이 없습니다/.test(H) && !/「보험료가 부담돼요」 — 답한/.test(H), '답 안 한 말만 「답한 장이 없습니다」 로 올린다');
  Q.S.concept.heard.push({ said: '해지하면 손해 아니에요', where: '9장', how: '…' });
  is(/9장에 답했다는데 자료는 4장/.test(Q.audit(PLAN).map(f => f.t).join('\n')), '없는 장(9장)을 가리키면 잡는다');
  /* 카톡 — 숫자·세금 점검을 메시지에도, 확인 전엔 복사가 잠긴다 */
  Q.S.plan = PLAN; Q.S.nameShow = '홍길동';
  Q.S.kakao = [{ file: '제안0.pdf', title: '운전자', msg: '{고객}님, 월 11,730원으로 … 비과세는 월 150만 원까지예요. 어떠세요?' }];
  Q.S.flags = Q.audit(PLAN); Q.S.ok = {};
  const KF = Q.S.flags.map(f => f.t).join('\n');
  is(/카톡 1\(제안0\.pdf\) 세금 이야기에 숫자/.test(KF), '카톡 메시지의 세금 숫자도 잡는다 (2번)');
  const kh = Q.kakao();
  is(kh.indexOf('홍길동님') >= 0 && kh.indexOf('{고객}') < 0, '카톡 글의 {고객} 을 이 브라우저에서 이름으로 바꾼다');
  is(/disabled onclick="bapdKkCopy\(0\)"/.test(kh), '확인 칸을 다 누르기 전에는 복사 단추가 잠겨 있다');
  Q.S.flags.forEach(f => { Q.S.ok[f.k] = true; });
  is(/class="btn btn-primary" onclick="bapdKkCopy\(0\)"/.test(Q.kakao()), '다 누르면 복사가 열린다');
  is(/약관과 상품설명서를 따르며, 가입은 심사 결과에 따라/.test(Q.kk) && /세금 한도·세율 숫자/.test(Q.kk), '카톡 규칙에 끝맺음 안내 줄 · 세금 숫자 금지가 들어 있다');
  /* 되돌림 ⑤ — 고객 말 점검을 끄면 운다 */
  const bad5 = SRC.replace("if (!h || !no) F.push(", "if (false) F.push(");
  const B5 = boot(bad5).bapdT; B5.S.src = T.S.src; B5.S.saidUsed = ['해지하면 손해 아니에요?']; B5.S.concept = { heard: [] };
  is(bad5 !== SRC && !/답한 장이 없습니다/.test(B5.audit(PLAN).map(f => f.t).join('')), '⑤ 고객 말 점검을 끄면 [7] 이 운다');
}

console.log('\n[8] 📋 담보를 자세히 (판 X571 · 사장님 말씀 2026-11-26 「조금 더 담보를 자세히 알려주면 될거 같아 말투는 너무 좋아」)');
{
  const Q = boot(SRC).bapdT;
  is(/「📋 주요 담보」 를 자세히 — 한 줄에 담보 하나, 6~10줄/.test(Q.kk) && /받는 돈 \(조건\)/.test(Q.kk), '카톡 설명에 주요 담보를 한 줄에 하나씩 6~10줄 (이름 · 받는 돈 · 조건)');
  is(/금액이 안 보이면 그 줄은 쓰지 않는다/.test(Q.kk), '금액이 안 보이는 담보는 지어 넣지 않는다 (1번)');
  is(/말투는 지금처럼 따뜻하게/.test(Q.kk), '말투는 그대로 — 사장님이 좋다고 하신 말투를 지킨다');
  is(/제안서마다 「담보 한눈에」 table 장을 하나씩/.test(Q.brain) && /\["담보\(쉬운 말\)","받는 돈","조건"\]/.test(Q.brain), '설명자료에 제안서마다 「담보 한눈에」 표 한 장 (담보 · 받는 돈 · 조건)');
  is(/callAI\(sys3, S\.userBase, 6500,/.test(SRC), '카톡은 길어진 만큼 넉넉히 받는다 (뒤가 잘리지 않게)');
  /* 되돌림 ⑥ — 담보 줄 규칙을 빼면 운다 */
  const bad6 = SRC.replace("'■ 그다음 「📋 주요 담보」 를 자세히", "'■ 그다음 「요약」");
  is(bad6 !== SRC && !/「📋 주요 담보」 를 자세히/.test(boot(bad6).bapdT.kk), '⑥ 담보 줄 규칙을 빼면 [8] 이 운다');
}

console.log('\n[9] 📋 제안서 담보를 원문 그대로 떠서 대 본다 (판 X578 · 사장님 말씀 2026-11-26 「제안서를 잘 못 읽을때가 있어, 딱 보장부분을 그대로 발췌해서 상품 틀리지 않도록 다시 점검해」)');
{
  /* 가짜 제안서 세 꼴 — 실제 8부(삼성화재·메리츠·KB·NH·메트·화재)에서 본 모양만 본떴다. 고객 자료는 한 줄도 없다 */
  const A = ['가나손해보험 가입제안서', '무배당 가나건강보험(2611)', '보험료 납입 안내 — 예시: 가입금액 1천만원 기준 환급률은 …',
    '담보가입현황 가입금액 보험료(원) 납입기간/보험기간', '1 [건강]상해 사망 1,000만원 910 30년납 90세만기',
    '11 [건강]암 진단비(유사암 제외) 4,000만원 34,080 30년납 90세만기', '15', '[건강]유사암 진단비(갑상선암) 800만원', '1,280 30년납 90세만기',
    '134 [건강]뇌혈관질환 진단비 1,000만원 5,750 30년납 90세만기', '보장보험료 합계 41,970원', '◆ 가입한 담보에 대한 보장내용은 약관을 확인',
    '해약환급금 예시 — 10년 경과 시 3,333만원'].join('\n');
  const B = ['다라화재 가입제안서', '가입담보 가입금액 보험료(원) 납기/만기', '보장보험료 합계 31,558 원', '397', '간병인사용 질병입원일당(plus)(1일이상 180일한도)(요양병원제외)(건', '강가입)',
    '15만원 3,945 20년 / 90세', '치료비 150 특정순환계질환 통합치료비(건강가입) 5천만원 15,839 20년 / 90세', '93 심장질환(특정I)진단비 1천5백만원 16,410 20년/90세', '가입담보리스트는 담보사항을 요약한 표'].join('\n');
  const N = ['마바생명 상품제안서', '상품명 마바간병보험(무배당)', '구 분 가입금액(만원) 보험기간 납입기간 보험료(원)', '주계약 마바간병보험(무) 300 100세 20년 12,330',
    '장기요양(1~2등급)진단특약(무) 3,000 100세 20년 7,308', '실납입 보험료 19,638', '■ 선택특약 보장내용', '장기요양(1~2등급)진단특약(무)', '급부명 지급사유 지급금액',
    '본 자료는 상품설명서의 요약된 제안용 문서', '상품제안서번호 : FC000 PAGE : 7/19', '장기요양', '(1~2등급)', '보험금', '피보험자가 장기요양(1~2등급)상태가 되었을 때 (최초 1회한)', '300만원',
    '※ 장기요양상태 보장개시일은 계약일부터 90일이 지난 날'].join('\n');
  const Q = boot(SRC).bapdT;
  const ea = Q.ex(A), eb = Q.ex(B), en = Q.ex(N);
  is(/암 진단비\(유사암 제외\) 4,000만원 34,080/.test(ea.sum) && !/환급률|3,333만원/.test(ea.sum), '담보 표만 원문 그대로 뜬다 — 안내문·환급 예시 금액은 안 들어간다');
  is(eb.rows.some(r => /질병입원일당\(plus\).*15만원/.test(r.t)), '이름이 여러 줄로 갈린 표(메리츠 꼴)도 한 줄로 묶는다');
  is(Q.amts('1천5백만원 · 4만3천원 · 1억2천만원 · $6,000.00').map(x => x.key).join() === 'KRW15000000,KRW43000,KRW120000000,USD600000', '금액 읽기 — 1천5백만 · 4만3천 · 1억2천만 · 달러');
  is(/300만원/.test(en.pay) && /장기요양\(1~2등급\)진단특약/.test(en.pay) && !/PAGE|본 자료는/.test(en.pay), '지급금액 표(NH 꼴)를 특약 이름과 같이 뜨고 쪽 머리·꼬리말은 건너뛴다');
  Q.S.nameShow = '홍길동';
  Q.S.parts = [{ slot: 'pr', name: '가나_제안서.pdf', ex: ea }, { slot: 'pr', name: '다라_제안서.pdf', ex: eb }, { slot: 'pr', name: '마바_제안서.pdf', ex: en }, { slot: 'pr', name: '스캔.pdf', img: true, ex: null }];
  const blk = Q.exBlock(Q.S.parts);
  is(/제안서별 담보 발췌 — 원문 그대로/.test(blk) && /===== 제안서 1: 가나_제안서\.pdf/.test(blk) && /\[받는 돈\(지급금액\) — 원문\]/.test(blk), 'AI 에게 제안서마다 따로 묶은 원문을 맨 앞에 보낸다');
  is(/\[첨부 자료\]' \+ \(S\.exText \|\| ''\) \+ got\.text/.test(SRC), '발췌가 [첨부 자료] 맨 앞에 붙는다 (전체 글보다 먼저)');
  Q.S.kakao = [{ file: '가나_제안서.pdf', title: 't', msg: '{고객}님\n✔ 암 진단비 — 4,000만 원\n✔ 뇌혈관 — 1,000만 원\n✔ 심장 — 1천5백만 원\n✔ 수술 — 777만 원' },
               { file: '마바_제안서.pdf', title: 't', msg: '✔ 장기요양 1~2등급 — 3,000만원\n✔ 장기요양 1~2등급 — 300만 원' }];
  const plan9 = { slides: [{ kind: 'table', kick: '다라_제안서.pdf', h1: 'x', data: { head: ['담보(쉬운 말)', '받는 돈', '조건'], rows: [['입원 하루', '15만원', ''], ['암 진단', '4,000만원', '']] } }] };
  const F9 = []; Q.exAudit(plan9, F9); const t9 = F9.map(f => f.t).join('\n');
  is(/1천5백만 원 은 이 제안서가 아니라 「다라_제안서\.pdf」 의 금액/.test(t9), '다른 제안서 금액이 섞이면 어느 제안서 것인지까지 잡는다 (상품 섞임)');
  is(/777만 원 이 「가나_제안서\.pdf」 담보 표에 없습니다/.test(t9), '어느 제안서에도 없는 금액을 잡는다');
  is(/3,000만원 이 「마바_제안서\.pdf」 담보 표에 없습니다/.test(t9) && !/300만 원 이/.test(t9), '가입금액(만원) 칸 숫자를 받는 돈으로 쓰면 잡고, 지급금액(300만원)은 통과');
  is(!/4,000만 원|1,000만 원 이/.test(t9.replace(/1장 표.*$/m, '')), '제안서에 그대로 있는 금액은 안 올린다 (헛것 금지 · 8번)');
  is(/1장 표 「암 진단 — 4,000만원」 — 4,000만원 은 「가나_제안서\.pdf」 의 금액입니다\(이 장은 「다라_제안서\.pdf」\)/.test(t9), '「담보 한눈에」 표 장도 그 제안서와 대 본다');
  is(/「스캔\.pdf」 — 그림\(스캔\) PDF 라/.test(t9), '그림 PDF 는 대조를 못 했다고 말한다 (말없이 넘기지 않는다)');
  const mh = Q.exMatch(Q.S.kakao[0], Q.S.kakao[0].msg);
  is(/담보 원문 대조 — 4줄 중 <b>2줄 일치<\/b>/.test(mh) && /134 \[건강\]뇌혈관질환 진단비 1,000만원/.test(mh), '카톡 칸 아래 줄마다 제안서 원문 줄을 그대로 붙여 보여 준다 (이름이 닮은 줄 먼저)');
  /* 되돌림 ⑦ — 대 보기를 빼면 운다 */
  const bad7 = SRC.replace('    exAudit(plan, F);\n', '\n');
  const R7 = boot(bad7).bapdT; R7.S.parts = Q.S.parts; R7.S.kakao = Q.S.kakao; R7.S.flags = [];
  is(bad7 !== SRC && !R7.audit({ slides: [] }).some(f => /^ex/.test(f.k)), '⑦ 원문 대조를 감사에서 빼면 [9] 이 운다');
}

console.log('\n[10] 🧠 윤시현의 두뇌 · 📄 AI 제안서 요약 · 💬 카카오톡용 요약 — 세 칸만 (판 X787 · 사장님 말씀 2026-12-08 「고객 팩트파인딩을 입력하면, 고객의 상담 방향성 잡아주는거까지 … 윤시현의 두뇌랑 AI제안서요약 / 카카오톡용 요약 이렇게만 만들자 다른 보장분석도구는 필요없어」)');
{
  /* 되돌림 — 두뇌가 전·후 만들기 칸을 안 읽거나 · 규칙 방향을 빼거나 · 걷은 칸이 메뉴에 다시 서거나 · 옛 이름이 새 자리로 안 가면 웁니다 */
  const K = boot(SRC), Q = K.bapdT;
  /* 가짜 전·후 만들기 창 — 고객 자료 없음, 숫자는 만원 */
  const W = { S: { who: { age: '45', sex: '남', retire: '60', incMan: '400', expMan: '250' }, fam: [{ rel: '자녀', age: '10' }], before: [1, 2, 3], after: [] },
    premCalc: () => ({ monB: 52, monA: 40, noPremB: 0 }), tally: () => ({ cancel: 0 }),
    fitCalc: () => ({ capLo: 32, capHi: 48, free: 150, have: { sil: true }, rows: [
      { t: '암', rate: 30, grade: { g: 'D', t: '많이 빕니다' }, gap: 2000 }, { t: '간병 · 요양', rate: 0, grade: { g: 'F', t: '아예 없습니다' }, gap: 3000 },
      { t: '사망', rate: 120, grade: { g: 'A', t: '넉넉합니다' }, gap: 0 }, { t: '뇌', rate: null, grade: { g: '—' } }] }),
    won: v => v == null ? '—' : v + '만원', fee: v => v == null ? '—' : Math.round(v * 10000).toLocaleString() + '원' };
  const o = Q.ffRead(W);
  is(o.ok && o.age === 45 && o.inc === 400 && o.nB === 3 && o.monB === 52 && o.rows.length === 3 && o.fam[0].age === 10, '팩트파인딩은 전·후 만들기 「고객 · 가족」 · 지금 보험 · 자동 보장분석에서 <b>읽기만</b> 한다(두 번 안 적음) · 셈 안 한 줄(뇌)은 뺀다');
  const ff0 = { worry: [], health: [], sit: [], budget: '', note: '' };
  const r1 = Q.dirRules(o, ff0, ['보험료가 부담돼요'], 0);
  is(r1.type === '재배치형' && /520,000원/.test(r1.anchor) && /간병 · 요양/.test(r1.line) && /사망/.test(r1.line), '보험료가 적정 범위(48만) 위 + 「보험료가 부담돼요」 → 재배치형 · 출발 금액 = 지금 보험료 · 넉넉한 곳(사망) ↔ 가장 빈 곳(간병) — ' + r1.line);
  is(r1.chain.some(x => /은퇴\(60세\)까지 15년/.test(x)) && r1.chain.some(x => /막내 10세/.test(x)) && r1.chain.some(x => /적정 범위\(월 32만원 ~ 48만원\)/.test(x)), '니즈 고리 — 사실 · 대비 · 시간(은퇴 · 막내) · 열쇠를 <b>넣은 숫자 · 앱이 셈한 숫자</b>로만');
  is(r1.qs.length === 3 && r1.qs.every(q => /\?/.test(q)) && r1.cautions.some(c => /단정하지 않기/.test(c)), '처음 물을 말 셋(질문으로 끝) · 「보험료가 줄어든다」 고 단정하지 않기');
  is(Q.dirRules(o, { worry: [], health: ['치료 중 · 약 먹는 중'], sit: [] }, [], 0).type === '문턱비교형' && Q.dirRules(o, ff0, [], 3).type === '고르기형' &&
     Q.dirRules(Object.assign({}, o, { monB: 40 }), { worry: ['노후 · 연금'], health: [], sit: [] }, [], 0).type === '현금흐름형' &&
     Q.dirRules(o, { worry: ['노후 · 연금'], health: [], sit: [] }, [], 0).type === '재배치형', '건강 → 문턱비교형 · 제안서 셋 → 고르기형 · 노후 걱정 → 현금흐름형(보험료가 적정 범위 위면 재배치가 먼저)');
  const sk = Q.dirRules(o, { worry: [], health: ['5년 안 수술 · 입원'], sit: [] }, [], 0);
  is(sk.cautions.some(c => /고지를 피하게 돕는 말은 하지 않습니다/.test(c)), '병력이 있으면 「고지를 피하게 돕지 않는다」 를 조심할 것에');
  const r0 = Q.dirRules({ ok: false, rows: [], fam: [], nB: 0 }, ff0, [], 0);
  is(r0.type === '공백발견형' && /얼마 내세요/.test(r0.anchor) && r0.miss.length && /\d/.test(r0.line) === false, '아무것도 없으면 숫자를 지어내지 않고 「지금 매달 보험에 얼마 내세요?」 부터 — ' + r0.anchor);
  Q.S.ff.worry = ['간병 · 요양']; Q.S.ff.note = '맞벌이';
  const ft = Q.ffText(o);
  is(/45세 남/.test(ft) && /지금 보험: 3건/.test(ft) && /간병 · 요양 F/.test(ft) && /걱정 · 돈 계획[^\n]*간병 · 요양/.test(ft) && !/홍길동/.test(ft), 'AI · 요약 · 카톡에 같이 가는 팩트 — 이름은 없다(3번)');
  /* 세 화면 · 띠 */
  Q.S.view = 'brain'; const pb = Q.page();
  /* 판 X827 — 「선택없이 이 고객의 상황과 보험을 풀어줘야지」: 칩 · 「방향 잡기」 단추 대신 한 장에 읽어 둔다 (이 화면의 자는 check-bacut [8]) */
  is(/이 고객을 읽었습니다/.test(pb) && /이 고객은/.test(pb) && /아직 모르는 것/.test(pb) && /고객이 직접 한 말/.test(pb) && !/bapdChip\('(job|worry|health|sit)'/.test(pb) && !/bapdGo/.test(pb), '🧠 두뇌 — 고를 것 없이 읽은 팩트 · 모르는 것은 묻기 · 고객이 한 말은 적어 두는 칸');
  Q.S.dirR = r1; Q.S.dirA = null;
  const pd = Q.dirOut();
  is(/재배치형/.test(pd) && /처음 물을 말/.test(pd) && /bapdSw\('bapd:sum'\)/.test(pd) && /bapdSw\('bapd:kakao'\)/.test(pd), '방향 카드 → 📄 제안서 요약 · 💬 카톡으로 바로 넘어가는 단추');
  Q.S.view = 'sum'; const ps = Q.page();
  is(/📄 AI 제안서 요약 만들기/.test(ps) && /bapd-dirbox">🧭 <b>재배치형/.test(ps) && !/👂 고객이 한 말 · 질문/.test(ps), '📄 요약 — 머리에 두뇌가 잡은 방향 한 줄 · 고객이 한 말 칩은 두뇌 한 곳에만(두 벌 아님)');
  Q.S.view = 'kakao'; const pk = Q.page();
  is(/💬 카카오톡용 요약 만들기/.test(pk) && /bapdFile_pr/.test(pk) && /bapdName/.test(pk), '💬 카톡 — 설명자료 없이도 제안서만 넣고 따로 만든다');
  is(/if \(S\.kbusy\) return;/.test(SRC) && /var ready = S\.userBase \? Promise\.resolve\(S\.userBase\) : prep\(say\);/.test(SRC), '카톡은 읽어 둔 주문이 없으면 제안서를 먼저 읽는다(prep 한 곳 — 요약과 같은 길)');
  is(/\[팩트파인딩 — 윤시현의 두뇌\]/.test(SRC) && /\[상담 방향 카드 — 윤시현의 두뇌 · 이 방향을 따른다\]/.test(SRC), '요약 · 카톡 주문에 팩트와 두뇌 방향이 같이 간다');
  is(Q.view('bapd:kakao') === 'bapd' && Q.S.view === 'kakao' && Q.view('bojang') === 'bapd' && Q.S.view === 'brain', "'bapd:…' 는 그 칸으로 · 예전 'bojang'(AI 리포트)은 🧠 두뇌로");
  /* 걷은 칸 */
  const MV = K.TAB_MOVED || {};
  is(MV.ai_prop === 'bapd:sum' && MV.katalk === 'bapd:kakao' && MV.bojang === 'bapd:brain' && ['onecmp', 'treatpay', 'wallets'].every(k => MV[k] === 'frmake'), '옛 이름 → 새 자리 표는 TAB_MOVED 한 곳 — AI 제안서 생성 → 📄 · 제안서 카톡설명 → 💬 · AI 리포트 → 🧠 · 나머지 셋 → 전·후 만들기');
  is(['onecmp', 'ai_prop', 'katalk', 'treatpay', 'wallets', 'bojang'].every(id => new RegExp("\\{id:'" + id + "',[^}]*hide:true").test(IDX)) && /\{id:'compare',icon:'📊',title:'제안서 비교',cnt:'',ak:/.test(IDX) && /\{id:'interpret',icon:'🧠',title:'보험 해석',cnt:'',ak:/.test(IDX),
     '메뉴에서 여섯 칸을 걷었다(hide) · 남기기로 하신 제안서 비교 · 보험 해석은 그대로');
  /* go() 머리는 한 줄(goMoved) — check-stay 는 주소 적는 줄이 go() 앞 3,000글자 안에 있어야 해서 풀어 쓰지 않습니다 */
  is(/function go\(tab\)\{\s*tab=goMoved\(tab\);if\(tab===0\)return;/.test(IDX) && /function goMoved\(tab\)\{\s*var mv=\/\^bapd\(:\|\$\)\/\.test\(String\(tab\)\)\?String\(tab\):\(\(typeof TAB_MOVED==='object'&&TAB_MOVED\)\?TAB_MOVED\[tab\]:''\);\s*if\(!mv\|\|go\._mv\)return tab;/.test(IDX) && /go\._mv=1;\s*try\{go\('frmake'\);if\(typeof osTabAllowed!=='function'\|\|osTabAllowed\('frmake'\)\)baSubOpen\(mv\);\}/.test(IDX),
     'go() 맨 앞 — 옛 이름은 새 자리로 · 🧠 📄 💬 는 전·후 만들기를 연 뒤 그 안에(go._mv 로 돌고 돌지 않게 · 잠긴 분에겐 안 엶)');
  is(/onclick="factToBrain\(\)">🧠 두뇌로 상담 방향<\/button>/.test(IDX) && !/onclick="factAnalyze\(\)">🎯 AI 니즈분석/.test(IDX) && /bapdFromFact\(factReadForm\(\)\)/.test(IDX), '상담카드의 「AI 니즈분석」 은 두뇌와 같은 일 → 「🧠 두뇌로 상담 방향」 (그 카드를 들고 감)');
  is(/function renderConsult\(\)\{\n? return '<div class="card"[^\n]*\n?[^\n]*팩트파인딩 → 상담 방향은 이제 한 곳/.test(IDX.replace(/\r/g, '')), '예전 「고객 컨설팅 · 팩트파인딩」 칸은 두뇌로 가는 안내 한 장');
  Q.S.ff.cardTxt = ''; Q.S.ff.worry = [];
  K.FACT_FIELDS = [{ id: 'name', l: '고객명' }, { id: 'contact', l: '연락처' }, { id: 'budget', l: '월 납입 가능 예산' }, { id: 'health', l: '건강상태·가족력' }];
  Q.fromCard({ name: '홍길동', contact: '010-0000-0000', budget: '40~60만원', health: '고혈압약', cats: ['pension', 'child'] });
  is(!/홍길동|010-0000/.test(Q.S.ff.cardTxt) && /고혈압약/.test(Q.S.ff.cardTxt) && Q.S.ff.worry.join() === '노후 · 연금,자녀 교육' && Q.S.ff.budget === '40', '상담카드를 들고 오면 이름 · 연락처는 빼고 · 관심 분야 → 걱정 칩 · 예산 → 더 낼 수 있는 돈');
  /* 되돌림 */
  const bad8 = SRC.replace("if (o.nB && (sw || over || burden)) { type = '재배치형';", "if (false) { type = '재배치형';");
  is(bad8 !== SRC && boot(bad8).bapdT.dirRules(o, ff0, ['보험료가 부담돼요'], 0).type !== '재배치형', '⑧ 규칙 방향(재배치형)을 빼면 [10] 이 운다');
  const bad9 = SRC.replace("o.inc = ffNum(who.incMan);", "o.inc = null;");
  is(bad9 !== SRC && boot(bad9).bapdT.ffRead(W).inc === null, '⑨ 전·후 만들기에서 안 읽으면 [10] 이 운다');
}

if (fail) { console.log('\n제안서 설명자료 점검 실패 ' + fail + '개'); process.exit(1); }
console.log('\n제안서 설명자료 점검 통과');
