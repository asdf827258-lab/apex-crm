/* ⏱ <b>금리에서 비과세까지 — 50분 강의 29장</b>
   판 X1080 · 사장님 말씀 2026-12-19 「더 자세히 준비해서 50분 교육 자료 만들어줘」 → (고르심) 「금리 · 연금 · 비과세」
   몸: app/재무설계/금리에서_비과세까지_50분.html · 그림 · 숫자(RT 표)는 finacad-core.js 한 곳 · 넘기기는 finacad-deck.js 한 곳
   37장(84분 · check-ratedeck) 의 뼈대를 50분으로 줄이고 장마다 강사 대본을 자세히 쓴 판입니다.

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 29장 · 50분 — 장마다 대본 · [시:분 · N분] 이 맞물림 · 합이 꼭 50분 · 표지의 「29장 · 50분」 · 목차 여덟이 DECK.parts 안 · 빈 갈래 0
     [2] 한 줄로 — 표지 뺀 장마다 「💡 한 줄로」 꼭 하나 · 8~48자 · 해요체 · 같은 줄 두 번 0
     [3] 숫자는 RT 한 곳 — 장 글 · 대본의 금리 · 물가 · 계산 결과 · 연금 · 건보 · 인구 숫자가 core 의 RT 표에서 나온 값과 같다
         (RT 를 고치고 이 덱을 안 고치면 빨간불 · 37장과 이 덱이 서로 다른 숫자를 말하지 않게 · 5번)
     [4] 「더 자세히」 — 장마다 대본에 「말」 또는 「진행」 · 물어보기 · 강사 메모가 넉넉히 · 처음에 목표 셋 · 끝에 짝 연습 · 확인 다섯 문제(답은 눌러야 보임)
     [5] 출처 — 숫자 그림 장마다 출처 줄 · 계산 그림은 「설명용 계산」 · 구조 그림은 「구조 그림」 (1번)
     [6] 지어내지 않는다 — 원금 비보장 · 손실 가능 · 심사 결과에 따릅니다 · 15.4% 는 일반과세와 · 앞으로의 금리는 「예상」 ·
         펀드 변경 횟수 · 「바꿔도 세금 없음」 0 · 비과세 장에 한도 · 나이 · 기간 숫자 0 · 장마다 「요건 충족 시」 (1 · 2번)
     [7] 한 곳 · 바깥 0 — 덱 안 svg 0 · 엔진을 다시 만들지 않는다 · 서버 · 저장 0 · tnum 0 · noindex · 토스 블루 · PPT 꼴 · 발표자 창 이름이 안 겹친다
     [8] 쉬운 말 — 어려운 말은 풀이표 · 괄호 · 출처 · 대본 안에서만
   되돌려 볼 때: R50_FILE · R50_CORE 로 다른 파일을 물립니다 */
const fs = require('fs');
const D = 'app/재무설계/';
const F = process.env.R50_FILE || D + '금리에서_비과세까지_50분.html';
const CORE = process.env.R50_CORE || D + 'finacad-core.js';
const N_SL = 29, MIN = 50;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const h = rd(F), core = rd(CORE);
const txt = x => x.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const secs = h.match(/<section class="s[^"]*"[\s\S]*?<\/section>/g) || [];
const note = s => txt((s.match(/<aside class="note">([\s\S]*?)<\/aside>/) || [])[1] || '');
const body = s => txt(s.replace(/<aside class="note">[\s\S]*?<\/aside>/, '').replace(/<p class="src">[\s\S]*?<\/p>/g, ''));
const src = s => txt((s.match(/<p class="src">([\s\S]*?)<\/p>/) || [])[1] || '');
const fig = s => (s.match(/data-fig="([^"]+)"/) || [])[1] || '';
const find = re => secs.find(s => re.test(s)) || '';
const byFig = f => find(new RegExp('data-fig="' + f + '"'));
const won = n => n.toLocaleString('en-US');
is(h.length > 0 && core.length > 0, '덱 · core 가 있다 (' + F + ')');

