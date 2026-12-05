/* 🎓 <b>연금 · 변액 · 비과세 — 파는 법의 정석 (90분 덱)</b> — 지어낸 숫자 · 남의 그림 · 단정한 세금 말이 없나
   판 X743 · 사장님 말씀 2026-12-05 「연금의 필요성도 만들어 놓았는데 변액 + 연금 + 비과세 자료를 더욱 고퀄리티로 만들어,
   지금 텍스트만 너무 많고 실제 이미지를 네이버에서 가져오던지 좋은 정보와, 정말 이걸 판매할수 있도록 정석 교육이 필요해」
   몸: app/재무설계/연금변액비과세_정석.html

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 장 — 장마다 대본(.note) · [시:분 · N분] 계획 · 더하면 90분 안팎 · 글이 적은가(장마다 화면 글 220자 아래, 표·대화 장 빼고)
     [2] 바깥 숫자 — 숫자를 세운 장마다 출처 줄(.src)이 있고, 끝 장 출처에 기관이 다 적혔나 · 확인한 값 그대로인가
     [3] 가정 숫자 — 계산 예시 장(같은 돈 · 커피 · 물가 · 72법칙 · 적립식 · 사망률 · 새는 그릇 · 빈칸 계산기)이 「설명용」 을 달았나 (1번)
     [4] 세금 — 「비과세 상품입니다」 단정 0 · 「요건 충족 시」 · 한도 · 개월 수 숫자 0 · 「심사 결과에 따릅니다」 · 상속공제 금액 0 (2번)
     [5] 그림 — 바깥 사진 · 삽화를 안 끌어오나(img 는 3D 아이콘 data-ic 만 · 네이버 등 바깥 그림 주소 0) (9번)
     [6] 인쇄 · 바깥 — tnum 0 (4-1번) · noindex · 서버 부름 0(빈칸 계산기도 이 기기 안에서만) · 견본 이름은 홍길동 (3번)
   ⚠ 「이렇게 말하지 않습니다」 칸(.x)은 일부러 적은 나쁜 예라 [4] 에서 뺍니다.                        */
const fs = require('fs');
const F = 'app/재무설계/연금변액비과세_정석.html';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const src = fs.readFileSync(F, 'utf8');
const slides = src.split('<section class="s').slice(1).map(s => s.split('</section>')[0]);
const noNote = h => h.replace(/<aside class="note">[\s\S]*?<\/aside>/g, '');
const txt = h => h.replace(/<span class="x">[^<]*<\/span>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const h2 = s => ((s.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/) || [])[1] || '').replace(/<[^>]+>/g, '');
const find = k => slides.find(x => h2(x).includes(k));

