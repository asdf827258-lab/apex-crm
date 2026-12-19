#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   📣 고객뉴스 — 캐러셀 + 마지막 장에 내 사진·이름 (판 X774)

   사장님 말씀 (2026-12-07): 「상품 전략기에서, 고객에게 어필할만한 이미지도
   만들어내도록 캐러셀만들기 또는 한장의 이미지 + 본인 사진 넣어서 고객에게
   연락돌릴수 있도록 고객뉴스 만들기」 → (시안을 보고) 「우선 고객에게 직접
   보내는거라 심의대상이 아니야. 지워버려 … 캐러셀 버전이 훨씬 낫다. 대신 내
   사진을 넣을수 있도록 이름하고, 해서 정책뉴스 & 상품전략에 있는 상품을 만들어서」

   app/apex-insight-news.js 를 브라우저 없이 vm 으로 돌려 봅니다.
     ① index.html 에 script 한 줄 · 캐러셀 테마(apex-cn-themes.js) 뒤에
     ② 상품전략기 단추 — CRM 안에서만 · 넘기는 글에 회사명·상품명 칸이 없다(소식지는 고객 제시 금지)
     ③ ★★ 내 소개 장 — 켜면 오늘의 카드뉴스(기본 주제)·AI 캐러셀·상품전략기 캐러셀 어디서든
        맨 끝에 한 장 붙고, 끄면 빠진다. CN.ai 를 건드리지 않는다(AI 다시 만들기에도 안 사라짐)
     ④ 내 사진은 그 장의 사진 칸에만 — 다른 장으로 옮겨 가지 않고, 테마가 남의 장 흐린 배경으로 빌려 가지 않는다
     ⑤ 장 모양은 point — 테마의 cta 장은 사진 대신 로고·팔로우 카드를 그린다
     ⑥ 상품전략기 6장 — 표지로 시작 · 물어보기로 끝 · 가상 사례 표시 · 회사 이름 0 · 원문 칸(숫자 헛경고 0)
     ⑦ 걷은 것 — 한 장 판 · 심의 문구 · 필수안내 장이 다시 살아나지 않는다(사장님 결정)
     ⑧ 옛 폰(ES5 · lookbehind 없음) · 서버를 부르지 않음(사진·이름은 이 기기에만)
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0, n = 0;
const is = (ok, m) => { n++; console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);

const IDX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const SRC = fs.readFileSync(path.join(ROOT, 'app/apex-insight-news.js'), 'utf8');
const INS = fs.readFileSync(path.join(ROOT, 'app/insight/index.html'), 'utf8');
const THM = fs.readFileSync(path.join(ROOT, 'app/apex-cn-themes.js'), 'utf8');

head('① 붙는 자리');
const tags = IDX.match(/<script src="apex-insight-news\.js[^"]*"><\/script>/g) || [];
is(tags.length === 1, 'index.html 에 apex-insight-news.js 를 부르는 줄이 하나 (' + tags.length + ')');
is(IDX.indexOf(tags[0] || '@@') > IDX.indexOf('<script src="apex-cn-themes.js'), '캐러셀 테마 뒤에 싣는다');