console.log('[1] ' + N_SL + '장 · ' + MIN + '분');
is(secs.length === N_SL, '장이 꼭 ' + N_SL + ' (지금 ' + secs.length + ')');
const plan = secs.map(s => { const m = s.match(/<aside class="note"><b>\[(\d+):(\d\d) · (\d+)분\]<\/b>/); return m ? { at: +m[1] * 60 + +m[2], n: +m[3] } : null; });
is(plan.length > 0 && plan.every(Boolean) && plan[0].at === 0 && plan.every((p, i) => i === 0 || p.at === plan[i - 1].at + plan[i - 1].n), '장마다 대본 · 0:00 부터 시각이 앞 장 + 분과 맞물린다');
const tot = plan.reduce((a, p) => a + (p ? p.n : 0), 0);
is(tot === MIN, '합 ' + tot + '분 — 꼭 ' + MIN + '분');
is(new RegExp(N_SL + '장 · ' + tot + '분').test(secs[0] || ''), '표지의 「' + N_SL + '장 · N분」 이 대본 합과 같다');
is(new RegExp('인쇄하면 ' + N_SL + '쪽').test(secs[0] || ''), '표지 — 인쇄하면 ' + N_SL + '쪽');
const P = (((h.match(/parts:\[([^\]]+)\]/) || [])[1] || '').match(/'[^']+'/g) || []).map(x => x.slice(1, -1));
const used = secs.map(s => (s.match(/data-part="([^"]+)"/) || [])[1]);
is(P.length === 8 && used.every(u => P.includes(u)) && P.every(p => used.includes(p)), '목차 이름 여덟 — 장마다 그 안 · 빈 갈래 0');

console.log('[2] 💡 한 줄로');
const tks = [];
secs.forEach((s, i) => {
  const t = s.match(/<p class="tk"><b>💡 한 줄로<\/b>([\s\S]*?)<\/p>/g) || [];
  if (i === 0) { is(t.length === 0, '표지에는 한 줄로를 안 둔다'); return; }
  const line = t.length ? txt(t[0].replace(/<b>💡 한 줄로<\/b>/, '')) : '';
  tks.push(line);
  if (t.length !== 1) is(false, (i + 1) + '장 — 한 줄로가 꼭 하나 (지금 ' + t.length + ')');
  else if (line.length < 8 || line.length > 48) is(false, (i + 1) + '장 — 8~48자 (지금 ' + line.length + ')');
  else if (/니다/.test(line)) is(false, (i + 1) + '장 — 해요체 (「니다」 말끝 0)');
});
is(tks.length === N_SL - 1 && tks.every(Boolean), '표지 뺀 ' + (N_SL - 1) + '장에 한 줄로가 하나씩');
is(new Set(tks).size === tks.length, '같은 한 줄이 두 번 나오지 않는다');

console.log('[3] 숫자는 RT 한 곳');
const rtSrc = (core.match(/var RT=\{[\s\S]*?\n  \};/) || [''])[0];
const npSrc = (core.match(/var NP=\{[\s\S]*?\n  \};/) || [''])[0];
let RT = null, NP = null; try { NP = new Function(npSrc + ';return NP;')(); RT = rtSrc ? new Function('var NP=this;' + rtSrc + ';return RT;').call(NP) : null; } catch (e) { RT = null; }
is(!!RT, 'core 에 RT 표가 한 벌 있다');
if (RT) {
  const yi = y => RT.yr.indexOf(y);
  const d = RT.dep[yi(2022)], p = RT.cpi[yi(2022)], it = Math.round(10000 * d / 100), tx = Math.round(10000 * d / 100 * RT.tax / 100), net = it - tx, need = Math.round(10000 * p / 100);
  const sY = byFig('rtYear');
  is(note(sY).includes(it + '만원') && note(sY).includes(net + '만원') && note(sY).includes('1억 ' + need + '만원') && note(sY).includes((need - net) + '만원'),
    '2022 1억 — 대본의 이자 ' + it + ' · 세후 ' + net + ' · 물가 ' + need + ' · 모자람 ' + (need - net) + '만원이 RT 계산과 같다');
  is(src(sY).includes(d + '%') && src(sY).includes(p + '%') && src(sY).includes(RT.tax + '%'), '2022 1억 — 출처 줄의 금리 · 물가 · 세율이 RT 와 같다');
  const sR = byFig('rtReal'), r22 = (d - p).toFixed(2).replace('-', '');
  is(note(sR).includes(d + '%') && note(sR).includes(p + '%') && note(sR).includes(r22 + '%p'), '진짜 금리 — 대본의 2022 값이 RT 와 같다 (' + d + ' · ' + p + ' · ' + r22 + ')');
  const negY = RT.yr.filter((y, i) => RT.dep[i] < RT.cpi[i]);
  is(negY.every(y => note(sR).includes(y + '')), '대본이 짚는 마이너스 해 = RT 에서 물가가 앞선 해 (' + negY.join(' · ') + ')');
  const quiz = find(/class="quiz5"/);
  is(body(quiz).includes(r22 + '%p') && body(quiz).includes(d + '%') && body(quiz).includes(p + '%'), '확인 문제 ① 의 2022 값 · 답이 RT 와 같다');
  const s3 = find(/Ⅰ-1 · 그때와 지금/), y25 = RT.dep[yi(2025)];
  is(body(s3).includes(RT.dep1998.toFixed(2) + '%') && body(s3).includes(y25.toFixed(2) + '%') && body(s3).includes(RT.dep2610 + '%'), '그때와 지금 — 1998 · 2025 · 2026.10 이 RT 와 같다');
  let a = 1, b = 1, c = 1; RT.yr.forEach((y, i) => { c *= 1 + RT.dep[i] / 100; a *= 1 + RT.dep[i] * (1 - RT.tax / 100) / 100; b *= 1 + RT.cpi[i] / 100; });
  const A = Math.round(a * 10000), B = Math.round(b * 10000), C = Math.round(c * 10000), eok = m => Math.floor(m / 10000) + '억 ' + won(m % 10000) + '만원';
  const sRo = byFig('rtRoll');
  is(note(sRo).includes(eok(C)) && note(sRo).includes(eok(A)) && note(sRo).includes(eok(B)) && note(sRo).includes((B - A) + '만원'), '11년 — 대본의 ' + eok(C) + ' · ' + eok(A) + ' · ' + eok(B) + ' · ' + (B - A) + '만원이 RT 계산과 같다');
  const at = y25 * (1 - RT.tax / 100), c25 = RT.cpi[yi(2025)];
  is(body(sRo).includes(at.toFixed(2) + '%') && body(sRo).includes('약 ' + Math.round(72 / at) + '년') && body(sRo).includes(c25 + '%') && body(sRo).includes('약 ' + Math.round(72 / c25) + '년'), '72 어림셈 — ' + at.toFixed(2) + '% · ' + Math.round(72 / at) + '년 · ' + Math.round(72 / c25) + '년이 RT 계산과 같다');
  const last = arr => arr[arr.length - 1][1], fedHi = last(RT.fed), fedLo = fedHi - 0.25, bok = last(RT.bok);
  const sNow = find(/Ⅱ-4 · 2026년 지금/);
  is(body(sNow).includes(bok.toFixed(2) + '%') && body(sNow).includes(fedLo.toFixed(2) + '~' + fedHi.toFixed(2) + '%'), '2026 지금 — 한국 ' + bok.toFixed(2) + ' · 미국 ' + fedLo.toFixed(2) + '~' + fedHi.toFixed(2) + ' 이 RT 마지막 값과 같다');
  is(body(sNow).includes((fedHi - bok).toFixed(2) + '%p') && note(sNow).includes((fedHi - bok).toFixed(2) + '%p') && body(sNow).includes(RT.cpi2611 + '%'), '2026 지금 — 한미 차 ' + (fedHi - bok).toFixed(2) + '%p (장 · 대본) · 11월 물가가 RT 와 같다');
  const lastFed = RT.fed[RT.fed.length - 1][0], mo = +lastFed.slice(5, 7);
  is(new RegExp(mo + '월').test(body(sNow)), '2026 지금 — 미국의 마지막 결정 달(' + mo + '월)을 적었다 (RT 에 새 결정을 넣으면 장도 같이)');
  const sMk = byFig('rtMk');
  is(RT.mk.every(m => note(sMk).includes(m[1] + '%') || note(sMk).includes(String(m[1]).replace('-', '−') + '%')) && RT.mk.every(m => note(sMk).includes(m[2] + '%')), '2022 · 2023 — 대본의 지수 등락이 RT 와 같다');
  const sVf = byFig('rtVf'), vf = k => RT.vf.find(r => r[0] === k)[1].toFixed(2);
  is(note(sVf).includes(vf('국내 주식형') + '%') && note(sVf).includes(vf('국내 채권형').replace('-', '−') + '%'), '변액 펀드 1년 — 대본의 주식형 · 채권형이 RT 와 같다');
  const f22 = RT.fed.filter(r => /^2022/.test(r[0])).length;
  is(note(byFig('rtFedBok')).includes(['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'][f22] + ' 번'), '2022 미국 인상 횟수 = RT 의 2022 줄 수 (' + f22 + '번)');
  const sNp = byFig('rtNpOut');
  is(RT.npOut.every(r => note(sNp).includes(r[1] + '')) && ['4.5%', '4.6%', '5.5%'].every(x => src(sNp).includes(x)), '기금 소진 — 대본의 해가 RT 와 같고 출처 줄에 수익률 가정이 있다');
  is(body(sNp).includes(RT.npRet25 + '%') && body(sNp).includes(won(RT.npFund2606) + '조원') && body(sNp).includes(won(RT.npFund2609) + '조원') && note(sNp).includes(RT.npRet25 + '%'), '기금 — 2025 수익률 · 2026.6 · 2026.9 적립금이 RT 와 같다');
  const sHi = find(/Ⅴ-3 · 건강보험 재정/);
  is(body(sHi).includes(won(RT.hiBal25) + '억원') && body(sHi).includes(RT.hiDef + '년') && RT.hiOut.every(y => body(sHi).includes(y + '년')) && /전망/.test(body(sHi)), '건보 — 결산 · 적자 전환 · 소진 해가 RT 와 같고 「전망」 이라고 밝힌다');
  const m = RT.med, sh = m.old / m.all * 100, sMed = byFig('rtMed');
  is(note(sMed).includes(m.pop + '%') && note(sMed).includes(Math.round(sh) + '%') && note(sMed).includes(Math.round(m.pOld) + '만원') && note(sMed).includes((m.pOld / m.pAll).toFixed(1) + '배'), '노인 진료비 — 대본의 ' + m.pop + '% · ' + Math.round(sh) + '% · ' + Math.round(m.pOld) + '만원 · ' + (m.pOld / m.pAll).toFixed(1) + '배가 RT 와 같다');
  const sPop = byFig('rtPop'), P2 = RT.pop;
  is([P2.a.w, P2.b.w, P2.a.o, P2.b.o].every(v => note(sPop).includes(v + '%')) && note(sPop).includes(Math.round(P2.dep[0]) + '명') && note(sPop).includes(Math.round(P2.dep[1]) + '명'), '2072 — 대본의 비중 · 부양비가 RT 와 같다');
  const tf = NP.tfr.concat(RT.tfrAdd), tv = y => (tf.find(t => t.y === y) || {}).v;
  is([2015, 2023, 2025].every(y => tv(y) != null && body(sPop).includes(tv(y).toFixed(2) + '명')) && body(sPop).includes(RT.tfrQ.v.toFixed(2) + '명'), '출산율 — 1.24 · 0.72 · 2025 · 2026 3분기가 NP · RT 와 같다');
  const sB = byFig('rtBoom');
  is(note(sB).includes(RT.boom.g1.n + '만') && note(sB).includes(RT.boom.g2.n + '만') && note(sB).includes(String(-RT.boom.gr[1][1]) + '%p') && body(sB).includes(RT.boom.g2.n + '만'), '베이비부머 — 대본 · 제목의 ' + RT.boom.g1.n + ' · ' + RT.boom.g2.n + '만 · ' + (-RT.boom.gr[1][1]) + '%p 가 RT 와 같다');
}

console.log('[4] 더 자세히 — 대본 · 목표 · 연습 · 확인 문제');
const N = secs.map(note);
is(N.every(n => /(^|\s)(말|진행)\s/.test(n.replace(/^\[[^\]]+\]/, ' '))), '장마다 대본에 「말」 또는 「진행」 칸');
const ask = N.filter(n => /🙋 물어보기/.test(n)).length, memo = N.filter(n => /📌 강사 메모/.test(n)).length, nxt = N.slice(0, -1).filter(n => /➡ 다음 장/.test(n)).length;
is(ask >= 15, '「🙋 물어보기」 가 15장 넘게 (지금 ' + ask + ')');
is(memo >= 20, '「📌 강사 메모」 가 20장 넘게 (지금 ' + memo + ')');
is(nxt === N_SL - 1, '끝 장 빼고 장마다 「➡ 다음 장」 — 넘어가는 말 (지금 ' + nxt + ')');
const avg = Math.round(N.reduce((a, n) => a + n.length, 0) / N.length);
is(avg >= 300, '대본이 장마다 넉넉하다 — 평균 ' + avg + '자 (300자 넘게)');
const g = find(/class="goal3"/);
is(secs.indexOf(g) === 1 && (g.match(/<div class="g">/g) || []).length === 3, '둘째 장에 「마치면 할 수 있는 것」 셋');
const pr = find(/짝 연습/);
is(pr && (pr.match(/class="ob3"/g) || []).length === 3 && /둘씩 짝/.test(note(pr)), '짝 연습 — 고객 말 셋 · 진행법');
const qz = find(/class="quiz5"/);
is(secs.indexOf(qz) === N_SL - 1 && (qz.match(/<div class="q">/g) || []).length === 5 && (qz.match(/<div class="a" data-r="\d">/g) || []).length === 5, '끝 장 — 확인 다섯 문제 · 답은 눌러야 보인다(data-r)');

