#!/usr/bin/env node
/* check-coverplan.js — 🧩 이분께 맞는 설계 · 🏠 보험 배치도 (판 X960)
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
is(/window\.INW_API = \{ prodLoad: prodLoad, maxPick: maxPick, toP: toP, openP: openP, npAuto: npAuto/.test(INW), 'apex-insight-news.js 가 부품을 INW_API 로 내준다(상품 목록 · 최대 얼마 · 한 장 창은 한 곳)');
is(/typeof cvpOpen === 'function' \? '<button type="button" class="cu-go cu-cvp" onclick="cvpOpen\(/.test(INW), '입구 — 고객 창 「📣 한 장 · 📆 4년 관리」 칸 안(첫 화면 단추 수 안 늘림)');

head('① 배치도 — 방 · 빈 방');
const win = { document: { getElementById: () => null, createElement: () => ({ style: {} }), head: { appendChild() {} }, body: { appendChild() {} } }, navigator: {}, setTimeout: () => 0, clearTimeout() {} };
win.window = win;
vm.createContext(win);
vm.runInContext(SRC, win);
const C = win._cvp;
is(!!C && typeof win.cvpOpen === 'function', 'cvpOpen · _cvp 가 있다');
const rooms = [].concat(...C.FLOORS.map(f => f.rooms));
is(rooms.length === Object.keys(C.ROOM).length && rooms.every(k => C.ROOM[k]), '층 6개(기초~5층) · 방 ' + rooms.length + '개가 빠짐없이');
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
is(RM.silson.st === 'have' && RM.pension.st === 'unk' && RM.nps.st === 'unk', '노후 연금 · 국민연금은 「모름」(비었다고 하지 않음)');
const G = C.gapsOf(RM);
is(G[0] === 'brain' && G.indexOf('heart') > 0 && G.indexOf('silson') < 0 && G.indexOf('pension') < 0, '빈 방 순서 — 큰 병부터 · 실손은 권하지 않음 (' + G.join(',') + ')');
is(C.won(30000000) === '3,000만원' && C.won(100000000) === '1억원' && C.won(null) === '금액 모름', '금액 글씨 — 하나하나만(합치지 않음)');

head('② 담은 상품 · 상담 전략');
global.window = {}; eval(fs.readFileSync(path.join(ROOT, 'app/insight/news.js'), 'utf8')); eval(fs.readFileSync(path.join(ROOT, 'app/insight/terms.js'), 'utf8'));
const D = global.window.INW_PRODUCTS, TM = global.window.INW_TERMS;
win.INW_TERMS = TM; win.INW_API = { maxPick: () => null };
const bh = C.prodsFor('brainheart', D);
is(bh.length > 0 && bh.every(p => p.kind === 'brainheart') && C.prodsFor('', D).length === 0, '방 갈래 → 그 갈래 상품만 (뇌·심장 ' + bh.length + '개) · 갈래 없는 방은 0');
C.CP.pick = {};
const P = C.picks(RM, D);
is(P.length >= 1 && P.length <= 3 && P.every(x => x.auto && G.indexOf(x.room) >= 0), '안 담았으면 빈 방마다 맨 위 하나(셋까지) — ' + P.length + '개');
const st = C.stratText(P);
is(/첫 질문/.test(st) && /원문: 「/.test(st) && !/소식지/.test(st), '상담 전략 글 — 첫 질문 · 원문 「」 · 소식지 말 없음');
C.CP.pick = {}; C.CP.pick[bh[0].id] = 'brain';
is(C.picks(RM, D).length === 1 && C.picks(RM, D)[0].p.id === bh[0].id, '담은 상품이 있으면 그것만');

head('③ 이렇게 물으면 — 담은 상품 원문 안에서만');
is(C.ASK.length >= 8 && C.ASK.every(a => a[0] && Object.prototype.toString.call(a[1]) === '[object RegExp]'), '자주 묻는 질문 ' + C.ASK.length + '개');
is(/발췌한 원문에는 이 말이 없어요 — 「보장 안 함」 이라는 뜻이 아니에요/.test(SRC), '못 찾으면 「보장 안 함」 이 아니라고 말한다');

head('④ 지금 vs 추천 · 정직');
is(/해지하고 새로 가입하면 보험료 인상 · 보장 제한 같은 불이익/.test(SRC), '해지·새 가입 불이익 안내 한 줄');
is(/설계사 준비용이에요 — 고객에게 그대로 보내지 마세요/.test(SRC), '상담 전략은 설계사 준비용이라고 적는다');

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
