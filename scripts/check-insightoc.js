/* 🧭💰 상품전략기 → 한장 보험료 비교 → 설계 초안 (판 X588 · 사장님 말씀 2026-11-27
   「이 한장 보험료비교와, 상품전략기 궁합을 통해서 설계안부터 금액까지 짜보는건 어떨까?」 → 「응 1단계 여기서 바로 시작해」)

   상품 서랍(과 🎣 문 열기 대본 카드)에서 「💰 이 조건으로 금액 보기」를 누르면
   한장비교(apex-hb-onecompare)가 그 상품 조건(손보/생보 · 상품유형 · 20년/100세 · 담보 묶음 금액)으로 바로 조회하고
   「📝 설계 초안」(소식지 상품 회사 · 같은 구성 최저가 · 약관 근거)을 띄운다. 한장비교 쪽 코드는 사장님 PC 간편설계\_deploy\one.js.

   지키는 것
     1. 주소에 싣는 건 나이·성별·상품 정보뿐 — 고객 이름·생년월일 칸이 없다
     2. 금액은 회사 한장비교 숫자 — 「설계사용 · 고객에게 보여 주지 마세요」를 카드가 말한다
     3. 종신·연금·달러·기타는 회사 한장비교에 없으니 카드가 서지 않는다
     4. 약관 근거는 원문 대조 ✓ 줄만 싣는다
     5. B안(보장 넓게)은 한장비교 B_CORE 와 같은 규칙 — 카드에 A안·B안 구성을 나란히 (판 X593)
     6. 💰 금액은 한장비교가 돌려보낸 것만(보낸 곳 확인) · 회사·상품·금액·순위만 이 기기에 (판 X612)
     7. 🩺 진료분석에서 온 조건은 주소 꼬리(#goji)로만 — 병명·이름·생년월일 칸이 없고 저장하지 않는다 (판 X612)
   node scripts/check-insightoc.js */
'use strict';
const fs = require('fs'), path = require('path');
const S = fs.readFileSync(path.join(__dirname, '..', 'app/insight/index.html'), 'utf8');
let bad = 0;
const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };

const blk = (S.match(/const OC_URL = [\s\S]*?\nfunction ocFrom\([^\n]*\n/) || [''])[0];
is(!!blk, '💰 묶음이 있다 (OC_URL … ocFrom)');
is(/const OC_URL = 'https:\/\/apex-hb-onecompare\.netlify\.app\/'/.test(blk), '한장비교 주소는 apex-hb-onecompare 한 곳');
is(/from: 'insight'/.test(blk) && /age: OC\.age, sex: OC\.sex/.test(blk), '주소에 나이·성별');
is(!/birth|생년|cust|name:/.test(blk.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '')), '<1> 주소에 이름·생년월일 칸이 없다');
is(/고객에게 보여 주지 마세요/.test(blk), '<2> 「설계사용 · 고객에게 보여 주지 마세요」');
is(/if \(!\/\^\(cancer\|health\|brainheart\|simple\|care\|kids\|driver\)\$\/\.test\(cat\)\) return null;/.test(blk), '<3> 종신·연금·달러·기타는 카드 없음');
is(/r\.vf && r\.vf\.ok \?/.test(blk), '<4> 약관 근거는 원문 대조 ✓ 줄만');
is(/OCQ\.w = window\.open\(u, 'apexOC'\)/.test(blk), '한장비교는 이름 붙은 한 창(apexOC)으로 — 금액을 돌려받으려고 noopener 를 뺐다 (판 X612)');
is(blk.includes("const OC_ORIGIN = 'https://apex-hb-onecompare.netlify.app';") && blk.includes('if (e.origin !== OC_ORIGIN) return;'), '<6> 금액은 한장비교 주소에서 온 것만 받는다');
is(blk.includes('const ocCol = x => x && typeof x === \'object\' ? { co: ocStr(x.co), pn: ocStr(x.pn, 80), t: ocNum(x.t), miss: ocNum(x.miss), rk: ocNum(x.rk) } : null;')
  && blk.includes('A: { mine: ocCol(A.mine), best: ocCol(A.best) }, B: B && typeof B === \'object\' ? { mine: ocCol(B.mine), best: ocCol(B.best) } : null };'), '<6> 받아 두는 건 회사·상품 이름·금액·순위뿐 (고객 정보 칸 없음)');
is(/\n  h \+= ocCardHTML\(p\);\r?\n/.test(S), '상품 서랍(openP)에 💰 카드');
is(/ocPlan\(n\.p\) \? `<button class="btn g" onclick="ocFrom\('\$\{n\.p\.id\}'\)">💰 금액 보기<\/button>`/.test(S), '🎣 문 열기 대본 카드에 「💰 금액 보기」');
is(/localStorage\.setItem\('apexOcPick'/.test(blk) && !/sessionStorage|fetch\(/.test(blk), '고른 성별·나이만 이 기기에 기억 — 서버는 안 부른다');

is(blk.includes("const OC_B = [['cancer_diag', 3000], ['cancer_main', 2000], ['brain', 1000], ['heart', 1000], ['surgery', 0], ['nsurg', 0]];"), '<5> B안 규칙 = 한장비교 B_CORE 그대로 (수술은 0 = 회사 기본 가입금액 · 판 X593)');
is(/B안 · 보장 넓게/.test(blk) && /A안 · 이 상품 담보/.test(blk), '<5> 💰 카드에 A안·B안 구성이 나란히');
is(blk.includes("if (!/^(cancer|health|brainheart|simple)$/.test(p.category)) return [];"), '<5> B안은 암·건강·뇌심·간편 상품만 (치매·어린이·운전자는 A안만)');
const bar = (S.match(/function ocBar\(\) \{[\s\S]*?\n\}/) || [''])[0];
is(bar.includes('position:fixed') && bar.includes('회사 접속 열쇠가 만료됐어요') && bar.includes('금액 받는 중'), '<6> 열쇠 만료·받는 중은 화면 아래 고정 띠로 — 목록 어디서나 보인다 (판 X640)');
const gj = (S.match(/\nlet GJ = null;[\s\S]*?\nfunction gjClear\(\)/) || [''])[0];
is(!!gj, '🩺 병력 고객 맞춤 묶음이 있다 (GJ … gjClear)');
is(gj.includes("(location.hash || '').match(/^#goji=(.+)$/)"), '<7> 진료분석 조건은 주소 꼬리 #goji 로만 받는다');
const ret = (gj.match(/return \{ N: [\s\S]*?\.filter\(c => c && c\.nm\) \};/) || [''])[0];
is(!!ret && !/birth|생년|name|병명|kcd|disease/i.test(ret), '<7> 받는 칸은 N·일반심사·나이·성별·회사 판정·건수뿐 — 병명·이름·생년월일 칸 없음');
is(!/localStorage\.setItem|sessionStorage|fetch\(/.test(gj), '<7> 🩺 조건은 저장하지 않고 서버도 안 부른다');
is(/GJ = gjParse\(\);\r?\n  if \(GJ\) \{ OC\.sex = GJ\.sex; OC\.age = GJ\.age; go\('find'\); return; \}/.test(S), '<7> #goji 로 열면 고객별 추천 맨 위에 🩺 (성별·나이는 저장 안 함)');
console.log(bad ? `\n✗ ${bad}건 실패` : '\n✓ 전부 통과');
process.exit(bad ? 1 : 0);