console.log('[5] 출처');
const DATA = ['rtReal', 'rtYear', 'rtRoll', 'rtBok', 'rtFedBok', 'rtMk', 'rtVf', 'rtNpOut', 'rtMed', 'rtPop', 'rtBoom', 'scReform'], CALC = ['rtYear', 'rtRoll'], STRUCT = ['rtSeesaw', 'rtChain', 'rtWhy', 'rtBowls', 'rtPillars'];
const figs = secs.map(fig).filter(Boolean);
is(DATA.concat(STRUCT).every(f => figs.includes(f)), '그림 ' + DATA.concat(STRUCT).length + '개가 다 장에 선다');
is(DATA.filter(f => CALC.indexOf(f) < 0).every(f => /출처/.test(src(byFig(f)))), '숫자 그림 장마다 출처');
is(CALC.every(f => /^설명용 계산/.test(src(byFig(f)))), '계산 그림은 출처 줄이 「설명용 계산」 으로 시작');
is(STRUCT.every(f => /구조 그림/.test(src(byFig(f)))), '구조 그림 장은 「구조 그림」 이라고 밝힌다');
is(secs.every((s, i) => i === 0 || /class="objs3"/.test(s) || !/\d/.test(body(s.replace(/<div class="kick">[\s\S]*?<\/div>/, '').replace(/<p class="tk">[\s\S]*?<\/p>/, ''))) || /\d|출처|구조 그림/.test(src(s)) || i === 1), '숫자를 적은 장마다 출처 줄');