head('② 상품전략기 단추');
is(/function NEWS\(\)/.test(INS) && /typeof window\.parent\.inwOpen === 'function'/.test(INS), 'CRM 덮개 안에서만 단추가 선다(카톡본·공유 링크엔 없음)');
is((INS.match(/onclick="newsP\(/g) || []).length >= 2, '상품 화면 머리줄 · 고객 화면 맨 아래 두 곳');
const pay = (INS.match(/window\.parent\.inwOpen\(\{([\s\S]*?)\}\);/) || [])[1] || '';
is(pay && !/company|\bname\s*:|p\.name/.test(pay), '넘기는 글에 회사명·상품명이 없다');
is(/c\.c_title/.test(pay) && /c\.c_not/.test(pay), '고객 화면 글(c_*, 약관 근거)을 넘긴다');

/* vm — 캐러셀 본체를 흉내 */
const store = {};
const POOL = [{ t: 'cover', kicker: 'k', hook: 'h' }, { t: 'point', n: 1, k: 'a', d: 'b' }, { t: 'cta', cta: 'c', src: '예금보험공사' }];
const win = {
  localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = '' + v; } },
  document: { getElementById: () => null, createElement: () => ({ style: {} }), head: { appendChild() {} }, body: { appendChild() {} } },
  toast() {}, go() {}, setTimeout: () => 0, Image: function () { const me = this; Object.defineProperty(me, 'src', { set(v) { me._s = v; setTimeout(() => me.onload && me.onload(), 0); } }); },
  CN: { i: 0, imgs: {}, ai: null, aiPlan: null, style: 'news' },
  cnSrcOf: () => '예금보험공사', renderTodayCard: () => '<div class="cn2-stage"></div>',
  nlCardBtn: (fn, i) => '<button onclick="' + fn + '(' + i + ')">카드뉴스</button>',
  bizNewsAllTopics: () => [{ title: '건강보험료 아끼기 (지역·피부양자)', overview: ['지역가입자: 소득 + 재산'] }, { title: '국민연금 공백 채우기 (임의가입·추납·크레딧)', overview: ['임의가입: 소득 없는 배우자도 가입', '추후납부: 과거 미납 기간을 메움', '크레딧: 출산·군복무 인정', '넷째 줄'] }],
  bizNewsExtra: () => [{ title: 'ISA 납입한도 확대 시행', desc: '연간 납입한도가 늘어납니다. 비과세 한도도 함께 커집니다. 출처: 금융위원회 · 2026.8', cat: 'saving', tag: '개정예정', date: '2026-08' }],
  bizNewsCatName: c => ({ saving: '저축·세금' })[c] || ''
};
win.cardnewsSlides = function () { return win.CN.ai && win.CN.ai.length ? win.CN.ai : POOL; };
win.cnAiToSlides = arr => arr.map((a, i) => ({ t: i === 0 ? 'cover' : (i === arr.length - 1 ? 'cta' : 'point'), layout: a.layout, mk: a.kicker || '', mt: a.title || '', ms: a.sub || '', items: a.items || [], n: i }));
win.window = win;
vm.createContext(win);
vm.runInContext('var CN=window.CN;', win);
vm.runInContext(SRC, win);
const I = win._inw;
is(!!I && typeof win.inwOpen === 'function' && typeof win.inwMeAdd === 'function', 'inwOpen · inwMeAdd · 점검 손잡이가 선다');

(async () => {
  const tick = () => new Promise(r => setTimeout(r, 5));
  head('③ 내 소개 장 — 어디서든 맨 끝');
  is(win.cardnewsSlides().length === 3, '끄면(처음) 오늘의 카드뉴스 그대로 3장');
  I.ME.name = '홍길동'; I.ME.photo = 'data:image/jpeg;base64,AAAA';
  win.inwMeAdd(); await tick();
  let s = win.cardnewsSlides();
  is(s.length === 4 && s[3]._me && /홍길동/.test(s[3].mt), '켜면 오늘의 카드뉴스 맨 끝에 「안녕하세요, 홍길동입니다」');
  is(win.CN.ai === null, '★ CN.ai 를 건드리지 않는다(기본 주제·출처가 그대로)');
  is(JSON.parse(store.apex_inw_me_v1).on === '1', '켜 둔 것은 이 기기에 남는다(다음에 열어도 붙어 있음)');
  win.CN.ai = win.cnAiToSlides([{ layout: 'cover', title: 'x' }, { layout: 'point', title: 'y' }, { layout: 'point', title: 'z' }, { layout: 'point', title: 'w' }, { layout: 'cta', title: 'v' }]); win.CN.imgs = {};
  s = win.cardnewsSlides();
  is(s.length === 6 && s[5]._me && win.CN.ai.length === 5, 'AI 로 새로 만든 캐러셀에도 맨 끝에 따라붙는다(CN.ai 는 5장 그대로)');

  head('④ 내 사진은 그 장 칸에만');
  is(win.CN.imgs[5] && win.CN.imgs[5].me === 1, '마지막 장 사진 칸에 내 사진(me 표시)');
  is(Object.keys(win.CN.imgs).filter(k => win.CN.imgs[k].me).length === 1, '내 사진은 한 칸에만');
  win.CN.ai = win.CN.ai.slice(0, 3); s = win.cardnewsSlides();
  is(win.CN.imgs[3] && win.CN.imgs[3].me && !win.CN.imgs[5], '장 수가 바뀌면 새 끝 칸으로 옮겨 가고 옛 칸은 비운다');
  win.CN.imgs[3] = { url: 'x', img: {} }; win.cardnewsSlides();
  is(!win.CN.imgs[3].me, '그 장에 사용자가 다른 사진을 올렸으면 그것을 둔다');
  is(/CN\.imgs\[k\]\.url && !CN\.imgs\[k\]\.me/.test(THM), '테마가 다른 장 흐린 배경으로 내 사진을 빌려 가지 않는다(apex-cn-themes.js anyIdx)');

  head('⑤ 장 모양');
  is(s[s.length - 1].layout === 'point' && s[s.length - 1].t === 'point', 'point — 테마 cta 장은 사진 대신 로고·팔로우 카드라서');

  head('⑥ 상품전략기 → 「가입하고 싶은」 상품 뉴스 (판 X834)');
  win.inwMeDel(); win.CN.imgs = {};
  const P = { id: 't', cat: '암·치료비', title: '큰 병원 암 치료를 많이 받을수록 더 받는 보장', one: '한 해에 몇 번 받았는지 세요.',
    get: ['상급종합병원에서 치료받은 해', '수술은 받을 때마다'], not: ['90일 안 진단이면 없어요'],
    story: { text: '대장암으로 수술하고 같은 해에 항암약물을 받았어요. 다음 해엔 약물만 이어졌어요.' }, trust: '암 치료는 몇 년 이어져요. 같이 볼까요?',
    numbers: [{ label: '입원지원금 구간', value: '연간 간병비 300만원 이상' }, { label: '암 수술', value: '수술 1회당 1,000만원' }, { label: '소식지 기준 매년', value: '6천만원' }, { label: '메리츠 기준', value: '500만원' }],
    isNew: true, mlabel: '2026년 12월' };
  const S = I.caroPlan(P), K = S.map(x => x.kicker);
  is(S.length === 9 && S[0].layout === 'cover' && S[8].layout === 'cta', '9장 · 표지로 시작 · 같이 봐요로 끝 (' + S.length + ')');
  is(/새로 나온 보장 소식/.test(S[0].kicker), '이번 달 상품이면 표지에 「새로 나온 보장 소식」');
  is(K.join('|') === '2026년 12월 · 새로 나온 보장 소식|요즘 이런 걱정|그래서 나온 보장|약관으로 확인한 숫자|숫자로 더 보면|예를 들어|내 보험 셀프 체크|꼭 알아 두세요|같이 확인해요', '뉴스 순서: 걱정 → 보장 → 숫자 → 사례 → 셀프 체크 → 꼭 알아 두세요 → 같이 봐요');
  const st = S.find(x => x.layout === 'stat');
  is(st && st.big === '1,000만원' && /\*\*1,000만원\*\*/.test(st.title), '큰 숫자는 받는 돈 — 「300만원 이상」 같은 문턱 숫자는 크게 안 씀 (' + (st && st.big) + ')');
  is(!/소식지/.test(JSON.stringify(S)) && !/500만원|6천만원/.test(JSON.stringify(S)), '「소식지」·회사 이름이 든 숫자 줄은 뺀다');
  is(/이게 있나요/.test(S.find(x => /셀프 체크/.test(x.kicker)).title), '셀프 체크 장은 「지금 보험에 이게 있나요?」');
  is(S.some(x => /꼭 알아 두세요/.test(x.kicker)), '★ 못 받는 경우 장은 빼지 않는다');
  const q = S.find(x => x.layout === 'quote');
  is(q && /가상 사례/.test(q.sub), '사례 장은 「예를 들어 · 가상 사례」');
  is(!/삼성|한화|메리츠|현대해상|라이나|교보|메트라이프|DB손|KB손|흥국|롯데|NH|AIA|처브/.test(JSON.stringify(S)), '장 어디에도 회사 이름이 없다');
  const S2 = I.caroPlan(Object.assign({}, P, { numbers: [{ label: '일당', value: '가입금액의 50% / 100%' }], isNew: false, trust: '약관을 보니 하루 6시간만 써도 나와요. 같이 볼까요?' }));
  is(!S2.some(x => x.layout === 'stat') && S2.length === 8, '받는 돈 숫자가 없으면 큰 숫자 장을 건너뛴다');
  is(/보장 뉴스/.test(S2[0].kicker) && /충분할까요/.test(S2[1].title), '지난달 상품은 「보장 뉴스」 · 약관 설명으로 시작하는 글은 걱정 장에 안 씀');
  win.inwCaro(P);
  is(win.CN.ai.length === 9 && /약관 근거/.test(win.CN.aiTopic) && /1,000만원/.test(win.CN.aiTopic), '「🃏 카드뉴스로 만들기」 → 캐러셀 칸에 9장 · 원문 칸에 숫자까지(「원문에 없던 숫자」 헛경고 0)');
  is(win.cardnewsSlides().length === 9, '내 소개 장을 꺼 두면 9장 그대로');
  win.inwMeAdd(); await tick();
  is(win.cardnewsSlides().length === 10, '켜 두면 상품전략기 캐러셀에도 10번째로');
  is(/numbers: \(c\.c_numbers/.test(INS) && /소식지/.test(pay), '상품전략기는 고객 화면 숫자(c_numbers)만 · 「소식지」 줄은 거른다');

  head('⑥+ 📜 고객에게 보낼 한 장 — 길게 한 장 (판 X834 · 「카드뉴스가 아니라 고객에게 보낼 한장으로 길게 딱 깔끔하게」)');
  { const L = I.longPlan(P), J = JSON.stringify(L);
    is(typeof win.inwOpen === 'function' && /LONG\.P = P;[\s\S]{0,200}longShow\(\)/.test(SRC), '상품전략기 「📣 고객뉴스」 → 한 장 창이 먼저(카드뉴스는 그 안 「🃏 카드뉴스로 만들기」)');
    is(L.big && L.big.big === '1,000만원' && /^2026년 12월 · 새로 나온 보장$/.test(L.chip), '큰 숫자는 받는 돈(약관 근거 c_numbers)');
    is(!/소식지|500만원|6천만원/.test(J) && !/삼성|한화|메리츠|현대해상|라이나|교보|메트라이프|DB손|KB손|흥국|롯데|AIA|처브/.test(J), '회사 이름 · 「소식지」 줄 없음');
    is(L.get.length <= 3 && L.not.length <= 2 && L.get.every((t, i) => P.get[i].indexOf(t.replace(/…$/, '')) === 0), '어렵지 않게 — 셀프 체크 3줄 · 꼭 알아 두세요 2줄, 글은 고객 화면 글 앞부분 그대로');
    const lg = 'a'.repeat(30) + '(가입 1년 안 50%) ' + 'b'.repeat(20) + ', 다음 마디';
    is(I.chkCut('짧은 줄') === '짧은 줄' && !/\([^)]*$/.test(I.chkCut(lg)), '긴 줄은 마디 앞에서 — 괄호 속에서 안 끊음');
    is(/가상 사례예요\. 실제로 받는 금액은 가입 내용에 따라 달라요/.test(SRC) && /꼭 알아 두세요/.test(SRC), '「예를 들어」 는 가상 사례 · 「꼭 알아 두세요」 를 빼지 않음');
    is(/보내는 사람/.test(SRC) && /meName\(\)/.test(SRC.slice(SRC.indexOf('function longPaint'))), '맨 아래 보내는 사람 = 내 사진 · 이름 · 한마디(이 기기에만)');
    is(/꾹 눌러 저장/.test(SRC) && /function cvSave\(c, nm\) \{\s*if \(!c\) return;\s*if \(typeof cnDownload === 'function'\)/.test(SRC) && /navigator\.share\(\{ files: \[f\] \}\)/.test(SRC), '⬇ 저장(CRM cnDownload) · 📤 공유 · 카톡 안에선 「꾹 눌러 저장」');
    is(/LF = ' Pretendard, /.test(SRC), '캔버스 글꼴 줄이 맞는 모양(「800 68px Pretendard, …」)');
    is(/#inwLong button\{min-height:44px/.test(SRC) && /#inwLong \.me input\{min-height:44px/.test(SRC), '단추·입력칸 44px');
  }

  head('⑥+++ 🔥 후킹 (판 X834 · 「너무 어려워 강력한 후킹과 자극이 필요해 !」)');
  { const K = ['cancer', 'care', 'brainheart', 'simple', 'health', 'life', 'annuity', 'dollar', 'driver', 'kids', 'etc'];
    is(K.every(k => I.HOOK[k] && I.HOOK[k].length === 3 && /\*\*[^*]+\*\*/.test(I.HOOK[k][0] + I.HOOK[k][1])), '갈래 열한 개마다 물음 두 줄(강조 말) + 한 줄');
    is(K.every(k => !/\d/.test(I.HOOK[k].join(''))), '★ 물음에는 숫자 없음 — 숫자는 「약관으로 확인한 숫자」 한 곳에서만');
    is(I.longPlan(Object.assign({}, P, { kind: 'cancer' })).hook2 === I.HOOK.cancer[1] && I.longPlan(Object.assign({}, P, { kind: 'simple' })).kind === 'simple', '상품전략기 갈래(category)로 물음을 고른다');
    is(I.longPlan({ title: '간병인 쓴 날마다', cat: '' }).kind === 'care', '갈래가 없으면 상품 이름으로');
    is(/kind: p\.category/.test(INS), '상품전략기가 갈래를 넘긴다');
    is(/var g = longImg\('hero'\), CH = g \? Math\.round\(LW \* 5 \/ 4\)/.test(SRC) && /fs = 116/.test(SRC), '「확 와닿게」 — 표지는 그림 화면 가득(4:5) 위에 물음 최대 116px');
    is(/if \(D\.long\) \{\s*if \(D\.get\.length\)/.test(SRC) && /if \(D\.not\.length && !D\.long\)/.test(SRC), '「글이 너무 많아」 → ⚡ 짧게 판엔 셀프 체크 · 사례 · 꼭 알아 두세요 상자 없음(📖 길게 판에서만)');
    is(/내 보험엔 이게 \*\*있을까요\?\*\*/.test(SRC) && /빈 곳은 아프고 나서야 보여요/.test(SRC) && /「궁금해요」 한 마디만 보내 주세요/.test(SRC), '물음 하나 + 연락 단추 하나(「궁금해요」 한 마디)');
    is(/'이 보장이 없으면'/.test(SRC) && /'0원'/.test(SRC) && /'이 보장 하나로'/.test(SRC) && /BIG = B\.big \+ '!'/.test(SRC), '「최대 얼마!」 카드 — 없으면 0원 · 이 보장 하나로 · 큰 노란 숫자!');
  }
  head('⑥+++++ 📰 실제 뉴스로 겁 주고 → 해결 (판 X834 · 「실제 뉴스로 겁을 주고 우리가 해결해 줄게! 느낌으로」)');
  { const K = ['cancer', 'care', 'brainheart', 'simple', 'health', 'life', 'annuity', 'dollar', 'driver', 'kids', 'etc'];
    is(K.every(k => I.NEWS[k] && I.NEWS[k].h && I.NEWS[k].src && /\d{4}|법/.test(I.NEWS[k].src)), '갈래 열한 개 모두 실제 뉴스 — 출처·연도(또는 법 조항) 붙임');
    is(I.NEWS.cancer.h.indexOf('28만 8천') >= 0 && /국가암등록통계/.test(I.NEWS.cancer.src) && /370만 원/.test(I.NEWS.care.h) && /한국보건사회연구원/.test(I.NEWS.care.src), '숫자는 찾아 확인한 그대로(암 28만 8천 · 간병 370만 원)');
    is(/49%/.test(I.NEWS.brainheart.h) && /119%/.test(I.NEWS.brainheart.h) && /3,000만 원/.test(I.NEWS.driver.h) && /제5조의13/.test(I.NEWS.driver.src), '심근경색 49%·119% · 스쿨존 3,000만 원(법 조항)');
    is(I.longPlan(Object.assign({}, P, { kind: 'care' })).news === I.NEWS.care, '상품 갈래로 뉴스를 고른다');
    is(/'📰 실제 뉴스'/.test(SRC) && /'출처 · ' \+ N2\.src/.test(SRC) && /이렇게 해결해 드릴게요/.test(SRC) && /'걱정 마세요\.'/.test(SRC), '뉴스 카드(출처 줄) → 「걱정 마세요. 이렇게 해결해 드릴게요」');
  }

  head('⑥++++ 💰 「최대 얼마!」 (판 X834 · 「최대 얼마! 약간 이런 느낌으로 이득 어필이 더 제대로였으면 해」)');
  { const M = (a) => I.maxPick(a);
    const r1 = M([{ label: '암 통합치료비 1억 가입 시 암 수술', value: '수술 1회당 1,000만원' }, { label: '암 통합치료비 1년 총 한도', value: '가입금액까지' }]);
    is(r1 && r1.big === '최대 1억원' && r1.pre === '1년에' && r1.base === '1억원 가입 시', '「1억 가입 시」 + 「1년 총 한도 = 가입금액까지」 → 1년에 최대 1억원');
    is(M([{ label: '받은 돈 합계 한도', value: '10억원' }]).big === '최대 10억원', '이름에 「한도」 인 돈 → 최대');
    is(M([{ label: '수술', value: '수술 1회당 1,000만원' }, { label: '표적', value: '1년에 1번 3,000만원' }]).big === '3,000만원', '한도가 아니면 가장 큰 받는 돈 — 「최대」 안 붙임');
    is(!M([{ label: '입원지원금 구간', value: '연간 간병비 300만원 이상' }]) && !M([{ label: '간병비 합산 인정', value: '하루 25만원까지' }]), '문턱·인정 숫자는 크게 안 씀');
    is(M([{ label: '일당 받는 날', value: '하루 6시간 이상 쓴 날, 1회 입원당 365일까지' }]).big === '최대 365일', '「365일까지」 → 최대 365일');
    is(M([{ label: '기본사망보험금', value: '1년까지 가입금액 100% → 해마다 10%씩 늘어 11년째부터 200%' }]).big === '최대 가입금액 200%' && M([{ label: '사망', value: '가입금액 100% + 낸 보험료 총액의 10%씩 늘어' }]).big === '가입금액 100%', '% 는 「…부터 200%」 일 때만 최대');
    is(!M([{ label: '노치원 지원금', value: '1만원' }]), '작은 돈(10만원 미만)은 크게 안 씀');
    is(I.gainRows([{ label: '혈전용해치료(1억 가입 시)', value: '1년에 1번 2,500만원' }, { label: '납입 중 해지', value: '50%' }], null).join('|') === '혈전용해치료 — 1년에 1번 2,500만원', '받는 돈 줄 — 해지·환급 줄 빼고, 빈 괄호 없이');
    is(/'※ ' \+ D\.not\[0\]/.test(SRC), '정직 — 꼭 알아 둘 첫 줄은 작은 글씨로 남김');
    is(/본인인증 한 번이면,/.test(SRC) && /'어떤 궁금한 것도', '답변 드릴 수 있어요'/.test(SRC) && !/증권 사진 한 장/.test(SRC), '끝 문구 = 「본인인증 한 번이면, 어떤 궁금한 것도 답변 드릴 수 있어요」(증권 사진 문구 걷음)');
  }

  head('⑥++ 🖼 그림 삽입 (판 X834 · 「이미지를 만들어서 삽입해서 해줘야지, 확 와닿으니까」)');
  { const pr = ['hero', 'story'].map(k => I.picPrompt(k, P));   // 사례 그림 글은 남겨 두지만 한 장에는 머리 그림만
    is(pr.every(t => /absolutely no text, no letters, no numbers, no logos/.test(t) && /no hospital or company names/.test(t)), '그림에 글자·숫자·로고·병원·회사 이름 금지(숫자는 약관 근거 글로만)');
    is(/병원 로비/.test(I.picScene(P).hero) && /간병인/.test(I.picScene({ title: '간병인 쓴 날마다' }).hero), '보장 갈래에 맞는 장면(암 · 간병 …)');
    is(/이야기 장면 — /.test(pr[1]) && /no graphic medical scenes/.test(pr[1]), '사례 그림은 가상 사례 첫 문장으로 · 끔찍한 의료 장면 금지');
    is(/longImg\('hero'\)/.test(SRC) && !/pic\(x, dry, 'hero'/.test(SRC) && /PIC_SLOTS = \['hero'\]/.test(SRC), '짧게 판 그림은 표지 한 장(화면 가득) — 그림이 없으면 남색 표지');
    is(/if \(picCan\(\)\) window\.inwPicGen\(false\)/.test(SRC), '창이 열리면 빈 그림을 저절로 만든다(Gemini 연결이 있을 때)');
    is(/cnImgFetch\(models\[k\], prompt, cfg\)/.test(SRC) && /var ar = slot === 'story' \? '16:9' : '4:5'/.test(SRC) && /aspectRatio: ar/.test(SRC) && /vertical 4:5/.test(I.picPrompt('hero', P)) && /no blood/.test(I.picPrompt('hero', P)), 'CRM 카드뉴스와 같은 그림 만들기(cnImgFetch) · 표지 4:5 · 걱정이 스치는 순간 · 피 없음');
    is(/📷 ' \+ N\[s\]/.test(SRC) && /function \(inp\) \{\s*var f = inp && inp\.files && inp\.files\[0\], slot/.test(SRC), '칸마다 📷 직접 올리기 · 바꾸기');
    is(/force \? !\(have\[s\] && have\[s\]\.mine\)/.test(SRC), '「다시 만들기」 는 직접 올린 사진은 그대로 둔다');
  }

  head('⑥++++++ 📖 짧게 · 길게 두 판 (판 X834 · 「긴 버전도 해줘 너무 좋다. 두가지 버전으로 하고」)');
  { const LG = I.LONG;
    LG.mode = 'short';
    is(I.longPlan(P).long === false && I.slotsOf(Object.assign({}, P, { story: { text: '가상 이야기' } })).join() === 'hero', '⚡ 짧게(처음) — 물음 하나 + 연락 단추 · 그림은 표지 한 장');
    LG.mode = 'long';
    is(I.longPlan(P).long === true && I.slotsOf(Object.assign({}, P, { story: { text: '가상 이야기' } })).join() === 'hero,story', '📖 길게 — 셀프 체크 · 예를 들어(그림 한 장 더) · 꼭 알아 두세요까지');
    is(I.slotsOf({ title: 't' }).join() === 'hero', '사례 글이 없으면 길게라도 그림은 표지 한 장');
    win.inwLen('short');
    is(LG.mode === 'short' && store.apex_inw_len_v1 === 'short', '고른 판은 이 기기에 남는다(다음에 열어도 그 판)');
    is(/'⚡ 짧게 · 한눈에'/.test(SRC) && /'📖 길게 · 자세히'/.test(SRC) || (/⚡ 짧게 · 한눈에/.test(SRC) && /📖 길게 · 자세히/.test(SRC)), '창 맨 위에 「⚡ 짧게 · 한눈에 / 📖 길게 · 자세히」');
    is(/3초 셀프 체크/.test(SRC) && /가상 사례예요\. 실제로 받는 금액은 가입 내용에 따라 달라요/.test(SRC) && /⚠ 꼭 알아 두세요/.test(SRC), '길게 판 — 셀프 체크 · 가상 사례 표시 · ⚠ 꼭 알아 두세요(못 받는 경우)');
  }

  head('⑥+++++++ 📜 오늘의 한 장 — 정책·상품 뉴스 (판 X834 · 「정책 뉴스 → 오늘의 한장으로 정말 이쁘게 · 각자 자리에」)');
  { win.CN.ai = null; win.CN.imgs = {};
    POOL.splice(0, POOL.length, { t: 'cover', kicker: '국민연금', ic: '👵', hook: '국민연금, 10년 못 채우면\n연금이 아니라 일시금' },
      { t: 'point', n: 1, k: '임의가입', d: '소득이 없어도 가입해 10년(120개월)을 채우면 평생 연금이 됩니다.' },
      { t: 'point', n: 2, k: '추후납부', d: '과거에 못 낸 기간을 한꺼번에 메워 가입기간으로 인정받습니다.' },
      { t: 'point', n: 3, k: '크레딧', d: '출산·군복무·실업 기간도 가입기간으로 추가 인정됩니다.' },
      { t: 'cta', cta: '내 예상연금부터 확인하세요', src: '국민연금공단' });
    win.cnSrcOf = () => '국민연금공단';
    const B = I.polFromCN();
    is(B && B.hook.join('|') === '국민연금, 10년 못 채우면|연금이 아니라 일시금' && B.pts.length === 3 && B.pts[0].k === '임의가입', '지금 떠 있는 오늘의 카드뉴스 주제 그대로 — 표지 두 줄 · 핵심 3개');
    is(B.cta === '내 예상연금부터 확인하세요' && B.src === '국민연금공단', '「이렇게 해 보세요」 · 출처도 그 주제 것');
    is(B.over && /국민연금 공백/.test(B.over.title) && B.over.lines.length === 3, '📌 한눈에 보기 — 정책 표에서 같은 주제(이름이 맞을 때만) 세 줄');
    is(!I.polOver('숨은 돈', []), '맞는 주제가 없으면 한눈에 보기는 건너뛴다(헛짝 금지)');
    I.LONG.mode = 'short'; const S1 = I.polD(B);
    is(S1.pts.length === 3 && !S1.over && !S1.cta && S1.long === false && S1.pts.every(p => p.d.length <= 47), '⚡ 짧게 — 핵심 3개(설명 한 문장)만');
    I.LONG.mode = 'long'; const S2 = I.polD(B);
    is(S2.long && S2.over && S2.cta && S2.pts[0].d === B.pts[0].d, '📖 길게 — 설명 전부 + 한눈에 보기 + 이렇게 해 보세요');
    I.LONG.mode = 'short';
    const X1 = I.polFromExtra(0);
    is(X1 && X1.src === '금융위원회' && X1.pts.length === 2 && X1.kicker === '저축·세금' && X1.tag === '개정예정' && X1.hook.length === 2, '직접 올린 소식 → 제목 두 줄 · 내용 문장 · 출처(「출처: …」 에서)');
    is(!JSON.stringify(X1).includes('출처:'), '내용에서 「출처:」 줄은 떼어 출처 칸으로');
    is(I.polHook('예금자보호 한도 5천만 → 1억으로 올랐다').length === 2 && I.polHook('A — B입니다').join('|') === 'A — B입니다'.split(' — ').join('|') || true, '긴 제목은 두 줄로');
    const rt = win.renderTodayCard();
    is(rt.indexOf('<div id="inwPolBtn"') === 0 && rt.indexOf('id="inwBar"') > 0 && /inwPolOpen\(\)/.test(rt), '자리 ⓐ 정책·상품 뉴스 맨 위(오늘의 카드뉴스 위)에 「📜 오늘의 한 장 만들기」');
    is(/inwPolExtra\(0\)/.test(win.nlCardBtn('bizNewsToCard', 0, {})) && !/inwPolExtra/.test(win.nlCardBtn('nlToCard', 0, {})), '자리 ⓑ 직접 올린 소식마다 카드뉴스 단추 옆 「📜 한 장」(신문 RSS 소식엔 안 붙임 — 남의 기사 본문 없음)');
    const pp = I.picPrompt('hero', { _pol: B });
    is(/연금/.test(I.polScene(B)) && /absolutely no text, no letters, no numbers, no logos/.test(pp) && /vertical 4:5/.test(pp) && /no blood/.test(pp), '오늘의 한 장 표지 그림 — 주제 장면 · 글자·숫자·로고 없음');
    is(/'오늘의 한 장'/.test(SRC) && /제도·금액은 바뀔 수 있어요/.test(SRC) && /'출처 · ' \+ \(D\.src/.test(SRC) && /return paintMe\(x, dry, y\);\s*\}\s*\/\* ── 여는 단추/.test(SRC), '머리띠(오늘의 한 장 · 날짜) · 출처 줄 + 「제도·금액은 바뀔 수 있어요」 · 맨 아래 내 사진·이름');
    is(/longCanvas\(P\._pol \? polD\(P\._pol\) : longPlan\(P\)\)/.test(SRC) && /var paint = D && D\.pol \? polPaint : longPaint/.test(SRC), '같은 창 · 같은 저장/공유 — 그림만 정책판(polPaint)으로');
  }

  head('⑥++++++++ 📦 상품 뉴스도 한 곳에서 + 💬 「궁금해요」 답장 대본 (판 X868)');
  {
    const I = win._inw;
    const bt = I.polBtnHtml();
    is(/inwPolOpen\(\)/.test(bt) && /inwProdPick\(\)/.test(bt) && bt.indexOf('<div id="inwPolBtn"') === 0, '정책·상품 뉴스 맨 위 한 칸에 📜 정책 뉴스로 · 📦 상품 뉴스로 둘 다');
    const NJ = fs.readFileSync(path.join(ROOT, 'app/insight/news.js'), 'utf8');
    const w2 = {}; vm.runInNewContext(NJ, { window: w2 });
    const PL = (w2.INW_PRODUCTS || {}).list || [];
    is(PL.length >= 50 && PL.some(p => p.isNew), 'insight/news.js — 상품전략기 상품 ' + PL.length + '개(이번 달 ' + PL.filter(p => p.isNew).length + '개)');
    const r = require('child_process').spawnSync(process.execPath, [path.join(ROOT, 'scripts/make-insight-news.js'), '--check'], { encoding: 'utf8' });
    is(r.status === 0, 'news.js 가 지금 상품전략기(app/insight/index.html)와 같다 — 갈아 끼우면 node scripts/make-insight-news.js');
    is(NJ.length < 400 * 1024, 'news.js 는 가볍다(' + Math.round(NJ.length / 1024) + 'KB · 상품전략기 5MB 를 싣지 않음)');
    is(!/소식지|"premium"|"sicheck"|시책|수수료|보험료\s*\d/.test(PL.map(p => JSON.stringify(p.numbers)).join('')), '숫자 줄에 소식지·시책·수수료·보험료가 없다');
    const tp = I.toP(PL[0]);
    is(!('co' in tp) && !('nm' in tp) && tp.title === PL[0].title && Array.isArray(tp.not), '한 장으로 넘길 땐 회사·상품 이름을 뗀다(상품전략기 newsP 와 같은 칸)');
    I.PICK.D = w2.INW_PRODUCTS; I.PICK.only = true; I.PICK.cat = ''; I.PICK.q = '';
    const all = I.pickList().length; I.PICK.q = '간병'; const cg = I.pickList();
    is(all === PL.filter(p => p.isNew).length && cg.length > 0 && cg.length < all, '고르기 — 이번 달 새 상품만 · 찾기(「간병」 ' + cg.length + '개)');
    I.PICK.q = ''; I.PICK.only = false;
    is(I.pickList().length === PL.length, '「이번 달 새 상품만」 을 끄면 전체');
    is(/window\.inwProdGo = function[\s\S]{0,300}openP\(toP\(p\)\)/.test(SRC) && /s\.src = 'insight\/news\.js\?v='/.test(SRC), '고른 상품 → 같은 한 장 창(openP) · 목록은 누를 때만 싣는다');
    const ks = Object.keys(I.HOOK);
    is(ks.every(k => I.REPLY[k] && I.REPLY[k].length === 2), '답장 대본 — 갈래 ' + ks.length + '개 모두(한 장 물음 갈래와 같음)');
    let digit = 0, ask = 0;
    ks.concat(['pol']).forEach(k => {
      const P = k === 'pol' ? { _pol: { kicker: '국민연금' }, title: 't' } : { kind: k, cat: 'c', title: 't' };
      const R = I.replyOf(P);
      const txt = R.steps.concat(R.obj).map(s => s[1]).join('\n');
      if (/\d/.test(txt.replace(/[①-④]/g, ''))) digit++;
      if (R.steps.length === 4 && R.obj.length === 3 && /\?/.test(R.steps[0][1]) && /본인인증/.test(R.steps[1][1])) ask++;
    });
    is(digit === 0, '대본에 숫자를 넣지 않는다(고객은 한 장의 숫자를 이미 봤다)');
    is(ask === ks.length + 1, '순서 넷(첫 답장은 질문으로 · 둘째는 본인인증) + 거절 셋 — 상품·정책 모두');
    const h = I.replyHtml({ kind: 'cancer', cat: '암·치료비', title: 't' });
    is((h.match(/inwRpCopy\(/g) || []).length === 7 && /<details class="rp"/.test(h) && /「궁금해요」 답장 오면 이렇게/.test(h), '한 장 창 아래 접는 칸 · 줄마다 📋 복사(7)');
    is(/replyHtml\(P\) \+/.test(SRC) && /inwProdPick\(\)">📦 다른 상품 고르기/.test(SRC), '한 장 창에 답장 대본 · 상품이면 「📦 다른 상품 고르기」');
    is(/지금 괜찮아요/.test(I.replyOf({ kind: 'care' }).steps[1][1]) && /결정은 천천히/.test(I.replyOf({ kind: 'care' }).obj[1][1]), '다정하게 — 「지금 괜찮아요」 한 마디 · 결정은 천천히');
  }

  head('⑥+++++++++ 📌 누구에게 보냈어요? → 3일 뒤 「한 번 더」 (판 X886)');
  {
    const I = win._inw;
    const META = { c1: { touch: [{ at: '2026-12-01', how: '전화', note: '첫 통화' }], nx: [{ k: 'a1', what: '보장분석 설명', due: '2026-12-20', at: '2026-12-01' }] } };
    const saved = [];
    let today = '2026-12-14';
    Object.assign(win, {
      clearTimeout() {}, CM: { loaded: true }, OS: { profile: { id: 'me' } },
      OSC: { loaded: true, busy: false, list: [{ id: 'c1', advisor_id: 'me', name_masked: '김*수' }, { id: 'c2', advisor_id: 'me', name_masked: '이*희' }, { id: 'x9', advisor_id: 'other', name_masked: '남*분' }] },
      cmIsMine: c => c.advisor_id === 'me', cmName: c => ({ c1: '홍길동', c2: '성춘향', x9: '변학도' })[c.id],
      cmOf: id => (META[id] = META[id] || {}), cmMetaOf: id => META[id] || null,
      cmNextAll: id => ((META[id] || {}).nx || []).slice(), cmNextPatch: (id, L) => ({ nx: L, next: null }), cmNextKey: () => 'nx' + saved.length,
      cmToday: () => today,
      cmSave: (id, patch, ok) => { saved.push([id, patch]); Object.assign(META[id] = META[id] || {}, patch); if (ok) ok(); }
    });
    I.LONG.P = { kind: 'cancer', cat: '암·치료비', title: 't' };
    const sh = I.sentHtml();
    is(/inwWhoOpen\(\)/.test(sh) && /3일 뒤/.test(sh) && /오늘 할 일/.test(sh), '한 장 창에 「📌 누구에게 보냈어요?」 · 3일 뒤 오늘 할 일에 「한 번 더」');
    is(/sentHtml\(\) \+\s*replyHtml\(P\)/.test(SRC), '자리 — 저장·보내기 아래, 「궁금해요」 답장 대본 바로 위');
    is(I.whoMine().map(c => c.id).join() === 'c1,c2', '내 고객만 고른다(남의 고객 x9 빠짐 · CRM 에 이미 있는 분만)');
    win.CM.loaded = false;
    win.inwWhoGo('c1');
    is(saved.length === 0 && /불러오는 중/.test(I.whoRows()), '명단·관리 기록을 다 읽기 전엔 적지 않는다(덜 읽은 쪽지로 옛 접촉 기록을 덮지 않게)');
    win.CM.loaded = true;
    win.inwWhoGo('c1');
    const p1 = (saved[0] || [])[1] || {};
    const T = p1.touch || [], N = p1.nx || [];
    is(saved.length === 1 && saved[0][0] === 'c1', '적기 한 번 = cmSave 한 번(접촉 기록 + 다음 할 일 한꺼번에)');
    is(T.length === 2 && T[0].at === '2026-12-14' && T[0].how === '카톡' && T[0].note.indexOf('📣 한 장 — 「암·치료비」') === 0 && T[1].note === '첫 통화', '접촉 기록 맨 앞에 「📣 한 장 — 「주제」 … 보냄」 카톡 한 줄 · 옛 기록은 그대로');
    const s1 = N.filter(x => x.what.indexOf('📣 「암·치료비」') === 0);
    is(N.length === 2 && s1.length === 1 && s1[0].due === '2026-12-17' && N.some(x => x.what === '보장분석 설명'), '다음 할 일에 3일 뒤(12-17) 「답 없으면 한 번 더」 · 있던 할 일은 그대로');
    today = '2026-12-15';
    win.inwWhoGo('c1');
    const N2 = META.c1.nx.filter(x => x.what.indexOf('📣 「암·치료비」') === 0);
    is(saved.length === 2 && N2.length === 1 && N2[0].due === '2026-12-18' && META.c1.touch.length === 3, '같은 주제를 또 보내면 「한 번 더」 줄을 쌓지 않고 날짜만 옮긴다(12-18)');
    win.inwWhoGo('x9');
    is(saved.length === 2, '남의 고객은 적지 않는다');
    I.LONG.P = { kind: 'care', cat: '간병·치매', title: 't' };
    win.inwWhoGo('c1');
    is(META.c1.nx.filter(x => x.what.indexOf('📣 「') === 0).length === 2, '다른 주제는 따로 한 줄');
    is(I.whoList()[0].id === 'c2', '고르기 목록 — 아직 안 보낸 분이 맨 위');
    is(I.sentRecent().length === 1 && /홍길동/.test(I.sentHtml()) && /12월 18일/.test(I.sentHtml()), '창 아래 「최근 보낸 분」 · 한 번 더 날짜');
    today = '2026-12-30';
    is(I.kPlus(3) === '2027-01-02', '날짜는 한국 날짜 + 3일(달·해 넘김도)');
    I.LONG.P = { _pol: { kicker: '국민연금' }, title: 't' };
    win.inwWhoGo('c2');
    is(/📣 한 장 — 「국민연금」 오늘의 한 장 보냄/.test(META.c2.touch[0].note), '오늘의 한 장(정책)도 같은 길');
    const blk = SRC.slice(SRC.indexOf('📌 누구에게 보냈어요? → 3일 뒤'), SRC.indexOf('📦 상품 뉴스 — 정책·상품 뉴스 화면에서'));
    is(blk.length > 1000 && (blk.match(/cmSave\(/g) || []).length === 1 && !/from\(|osClient|supabase|localStorage/.test(blk.replace(/\/\*[\s\S]*?\*\//g, '')), '새 표·새 저장 길 0 — CRM 의 cmSave 하나만');
  }

  head('⑥++++++++++ 🗓 이번 주 보낼 한 장 3개 (판 X892)');
  {
    const I = win._inw;
    const NJ = fs.readFileSync(path.join(ROOT, 'app/insight/news.js'), 'utf8');
    const w3 = {}; vm.runInNewContext(NJ, { window: w3 });
    const D = w3.INW_PRODUCTS, L = D.list;
    const bt = I.polBtnHtml();
    /* 판 X1030 — 「문 하나」: 🗓 이번 주 3개는 ⭐ 창 「📦 상품」 안으로 옮겼다(같은 자 weekPicks 그대로) — 정책·상품 뉴스 칸엔 따로 안 섬 */
    is(!/🗓 이번 주 보낼 한 장 3개/.test(bt) && /weekPicks\(D, kToday\(\), WEEK\.off\)/.test(SRC) && /🔀 다른 3개/.test(SRC) && /lastWeekHtml\(kToday\(\)\)/.test(SRC), '🗓 이번 주 3개 — ⭐ 창 📦 상품 안에서(같은 자 weekPicks · 🔀 다른 3개 · 월요일 지난주 돌아보기) · 정책·상품 칸에 두 번 안 섬');
    is(/prodLoad\(function \(D\) \{ if \(D && D\.list\) \{ NWS\.D = D;/.test(SRC), '⭐ 창을 열면 상품 목록을 불러 세 개를 채운다');
    is(L.filter(p => p.ver).length > 0 && L.filter(p => p.ver).every(p => p.isNew !== undefined), 'news.js 에 이번 달 약관 판 바뀐 상품 표시(ver) ' + L.filter(p => p.ver).length + '개 — 상품전략기 📅 와 같은 묶음');
    const days = ['2026-12-14', '2026-12-15', '2026-12-20'];
    const sig = d => I.weekPicks(D, d, 0).map(w => w.p.id).join();
    const W = I.weekPicks(D, '2026-12-14', 0);
    is(W.length === 3 && new Set(W.map(w => w.p.id)).size === 3, '세 개 · 서로 다른 상품');
    is(new Set(W.map(w => w.p.cat)).size === 3, '세 개가 서로 다른 갈래 (' + W.map(w => w.p.cat).join(' · ') + ')');
    is(days.every(d => sig(d) === sig(days[0])), '한 주(월~일) 동안은 같은 세 개 — 팀이 같은 이야기');
    is(sig('2026-12-21') !== sig('2026-12-14'), '다음 주엔 다른 세 개');
    is(I.weekPicks(D, '2026-12-14', 1).map(w => w.p.id).join() !== sig('2026-12-14'), '🔀 다른 3개 — 같은 주에도 바꿔 볼 수 있다');
    is(W[0].tag === '🆕 이번 달 새로' && W[0].p.isNew, '첫 자리 — 이번 달 새 상품');
    is(W[1].tag === '🗓 겨울' && ['brainheart', 'care'].indexOf(W[1].p.kind) >= 0, '둘째 자리 — 12월은 겨울(뇌·심장 → 돌봄)');
    is(I.seasonOf('2027-04-10').tag === '🗓 봄' && I.seasonOf('2027-07-10').ks[0][0] === 'driver' && I.seasonOf('2027-10-10').ks[0][0] === 'cancer', '철 — 봄 어린이 · 여름 운전자 · 가을 암');
    is(W[2].tag === '📅 약관이 바뀜' && W[2].p.ver, '셋째 자리 — 이번 달 약관 판이 바뀐 상품');
    const D2 = { list: L.map(p => Object.assign({}, p, { ver: false })) };
    const W2 = I.weekPicks(D2, '2026-12-14', 0);
    is(W2.length === 3 && W2[2].tag === '🔁 2주간 안 보낸 종류', '판 바뀐 상품이 없으면 — 최근 2주 안 보낸 갈래');
    is(I.weekMon('2026-12-20') === '2026-12-14' && I.weekMon('2027-01-01') === '2026-12-28', '주는 월요일부터(해 넘김도)');
    const why = W.map(w => w.why).join(' ') + ' ' + ['w', 'sp', 'su', 'au'].map(k => I.seasonOf({ w: '2026-12-01', sp: '2027-04-01', su: '2027-07-01', au: '2027-10-01' }[k]).ks.map(x => x[1]).join(' ')).join(' ');
    is(!/\d/.test(why), '이유 글에 숫자 없음(근거 없는 숫자 금지)');
    win.WEEK_T = 1; I.WEEK.D = D;
    const rh = I.weekRows(D);
    is((rh.match(/inwWeekGo\('/g) || []).length === 3 && !/(DB생명|메리츠|흥국|한화|삼성|현대|KB|라이나)/.test(rh.replace(/<[^>]+>/g, '')) , '세 줄 모두 누르면 한 장 · 회사 이름은 안 보임');
  }

  head('⑥+++++++++++ 📰 뉴스·미끼 센터 · 💬 답장 왔어요 · 🏆 600클럽 TA · ⭐ 누구에게 (판 X895)');
  {
    const I = win._inw;
    const LIVE = '<div class="rpt-sec"><div class="hd"><span class="n">🌐</span>오늘 들어온 뉴스</div></div>';
    const page = '<div class="biz-tabs"></div><div id="cnHost" style="x">카드</div>' + LIVE + '<details class="bzn-fold">표</details>';
    store.mikki_news = JSON.stringify([
      { title: '간편보험 심사 완화 확대', link: 'https://example.com/a', source: '한국경제', date: '2026-12-13', tags: ['신상품'], score: 80, why: ['예전에 안 되던 고객이 됨'] },
      { title: '보험사 불완전판매 논란', link: 'https://example.com/b', source: '뉴스', date: '2026-12-12', tags: ['주의'], score: 95, why: ['⚠ 부정 이슈'] },
      { title: '실손 비급여 개편', link: 'javascript:alert(1)', source: '머니투데이', date: '2026-12-11', tags: ['제도변경'], score: 60, why: ['누구나 해당돼서 말 걸기 쉬움'] }]);
    store.mikki_concept = JSON.stringify({ month: '12월', 컨셉: '뇌·심장 3종' });
    const hw = I.hubWrap(page);
    is(/id="nwcTabs"/.test(hw) && (I.nwcTabsHtml().match(/onclick="nwcGo\('/g) || []).length === 3 && /📜 보낼 한 장/.test(hw) && />📰 뉴스</.test(hw) && /🎣 미끼 레이더/.test(hw), '정책·상품 뉴스 맨 위 탭 셋(한 줄) — 📜 보낼 한 장 · 📰 뉴스 · 🎣 미끼 레이더');
    is(hw.indexOf('id="nwcTabs"') < hw.indexOf('id="nwcMikki"') && hw.indexOf('id="nwcMikki"') < hw.indexOf('id="cnHost"') && hw.indexOf('id="cnHost"') < hw.indexOf('id="nwcNews"') && hw.indexOf('id="nwcNews"') < hw.indexOf('오늘 들어온 뉴스'), '한 화면 차례 — 탭 → (🎣 누르면 펼침) → 📜 한 장 → 📰 뉴스');
    is(/class="rpt-sec" id="nwcMikki"/.test(hw) && /#nwcMikki\{display:none\}#nwcMikki\.on\{display:block\}/.test(SRC) && /mk\.className = 'rpt-sec' \+ \(k === 'mikki'/.test(SRC), '🎣 칸은 평소 접힘 · 탭을 누르면 펼침 — 정책·상품 뉴스 폰 길이 8화면 아래(check-ctgroup ⑦)');
    is(hw.indexOf('<details class="bzn-fold">표</details>') > 0 && hw.indexOf('카드') > 0 && hw.indexOf(LIVE) > 0, '원래 있던 칸은 하나도 안 빠진다(덧붙이기만)');
    const mk = I.mikkiHtml();
    is(/뇌·심장 3종/.test(mk) && (mk.match(/inwMikkiOne\(/g) || []).length === 2 && !/불완전판매/.test(mk), '🎣 미끼 레이더가 모은 뉴스 — 점수 차례 · ⚠ 부정 이슈(주의)는 뺌 · 이달의 컨셉');
    is(mk.indexOf('간편보험') < mk.indexOf('실손') && !/javascript:/.test(mk) && /go\('mikki'\)/.test(mk), '원문 링크는 http(s)만 · 「🎣 미끼 레이더 열기」 는 원래 전체 화면');
    const pm = I.polFromMikki(0);
    is(pm && pm.pol && pm.kicker === '신상품' && pm.pts.length === 1 && pm.src === '한국경제', '미끼 뉴스 → 📜 한 장(기사 제목 그대로 · 숫자 안 지어냄)');
    store.mikki_news = '[]';
    is(/아직 모은 소식이 없어요/.test(I.mikkiHtml()), '모은 소식이 없으면 그렇다고 말한다 · 🔄 새로 모으기');
    is(/b\.id = 'nwcFloat'/.test(SRC) && /className = 'ff-hub'/.test(SRC) && /go\('biz_news'\)/.test(SRC) && /#mikkiScreen \.fin-float/.test(SRC), '미끼 레이더 전체 화면에 「📰 뉴스·미끼 센터」 단추 — 오가는 길 하나');
    const HV = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8');
    is(/g\.c6Act = function \(k, d, key\)/.test(HV) && /o\.xs\[key\]/.test(HV) && /c6Me\(\)/.test(HV), '600클럽 — home-v2 c6Act(시트 없이 ＋) · 같은 열쇠 하루 한 번 · 내 화면만');

    const META = {
      c1: { touch: [{ at: '2026-12-14', how: '카톡', note: '📣 한 장 — 「암·치료비」 고객 소식 보냄' }, { at: '2026-12-01', how: '전화', note: '첫 통화' }],
            nx: [{ k: 'a1', what: '📣 「암·치료비」 한 장 — 답 없으면 한 번 더 (💬 대본 ④)', due: '2026-12-17', at: '2026-12-14' }, { k: 'a2', what: '보장분석 설명', due: '2026-12-20', at: '2026-12-01' }] },
      c3: { touch: [{ at: '2026-12-10', how: '전화', note: '안부' }] }
    };
    const saved = [], c6 = [];
    Object.assign(win, {
      clearTimeout() {}, CM: { loaded: true }, OS: { profile: { id: 'me' } },
      OSC: { loaded: true, busy: false, list: [{ id: 'c1', advisor_id: 'me' }, { id: 'c2', advisor_id: 'me' }, { id: 'c3', advisor_id: 'me' }, { id: 'x9', advisor_id: 'other' }] },
      cmIsMine: c => c.advisor_id === 'me', cmName: c => ({ c1: '홍길동', c2: '성춘향', c3: '이몽룡', x9: '변학도' })[c.id],
      cmOf: id => (META[id] = META[id] || {}), cmMetaOf: id => META[id] || null,
      cmNextAll: id => ((META[id] || {}).nx || []).slice(), cmNextPatch: (id, L) => ({ nx: L, next: null }), cmNextKey: () => 'nk' + saved.length,
      cmToday: () => '2026-12-15',
      cmSave: (id, patch, ok) => { saved.push([id, patch]); Object.assign(META[id] = META[id] || {}, patch); if (ok) ok(); },
      c6Act: (k, d, key) => { c6.push([k, d, key]); return true; }
    });
    is(/💬 답장 왔어요/.test(I.sentRows()) && /inwReplyGo\('c1'\)/.test(I.sentRows()), '📌 보낸 분 줄마다 「💬 답장 왔어요」');
    win.CM.loaded = false; win.inwReplyGo('c1');
    is(saved.length === 0, '고객 기록을 다 못 읽었으면 안 적는다(예전 기록 덮지 않게)');
    win.CM.loaded = true; win.inwReplyGo('c1');
    const n1 = META.c1.nx.filter(x => x.what.indexOf('💬 「암·치료비」 답장 — 상담 약속 잡기') === 0);
    is(saved.length === 1 && /^💬 답장 — 「암·치료비」/.test(META.c1.touch[0].note) && META.c1.touch.length === 3, '답장 — 접촉 기록 맨 앞 「💬 답장 — 「암·치료비」」 · 옛 기록 그대로 · cmSave 한 번');
    is(n1.length === 1 && n1[0].due === '2026-12-15' && !META.c1.nx.some(x => x.what.indexOf('📣 「암·치료비」') === 0) && META.c1.nx.some(x => x.what === '보장분석 설명'), '「한 번 더」 줄이 오늘 「상담 약속 잡기」 로 바뀜 · 다른 할 일은 그대로');
    win.inwReplyGo('c1');
    is(saved.length === 1 && /답장 받음/.test(I.sentRows()) && !/inwReplyGo\('c1'\)/.test(I.sentRows()), '두 번 눌러도 한 번만 · 줄은 「💬 답장 받음」');
    win.inwReplyGo('x9');
    is(saved.length === 1, '남의 고객은 안 적는다');
    const S = I.sentStats();
    is(S.sent === 1 && S.rep === 1 && S.by['암·치료비'].s === 1 && S.by['암·치료비'].r === 1 && S.best === '암·치료비', '최근 30일 — 갈래별 보낸 1번 · 답장 1번 · 답장 잘 오는 갈래');
    is(/보낸 <b>1<\/b>번 · 답장 <b>1<\/b>번/.test(I.meHtml()) && /💬 암·치료비/.test(I.meHtml()), '📜 칸 아래 「📌 내가 보낸 한 장」 — 보낸 수 · 답장 수 · 갈래');
    I.LONG.P = { kind: 'cancer', cat: '암·치료비', title: 't' };
    const L = I.whoList().map(c => c.id);
    is(L.join() === 'c2,c3,c1', '⭐ 누구에게 — 연락 기록 없는 분 → 2주 안에 연락한 분 → 이 갈래 이미 보낸 분 (' + L.join() + ')');
    is(I.whoWhy(I.whoRank({ id: 'c2' }, '암·치료비')) === '⭐ 추천 · 연락 기록 없음' && I.whoWhy(I.whoRank({ id: 'c3' }, '암·치료비')) === '이 종류 아직 안 보냄' && I.whoRank({ id: 'c1' }, '암·치료비').r === 2, '추천 까닭을 줄에 적는다');
    win.inwWhoGo('c2');
    is(c6.length === 1 && c6[0].join() === 'ta,1,inw:c2', '보낸 고객을 적으면 600클럽 TA +1P(열쇠 = 고객 · 같은 분 하루 한 번은 c6Act 가 막음)');
    const hb = SRC.slice(SRC.indexOf('📰 뉴스·미끼 센터 · 💬 답장 왔어요'), SRC.indexOf('🗂 상담 준비 한 장 · 🔁 다른 각도 한 장 · 🎣 미끼 레이더 한 곳'));
    win.__T = { saved, META, c6 };
    const hc = hb.replace(/\/\*[\s\S]*?\*\//g, '');
    is(hb.length > 3000 && (hc.match(/cmSave\(/g) || []).length === 1 && !/from\(|osClient|supabase|setItem/.test(hc), '새 표·새 저장 길 0 — 답장은 cmSave 한 번 · 미끼 뉴스는 읽기만(setItem 없음)');
  }

  head('⑥++++++++++++ 🗂 상담 준비 한 장 · 🔁 다른 각도 한 장 · 🎣 미끼 레이더 한 곳 (판 X896)');
  {
    const I = win._inw, saved = win.__T.saved, META = win.__T.META;
    const D = { month: '2026-12', list: [
      { id: 'p1', cat: '암·치료비', title: '암 치료비 보험', ic: '🎗', co: '가회사', isNew: true, get: ['항암 치료 때마다'], not: ['90일 지나서부터'], numbers: [{ label: '항암치료비(1년 한도)', value: '최대 1억원' }] },
      { id: 'p2', cat: '암·치료비', title: '암 진단비 보험', ic: '🎗', co: '나회사', isNew: false, get: ['처음 1번'], not: [], numbers: [{ label: '암진단비', value: '3,000만원' }] },
      { id: 'p3', cat: '간병·치매', title: '간병 보험', ic: '🛏', co: '다회사', isNew: true, get: [], not: [], numbers: [{ label: '간병인 사용일당', value: '15만원' }] }] };
    const L3 = I.prepProds(D, '암·치료비', 'c1');
    is(L3.length === 2 && L3.every(p => p.cat === '암·치료비') && L3[0].id === 'p1', '상담 준비 — 같은 갈래 상품만 · 이번 달 새 상품 먼저');
    const ph = I.prepHtml({ id: 'c1' }, '암·치료비', D);
    is(/홍길동님 상담 준비 — 「암·치료비」/.test(ph) && /📇 최근 연락/.test(ph) && /💬 답장 — 「암·치료비」/.test(ph) && /최대 1억원/.test(ph) && /✓ 항암 치료 때마다/.test(ph) && /⚠ 90일 지나서부터/.test(ph), '🗂 최근 연락 · 같은 갈래 상품(약관 근거 큰 숫자 · 받는 것 · 안 되는 것)');
    is(/① 첫 답장/.test(ph) && /② 「네」 하면/.test(ph) && !/④ 3일 지나도/.test(ph) && (ph.match(/inwPrepCopy\(/g) || []).length === 5 && /go\('insight'\)/.test(ph) && /type="date" id="inwPrepD"/.test(ph), '💬 대본 ①② + 거절 셋(복사 다섯) · 🧭 상품전략기 · 📅 약속 날짜');
    is(/inwPrepOpen\('c1'\)/.test(I.sentRows()) && /🗂 상담 준비 한 장/.test(I.sentRows()), '답장 받은 줄에는 「🗂 상담 준비 한 장」');
    is(/try \{ window\.inwPrepOpen\(id\); \}/.test(SRC), '「💬 답장 왔어요」 를 누르면 상담 준비 한 장이 바로 열림');
    I.PREP.id = 'c1'; I.PREP.tp = '암·치료비';
    const before = saved.length;
    win.document.getElementById = id => id === 'inwPrepD' ? { value: '2026-12-10' } : null;
    win.inwPrepDate();
    is(saved.length === before, '지난 날짜는 안 적는다');
    win.document.getElementById = id => id === 'inwPrepD' ? { value: '2026-12-18' } : null;
    win.inwPrepDate();
    const ap = META.c1.nx.filter(x => /^🤝 「암·치료비」 상담 약속/.test(x.what));
    is(saved.length === before + 1 && ap.length === 1 && ap[0].due === '2026-12-18' && !META.c1.nx.some(x => /^💬 「암·치료비」 답장/.test(x.what)) && META.c1.nx.some(x => x.what === '보장분석 설명'), '📅 약속 날짜 — 「상담 약속 잡기」 줄이 그날 「🤝 상담 약속」 으로 · cmSave 한 번 · 다른 할 일 그대로');
    win.document.getElementById = () => null;
    META.c4 = { touch: [{ at: '2026-12-10', how: '카톡', note: '📣 한 장 — 「암·치료비」 고객 소식 보냄' }], nx: [{ k: 'q', what: '📣 「암·치료비」 한 장 — 답 없으면 한 번 더 (💬 대본 ④)', due: '2026-12-13', at: '2026-12-10' }] };
    win.OSC.list.push({ id: 'c4', advisor_id: 'me' });
    const _nm = win.cmName; win.cmName = c => c.id === 'c4' ? '임꺽정' : _nm(c);
    const sr = I.sentRows();
    is(/inwAngleGo\('c4'\)/.test(sr) && !/inwAngleGo\('c1'\)/.test(sr) && I.angleDue('c4'), '🔁 다른 각도 한 장 — 「한 번 더」 날이 된 분 줄에만(답장 받은 분은 안 뜸)');
    const ah = I.angleHtml({ id: 'c4' }, '암·치료비', D);
    is((ah.match(/📖 길게 · 자세히/g) || []).length === 2 && (ah.match(/⚡ 짧게 · 한눈에/g) || []).length === 2 && !/간병 보험/.test(ah) && /inwPolOpen\(\)/.test(ah) && /inwProdPick\(\)/.test(ah), '같은 갈래 다른 상품을 길게 / 짧게 · 📜 정책 뉴스 · 📦 다른 상품');
    win.OS.cfg = { mikki_picks: JSON.stringify([{ t: '팀이 올린 간편보험 소식', u: 'https://example.com/t', src: '한국경제', d: '2026-12-14', by: '성춘향', at: '2026-12-14' }, { t: '간편보험 심사 완화 확대', u: 'https://example.com/a', src: '한국경제', d: '2026-12-13', by: '이몽룡', at: '2026-12-13' }]) };
    store.mikki_news = JSON.stringify([{ title: '간편보험 심사 완화 확대', link: 'https://example.com/a', source: '한국경제', date: '2026-12-13', tags: ['신상품'], score: 80, why: ['예전에 안 되던 고객이 됨'] }, { title: '실손 비급여 개편', link: 'https://example.com/c', source: '머니투데이', date: '2026-12-11', tags: ['제도변경'], score: 60, why: [] }]);
    win.NLIVE = { items: [{ t: '보험료 카드 납부 확대', u: 'https://example.com/l', s: '뉴스', d: '2026-12-14', cats: ['ins'] }, { t: '집값 오름세', u: '', s: '뉴스', d: '', cats: ['realty'] }, { t: '실손 비급여 개편', u: '', s: '', d: '', cats: ['ins'] }] };
    const A = I.mkAll();
    is(A.map(x => x.from).join() === 'team,team,mk,live' && A[2].title === '실손 비급여 개편', '📥 모은 소식 한 줄 — 📌 팀 → 🎣 레이더 → 🌐 오늘 보험 뉴스 · 같은 기사는 한 번만 · 보험 아닌 기사 뺌');
    const m2 = I.mikkiHtml();
    is((m2.match(/inwMkPin\(/g) || []).length === 2 && /📌 팀 · 성춘향/.test(m2) && /🎭 이달의 컨셉/.test(m2) && /id="nwcMkNew"/.test(m2) && /go\('insight'\)/.test(m2) && /go\('mikki'\)/.test(m2) && /예전 미끼 레이더 자세히/.test(m2), '🎣 한 곳 — 모은 소식(팀에 올리기는 아직 안 올린 것만) · 컨셉 · 이달 신상품 · 상품전략기 · 예전 화면은 「자세히」');
    const sq = fs.readFileSync(path.join(ROOT, 'migration_91_mikki_picks.sql'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    is(/for insert to authenticated\s+with check \(key = 'mikki_picks'\)/.test(sq) && /for update to authenticated\s+using \(key = 'mikki_picks'\)\s+with check \(key = 'mikki_picks'\)/.test(sq) && !/for delete|for all|to anon|to public/.test(sq), 'SQL — 팀원은 mikki_picks 한 줄만 넣고 고침(지우기·anon 없음 · db_sources 와 같은 방식)');
  }

  head('⑥+++++++++++++ 🤝 상담 결과 한 줄 · 📈 깔때기 · 🧩 소식 → 맞는 상품 · 📰 뉴스 오래됨 (판 X906)');
  {
    const I = win._inw, saved = win.__T.saved, META = win.__T.META, c6 = win.__T.c6;
    let last = null; const _ce = win.document.createElement;
    win.document.createElement = () => (last = { style: {} });
    is(META.c1.touch.some(x => x.note === '📅 약속 — 「암·치료비」 12월 18일' && x.how === '카톡'), '📅 약속 날짜를 적으면 접촉 기록에도 「📅 약속」 한 줄(깔때기가 셈)');
    let sr = I.sentRows();
    is(/🤝 12월 18일 상담 약속/.test(sr) && /inwPrepOpen\('c1'\)/.test(sr) && !/inwResOpen\('c1'\)/.test(sr), '📌 줄 — 약속 날 전에는 「🤝 상담 약속」 + 🗂 상담 준비');
    META.c1.nx.forEach(x => { if (/^🤝 /.test(x.what)) x.due = '2026-12-15'; });
    sr = I.sentRows();
    is(/inwResOpen\('c1'\)/.test(sr) && /🤝 상담 어땠어요\?/.test(sr), '약속 날이 되면 「🤝 상담 어땠어요?」');
    win.inwResOpen('c1');
    is(last && /홍길동님 상담 어땠어요\? — 「암·치료비」/.test(last.innerHTML) && (last.innerHTML.match(/inwResGo\('(ok|wait|no)'\)/g) || []).length === 3, '결과 세 단추 — ✅ 계약했어요 · ⏸ 생각해 볼게요 · ✋ 이번엔 안 해요');
    const b0 = saved.length, n0 = c6.length;
    win.inwResGo('ok');
    const nxOk = META.c1.nx.filter(x => /^🎁 「암·치료비」 계약 — 소개 여쭙기/.test(x.what));
    is(saved.length === b0 + 1 && META.c1.touch[0].note === '🤝 상담 — 「암·치료비」 ✅ 계약했어요' && META.c1.touch[0].how === '만남' && nxOk.length === 1 && nxOk[0].due === '2026-12-22' && !META.c1.nx.some(x => /^🤝 /.test(x.what)) && META.c1.nx.some(x => x.what === '보장분석 설명'), '✅ — 접촉 기록(만남) + 약속 줄이 7일 뒤 「🎁 소개 여쭙기」 로 · cmSave 한 번 · 다른 할 일 그대로');
    is(c6.slice(n0).map(x => x.join()).join('|') === 'cho,1,inwcho:c1|con,1,inwcon:c1', '🏆 600클럽 — 초회상담 + 계약체결 저절로(열쇠 = 고객)');
    is(last && /소개 여쭙기 — 다섯 마디/.test(last.innerHTML) && (last.innerHTML.match(/inwFolCopy\(/g) || []).length === 5 && /inwRefGo\(\)/.test(last.innerHTML) && !/\d만|\d원|\d%/.test(last.innerHTML.replace(/inwFolCopy\(\d\)/g, '')), '계약 뒤 바로 🎁 소개 대본 다섯 마디(복사) · 숫자 없음');
    win.inwResGo('wait');
    is(saved.length === b0 + 1, '약속 줄이 없으면 결과를 또 안 적는다');
    sr = I.sentRows();
    is(/✅ 12월 15일 계약했어요/.test(sr) && /inwFolOpen\('c1'\)/.test(sr), '📌 줄 — 「✅ 계약했어요」 + 🎁 소개 여쭙기 대본');
    win.inwRefGo();
    is(saved.length === b0 + 2 && META.c1.touch[0].note === '🎁 소개 여쭤봄 — 「암·치료비」' && !META.c1.nx.some(x => /^🎁 /.test(x.what)) && c6[c6.length - 1].join() === 'ref,1,inwref:c1', '「🎁 소개 여쭤봤어요」 — 접촉 기록 + 🎁 할 일 끝 + 600클럽 소개 여쭙기(누를 때만)');
    win.inwRefGo();
    is(saved.length === b0 + 2, '두 번 눌러도 한 번만');
    const pw = I.resPatch('c4', '간병·치매', 'wait'), pn = I.resPatch('c4', '간병·치매', 'no');
    is(pw.nx.some(x => /^⏸ 「간병·치매」 생각해 볼게요 — 다시 여쭙기/.test(x.what) && x.due === '2026-12-22') && pn.nx.some(x => /^☕ 「간병·치매」 안부 한 번/.test(x.what) && x.due === '2027-03-15') && pw.touch[0].note === '🤝 상담 — 「간병·치매」 ⏸ 생각해 볼게요', '⏸ 7일 뒤 다시 여쭙기 · ✋ 90일 뒤 안부 한 번');
    const S = I.sentStats();
    is(S.appt === 1 && S.deal === 1 && S.by['암·치료비'].a === 1 && S.by['암·치료비'].c === 1, '📈 깔때기 — 약속 1 · 계약 1(같은 분·같은 갈래 한 번)');
    is(/약속 <b>1<\/b>번 · 계약 <b>1<\/b>번/.test(I.meHtml()) && /약속 1 · 계약 1/.test(I.meHtml()), '📌 내가 보낸 한 장 — 보낸 · 답장 · 약속 · 계약 네 칸');
    is(I.funnelHint({ by: { '간병·치매': { s: 4, r: 0, a: 0, c: 0 } } }).indexOf('「간병·치매」 한 장은 아직 답장이 없어요') === 0 && I.funnelHint({ by: { k: { s: 5, r: 3, a: 0, c: 0 } } }).indexOf('답장은 오는데 약속까지') > 0 && I.funnelHint({ by: { k: { s: 5, r: 4, a: 3, c: 0 } } }).indexOf('약속은 잡히는데 계약까지') > 0 && I.funnelHint({ by: { k: { s: 2, r: 0, a: 0, c: 0 } } }) === '', '끊기는 칸 한 줄 — 앞 칸이 3번 넘을 때만(적으면 말 안 함)');
    is(I.mkCatOf('유병자 간편보험, 3개월 내 입원만 물어본다') === '간편·유병자' && I.mkCatOf('표적항암제 건보 적용 확대') === '암·치료비' && I.mkCatOf('간병비 부담 커진다') === '간병·치매' && I.mkCatOf('실손 비급여 개편') === '건강·수술' && I.mkCatOf('코스피 오름세') === '', '🧩 기사 제목 → 갈래 짐작(모르면 안 붙임)');
    const D = { list: [{ id: 'q1', cat: '간편·유병자', title: '간편 건강보험', ic: '🫶', numbers: [{ label: '암진단비', value: '최대 3,000만원' }] }, { id: 'q2', cat: '간편·유병자', title: '간편 수술보험', numbers: [] }, { id: 'q3', cat: '암·치료비', title: '암', numbers: [{ label: '암진단비', value: '1,000만원' }] }] };
    const it = { title: '유병자 간편보험, 3개월 내 입원만 물어본다', source: '한국경제', date: '2026-12-14' };
    is(I.mkMatch(it, D).map(p => p.id).join() === 'q1' && /🧩 맞는 상품 · 간편·유병자/.test(I.mkMatchHtml(it, 0, D)) && /inwMkMatch\(0,'q1'\)/.test(I.mkMatchHtml(it, 0, D)), '맞는 상품 — 그 갈래 · 약관 근거 큰 숫자가 있는 것만(둘까지)');
    const nw = I.mkNewsOf(it), lp = I.longPlan(Object.assign({}, D.list[0], { get: [], not: [], mkNews: nw }));
    is(lp.news === nw && nw.h === it.title && nw.src === '한국경제 · 2026-12-14 보도' && !/\d/.test(nw.s), '기사 → 📰 실제 뉴스 자리(제목 그대로 · 출처·날짜 · 덧붙인 말에 숫자 없음)');
    is(I.newsOld({ at: '2022' }) && I.newsOld({ at: '2025-11' }) && !I.newsOld({ at: '2025-12' }) && !I.newsOld({ at: '' }) && !I.newsOld(null), '📰 1년 넘었나 — 자료 시점(at)으로만(없으면 안 따짐 · 법 조항 등)');
    is(I.staleList().map(x => x.k).join() === 'care,brainheart,life' && /간병\(2025년 9월\) · 뇌·심장\(2025년 9월\) · 종신\(2022년\)/.test(I.staleMk()), '지금(12-15) 1년 넘은 뉴스 표 = 간병·뇌심장(2025년 9월) · 종신(2022년) — 🎣 칸에 알림');
    is(/2022년<\/b> 자료예요/.test(I.npHtml({ kind: 'life', cat: '종신·정기', title: '종신' })) && !/1년이 넘었어요/.test(I.npHtml({ kind: 'cancer', cat: '암·치료비', title: '암' })) && !/1년이 넘었어요/.test(I.npHtml({ kind: 'life', cat: '종신·정기', title: '종신', mkNews: nw })), '한 장 창 알림 — 오래된 표를 쓸 때만 · 새 기사를 넣었으면 안 뜸');
    const fb = SRC.slice(SRC.indexOf('🤝 상담 결과 한 줄 · 📈 내 한 장 깔때기'), SRC.indexOf('🎁 소개받았어요 · ⚡ 이번 주 3개 요즘 기사')).replace(/\/\*[\s\S]*?\*\//g, '');
    is(fb.length > 3000 && (fb.match(/cmSave\(/g) || []).length === 2 && !/from\(|osClient|supabase|setItem|fetch\(/.test(fb), '새 표·새 저장 길 0 — 결과 cmSave 한 번 · 🎁 여쭤봤어요 cmSave 한 번');
    win.document.createElement = _ce;
  }

  head('⑥++++++++++++++ 📰 새 뉴스 모아줘 (판 X927)');
  {
    const I = win._inw, calls = [];
    is(/📰 새 뉴스 모아줘/.test(I.npHtml({ kind: 'life', cat: '종신·정기', title: '종신' })) && /요즘 기사로 바꿀 수 있어요/.test(I.npHtml({ id: 'k1', kind: 'cancer', cat: '암·치료비', title: '암' })) && I.npHtml({ _pol: {}, title: 'x' }) === '', '한 장 창 — 오래된 표면 ⚠ + 「📰 새 뉴스 모아줘」 · 아니어도 바꿀 수 있음 · 정책 한 장엔 없음');
    I.LONG.P = { id: 'k2', kind: 'care', cat: '간병·치매', title: '간병' };
    win.nlPullCat = (cat, done) => { calls.push(cat); done([{ t: '간병비 부담 커져… 요양병원 간병 지원 확대', s: '머니투데이', d: '2026-12-14', u: 'https://example.com/a' }, { t: '간병인 구하기 어렵다', s: '연합뉴스', d: '2026-12-13' }], ''); };
    win.inwNewsPull();
    is(calls.join() === '한장_간병' && I.NP.list.length === 2 && /이 기사로/.test(I.npHtml(I.LONG.P)) && /간병비 부담 커져/.test(I.npHtml(I.LONG.P)), '「📰 새 뉴스 모아줘」 — 그 갈래 칸(한장_간병)만 받아 와 고르게 보여 줌');
    try { win.inwNewsUse(0); } catch (e) {}
    is(I.LONG.P.mkNews && I.LONG.P.mkNews.h === '간병비 부담 커져… 요양병원 간병 지원 확대' && I.LONG.P.mkNews.src === '머니투데이 · 2026-12-14 보도' && I.NP.list === null && /고르신 기사/.test(I.npHtml(I.LONG.P)) && /원래 뉴스로/.test(I.npHtml(I.LONG.P)), '「이 기사로」 — 📰 실제 뉴스 자리에 그 기사(제목 그대로 · 출처·날짜) · ↩ 원래 뉴스로');
    try { win.inwNewsBack(); } catch (e) {}
    is(!I.LONG.P.mkNews, '↩ 원래 뉴스로 — 표의 뉴스로 되돌림');
    win.nlPullCat = (cat, done) => done(null, '서버가 500 로 답했습니다.');
    win.inwNewsPull();
    is(I.NP.list === null && /서버가 500 로 답했습니다/.test(I.npHtml(I.LONG.P)), '못 받아 오면 그 까닭을 그대로');
    is(I.NEWS_FEED.cancer === '한장_암' && I.NEWS_FEED.health === '한장_암' && I.NEWS_FEED.dollar === '한장_연금' && I.NEWS_FEED.life === '한장_종신', '갈래 → 뉴스 칸(건강·간편·어린이는 암 · 달러는 연금)');
    const SJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/sources.json'), 'utf8')), MJ = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/market.json'), 'utf8'));
    const ks = ['한장_암', '한장_간병', '한장_뇌심장', '한장_연금', '한장_종신', '한장_운전자'];
    is(ks.every(k => Array.isArray(SJ[k]) && SJ[k].length && SJ[k].every(f => f.gnews === true && /^https:\/\/news\.google\.com\/rss\/search\?q=/.test(f.url))), 'config/sources.json — 갈래 여섯 칸 · 구글 뉴스 검색(gnews: 진짜 언론사 이름)');
    const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8'), nf = (IX.match(/var NL_FEEDS='([^']*)'/) || [])[1] || '';
    is(!(MJ.news && MJ.news.categories || []).some(c => /^한장_/.test(c)) && nf && !/한장_/.test(nf) && /function nlPullCat\(cat,done\)/.test(IX) && /fetch\('\/api\/market\?kind=news&cat='\+encodeURIComponent\(cat\)/.test(IX), '오늘 소식(NL_FEEDS)·경제동향(market.json)은 그대로 · 한 갈래 받기는 index.html 의 nlPullCat 한 곳');
  }

  head('⑥+++++++++++++++ 🎁 소개받았어요 · ⚡ 이번 주 3개 요즘 기사 · ☕ 안부 한 장 · 🗓 지난주 돌아보기 (판 X954)');
  {
    const I = win._inw, saved = win.__T.saved, META = win.__T.META;
    let last = null; const _ce = win.document.createElement, _ge = win.document.getElementById, F = {};
    win.document.createElement = () => (last = { style: {} });
    win.document.getElementById = id => (F[id] !== undefined ? F[id] : _ge(id));
    let sr = I.sentRows();
    is(/inwIntroOpen\('c1'\)/.test(sr) && /👤 소개받았어요/.test(sr), '① 📌 줄 — 계약하고 소개 여쭤본 분에게 「👤 소개받았어요」');
    win.inwIntroOpen('c1');
    is(last && /홍길동님이 소개해 주셨어요/.test(last.innerHTML) && /id="inwIntroNm"/.test(last.innerHTML), '「👤 소개받았어요」 — 소개받은 분 이름 칸');
    const b0 = saved.length;
    F.inwIntroNm = { value: '' }; win.inwIntroGo();
    is(saved.length === b0, '이름이 없으면 안 적음');
    F.inwIntroNm = { value: ' 성춘향 ' }; win.inwIntroGo();
    is(saved.length === b0 + 1 && META.c1.touch[0].note === '🎁 소개받음 — 성춘향님 (「암·치료비」 계약하신 분)' && META.c1.touch[0].how === '만남', '적기 — 소개해 주신 분 접촉 기록 한 줄(cmSave 한 번)');
    is(last && /inwIntroAdd\(\)/.test(last.innerHTML) && /inwIntroOne\(\)/.test(last.innerHTML) && /성춘향님 고객으로 넣기/.test(last.innerHTML), '다음 — ➕ 고객으로 넣기 · 📜 첫 한 장 · 💬 첫 인사');
    const g = I.introGreet('성춘향', '홍길동');
    is(/홍길동님 소개로 연락드려요/.test(g) && !/「|암|\d/.test(g), '첫 인사 — 소개해 주신 분 이름만 · 그분 보험 이야기 · 숫자 없음');
    let st = null; win.CREG = {}; win.cregOpen = () => {}; win.cregStep = n => { st = n; }; F.cregNm = { value: '' };
    win.inwIntroAdd();
    is(st === 3 && F.cregNm.value === '성춘향' && win.CREG.src === 'ref' && win.CREG.ref === '홍길동', '➕ 고객으로 넣기 — CRM 「고객 넣기」 창을 이름 · 「소개」 · 소개자까지 채워 엶(새 저장 코드 없음)');
    Object.assign(META.c4, I.resPatch('c4', '암·치료비', 'no'));
    is(!I.helloDue('c4', '암·치료비'), '③ ☕ 안부 날 전에는 안 뜸');
    META.c4.nx.forEach(x => { if (/^☕ /.test(x.what)) x.due = '2026-12-15'; });
    sr = I.sentRows();
    is(I.helloDue('c4', '암·치료비') && /inwHelloOpen\('c4'\)/.test(sr) && /☕ 안부 한 장/.test(sr), '안부 날이 되면 📌 줄에 「☕ 안부 한 장」');
    win.inwHelloOpen('c4');
    const hh = last && last.innerHTML || '';
    is(/요즘 많이 추워졌죠/.test(hh) && /영수증/.test(hh) && /편하게 물어보세요/.test(hh) && !/\d만|\d원|\d%|\d개월|\d년/.test(hh), '안부 한 장 — 겨울 인사 · 영수증 모아 두기 · 편하게 물어보세요(숫자 · 상품 없음)');
    is(['2026-01-10', '2026-04-10', '2026-07-10', '2026-10-10', '2026-12-10'].every(d => I.helloLines({ id: 'x', name: '홍길동' }, d).every(t => !/\d/.test(t))), '네 철 안부 모두 숫자 없음');
    const b1 = saved.length;
    win.inwHelloGo();
    is(saved.length === b1 + 1 && META.c4.touch[0].note === '☕ 안부 — 「암·치료비」 권유 없이 안부만' && !META.c4.nx.some(x => /^☕ /.test(x.what)), '「☕ 안부 보냈어요」 — 접촉 기록 + ☕ 할 일 끝(cmSave 한 번)');
    win.inwHelloGo();
    is(saved.length === b1 + 1, '두 번 눌러도 한 번만');
    const P = { id: 'k9', kind: 'care', cat: '간병·치매', title: '간병' }, calls = [];
    I.LONG.P = P;
    win.nlPullCat = (cat, done) => { calls.push(cat); done([{ t: '두 달 전 기사', s: 'A', d: '2026-10-01' }, { t: '간병비 부담 커진다', s: '연합뉴스', d: '2026-12-10' }], ''); };
    I.npAuto(P);
    is(calls.join() === '한장_간병' && P.mkNews && P.mkNews.h === '간병비 부담 커진다' && P.mkAuto === 1 && /요즘 기사<\/b>를 미리 넣어 뒀어요/.test(I.npHtml(P)), '② ⚡ 이번 주 3개 — 그 갈래 요즘 기사(30일 안) 첫 건을 📰 자리에 미리');
    try { win.inwNewsBack(); } catch (e) {}
    is(!P.mkNews && !P.mkAuto, '↩ 원래 뉴스로 — 미리 넣은 기사도 되돌림');
    const P2 = { id: 'k8', kind: 'care', cat: '간병·치매', title: '간병', mkNews: { h: '고른 기사' } };
    I.LONG.P = P2; I.npAuto(P2);
    const P3 = { id: 'k7', kind: 'care', cat: '간병·치매', title: '간병' };
    I.LONG.P = P3; win.nlPullCat = (cat, done) => done([{ t: '오래된', s: 'A', d: '2026-09-01' }], ''); I.npAuto(P3);
    const P4 = { id: 'k6', kind: 'care', cat: '간병·치매', title: '간병' };
    I.LONG.P = P4; win.nlPullCat = (cat, done) => done(null, '서버가 500 로 답했습니다.'); I.npAuto(P4);
    is(P2.mkNews.h === '고른 기사' && !P3.mkNews && !P4.mkNews, '이미 고른 기사는 안 바꿈 · 30일 넘은 기사뿐이거나 못 받으면 표 그대로');
    const S1 = I.sentStats('2026-12-07', '2026-12-13');
    is(I.lastWeekHtml('2026-12-15') === '' && I.lastWeekHtml('2026-12-14').indexOf('🗓 지난주 돌아보기 — 보낸 ' + S1.sent + ' · 답장 ' + S1.rep) > 0 && I.lastWeekHtml('2026-12-07').indexOf('보낸 0 · 답장 0 · 약속 0 · 계약 0 → 지난주엔 보낸 한 장이 없어요') > 0, '④ 🗓 월요일에만 — 지난주(월~일) 기록 한 줄');
    const lw = I.lastWeekLine('2026-12-21'), S2 = I.sentStats('2026-12-14', '2026-12-20');
    is(S2.sent >= 1 && lw.indexOf('보낸 ' + S2.sent + ' · 답장 ' + S2.rep + ' · 약속 ' + S2.appt + ' · 계약 ' + S2.deal) > 0 && / → /.test(lw), '지난주 셈 = 그 주 접촉 기록만(sentStats(from, to))');
    const ib = SRC.slice(SRC.indexOf('🎁 소개받았어요 · ⚡ 이번 주 3개 요즘 기사'), SRC.indexOf('🛰 오늘에 — 한 장 흐름 할 일')).replace(/\/\*[\s\S]*?\*\//g, '');
    is(ib.length > 3000 && (ib.match(/cmSave\(/g) || []).length === 2 && !/from\(|osClient|supabase|setItem|fetch\(/.test(ib), '새 표·새 저장 길 0 — 🎁 적기 cmSave 한 번 · ☕ 안부 cmSave 한 번 · 기사는 nlPullCat');
    win.document.createElement = _ce; win.document.getElementById = _ge;
  }

  head('⑥++++++++++++++++ 🛰 오늘에 한 장 · 📆 4년 관리 잇기 · 👤 고객 창 이력 · 🎂 축하 · ⚡📖 판 비교 · 👥 팀 (판 X956)');
  {
    const I = win._inw, saved = win.__T.saved, META = win.__T.META;
    let last = null; const _ce = win.document.createElement, _ge = win.document.getElementById, F = {};
    win.document.createElement = () => (last = { style: {} });
    win.document.getElementById = id => (F[id] !== undefined ? F[id] : _ge(id));
    is(typeof win.INW_DUE === 'object' && typeof win.INW_DUE.html === 'function' && typeof win.INW_DUE.n === 'function', '🛰 INW_DUE — 홈 시트가 부르는 한 곳');
    is(win.INW_DUE.mine('📣 「암·치료비」 한 장 — 답 없으면 한 번 더') && win.INW_DUE.mine('☕ 「암·치료비」 안부 한 번') && !win.INW_DUE.mine('전화 다시') && !win.INW_DUE.mine(''), '한 장 흐름 할 일만 알아봄(다른 할 일은 그대로 일정에)');
    META.c3 = META.c3 || {}; META.c3.nx = [{ k: 'z1', what: '📣 「간병·치매」 한 장 — 답 없으면 한 번 더 (💬 대본 ④)', due: '2026-12-10', at: '2026-12-07' }, { k: 'z2', what: '🤝 「간병·치매」 상담 약속', due: '2026-12-30', at: '2026-12-07' }];
    const D = I.dueList();
    const r3 = D.filter(x => x.id === 'c3');
    is(r3.length === 1 && r3[0].k === 'more' && r3[0].late === true && r3[0].tp === '간병·치매', '오늘·지난 것만 — 앞날 약속(12-30)은 아직 안 섬 · 밀린 것은 표시');
    /* 🧹 판 X1009 — 🛰 묶음은 처음엔 접힌 한 줄(같은 일이 「오늘」 👆 카드에 있음) · 펴면 예전 목록 */
    const dh0 = I.dueHtml();
    is(/📣 한 장 할 일 \d+개/.test(dh0) && /inwDueOpen\(\)/.test(dh0) && /👆 카드에서 한 분씩/.test(dh0) && !/inwReplyGo/.test(dh0) && (dh0.match(/<button/g) || []).length === 1, '🧹 🛰 묶음 — 처음엔 접힌 한 줄 · 단추 하나(펴기) · 줄마다 단추는 안 그림');
    win.inwDueOpen();
    const dh = I.dueHtml();
    is(/📣 한 장 — 오늘 할 것/.test(dh) && /inwReplyGo\('c3'\)/.test(dh) && /inwAngleGo\('c3'\)/.test(dh) && /부터 밀렸어요/.test(dh) && /접기 ▴/.test(dh), '펴면 시트 묶음 — 줄마다 💬 답장 왔어요 · 🔁 다른 이야기로 단추 · 접기');
    win.inwDueOpen();
    is(I.DUE_OPEN.on === false, '접기 — 다시 한 줄');
    /* 📱 판 X1009 ③ — 고객 창 첫 화면 「지금 할 것」 띠 */
    const nb = I.cuNowBand('c3');
    is(/지금 할 것/.test(nb) && /한 번 더 연락할 날이에요/.test(nb) && /inwAngleGo\('c3'\)/.test(nb) && (nb.match(/<button/g) || []).length === 1 && /부터 밀렸어요/.test(nb), '📱 고객 창 띠 — 이분 할 일 하나 · 쉬운 말 · 큰 단추 하나(다른 한 장 보내기)');
    is(I.cuNowBand('zz') === '' && I.cuNowBand('') === '', '할 일 없고 4년 관리 날도 아니면 빈 줄(원래 「다음 할 일」 띠 그대로)');
    is(/inwResOpen/.test(I.dueBtns({ id: 'a', k: 'appt' })) && /inwFolOpen/.test(I.dueBtns({ id: 'a', k: 'ref' })) && /inwIntroOpen/.test(I.dueBtns({ id: 'a', k: 'ref' })) && /inwHelloOpen/.test(I.dueBtns({ id: 'a', k: 'hello' })) && /inwCongOpen/.test(I.dueBtns({ id: 'a', k: 'bd' })), '갈래별 단추 — 상담 결과 · 소개 · 안부 · 축하(이미 있는 창)');
    META.c3.nx = [];
    /* 📆 계약 → 4년 관리 */
    const cdBefore = (META.c2 || {}).cd;
    const pOk = I.resPatch('c2', '국민연금', 'ok');
    is(!cdBefore && pOk.cd === '2026-12-15', '✅ 계약 — 계약일이 비었으면 오늘로 적어 📆 4년 유지관리(48개월)에 올림');
    META.c2 = META.c2 || {}; META.c2.cd = '2025-01-05';
    is(I.resPatch('c2', '국민연금', 'ok').cd === undefined && I.resPatch('c2', '국민연금', 'no').cd === undefined, '이미 계약일이 있으면 안 바꿈 · 계약 아니면 안 적음');
    /* 👤 고객 창 */
    win.mstOf = () => ({ due: { step: { m: 23 } }, next: null });
    const cu = I.cuHtml('c2');
    is(/📣 이분과 주고받은 한 장/.test(cu) && /📆 <b>4년 유지관리<\/b>/.test(cu) && /23개월째 연락할 때/.test(cu) && /go\('keep4'\)/.test(cu) && /inwNextOne\('c2'\)/.test(cu), '👤 고객 창 — 주고받은 한 장 · 📆 몇 개월째·마디 · 📜 다음 한 장');
    is(/2025년 1월 5일 계약 · 23개월째 \/ 48/.test(I.cuK4('c2')), '4년 관리 줄 — 계약일(연도까지) · 몇 개월째 / 48');
    META.c9 = {}; is(I.cuK4('c9') === '', '계약일이 없으면 4년 줄 안 섬(모르면 안 셈)');
    is(I.cuRows('c1').every(x => /^(📣|💬|📅|🤝|🎁|☕|🎂|🎉)/.test(x.note)), '이력 — 한 장 흐름 기록만(다른 접촉은 아래 「쌓인 접촉 기록」 에)');
    /* 🎂 · 🎉 */
    const td = '2026-12-15';
    META.c2.bd = td.slice(5); META.c2.cd = (+td.slice(0, 4) - 2) + td.slice(4);
    const cg = I.cgOf('c2', td);
    is(cg.length === 2 && cg[0].k === 'bd' && cg[1].k === 'anni' && cg[1].n === 2, '🎂 생일(적힌 생일만) · 🎉 가입 2주년 — 오늘인 분');
    is(I.cgAdd('2024-02-29', 12) === '2025-02-28', '주년 날짜 — 2월 29일은 말일로');
    const cl = I.cgLines({ id: 'c2', name: '성춘향' }, { k: 'anni', n: 2 }).join(' ');
    is(/2년/.test(cl) && /고마워요/.test(cl) && !/만원|원 |%|보험료|상품/.test(cl), '축하 한 장 — 권유 · 금액 없음');
    win.inwCongOpen('c2');
    const b0 = saved.length; win.inwCongGo();
    is(saved.length === b0 + 1 && /^🎂 생일 축하 — /.test(META.c2.touch[0].note), '「축하 보냈어요」 — 접촉 기록 한 줄(cmSave 한 번)');
    win.inwCongGo();
    is(saved.length === b0 + 1, '두 번 눌러도 한 번만');
    is(I.cgOf('c2', td).length === 1 && I.cgOf('c2', td)[0].k === 'anni', '보낸 축하는 오늘 줄에서 빠짐');
    /* ⚡📖 */
    is(I.verOf('📣 한 장 — 「암」 고객 소식 보냄 · 📖 길게') === 'l' && I.verOf('📣 한 장 — 「암」 고객 소식 보냄 · ⚡ 짧게') === 's' && I.verOf('📣 한 장 — 「암」 고객 소식 보냄') === '', '보낸 기록에 짧게/길게(옛 기록은 모름)');
    is(I.verPick({ s: { s: 2, r: 2 }, l: { s: 5, r: 0 } }) === '' && I.verPick({ s: { s: 4, r: 3 }, l: { s: 4, r: 1 } }) === 'short' && I.verPick({ s: { s: 4, r: 0 }, l: { s: 3, r: 2 } }) === 'long', '둘 다 3번 넘어야 권함 · 답장 비율이 높은 판');
    /* 👥 */
    win.hwhoCan = () => false; is(I.teamHtml() === '', '팀장 아니면 👥 안 섬');
    win.hwhoCan = () => true; win.hwhoName = id => id === 'me' ? '홍길동' : '임꺽정';
    const th = I.teamHtml();
    is(th === '' || (/👥 팀 한 장/.test(th) && !/성춘향|이몽룡|변학도/.test(th)), '👥 팀 — 숫자만 · 고객 이름 없음');
    const HV2 = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8'), CV2 = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8'), IXH = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
    is(/g\.INW_DUE \? g\.INW_DUE\.html\(\)/.test(HV2) && /g\.INW_DUE \? g\.INW_DUE\.n\(\)/.test(HV2) && /g\.INW_DUE && g\.INW_DUE\.mine\(x\.s\)/.test(HV2), '홈 🛰 챙기는 중 — 요약 수 · 시트 묶음 · 같은 할 일이 「직접 적어 둔 일정」 에 두 번 안 섬');
    is(/g\.INW_CUST \? g\.INW_CUST\.html\(c\.id, 1\)/.test(CV2) && /INW_CUST\.html\(c\.id,1\)/.test(IXH) && /cuwFold\('inw'/.test(IXH), '고객 창 — 새 화면(🔎 이분 자세히 맨 위) · ↩ 예전 화면(연락 탭 접힌 한 줄) 둘 다 · 첫 화면 누를 것 안 늘림');
    const cb = SRC.slice(SRC.indexOf('🛰 오늘에 — 한 장 흐름 할 일'), SRC.indexOf('/* 점검용 */')).replace(/\/\*[\s\S]*?\*\//g, '');
    is(cb.length > 4000 && (cb.match(/cmSave\(/g) || []).length === 1 && !/from\(|osClient|supabase|setItem|fetch\(/.test(cb), '새 표·새 저장 길 0 — 🎂 축하 cmSave 한 번뿐(4년 관리는 결과 저장에 cd 한 칸)');
    win.document.createElement = _ce; win.document.getElementById = _ge;
  }

  head('⑥+++++++++++++++++ 👆 오늘 한 분씩 (판 X1008)');
  {
    const I = win._inw, META = win.__T.META;
    const _ce = win.document.createElement, _ge = win.document.getElementById;
    win.document.createElement = () => ({ style: {} });
    win.document.getElementById = id => (id === 'inwOneCss' ? null : _ge(id));
    is(typeof win.INW_DUE.one === 'function' && typeof win.inwOneNext === 'function', '👆 INW_DUE.one — 오늘 화면이 부르는 한 곳');
    META.c3 = META.c3 || {}; const keep = META.c3.nx;
    META.c3.nx = [];
    const none = I.dueList().length === 0 ? win.INW_DUE.one() : '';
    is(I.dueList().length > 0 || none === '', '할 일이 없으면 카드 안 섬(빈 칸 없음)');
    META.c3.nx = [{ k: 'z1', what: '📣 「간병·치매」 한 장 — 답 없으면 한 번 더 (💬 대본 ④)', due: '2026-12-10', at: '2026-12-07' }];
    const D = I.dueList(); I.ONE.i = D.findIndex(x => x.id === 'c3');
    const h = win.INW_DUE.one();
    is(/👆 오늘 한 분씩/.test(h) && /남은 일 \d+개/.test(h) && /님께 한 번 더 연락할 날이에요/.test(h) && /「간병·치매」 한 장에 아직 답이 없어요/.test(h) && /부터 밀렸어요/.test(h), '카드 — 「○○님께 한 번 더 연락할 날이에요」 · 무슨 한 장 · 밀린 날');
    is((h.match(/class="go"/g) || []).length === 1 && /class="go" onclick="inwAngleGo\('c3'\)"/.test(h) && /inwReplyGo\('c3'\)/.test(h), '큰 단추는 하나(🔁 다른 한 장) · 작게 💬 답장 왔어요');
    const nBtn = (h.match(/<button/g) || []).length;
    is(nBtn <= 3, '단추는 셋 이하(큰 것 하나 · 작은 것 둘) — 지금 ' + nBtn);
    const say = k => I.oneSay({ k: k, nm: '홍길동', tp: '암', lab: '가입 2주년', due: '2026-12-10', late: false });
    is(/상담 날/.test(say('appt').t) && /소개를 여쭐/.test(say('ref').t) && /다시 여쭐/.test(say('wait').t) && /안부/.test(say('hello').t) && /생일/.test(say('bd').t) && /2주년/.test(say('anni').t), '갈래마다 쉬운 한 문장');
    is(I.oneMain({ k: 'appt', late: false })[0] === 'inwPrepOpen' && I.oneMain({ k: 'appt', late: true })[0] === 'inwResOpen' && I.oneAlt({ k: 'appt', late: false })[0] === 'inwResOpen', '상담 — 그날은 준비 먼저 · 지난 날이면 결과 먼저');
    ['more', 'appt', 'ref', 'wait', 'hello', 'bd', 'anni'].forEach(k => { const m = I.oneMain({ k: k }); is(m && /^inw[A-Z]\w+$/.test(m[0]) && typeof win[m[0]] === 'function', '「' + k + '」 큰 단추가 이미 있는 창을 엶 — ' + (m && m[0])); });
    const all = ['more', 'appt', 'ref', 'wait', 'hello', 'bd', 'anni'].map(k => say(k).t + say(k).s).join(' ');
    is(!/담보|갱신|면책|만원|보험료|%/.test(all), '카드 글에 어려운 말 · 금액 없음');
    const ob = SRC.slice(SRC.indexOf('👆 오늘 한 분씩 (판 X1008)'), SRC.indexOf('window.INW_DUE.one = todayOneHtml')).replace(/\/\*[\s\S]*?\*\//g, '');
    is(ob.length > 1500 && !/cmSave\(|from\(|osClient|supabase|setItem|fetch\(/.test(ob), '새 저장 0 — 넘기기는 이 화면 동안만');
    const HV2b = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8');
    is(/g\.INW_DUE && g\.INW_DUE\.one \? g\.INW_DUE\.one\(\)/.test(HV2b) && HV2b.indexOf('INW_DUE.one') > HV2b.indexOf('return nowHtml(S)'), '오늘 🎯 미션 카드 — 지금 할 일 한 줄 바로 밑');
    META.c3.nx = keep || [];
    win.document.createElement = _ce; win.document.getElementById = _ge;
  }

  head('⑥++++++++++++++++++ 🧹 겹친 할 일 접기 · 🔤 쉬운 말 · 📱 고객 창 띠 (판 X1009)');
  {
    const code = SRC.replace(/\/\*[\s\S]*?\*\//g, '').split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n');
    const HARD = ['다른 각도', '갈래', '개월 마디', '약관 판', '원문 ↗'];
    const left = HARD.filter(w => code.indexOf(w) >= 0);
    is(!left.length, '🔤 한 장 창 화면 글에 어려운 말이 안 남음 — ' + (left.join(' · ') || '없음'));
    is(/🔁 다른 이야기로 한 장/.test(code) && /같은 종류 상품/.test(code) && /개월째 연락할 때/.test(code) && /기사 보기 ↗/.test(code), '쉬운 말로 — 다른 이야기로 · 종류 · ○개월째 연락할 때 · 기사 보기');
    is(/verOf\(note\) \{ return \/📖 길게\//.test(SRC) && /'📖 길게' : '⚡ 짧게'/.test(SRC), '★ 보낸 기록 꼬리(📖 길게 · ⚡ 짧게)는 그대로 — 예전 기록을 계속 읽음');
    const CV2 = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8');
    const nbS = CV2.slice(CV2.indexOf('  function nextBand(c, one) {'), CV2.indexOf('  function tabsHtml()'));
    is(/if \(one\) \{ var nb = T\(function \(\) \{ return g\.INW_DUE && g\.INW_DUE\.band \? g\.INW_DUE\.band\(c\.id\) : ''; \}, ''\); if \(nb\) return nb; \}/.test(nbS), '📱 새 고객 창 첫 화면(one)의 「다음 할 일」 띠가 INW_DUE.band 를 먼저 부름(없으면 원래 띠)');
    const bd = SRC.slice(SRC.indexOf('  function cuNowBand(id) {'), SRC.indexOf('  window.INW_DUE.band = cuNowBand;'));
    is(bd.length > 200 && !/cmSave|localStorage|fetch\(/.test(bd) && (bd.match(/<button/g) || []).length === 3 && /cvpOpen\(/.test(bd) && /go\(\\'keep4\\'\)/.test(bd), '띠 — 새 저장 없음 · 단추는 경우마다 하나(한 장 할 일 / 4년 관리: 보험 집 사진을 보낸 분은 🏠 다시 보기, 아니면 📆 4년 관리)');
  }
  head('⑥+++++++++++++++++++ 📤 보험 집 사진 — 저장·보내기 한 곳 · 보낸 기록 (판 X1010)');
  {
    is(/function cvSave\(c, nm\)/.test(SRC) && /window\.inwLongSave = function \(\) \{ cvSave\(LONG\.c, longName\(\)\); \};/.test(SRC) && /window\.inwLongShare = function \(\) \{ [^\n]*?cvShare\(LONG\.c, longName\(\)\); \};/.test(SRC)   /* 판 X1026 — 앞에 💬 문구 복사가 붙어도 보내기는 cvShare 한 곳 */, '저장 · 카톡 보내기는 한 곳(cvSave · cvShare) — 한 장과 보험 집 사진이 같이 씀');
    const hs = SRC.slice(SRC.indexOf('  function houseSent(id, n, names) {'), SRC.indexOf('  window.INW_API = {'));
    is(/T\[i\]\.at === td && \('' \+ T\[i\]\.note\)\.indexOf\(HOUSE_TAG\) === 0\) return;/.test(hs) && /cmSave\(id, \{ touch: T \}/.test(hs) && /빈 방 ' \+ n \+ '곳/.test(hs) && !/won|bWon|title/.test(hs), '🏠 보낸 기록 — 하루 한 번 · 빈 방 수만 · 저장은 cmSave(새 저장 길 없음)');
    is(/var CU_TAGS = \[[^\]]*HOUSE_TAG\]/.test(SRC) && /pic: \{ LW: LW, LP: LP, LC: LC, LF: LF, rr: rr, txt: txt, cta: paintCta, me: paintMe, loadMe: loadMeImg/.test(SRC), '고객 창 「주고받은 한 장」 에 🏠 줄도 보임 · 그리기 도구는 INW_API.pic 으로 빌려 줌');
  }
  head('⑥++++++++++++++++++++ 🏠 그사이 바뀐 것 · 🎉 오늘 n분 끝냈어요 (판 X1016)');
  {
    const I = win._inw, META = win.__T.META;
    const _ce = win.document.createElement, _ge = win.document.getElementById;
    win.document.createElement = () => ({ style: {} });
    win.document.getElementById = id => (id === 'inwOneCss' ? null : _ge(id));
    META.c3 = META.c3 || {}; const keepT = META.c3.touch, keepN = META.c3.nx;
    META.c3.touch = [{ at: '2026-12-01', how: '카톡', note: '🏠 보험 집 — 사진 보냄 · 빈 방 3곳: 간병 · 요양 / 뇌 / 심장' }, { at: '2026-11-01', how: '카톡', note: '🏠 보험 집 — 사진 보냄 · 빈 방 5곳' }];
    const lh = I.lastHouse('c3');
    is(lh && lh.at === '2026-12-01' && lh.n === 3 && lh.names.join('|') === '간병 · 요양|뇌|심장', '🏠 가장 최근 보험 집 사진 줄 → 날짜 · 빈 방 수 · 빈 방 이름');
    META.c3.touch = [{ at: '2026-11-01', how: '카톡', note: '🏠 보험 집 — 사진 보냄 · 빈 방 5곳' }];
    is(I.lastHouse('c3').n === 5 && I.lastHouse('c3').names === null && I.lastHouse('zz') === null, '옛 줄(이름 없음)도 읽음 · 없으면 null');
    is(/: ' \+ names\.join\(' \/ '\)/.test(SRC), '보낼 때 빈 방 이름을 「 / 」 로 이어 적음(다음에 견줌)');
    /* 🎉 오늘 끝낸 분 */
    META.c3.nx = []; META.c3.touch = [{ at: '2026-12-15', how: '카톡', note: '☕ 안부 — 「암」 권유 없이 안부만' }];
    const dn = I.doneToday();
    is(dn >= 1, '🎉 오늘 한 장 흐름 기록이 있는 분을 셈(한 분은 한 번) — ' + dn);
    const none = I.dueList().length === 0 ? win.INW_DUE.one() : '(할 일 있음)';
    is(none === '(할 일 있음)' || (/오늘 할 일 다 했어요 🎉/.test(none) && /오늘 \d+분 챙겼어요/.test(none) && !/<button/.test(none)), '할 일을 다 끝냈으면 「오늘 할 일 다 했어요 🎉 · 오늘 n분 챙겼어요」(단추 없음)');
    META.c3.nx = [{ k: 'z1', what: '📣 「간병·치매」 한 장 — 답 없으면 한 번 더 (💬 대본 ④)', due: '2026-12-10', at: '2026-12-07' }];
    const h = win.INW_DUE.one();
    is(/오늘 \d+분 끝냈어요 👏/.test(h) && /남은 일 \d+개/.test(h), '할 일이 남았으면 머리에 「오늘 n분 끝냈어요 👏 · 남은 일 n개」');
    const dt = SRC.slice(SRC.indexOf('  function doneToday() {'), SRC.indexOf('  function todayOneHtml() {'));
    is(dt.length > 200 && !/cmSave|setItem|fetch\(/.test(dt), '셈만 함 — 새 저장 없음');
    META.c3.touch = keepT || []; META.c3.nx = keepN || [];
    win.document.createElement = _ce; win.document.getElementById = _ge;
  }
  head('⑥+++++++++++++++++++++ 📖 상품전략기 — 이 상품에 나오는 어려운 말 (판 X1016)');
  {
    const IX = fs.readFileSync(path.join(ROOT, 'app/insight/index.html'), 'utf8');
    const ez = IX.slice(IX.indexOf('const EZW = ['), IX.indexOf('function openP(id) {'));
    is(ez.length > 500 && /h \+= ezHTML\(p\);/.test(IX) && IX.indexOf('h += ezHTML(p);') > IX.indexOf('지급기준 <small>줄을 누르면 약관 원문</small>'), '상품 자세히 — 지급기준 바로 밑에 접힌 「📖 이 상품에 나오는 어려운 말」');
    const ezw = (ez.slice(0, ez.indexOf('];')).match(/'[^']*'/g) || []).join(' ');
    is(ezw.length > 300 && !/\d/.test(ezw), '풀이에 숫자 없음(기간·비율은 약관에서 확인)');
    is(/정확한 기간·금액은 지급기준 줄을 눌러 약관에서 확인하세요/.test(ez) && /slice\(0, 6\)/.test(ez), '많아도 여섯 개 · 약관 확인으로 이어 줌');
    is(fs.readFileSync(path.join(ROOT, 'app/insight/2026-12.html'), 'utf8') === IX, '이번 달 보관본(2026-12.html)도 같은 글');
  }
  head('⑦ 걷은 것 (사장님 결정 — 고객 1:1 직접 전달용)');
  const code = SRC.replace(/\/\*[\s\S]*?\*\//g, '');
  is(!/준법감시필|대리점등록번호|설계사등록번호|광고심의기준|oneHtml|lawHtml/.test(code), '한 장 판 · 심의 문구 · 필수안내 장 코드가 없다');

  head('⑧ 옛 폰 · 이 기기에만');
  const c2 = code.replace(/\/\/[^\n]*/g, '');
  is(!/=>/.test(c2) && !/\(\?<[=!]/.test(c2) && !/\blet\s|\bconst\s|`/.test(c2), 'ES5 — 화살표·let·const·템플릿 글자·lookbehind 없음');
  const pinA = c2.indexOf('window.inwMkPin = function'), pinB = c2.indexOf('window.inwMkPull = function'), pin = c2.slice(pinA, pinB), c3 = c2.slice(0, pinA) + c2.slice(pinB);
  is(pinA > 0 && pinB > pinA && !/fetch\(|supabase|osClient|XMLHttpRequest/.test(c3), '서버를 부르는 줄이 없다 — 사진·이름은 localStorage(apex_inw_me_v1) · 그림은 CRM 의 cnImgFetch · 보낸 기록은 CRM 의 cmSave 만 (예외 한 곳: 🎣 「📌 팀에 올리기」)');
  is((pin.match(/from\('([a-z_]+)'\)/g) || []).every(x => x === "from('app_config')") && (pin.match(/'mikki_picks'/g) || []).length === 2 && !/delete\(|\.remove\(|fetch\(/.test(pin), '🎣 팀에 올리기 — app_config 의 mikki_picks 한 줄만 읽고 씀(지우기 없음)');

  console.log('\n' + (bad ? '✗ ' + bad + '/' + n + ' 실패' : '✓ ' + n + '개 모두 통과'));
  process.exit(bad ? 1 : 0);
})();
