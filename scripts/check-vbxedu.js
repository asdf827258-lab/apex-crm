/* 🎓 <b>왜 변액 · 왜 비과세 90분 강의 덱</b> — 지어낸 숫자 · 단정한 세금 말이 없나
   판 X791 · 사장님 말씀 2026-12-05 「왜 변액과, 비과세 인가에 대한 교육을 1시간 반 강의로 … 먼저 상담자료를 토스테마로」
   몸: app/재무설계/변액비과세_강의.html

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 장 — 장마다 대본(.note)이 있고 [시:분 · N분] 계획이 붙었나 · 계획 분을 더하면 90분 안팎인가
     [2] 가정 숫자 — 72법칙 · 의무채권 · 코스트 에버리지 · 리밸런싱 · 사망률 · 평준보험료 장이
         「가정」 이나 「설명용」 을 달고 있나 (1번 — 평균·가정은 끝까지 밝힌다)
     [3] 세금 — 「비과세 상품」 을 결론으로 말하지 않나 · 「요건」 이 붙었나 ·
         비과세 요건의 한도 · 개월 수(만원 · 년 유지 · 년 납)를 적지 않았나 (2번)
     [4] 바깥 숫자 — 출처 장이 있고 거기 경험생명표 · 한국은행 · 곰퍼츠 · 감독규정이 다 적혔나 (9번)
     [5] 인쇄 — tnum 이 없나 (4-1번) · noindex · 서버 부름 0
   ⚠ 「하지 않는 말」 표 안의 줄(.x)은 일부러 적은 나쁜 예라 [3] 에서 뺍니다.            */
const fs = require('fs');
const F = 'app/재무설계/변액비과세_강의.html';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const src = fs.readFileSync(F, 'utf8');
const slides = src.split('<section class="s').slice(1).map(s => s.split('</section>')[0]);
const txt = h => h.replace(/<span class="x">[^<]*<\/span>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

console.log('[1] 장과 대본');
is(slides.length >= 20, '장 ' + slides.length + '개');
const noNote = slides.map((s, i) => /class="note"/.test(s) ? 0 : i + 1).filter(Boolean);
is(noNote.length === 0, '대본 없는 장 ' + noNote.length + '개 ' + noNote.join(','));
let m1 = 0, m2 = 0;
slides.forEach(s => { let m = s.match(/\[\d+:\d+ · (\d+)분\]/); if (m) m1 += +m[1]; m = s.match(/\[Ⅱ \d+:\d+ · (\d+)분\]/); if (m) m2 += +m[1]; });
is(m1 >= 85 && m1 <= 95, '1부 계획 분 합 ' + m1 + '분 (90분)');
is(m2 >= 85 && m2 <= 95, '2부 계획 분 합 ' + m2 + '분 (90분)');

console.log('[2] 가정 숫자는 가정이라 밝혔나');
const NEED = ['72 ÷ 연 수익률', '사업비도', '채권을 의무로', '사망률의 72법칙', '미리 낸 원가', '쌀 때', '오토리밸런싱', '안정으로', '물가에도',
  '연 7% 수익이 아닙니다', '통장이 둘', '10년 48%', '−25%', '해지 통장', '네 칸'];
NEED.forEach(k => {
  const s = slides.find(x => ((x.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/) || [])[1] || '').replace(/<[^>]+>/g, '').includes(k));
  is(!!s && /(가정|설명용|어림)/.test(s), '「' + k + '」 장 — 가정/설명용 표시');
});

console.log('[3] 세금은 요건으로만');
const all = slides.map(txt).join(' ');
is(!/비과세\s*상품(입니다|이에요|이다)/.test(all), '「비과세 상품입니다」 단정 0');
const nTax = (all.match(/비과세/g) || []).length, nReq = (all.match(/요건/g) || []).length;
is(nReq >= 4 && nReq * 2 >= nTax, '「요건」 ' + nReq + '번 / 「비과세」 ' + nTax + '번');
const lim = all.match(/(월\s*\d+\s*만원\s*(이하|한도)|\d+\s*년\s*이상\s*(유지|납입)|비과세[^.。」]{0,30}?\d+\s*(년|만원|억))/g);
is(!lim, '비과세 한도 · 개월 수 숫자 0 ' + (lim ? lim.join(' / ') : ''));
is(/심사 결과에 따릅니다/.test(all), '「심사 결과에 따릅니다」');

console.log('[3-1] 「단리 보증」 을 수익처럼 말하지 않나 (2부 · 1번)');
const allNoNote = slides.map(x => txt(x.replace(/<aside class="note">[\s\S]*?<\/aside>/g, ''))).join(' ');
is(!/(수익률|수익)\s*(연\s*)?[78]\s*%\s*(예요|입니다|보장)/.test(allNoNote) && !/[78]\s*%\s*(수익|이자)를?\s*(드려요|줘요|보장)/.test(allNoNote), '「7% 수익 · 8% 이자 보장」 같은 말 0 (화면 · 대본의 나쁜 예 인용은 뺌)');
const simp = slides.filter(x => /단리\s*[78]\s*%/.test(txt(x)));
const simpBad = simp.filter(x => !/(해약|해지|깨면|깨시면)/.test(txt(x))).length;
is(simp.length >= 3 && simpBad === 0, '「단리 7·8%」 를 적은 장 ' + simp.length + '개 — 모두 해지 · 해약을 같이 적음 (빠진 장 ' + simpBad + ')');
const prod = slides.filter(x => /(마스터PRO|평생든든|마이솔루션AI|ONE더드림|연금액강화형|행복드림)/.test(x) && /class="src"/.test(x));
is(prod.length >= 8 && prod.every(x => /소식지/.test(x.split('class="src"')[1] || '')), '상품 숫자 장 ' + prod.length + '개 — 출처 줄에 소식지');
is(!/(곧|이제)\s*(한도가\s*)?(줄어|바뀌)[^」]{0,10}(서두르|빨리)/.test(all.replace(/「곧 바뀌니 서두르세요」로 쓰지 않습니다/g, '')), '비과세 한도 개정으로 서두르게 하는 말 0 (검토 단계)');

console.log('[4] 바깥 숫자의 출처');
const last = txt(slides[slides.length - 1]);
['보험개발원 제10회 경험생명표', '한국은행 물가안정목표', 'Gompertz', '보험업감독규정', '월간 상품 인사이트'].forEach(k => is(last.includes(k), '출처에 「' + k + '」'));
is(/86\.3/.test(all) && /90\.7/.test(all), '경험생명표 값이 보도 값(남 86.3 · 여 90.7)');

console.log('[5] 인쇄 · 바깥');
is(!/font-feature-settings[^;}]*tnum/.test(src), 'tnum 0 (인쇄 PDF 를 다시 읽을 수 있게)');
is(/name="robots" content="noindex/.test(src), 'noindex');
is(!/fetch\(|XMLHttpRequest|supabase/i.test(src), '서버 부름 0');

console.log(bad ? '\n✗ ' + bad + '개' : '\n✓ 강의 덱 — 지어낸 숫자 · 단정한 세금 말 없음');
process.exit(bad ? 1 : 0);