console.log('[6] 지어내지 않는다');
const all = txt(h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, ''));
is(/원금이 보장되지 않/.test(all) && /손실 가능/.test(all), '원금 비보장 · 손실 가능');
is(/심사 결과에 따릅니다/.test(all), '「심사 결과에 따릅니다」');
is(/요건 충족 시/.test(all) && !/비과세 (상품|보험)(입니다|이에요|예요)/.test(all.replace(/「[^」]*」/g, '')), '비과세는 「요건 충족 시」 · 「비과세 상품이에요」 는 하지 말 말로 「」 안에서만');
is(secs.every(s => !/15\.4%/.test(txt(s)) || /일반과세/.test(txt(s))), '15.4% 를 적은 장은 「일반과세」 를 같이');
is(!/연\s?12\s?회|12번까지|무료로 \d+/.test(all), '펀드 변경 횟수를 적지 않는다 (공적 출처 못 찾음)');
is(!/(바꿔도|변경해도|바꾸면)[^.。]{0,12}세금(이|은)?\s?(없|안 붙|안 생)/.test(all), '「펀드를 바꿔도 세금 없음」 단정 0');
is((all.match(/원금\s?보장[^.。,]{0,4}/g) || []).every(x => /안|않|비/.test(x)), '「원금 보장」 은 「안 됨 · 않 · 비」 와만');
const sNow2 = find(/Ⅱ-4 · 2026년 지금/);
is(/예상/.test(body(sNow2)) && /예상/.test(note(sNow2)) && /정해진 게 아니에요/.test(body(sNow2)), '앞으로의 금리는 「예상 · 정해진 게 아니에요」 (장 · 대본)');
is(!/(무조건|반드시 오|확정 수익|절대 안전|손해 볼 일 없)/.test(all), '단정 말 0');
const tfSecs = secs.filter(x => /data-part="Ⅵ 비과세의 자리"/.test(x));
is(tfSecs.length === 3 && tfSecs.every(x => !/\d+\s?(세|개월|만원|억원|억|년 이상|년 동안)/.test(body(x) + ' ' + note(x))), '비과세 장 셋 — 한도 · 나이 · 기간 숫자 0 (2번)');
is(tfSecs.every(x => /요건 충족 시/.test(body(x)) && /요건 충족 시/.test(note(x))), '비과세 장마다 장 · 대본 둘 다 「요건 충족 시」');
is(secs.filter(s => /끊기지 않/.test(txt(s))).every(s => /지급 책임|법에 적혀/.test(txt(s))), '「바닥나도 끊기지 않아요」 는 나라의 지급 책임과 같은 장에서만');
is(/평균/.test(note(find(/Ⅲ-3 · 내릴 때/))) && /평균일 뿐/.test(src(find(/Ⅲ-3 · 내릴 때/))), '인하 뒤 주가는 「평균」 이라고 밝힌다');
is(/사업비를 뺀 펀드 수익/.test(note(byFig('rtVf'))), '변액 펀드 수익은 사업비를 뺀 것이라고 대본에서 밝힌다');