console.log('[1] 장 · 대본 · 글 양');
is(slides.length >= 25, '장 ' + slides.length + '개');
const miss = slides.map((s, i) => /class="note"/.test(s) && /\[\d+:\d+ · \d+분\]/.test(s) ? 0 : i + 1).filter(Boolean);
is(miss.length === 0, '대본 · 계획 없는 장 ' + miss.length + '개 ' + miss.join(','));
const mins = slides.reduce((a, s) => a + +((s.match(/\[\d+:\d+ · (\d+)분\]/) || [0, 0])[1]), 0);
is(mins >= 85 && mins <= 95, '계획 분 합 ' + mins + '분 (90분)');
const wordy = slides.map((s, i) => {
  if (/class="(chat|objs|persona6|vs|six|calc)/.test(s) || /^ cover/.test(s)) return 0;
  const t = txt(noNote(s).replace(/<p class="src">[\s\S]*?<\/p>/g, '')).replace(/\s/g, '');
  return t.length > 220 ? (i + 1) + '(' + t.length + '자)' : 0;
}).filter(Boolean);
is(wordy.length === 0, '화면 글 220자 넘는 장 0 — 「텍스트만 너무 많다」 ' + wordy.join(' '));
const visN = (src.match(/class="vis"/g) || []).length;
is(visN >= 18, '직접 그린 그림 칸(.vis) ' + visN + '개');

console.log('[2] 바깥 숫자와 출처');
const NUM = [['몇 살까지 산다고', /62\.3/, /83\.7/, '생명표'], ['보험사는', /86\.3/, /90\.7/, '경험생명표'], ['가난합니다', /39\.7/, /54\.0/, 'OECD'],
  ['얼마면', /298\.1/, /216\.6/, '노후보장패널'], ['채워질까요', /67만9,924/, /112만539/, '국민연금공단'], ['병원비', /226/, /551/, '건강보험통계'],
  ['더 내고', /13%/, /43%/, '국회 통과']];
NUM.forEach(([k, a, b, who]) => {
  const s = find(k);
  const sr = s && (s.split('class="src"')[1] || '');
  is(!!s && a.test(s) && b.test(s) && sr.includes(who), '「' + k + '」 장 — 확인한 값 · 출처 줄에 「' + who + '」');
});
const last = txt(slides[slides.length - 1]);
['국가데이터처', '보험개발원 제10회 경험생명표', 'Pensions at a Glance 2025', '국민노후보장패널', '국민연금공단 공표통계', '건강보험통계', '국민연금법', '한국은행 물가안정목표', 'Gompertz', '금융소비자보호법', '월간 상품 인사이트', '개인 연금의 필요성']
  .forEach(k => is(last.includes(k), '끝 장 출처에 「' + k + '」'));
const prod = slides.filter(x => /(마스터PRO|평생든든|마이솔루션AI|id="barsSurr")/.test(noNote(x)));
is(prod.length >= 1 && prod.every(x => /소식지/.test(x.split('class="src"')[1] || '')), '상품 숫자 장 ' + prod.length + '개(해약환급률 그림 포함) — 출처 줄에 소식지');

console.log('[3] 가정 숫자는 가정이라 밝혔나');
['몇 살까지 나누느냐', '언제 시작', '보이지 않는 세금', '72 ÷ 수익률', '쌀 때 더 많이', '저축이 될 수 없나', '새는 그릇', '고객과 같이'].forEach(k => {
  const s = find(k);
  is(!!s && /(설명용|가정|어림)/.test(noNote(s)), '「' + k + '」 장 — 화면에 설명용/가정 표시');
});

console.log('[4] 세금은 요건으로만');
const all = slides.map(txt).join(' ');
const allNoNote = slides.map(x => txt(noNote(x))).join(' ');
is(!/비과세\s*상품(입니다|이에요|이다)/.test(allNoNote), '「비과세 상품입니다」 단정 0 (대본이 나쁜 예로 드는 말 · .x 칸은 뺌)');
is(/요건 충족 시/.test(all), '「요건 충족 시」');
const lim = all.match(/(월\s*\d+\s*만원\s*(이하|한도)|\d+\s*년\s*이상\s*(유지|납입)|비과세[^.。」]{0,30}?\d+\s*(년|만원|억)|공제\s*\d+\s*억)/g);
is(!lim, '비과세 한도 · 개월 수 · 상속공제 금액 0 ' + (lim ? lim.join(' / ') : ''));
is(/심사 결과에 따릅니다/.test(all), '「심사 결과에 따릅니다」');
is(!/(곧|이제)\s*(한도가\s*)?(줄어|바뀌)[^」]{0,10}(서두르|빨리)/.test(all), '비과세 한도 개정으로 서두르게 하는 말 0');

console.log('[5] 그림은 직접 — 남의 사진 · 삽화 0');
const imgs = src.match(/<img\b[^>]*>/g) || [];
is(imgs.every(t => /data-ic="/.test(t) && !/\ssrc=/.test(t)), '<img> ' + imgs.length + '개 — 모두 3D 아이콘(data-ic)');
is(!/(pstatic|naver|daum|kakaocdn|googleusercontent)\./i.test(src) && !/<image[^>]+href="http/i.test(src) && !/url\(\s*['"]?http/i.test(src), '바깥 그림 주소 0 (네이버 · 다음 · 바깥 url)');

console.log('[6] 인쇄 · 바깥 · 이름');
is(!/font-feature-settings[^;}]*tnum/.test(src), 'tnum 0 (인쇄 PDF 를 다시 읽을 수 있게)');
is(/name="robots" content="noindex/.test(src), 'noindex');
is(!/fetch\(|XMLHttpRequest|supabase|sendBeacon|localStorage/i.test(src), '서버 부름 · 저장 0 (빈칸 계산기는 이 기기 안에서만)');
is(/홍길동/.test(src), '견본 이름 홍길동');

console.log(bad ? '\n✗ ' + bad + '개' : '\n✓ 정석 덱 — 지어낸 숫자 · 남의 그림 · 단정한 세금 말 없음');
process.exit(bad ? 1 : 0);
