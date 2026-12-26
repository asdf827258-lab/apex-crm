/* 🏅 <b>300클럽 · 간편추천 V2 · 고객등록 — 받은 자료가 교과서에 그대로 섰나</b> — 판 X1040
   사장님 말씀 (2026-12-18) 「없는자료 넣을건데 니가 생각해서 적합한 곳에 올려줘」 —
   간편추천플러스V2 모바일용 PDF · 고객등록 방법(PC · 모바일) PDF · 성장포인트 300클럽(한글) · 온탑 300클럽 작성 양식(엑셀) ·
   300클럽 포스터(온탑 본부 시책 · FOUNDATION CLUB).

   지키는 것 —
   [1] 300클럽 배점이 포스터 그대로 — TA 1 · 소개 2 · 얼찍 3 · 증권전달 3 · 초회상담 4 · 계약체결 5 · SNS 5 · 예외 반나절 5 · 종일 15 · 행사/CIS 15
       ★ 하루 15P × 20일 = 300P 와 「오늘의 15P = TA 10통 + 소개 1건 + 증권전달 1건」 을 <b>표에서 다시 셈</b> (숫자가 한 곳만 바뀌면 운다)
   [2] 자료끼리 다른 자리는 숨기지 않고 밝힌다 — 엑셀 양식은 얼찍 2 (1번)
   [3] 과제 43 의 자료 칸 · 📮 요청 목록 · 600클럽 장 · 5일 기록 장이 300클럽을 가리킨다 (5번 — 「아직 없음」 이 남아 거짓말하지 않게)
   [4] 간편추천 V2 네 묶음 · 세일즈플러스 등록 PC 여섯 · 모바일 다섯 — 단추 이름이 다 선다 · 「심사 결과에 따릅니다」 (2번)
   [5] ★ 사내교육용 원본 — 화면 그림 · 견본 고객 정보(이름 · 번호 · 생년월일)를 옮기지 않는다 · 원본 파일을 앱에 두지 않는다 (3번 · 9번)
   브라우저 안 씀. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const BK = rd('app/sinip-book.html');
const sec = id => { const a = BK.indexOf('<section class="ch" id="' + id + '">'); return a < 0 ? '' : BK.slice(a, BK.indexOf('</section>', a)); };
const C3 = sec('c-300'), SIM = sec('c-simple'), REG = sec('c-reg'), C6 = sec('c-600'), P43 = sec('c-p43'), P17 = sec('c-p17'), P18 = sec('c-p18');
const txt = h => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');

console.log('🏅 300클럽 · 간편추천 V2 · 고객등록 — 받은 자료가 교과서에 (판 X1040)');
console.log('\n[1] 300클럽 배점 — 포스터 그대로 · 셈이 맞나');
const POSTER = { ta: 1, intro: 2, face: 3, pol: 3, ap: 4, con: 5, sns: 5, eduh: 5, eduf: 15, event: 15 };
const P = {}; C3.replace(/data-c3="(\w+)">(\d+)P</g, (_, k, v) => { P[k] = +v; });
is(/<span class="tg">과제 43<\/span><h2>300클럽/.test(C3), '과제 43 — 「300클럽」 장이 선다');
is(JSON.stringify(P) === JSON.stringify(POSTER), '배점 열 칸이 포스터와 같다 ← ' + JSON.stringify(P));
const sum = txt((C3.match(/<p[^>]*data-c3sum[^>]*>[\s\S]*?<\/p>/) || [''])[0]).match(/(\d+)P × (\d+)일 = (\d+)P/);
is(sum && +sum[1] * +sum[2] === +sum[3] && +sum[3] === 300 && +sum[1] === P.eduf, '하루 15P × 20일 = 300P — 곱이 맞고, 종일 교육 하루가 꼭 하루치(15P)');
const day = txt((C3.match(/<p[^>]*data-c3day[^>]*>[\s\S]*?<\/p>/) || [''])[0]).match(/TA (\d+)통 \+ 소개 (\d+)건 \+ 증권전달 (\d+)건 = (\d+)P/);
is(day && day[1] * P.ta + day[2] * P.intro + day[3] * P.pol === +day[4] && +day[4] === +(sum || [])[1], '「오늘의 15P」 를 표로 다시 세면 15 ← ' + (day ? day.slice(1).join(' · ') : '없음'));
is(/3일 연속<\/b> 미인증 — 경고/.test(C3) && /5일 연속<\/b> 미인증 — 탈락/.test(C3) && /3회 이상<\/b> 달성하면 여행 시책/.test(C3), '규칙(3일 경고 · 5일 탈락) · 혜택(3회 이상 여행 시책)');
is(/오늘 마감/.test(C3) && /내일 준비/.test(C3) && /만난 사람 총/.test(C3) && /중요 3가지/.test(C3), '하루 마감 양식 — 오늘 마감 · 내일 준비 · 만난 사람 · 중요 3가지');
is(/복사본 만들기/.test(C3) && /예외 포인트/.test(C3) && /고객접촉로그/.test(C3), '엑셀 관리표 쓰는 법 — 다음 달 복사 · 예외 포인트 · 고객접촉로그');

console.log('\n[2] 자료끼리 다른 자리는 밝힌다 (1번)');
const diff = txt((C3.match(/<div class="warn" data-c3diff>[\s\S]*?<\/div>/) || [''])[0]);
is(/얼찍을 2로/.test(diff) && /3P/.test(diff) && /포스터를 따랐습니다/.test(diff), '엑셀 양식은 얼찍 2 · 포스터는 3P — 어느 쪽을 따랐는지 적었다');

console.log('\n[3] 「아직 없음」 이 남아 거짓말하지 않나 (5번)');
const box = { window: {} }; box.window = box; vm.createContext(box);
vm.runInContext(rd('app/sinip-data.js') + ';window.__M=SN_MAT;window.__N=SN_NEED;', box);
const M = box.__M, N = box.__N, needN = [].concat(...N.map(x => x.n));
is(M[43][0].u === 'sinip-book.html#c-300', '과제 43 의 첫 자료 = 300클럽 장');
is(needN.indexOf(43) < 0 && !/300클럽/.test(JSON.stringify(N)), '📮 요청 목록에서 300클럽이 빠졌다');
is(!/300클럽 기준은 (우리 자료|앱)에 없/.test(BK + rd('app/sinip-data.js')), '「300클럽 기준은 없다」 는 옛 말이 안 남았다');
is(/href="#c-300"/.test(C6) && /href="#c-300"/.test(P43) && /data-c3gate/.test(P43), '600클럽 장 · 5일 활동 기록 장이 300클럽으로 잇는다');
is(/href="#c-300">43 · 300클럽/.test(BK), '맨 위 차례에 「43 · 300클럽」');
/* 🌱 판 X1140 — 교과서에서 앱 홈 300클럽(판 X1092 · 위촉 6개월 이내)을 바로 켜는 길 */
const IX = rd('app/index.html'), APPB = txt((C3.match(/<div class="box" data-c3app>[\s\S]*?<\/div>/) || [''])[0]);
is(/위촉일/.test(APPB) && /6개월/.test(APPB) && /300클럽/.test(APPB) && /반나절/.test(APPB) && /<a target="_top" href="index\.html\?go=c600" data-c3go>/.test(C3) && /\{id:'c600',/.test(IX),
  '(판 X1140) 300클럽 장 — 「📱 앱 홈에서 바로 세기」(위촉일 · 6개월 · 교육 길이) + 🌱 켜기 단추가 앱의 그 화면(?go=c600)으로');
is(/go=c600/.test(P43) && !/600클럽은 앱 홈이 셉니다/.test(BK), '(판 X1140) 과제 43 기준 줄도 앱 홈으로 잇고, 「600클럽만 앱이 센다」 는 옛 말이 안 남았다');
is(!/V2<\/b> 화면 사용법 원문/.test(P17) && !/고객등록 <b>화면 순서<\/b>/.test(P18), '보강 17 · 18 — 채운 화면 순서를 「없음」 으로 남겨 두지 않았다');

console.log('\n[4] 화면 순서가 다 선다');
const cnt = (h, from, to) => { const a = h.indexOf(from), b = h.indexOf(to, a + 1); return a < 0 ? 0 : (h.slice(a, b < 0 ? undefined : b).match(/<li>/g) || []).length; };
const SIMB = ['「신규고객 간편추천 보내기」', '「알림톡 발송하기」', '「본인인증하기」', '「작성완료」', '「모두 동의하고 맞춤상품 분석하러 가기」', '「보험 추천 리포트 보러 가기」'];
is(['① 설계사', '② 고객', '③ 고객', '④ 결과'].every(k => SIM.indexOf(k) >= 0) && SIMB.every(k => SIM.indexOf(k) >= 0), '간편추천 V2 — 네 묶음 · 단추 여섯 (' + SIMB.filter(k => SIM.indexOf(k) < 0).join(' ') + ')');
is(/심사 결과에 따릅니다/.test(SIM) && /알릴 의무/.test(SIM), '간편추천 — 「가입 가능」 은 추천 · 심사 결과에 따릅니다 · 알릴 의무');
is(cnt(REG, 'PC 여섯 단계', '모바일 다섯 단계') === 6 && cnt(REG, '모바일 다섯 단계', '<div class="warn">') === 5, '고객등록 — PC 여섯 · 모바일 다섯 ← ' + cnt(REG, 'PC 여섯 단계', '모바일 다섯 단계') + ' · ' + cnt(REG, '모바일 다섯 단계', '<div class="warn">'));
is(['「고객관리」', '「개인고객등록」', '「중복확인」', '「저장」', '「고객등록」'].every(k => REG.indexOf(k) >= 0) && /가망고객으로 먼저 등록/.test(REG), '고객등록 — 단추 이름 · 외국인 고객은 가망고객으로 먼저');

console.log('\n[5] ★ 사내교육용 원본 — 그림 · 견본 고객 정보 · 원본 파일 없음 (3번 · 9번)');
const ALL = C3 + SIM + REG;
is(!/<img/i.test(ALL), '세 장에 화면 그림이 없다');
const PII = ['이상민', '이윤우', '이*민', '010-2012', '010-1234-5678', '01012341234', '01020127555', '950224', '920921', '990101', '70001551', '138910'];
const hit = PII.filter(k => BK.indexOf(k) >= 0);
is(!hit.length, '견본 화면의 이름 · 번호 · 생년월일 · 사번을 옮기지 않았다 ' + (hit.length ? '← ' + hit.join(' · ') : ''));
is(/사내교육용<\/b>이라 화면 그림은 옮기지 않고/.test(SIM) && /견본 고객 정보는 옮기지 않았습니다/.test(REG), '사내교육용이라 그림을 안 옮겼다고 그 자리에 적었다');
const orig = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (f.name !== 'node_modules') walk(p); } else if (/\.(hwp|xlsx)$/i.test(f.name) || /간편추천플러스|고객등록_방법|300클럽/.test(f.name)) orig.push(path.relative(ROOT, p)); } })(path.join(ROOT, 'app'));
is(!orig.length, '원본 파일(PDF · 한글 · 엑셀)을 앱 폴더에 두지 않았다 ' + (orig.length ? '← ' + orig.join(' · ') : ''));

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 300클럽 · 간편추천 V2 · 고객등록 — 받은 자료 그대로 · 셈이 맞음 · 견본 정보 없음');
process.exit(bad ? 1 : 0);