console.log('[7] 한 곳 · 바깥 0');
is(!/<svg/i.test(h), '덱 안 svg 0 — 그림은 core 에');
is(DATA.concat(STRUCT, ['hiFlow', 'tfDoors']).every(f => (core.match(new RegExp("put\\('" + f + "'", 'g')) || []).length === 1), '그림마다 core 에 한 벌');
is(!/function go\(|function paintR\(|function show\(/.test(h), '넘기기 엔진을 다시 만들지 않는다');
is(/<script src="finacad-core.js"><\/script>/.test(h) && /<script src="finacad-deck.js"><\/script>/.test(h) && /href="finacad-deck.css"/.test(h), 'core · 엔진 · 옷을 한 곳에서 부른다');
is(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|supabase/i.test(h), '서버 · 저장 0');
is(!/tnum/.test(h), 'tnum 0 (4-1)');
is(/<meta name="robots" content="noindex,nofollow">/.test(h), 'noindex');
is(/<html[^>]*data-skin="blue"/.test(h), '그래프는 토스 블루 옷으로 그린다 (틀은 [9] 의 시그널 보라)');
is(/rail:false/.test(h), 'PPT 꼴 (rail:false)');
const win = (h.match(/win:'([^']+)'/) || [])[1] || '', chan = (h.match(/chan:'([^']+)'/) || [])[1] || '';
const others = fs.readdirSync(D).filter(f => /\.html$/.test(f) && f !== require('path').basename(F)).map(f => rd(D + f));
is(win && chan && others.every(o => !o.includes("win:'" + win + "'") && !o.includes("chan:'" + chan + "'")), '발표자 창 · 채널 이름 「' + win + ' · ' + chan + '」 이 다른 덱과 안 겹친다');

console.log('[8] 쉬운 말');
const HARD = ['원천징수', '명목금리', '실질금리', '듀레이션', '유동성', '테이퍼링', '양적완화', '스프레드', '근원물가', '연방기금'];
const plain = secs.map((s, i) => i === 1 ? '' : body(s).replace(/\([^)]*\)/g, '')).join(' ');
const left = HARD.filter(w => plain.includes(w));
is(left.length === 0, '어려운 말은 풀이표 · 괄호 · 출처 · 대본 안에서만' + (left.length ? ' — 밖에 ' + left.join(' · ') : ''));
is(((secs[1] || '').match(/<tr><td>/g) || []).length === 8, '풀이표 여덟 줄');

console.log('[9] 시그널플래너 옷 · 읽는 법 · 움직임 (판 X1081 · 사장님 말씀 2026-12-19 「이거를 이제 시그널플래너 테마로 해보자 3번으로 가되 말을 정말 쉽게」)');
/* 옷 · 움직임은 두 덱 이상이 같이 쓰는 한 벌 — finacad-sig.css · finacad-motion.js (5번). 되돌려 볼 때: R50_SIG · R50_MOT */
const SIG = rd(process.env.R50_SIG || D + 'finacad-sig.css'), MOT = rd(process.env.R50_MOT || D + 'finacad-motion.js');
is(/<html[^>]*class="sig"/.test(h) && /<link rel="stylesheet" href="finacad-sig.css">/.test(h) && /<script src="finacad-motion.js"><\/script>/.test(h), '덱은 옷 · 움직임을 한 벌에서 부른다 (class="sig" · finacad-sig.css · finacad-motion.js)');
is(!/html\.sig\[data-skin\]\{/.test(h) && !/new MutationObserver/.test(h), '덱 안에 옷 · 움직임을 다시 적지 않는다 (쌍둥이 0)');
is(/html\.sig\[data-skin\]\{[^}]*--ac:#5025FF/.test(SIG) && /--paper:#F2F3F6/.test(SIG), '시그널 옷 — 보라 #5025FF · 바탕 #F2F3F6 (판 X832 에서 재어 온 값)');
const hows = secs.map(s => { const f = fig(s); if (!f) return null; const m = s.match(/<div class="vis" data-fig="[^"]+"><\/div>\s*<p class="how">([\s\S]*?)<\/p>/); return m ? txt(m[1]) : ''; }).filter(x => x !== null);
is(hows.length === 19 && hows.every(x => /^읽는 법/.test(x) && x.length > 25), '그림 19개마다 바로 아래 「읽는 법」 한 줄 (지금 ' + hows.filter(x => /^읽는 법/.test(x)).length + ')');
is(hows.every(x => !/\d/.test(x.replace(/^읽는 법/, '').replace(/1차 · 2차/, ''))), '「읽는 법」 에는 숫자를 적지 않는다 — 숫자는 그림 · RT 한 곳에서만');
is(/\[\?&\]presenter/.test(MOT) && /body\.pv \.s \*,#pv \.s \*\{animation:none!important\}/.test(SIG) && /@media print\{\.s \*\{animation:none!important\}\}/.test(SIG) && /prefers-reduced-motion/.test(SIG) && /prefers-reduced-motion/.test(MOT), '움직임은 발표자 창 · 미리보기 · 인쇄 · 움직임 줄이기에서 멈춘다 (다음 장 미리보기가 가려지지 않게)');
is(/fill:'backwards'/.test(MOT) && !/fill:'forwards'/.test(MOT), '움직임이 끝나면 원래 모습 그대로 (fill:backwards)');
is(/mo\.observe\(s,\{attributes:true,attributeFilter:\['class'\]\}\)/.test(MOT) && !/subtree:true/.test(MOT), '장(.s)만 지켜본다 — 아래 칸까지 보면 classList 가 제 꼬리를 무는 고리가 된다');

console.log(bad ? '\n✗ ' + bad + '곳' : '\n✓ 금리에서 비과세까지 50분 강의 29장 — 모두 지킵니다');
process.exit(bad ? 1 : 0);
