#!/usr/bin/env node
/* check-coverplan.js — 🧩 이분께 맞는 설계 · 🏠 보험 배치도 (판 X961)
   app/apex-coverplan.js 를 브라우저 없이 vm 으로 돌려 봅니다.
   ① 풀리포트 담보(cat·pur) → 방 · 빈 방   ② 담은 상품 · 상담 전략   ③ 질문은 담은 상품 원문 안에서만
   ④ 지금 vs 추천   ⑤ 저장 0 · 서버 0 · callAI 0 · 금액 안 합침   ⑥ terms.js — 쪽 확인된 원문 · 200자 · 소식지 없음 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let n = 0, bad = 0;
function is(ok, msg) { n++; if (!ok) bad++; console.log((ok ? '  ✓ ' : '  ✗ ') + msg); }
function head(t) { console.log('\n' + t); }
const SRC = fs.readFileSync(path.join(ROOT, 'app/apex-coverplan.js'), 'utf8');
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const INW = fs.readFileSync(path.join(ROOT, 'app/apex-insight-news.js'), 'utf8');

head('⓪ 싣는 줄 · 입구');
is((IX.match(/<script src="apex-coverplan\.js\?v=[^"]+"><\/script>/g) || []).length === 1, 'index.html 이 apex-coverplan.js 를 한 번 싣는다');
is(IX.indexOf('apex-insight-news.js?v=') > 0 && IX.indexOf('apex-insight-news.js?v=') < IX.indexOf('apex-coverplan.js?v='), '한 장 부품(INW_API) 다음에 싣는다');
is(/window\.INW_API = \{[^\n]*prodLoad: prodLoad, maxPick: maxPick, toP: toP, openP: openP, npAuto: npAuto/.test(INW), 'apex-insight-news.js 가 부품을 INW_API 로 내준다(상품 목록 · 최대 얼마 · 한 장 창은 한 곳)');
is(/typeof cvpOpen === 'function' \? '<button type="button" class="cu-go cu-cvp" onclick="cvpOpen\(/.test(INW) && /🏠 보험 집 보기/.test(INW), '입구 — 고객 창 「📣 한 장 · 📆 4년 관리」 칸 안 「🏠 보험 집 보기」(첫 화면 단추 수 안 늘림)');

head('① 배치도 — 방 · 빈 방');
const win = { document: { getElementById: () => null, createElement: () => ({ style: {} }), head: { appendChild() {} }, body: { appendChild() {} } }, navigator: {}, setTimeout: () => 0, clearTimeout() {} };
win.window = win;
vm.createContext(win);
vm.runInContext(SRC, win);
const C = win._cvp;
is(!!C && typeof win.cvpOpen === 'function', 'cvpOpen · _cvp 가 있다');
const rooms = [].concat(...C.FLOORS.map(f => f.rooms));
is(C.FLOORS.length === 5 && rooms.length === Object.keys(C.ROOM).length && rooms.every(k => C.ROOM[k]), '층 5개(1~5층) · 방 ' + rooms.length + '개가 빠짐없이');
const M = [
  { cat: 'CANCER', pur: 'DIAGNOSIS', std: '일반암 진단비', bWon: 30000000 },
  { cat: 'CANCER', pur: 'DIAGNOSIS', std: '유사암 진단비', bWon: 6000000 },
  { cat: 'SURGERY', pur: 'SURGERY', std: '질병수술비', bWon: 300000 },
  { cat: 'SILSON', pur: 'ACTUAL_EXPENSE', std: '실손', bWon: 50000000 },
  { cat: 'BRAIN', pur: 'DIAGNOSIS', std: '뇌혈관 진단비', bWon: 10000000, isNew: true },
  { cat: 'HEART', pur: 'DIAGNOSIS', std: '(손으로 적음 · 금액 없음)', bWon: null, hand: 1 }
];
const RM = C.roomsOf(M);
is(RM.cancer.st === 'have' && RM.cancer.L.length === 2, '암 진단 방 — 담보 2개');
is(RM.brain.st === 'gap', '제안(isNew) 담보는 「지금」 에 안 셈 — 뇌 방은 빈 방');
is(RM.heart.st === 'gap', '손으로 적고 금액이 없는 줄은 「지금」 에 안 셈');
is(RM.silson.st === 'have' && !C.ROOM.pension && !C.ROOM.nps, '방은 「있어요 / 비어 있어요」 둘뿐 — 모르는 방(연금 · 국민연금)은 그리지 않음');
const G = C.gapsOf(RM);
is(G[0] === 'brain' && G.indexOf('heart') > 0 && G.indexOf('silson') < 0, '빈 방 순서 — 큰 병부터 · 실손은 권하지 않음 (' + G.join(',') + ')');
is(C.won(30000000) === '3,000만원' && C.won(100000000) === '1억원' && C.won(null) === '금액 모름', '금액 글씨 — 하나하나만(합치지 않음)');

head('② 방 하나 → 상품 하나 · 할 말');
global.window = {}; eval(fs.readFileSync(path.join(ROOT, 'app/insight/news.js'), 'utf8')); eval(fs.readFileSync(path.join(ROOT, 'app/insight/terms.js'), 'utf8'));
const D = global.window.INW_PRODUCTS, TM = global.window.INW_TERMS;
win.INW_TERMS = TM; win.INW_API = { maxPick: () => null };
const bh = C.prodsFor('brainheart', D);
is(bh.length > 0 && bh.every(p => p.kind === 'brainheart') && C.prodsFor('', D).length === 0, '방 갈래 → 그 갈래 상품만 (뇌·심장 ' + bh.length + '개) · 갈래 없는 방은 0');
C.CP.room = 'brain'; C.CP.alt = 0;
const p1 = C.pickOne(D); C.CP.alt = 1; const p2 = C.pickOne(D);
is(p1 && p1.id === bh[0].id && (bh.length < 2 || p2.id === bh[1].id), '카드는 상품 하나 · 「다른 상품 보기 ›」 로 다음 것');
C.CP.room = 'silson'; is(C.pickOne(D) === null, '실손 방은 상품을 권하지 않음');
const tl = C.talkLines(p1);
is(tl.length >= 2 && tl.length <= 4 && /이렇게 물어보세요/.test(tl[0][0]) && !/소식지/.test(JSON.stringify(tl)), '🗣 할 말 — 네 줄 이내(물어보기 · 숫자 · 꼭 말할 것 · 거절 하나) · 소식지 말 없음');

head('③ 단순하게 — 10대도 60대도');
is(!/cvpTab|cvpPick|cvpAsk|stratHtml|askHtml|baHtml/.test(SRC), '탭 · 여러 개 담기 · 질문 칩 · 비교표 없음 — 한 화면');
is((SRC.replace(/  function showHtml[\s\S]*?\r?\n  \}\r?\n/, '').replace(/  function picShow[\s\S]*?\r?\n  \}\r?\n/, '').match(/class="cvp-go/g) || []).length <= 3 && /📜 고객에게 보내기/.test(SRC) && /🗣 상담할 때 할 말/.test(SRC), '큰 단추는 「고객에게 보내기」 · 「상담할 때 할 말」 (+ 보험 넣으러 가기)');
is(/font-size:18px;font-weight:800/.test(SRC) && /\.cvp-rm\{[^}]*font-size:16px/.test(SRC) && /min-height:52px/.test(SRC), '큰 글씨(안내 18px · 방 16px) · 큰 단추(52px 이상)');
is(/빈 방이 <em>/.test(SRC) && /노란 방을 눌러 보세요/.test(SRC), '맨 위 한 줄 — 「빈 방이 n곳 있어요. 노란 방을 눌러 보세요.」');

head('③+ 👀 고객에게 보여 주기 (판 X1009)');
{
  const sh = SRC.slice(SRC.indexOf('  function showHtml('), SRC.indexOf('  function cardHtml('));
  const sr = SRC.slice(SRC.indexOf('  function showRoom('), SRC.indexOf('  function showHtml('));
  is(typeof win.cvpShow === 'function' && /onclick="cvpShow\(\)">👀 고객에게 보여 주기/.test(SRC), '보험 집 창에 「👀 고객에게 보여 주기」 · cvpShow 로 켜고 끔');
  is(!/<button/.test(sr) && /비어 있어요/.test(sr) && /있어요/.test(sr), '보여 주기 방은 누르는 단추가 아니라 글자만 — 있어요 / 비어 있어요');
  is((sh.match(/<button/g) || []).length === 1 && /↩ 돌아가기/.test(sh) && !/cvpOne|won\(|bWon|title|\.std|\.raw/.test(sh + sr), '보여 주기 화면 — 상품 · 금액 · 담보 이름 없음 · 단추는 「↩ 돌아가기」 하나');
  is(/빈 방, 같이 채워 볼까요\?/.test(sh) && /if \(CP\.show\) return showHtml\(RM, G\);/.test(SRC) && /CP\.show = false;/.test(SRC), '빈 방이 있으면 「빈 방, 같이 채워 볼까요?」 · 다른 고객 창을 열면 보여 주기는 꺼짐');
  is(/#cvpSheet \.cvp-sw-h \.cvp-rm\{[^}]*font-size:20px/.test(SRC) && /\.cvp-sw-t\{[^}]*font-size:24px/.test(SRC), '보여 주기는 더 크게(방 20px · 제목 24px)');
}

head('③++ 📤 보험 집 사진 한 장 (판 X1010)');
{
  const hp = SRC.slice(SRC.indexOf('  function housePaint('), SRC.indexOf('  function houseCanvas('));
  const ps = SRC.slice(SRC.indexOf('  function picShow('), SRC.indexOf('  g.cvpPic = function'));
  is(typeof win.cvpPic === 'function' && typeof win.cvpPicSave === 'function' && typeof win.cvpPicShare === 'function' && /onclick="cvpPic\(\)">📤 사진 한 장으로 카톡 보내기/.test(SRC), '보험 집 창에 「📤 사진 한 장으로 카톡 보내기」 — 저장 · 카톡 보내기');
  is(hp.length > 500 && /비어 있어요/.test(hp) && /있어요/.test(hp) && /빈 방, 같이 채워 볼까요\?/.test(hp) && !/won\(|bWon|\.std|\.raw|title|cvpOne|prodsFor|pickOne/.test(hp), '사진 — 방 이름 · 있어요/비어 있어요만(상품 · 금액 · 담보 이름 없음)');
  is(/K\.cta\(x, dry, y\)/.test(hp) && /K\.me\(x, dry, y\)/.test(hp) && /금액이 충분한지는 따로 봐 드려요/.test(hp), '아래는 한 장과 같은 본인인증 상자 · 내 사진·이름 · 「금액 충분 여부는 따로」 한 줄');
  is((ps.match(/<button/g) || []).length === 3 && /a\.cvSave|cvpPicSave/.test(SRC) && /a\.cvShare\(PIC\.c/.test(SRC) && /a\.houseSent\(CP\.id, PIC\.n, PIC\.names\)/.test(SRC), '사진 창 — 닫기 · 저장 · 카톡(있을 때) · 누르면 보낸 기록 한 줄(houseSent)');
}

head('③+++ 🏠 그사이 바뀐 것 (판 X1013)');
{
  const sn = SRC.slice(SRC.indexOf('  function sinceHtml(G) {'), SRC.indexOf('  function bodyHtml() {'));
  is(sn.length > 300 && /채워진 방/.test(sn) && /새로 빈 방/.test(sn) && /아직 빈 방/.test(sn) && /보낸 사진과 같아요/.test(sn) && !/won\(|bWon|\.std/.test(sn), '지난번 보낸 사진과 견줌 — 채워진 방 · 새로 빈 방 · 아직 빈 방 수(방 이름만 · 금액 없음)');
  is(/sinceHtml\(G\) \+/.test(SRC) && /PIC\.names = G\.map\(function \(k\) \{ return ROOM\[k\]\.t; \}\)/.test(SRC), '보험 집 창 맨 위에 한 줄 · 사진 보낼 때 빈 방 이름을 기록에 넘김');
}

head('④ 정직');
is(/금액이 충분한지는 따로 봐요/.test(SRC) && /보험료는 설계서로/.test(SRC), '「비어 있어요」 뜻 · 금액 충분 여부는 따로 · 보험료는 설계서');

head('⑤ 저장 0 · 서버 0 · AI 0 · 합치지 않음');
const code = SRC.replace(/\/\*[\s\S]*?\*\//g, '');
is(!/cmSave|from\(|supabase|osClient|setItem|fetch\(|XMLHttpRequest|callAI/.test(code), '저장 · 서버 · callAI 부르는 줄 없음(풀리포트 frMaster 읽기만)');
is(!/reduce\(|\+= *m\.bWon|sum\(/.test(code), '담보 금액을 더하는 줄 없음');
is(!/=>/.test(code.replace(/\/\/[^\n]*/g, '')) && !/\blet\s|\bconst\s|`/.test(code), 'ES5 — 옛 폰');

head('⑥ terms.js — 상품전략기 원문 그대로');
const all = [].concat(...Object.values(TM).map(t => t.tm));
is(Object.keys(TM).length >= 50 && all.length >= 200, 'terms.js 상품 ' + Object.keys(TM).length + '개 · 원문 ' + all.length + '줄');
is(all.every(r => r.length === 4 && r[2].length <= 200 && r[3]), '원문은 200자까지 · 쪽(where) 붙음');
is(!/소식지/.test(fs.readFileSync(path.join(ROOT, 'app/insight/terms.js'), 'utf8')), '소식지라는 말이 없다(고객 제시 금지)');
const r = require('child_process').spawnSync(process.execPath, [path.join(ROOT, 'scripts/make-insight-news.js'), '--check'], { encoding: 'utf8' });
is(r.status === 0, 'news.js · terms.js 가 지금 상품전략기와 같다 — 갈아 끼우면 node scripts/make-insight-news.js');

console.log('\n' + (bad ? '✗ ' + bad + '/' + n + ' 실패' : '✓ ' + n + '개 모두 통과'));
process.exit(bad ? 1 : 0);
