/* 🏦 <b>은행 금리에서 비과세까지 — 금리 · 세계 경제 · 변액 · 국민연금 · 건강보험 · 인구 · 비과세 37장</b>
   판 X777 · 사장님 말씀 2026-12-07 「은행 금리의 무서움을 먼저 풀어주고 세계 경제시장에 이해와 금리 상승과 인하
          그 속에서 변액의 위치등까지 풀어줘」 — 토스 블루 · 장마다 「💡 한 줄로」 (판 X804 의 꼴 그대로)
   판 X805 · 2026-12-09 「국민연금, 건강보험료 기금의 문제와 저출산의 위험성, 베이비부머 세대의 은퇴가 끼치는 영향까지
          만들고 비과세의 위치까지 해서 마무리해보자」 → Ⅴ 국민연금 · 건강보험 · Ⅵ 저출산 · 베이비부머 · Ⅶ 비과세의 자리 · Ⅷ 마무리 (37장)
   몸: app/재무설계/금리에서_비과세까지_37장.html · 그림 · 숫자(RT 표)는 finacad-core.js 한 곳 · 넘기기는 finacad-deck.js 한 곳

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 37장 · 84분 — 장마다 대본 · [시:분 · N분] 이 맞물림 · 합 80~90분 · 표지의 분과 같다 · 목차 이름 아홉이 DECK.parts 안 · 빈 갈래 0
     [2] 한 줄로 — 표지 뺀 장마다 「💡 한 줄로」 꼭 하나 · 8~48자 · 해요체(「니다」 0) · 같은 줄 두 번 0
     [3] 숫자는 RT 한 곳 — 장 글 · 대본에 적힌 금리 · 물가 · 계산 결과가 core 의 RT 표에서 나온 값과 같다
         (RT 를 고치고 장 글을 안 고치면 빨간불 — 화면과 대본이 서로 다른 숫자를 말하지 않게 · 5번)
     [4] 출처 — 숫자 그림 장마다 출처 줄 · 계산 그림은 「설명용 계산」 · 구조 그림은 「구조 그림」 이라고 밝힌다 (1번)
     [5] 지어내지 않는다 — 원금 비보장 · 손실 가능 · 심사 결과에 따릅니다 · 세금은 「일반과세 기준」 · 내다본 것은 「예상」 ·
         찾지 못한 것(펀드 변경 「연 12회」 · 「바꿔도 세금 없음」) 단정 0 · 「원금 보장」 은 「안 됨 · 않 · 비」 와만 (1 · 2번)
     [6] 한 곳 · 바깥 0 — 그림이 core 에(덱 안 svg 0) · 엔진을 다시 만들지 않는다 · 서버 · 저장 0 · tnum 0 · noindex ·
         토스 블루로 열림 · PPT 꼴(rail:false) · 발표자 창 이름이 다른 덱과 안 겹친다
     [7] 쉬운 말 — 풀이표 · 출처 밖에서 어려운 말은 괄호 안에서만
   되돌려 볼 때: RD_FILE · RD_CORE 로 다른 파일을 물립니다 */
const fs = require('fs');
const D = 'app/재무설계/';
const F = process.env.RD_FILE || D + '금리에서_비과세까지_37장.html';
const CORE = process.env.RD_CORE || D + 'finacad-core.js';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const h = rd(F), core = rd(CORE), eng = rd(D + 'finacad-deck.js');
const txt = x => x.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const secs = h.match(/<section class="s[^"]*"[\s\S]*?<\/section>/g) || [];
const note = s => txt((s.match(/<aside class="note">([\s\S]*?)<\/aside>/) || [])[1] || '');
const body = s => txt(s.replace(/<aside class="note">[\s\S]*?<\/aside>/, '').replace(/<p class="src">[\s\S]*?<\/p>/g, ''));
const src = s => txt((s.match(/<p class="src">([\s\S]*?)<\/p>/) || [])[1] || '');
const fig = s => (s.match(/data-fig="([^"]+)"/) || [])[1] || '';
const find = (re) => secs.find(s => re.test(s)) || '';
is(h.length > 0 && core.length > 0, '덱 · core 가 있다 (' + F + ')');

console.log('[1] 37장 · 84분');
is(secs.length === 37, '장이 꼭 37 (지금 ' + secs.length + ')');
const plan = secs.map(s => { const m = s.match(/<aside class="note"><b>\[(\d+):(\d\d) · (\d+)분\]<\/b>/); return m ? { at: +m[1] * 60 + +m[2], n: +m[3] } : null; });
is(plan.length > 0 && plan.every(Boolean) && plan.every((p, i) => i === 0 || p.at === plan[i - 1].at + plan[i - 1].n), '장마다 대본 · 시각이 앞 장 + 분과 맞물린다');
const tot = plan.reduce((a, p) => a + (p ? p.n : 0), 0);
is(tot >= 80 && tot <= 90, '합 ' + tot + '분 — 80~90분');
is(new RegExp('37장 · ' + tot + '분').test(secs[0] || ''), '표지의 「37장 · N분」 이 대본 합(' + tot + '분)과 같다');
const parts = ((h.match(/parts:\[([^\]]+)\]/) || [])[1] || '').match(/'[^']+'/g) || [];
const P = parts.map(x => x.slice(1, -1));
const used = secs.map(s => (s.match(/data-part="([^"]+)"/) || [])[1]);
is(P.length === 9 && used.every(u => P.includes(u)) && P.every(p => used.includes(p)), '목차 이름 아홉 — 장마다 그 안 · 빈 갈래 0');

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
is(tks.length === 36 && tks.every(Boolean), '표지 뺀 36장에 한 줄로가 하나씩');
is(new Set(tks).size === tks.length, '같은 한 줄이 두 번 나오지 않는다');

console.log('[3] 숫자는 RT 한 곳');
const rtSrc = (core.match(/var RT=\{[\s\S]*?\n  \};/) || [''])[0];
const npSrc = (core.match(/var NP=\{[\s\S]*?\n  \};/) || [''])[0];
let RT = null, NP = null; try { NP = new Function(npSrc + ';return NP;')(); RT = rtSrc ? new Function('var NP=this;' + rtSrc + ';return RT;').call(NP) : null; } catch (e) { RT = null; }
is(!!RT, 'core 에 RT 표가 한 벌 있다');
const cnt = (core.match(/var RT=\{/g) || []).length;
is(cnt === 1, 'RT 표는 한 곳 (지금 ' + cnt + ')');
if (RT) {
  const i22 = RT.yr.indexOf(2022), d = RT.dep[i22], p = RT.cpi[i22], it = Math.round(10000 * d / 100), tx = Math.round(10000 * d / 100 * RT.tax / 100), net = it - tx, need = Math.round(10000 * p / 100);
  const s5 = find(/data-fig="rtYear"/);
  is(s5 && note(s5).includes(it + '만원') && note(s5).includes(net + '만원') && note(s5).includes('1억 ' + need + '만원') && note(s5).includes((need - net) + '만원'),
    '2022 1억 — 대본의 이자 ' + it + ' · 세후 ' + net + ' · 물가 ' + need + ' · 모자람 ' + (need - net) + '만원이 RT 계산과 같다');
  is(src(s5).includes(d + '%') && src(s5).includes(p + '%') && src(s5).includes(RT.tax + '%'), '2022 1억 — 출처 줄의 금리 · 물가 · 세율이 RT 와 같다');
  const s4 = find(/data-fig="rtReal"/), r22 = (d - p).toFixed(2).replace('-', '');
  is(note(s4).includes(d + '%') && note(s4).includes(p + '%') && note(s4).includes(r22 + '%p'), '진짜 금리 장 대본의 2022 값이 RT 와 같다 (' + d + ' · ' + p + ' · ' + r22 + ')');
  const negY = RT.yr.filter((y, i) => RT.dep[i] < RT.cpi[i]);
  is(negY.every(y => note(s4).includes(y + '')), '대본이 짚는 마이너스 해 = RT 에서 물가가 앞선 해 (' + negY.join(' · ') + ')');
  const s3 = find(/Ⅰ-1 · 그때와 지금/), y25 = RT.dep[RT.yr.indexOf(2025)];
  is(body(s3).includes(RT.dep1998.toFixed(2) + '%') && body(s3).includes(y25.toFixed(2) + '%') && body(s3).includes(RT.dep2610 + '%'), '그때와 지금 — 13.39 · 2025 · 2026.10 이 RT 와 같다');
  const s8 = find(/72를 나눠 보는 어림셈/), at = y25 * (1 - RT.tax / 100), c25 = RT.cpi[RT.yr.indexOf(2025)];
  is(body(s8).includes(at.toFixed(2) + '%') && body(s8).includes('약 ' + Math.round(72 / at) + '년') && body(s8).includes(c25 + '%') && body(s8).includes('약 ' + Math.round(72 / c25) + '년'), '72 어림셈 — 세후 ' + at.toFixed(2) + '% · ' + Math.round(72 / at) + '년 · ' + Math.round(72 / c25) + '년이 RT 계산과 같다');
  const last = a => a[a.length - 1][1].toFixed(2);
  const s12 = find(/Ⅱ-4 · 2026년 지금/);
  const fedLo = (RT.fed[RT.fed.length - 1][1] - 0.25).toFixed(2); /* 판 X1064 — 범위 아래끝은 윗끝 − 0.25 (3.75 를 못 박지 않음 · 12월 인상 뒤 4.00~4.25) */
  is(body(s12).includes(last(RT.bok) + '%') && body(s12).includes(fedLo + '~' + last(RT.fed) + '%'), '2026 지금 — 한국 ' + last(RT.bok) + ' · 미국 ' + fedLo + '~' + last(RT.fed) + ' 이 RT 마지막 값과 같다');
  is(body(s12).includes((RT.fed[RT.fed.length - 1][1] - RT.bok[RT.bok.length - 1][1]).toFixed(2) + '%p') && body(s12).includes(RT.cpi2611 + '%'), '2026 지금 — 한미 차 · 11월 물가가 RT 와 같다');
  const s14 = find(/data-fig="rtMk"/);
  is(RT.mk.every(m => note(s14).includes(m[1] + '%') || note(s14).includes(String(m[1]).replace('-', '−') + '%')) && RT.mk.every(m => note(s14).includes(m[2] + '%')), '2022 · 2023 — 대본의 지수 등락이 RT 와 같다');
  const s19 = find(/data-fig="rtVf"/), vf = k => RT.vf.find(r => r[0] === k)[1].toFixed(2);
  is(note(s19).includes(vf('국내 주식형') + '%') && note(s19).includes(vf('국내 채권형').replace('-', '−') + '%'), '변액 펀드 1년 — 대본의 주식형 · 채권형이 RT 와 같다');
  const f22 = RT.fed.filter(r => /^2022/.test(r[0])).length, s10 = find(/data-fig="rtFedBok"/);
  is(note(s10).includes(['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'][f22] + ' 번'), '2022 미국 인상 횟수 = RT 의 2022 줄 수 (' + f22 + '번)');
  /* 판 X805 — 연금 · 건보 · 인구 */
  const s24 = find(/data-fig="rtNpOut"/);
  is(RT.npOut.every(r => note(s24).includes(r[1] + '')) && RT.npOut.every(r => src(s24).includes(r[2].replace(' 가정', '').replace('수익률 ', '')) || /수익률 4\.5% · 5\.5%/.test(src(s24))), '기금 소진 — 대본의 해가 RT 와 같고, 출처 줄에 수익률 가정이 있다');
  is(body(s24).includes(RT.npRet25 + '%') && body(s24).includes(RT.npFund2606.toLocaleString() + '조원') && body(s24).includes(RT.npFund2609.toLocaleString() + '조원'), '기금 — 2025 수익률 · 2026.6 · 2026.9 적립금이 RT 와 같다');
  is(secs.filter(x => /data-fig="(rtNpOut|npFund)"/.test(x)).every(x => /가정/.test(src(x))), '기금 소진 해를 적은 장마다 「가정」 을 밝힌다');
  const s26 = find(/Ⅴ-5 · 건강보험 재정/), m = RT.med, sh = Math.round(m.old / m.all * 1000) / 10;
  is(body(s26).includes(RT.hiBal25.toLocaleString() + '억원') && body(s26).includes(RT.hiDef + '년') && RT.hiOut.every(y => body(s26).includes(y + '년')) && /전망/.test(body(s26)), '건보 — 결산 · 적자 전환 · 소진 해가 RT 와 같고 「전망」 이라고 밝힌다');
  const s27 = find(/data-fig="rtMed"/);
  is(note(s27).includes(m.pop + '%') && note(s27).includes(Math.round(sh) + '%') && note(s27).includes(Math.round(m.pOld) + '만원') && note(s27).includes((m.pOld / m.pAll).toFixed(1) + '배'), '노인 진료비 — 대본의 ' + m.pop + '% · ' + Math.round(sh) + '% · ' + Math.round(m.pOld) + '만원 · ' + (m.pOld / m.pAll).toFixed(1) + '배가 RT 계산과 같다');
  const s29 = find(/data-fig="rtPop"/), P2 = RT.pop;
  is([P2.a.w, P2.b.w, P2.a.o, P2.b.o].every(v => note(s29).includes(v + '%')) && note(s29).includes(Math.round(P2.dep[0]) + '명') && note(s29).includes(Math.round(P2.dep[1]) + '명'), '2072 — 대본의 비중 · 부양비가 RT 와 같다');
  const s30 = find(/data-fig="rtBoom"/);
  is(note(s30).includes(RT.boom.g1.n + '만') && note(s30).includes(RT.boom.g2.n + '만') && note(s30).includes(String(-RT.boom.gr[1][1]) + '%p') && body(s30).includes(RT.boom.g2.n + '만'), '베이비부머 — 대본 · 제목의 705 · 954만 · 0.38%p 가 RT 와 같다');
  const s28 = find(/data-fig="rtTfr"/), tf = NP.tfr.concat(RT.tfrAdd);
  is(tf.filter(t => [2015, 2023].includes(t.y)).every(t => note(s28).includes(t.v.toFixed(2) + '명')) && note(s28).includes(RT.tfrQ.v.toFixed(2) + '명'), '출산율 — 대본의 1.24 · 0.72 · 0.90 이 NP · RT 와 같다');
  is(!RT.tfrAdd.some(a => NP.tfr.some(b => b.y === a.y)), '출산율 — 같은 해가 NP 와 RT 두 곳에 없다 (5번)');
}

console.log('[4] 출처');
const DATA = ['rtReal', 'rtYear', 'rtRoll', 'rtBok', 'rtFedBok', 'rtMk', 'rtVf', 'rtNpOut', 'rtMed', 'rtTfr', 'rtPop', 'rtBoom'], CALC = ['rtYear', 'rtRoll'], STRUCT = ['rtSeesaw', 'rtChain', 'rtWhy', 'rtBowls', 'rtPillars'];
const figs = secs.map(fig).filter(Boolean);
is(DATA.concat(STRUCT).every(f => figs.includes(f)), '이 덱의 그림 열일곱이 다 장에 선다');
is(secs.every((s, i) => i <= 1 || i === secs.length - 1 || !/\d/.test(body(s.replace(/<div class="kick">[\s\S]*?<\/div>/, ''))) || /\d/.test(src(s)) || /class="objs3"/.test(s)), '숫자를 적은 장마다 출처 줄');
is(DATA.every(f => { const s = find(new RegExp('data-fig="' + f + '"')); return /출처|설명용 계산/.test(src(s)); }), '숫자 그림 장마다 출처');
is(CALC.every(f => /^설명용 계산/.test(src(find(new RegExp('data-fig="' + f + '"'))))), '계산 그림은 출처 줄이 「설명용 계산」 으로 시작');
is(CALC.every(f => new RegExp("put\\('" + f + "'").test(core) && core.split("put('" + f + "'")[0].split('(function(){').pop().includes('설명용 계산')), '계산 그림 안에도 「설명용 계산」');
is(STRUCT.every(f => /구조 그림/.test(src(find(new RegExp('data-fig="' + f + '"'))))), '구조 그림 장은 「구조 그림」 이라고 밝힌다');

console.log('[5] 지어내지 않는다');
const all = txt(h.replace(/<script[\s\S]*?<\/script>/g, ''));
is(/원금이 보장되지 않/.test(all) && /손실 가능/.test(all), '원금 비보장 · 손실 가능');
is(/심사 결과에 따릅니다/.test(all), '「심사 결과에 따릅니다」');
is(!/비과세/.test(all) || /요건 충족 시/.test(all), '비과세를 말하면 「요건 충족 시」');
is((all.match(/15\.4%/g) || []).length > 0 && secs.every(s => !/15\.4%/.test(txt(s)) || /일반과세/.test(txt(s))), '15.4% 를 적은 장은 「일반과세」 를 같이');
is(!/연\s?12\s?회|12번까지|무료로 \d+/.test(all), '펀드 변경 횟수를 적지 않는다 (공적 출처 못 찾음)');
is(!/(바꿔도|변경해도|바꾸면)[^.。]{0,12}세금(이|은)?\s?(없|안 붙|안 생)/.test(all), '「펀드를 바꿔도 세금 없음」 단정 0');
is((all.match(/원금\s?보장/g) || []).length > 0 && (all.match(/원금\s?보장[^.。,]{0,4}/g) || []).every(x => /안|않|비/.test(x) || /원금\s?비보장/.test(x)), '「원금 보장」 은 「안 됨 · 않 · 비」 와만');
is(/예상/.test(body(find(/Ⅱ-4 · 2026년 지금/)) + note(find(/Ⅱ-4 · 2026년 지금/))) && /정해진 게 아니에요/.test(all), '앞으로의 금리 결정은 「예상 · 정해진 게 아니에요」');
is(!/(무조건|반드시 오|확정 수익|절대 안전|손해 볼 일 없)/.test(all), '단정 말 0');

const tfSecs = secs.filter(x => /data-part="Ⅶ 비과세의 자리"/.test(x));
is(tfSecs.length === 5 && tfSecs.every(x => !/\d+\s?(세|개월|만원|억원|억|년 이상|년 동안)/.test(body(x) + ' ' + note(x))), '비과세 장 다섯 — 한도 · 나이 · 기간 숫자 0 (2번)');
is(tfSecs.every(x => /요건 충족 시/.test(txt(x))), '비과세 장마다 「요건 충족 시」');
is(/끊기지 않/.test(txt(find(/data-fig="rtNpOut"/))) && /지급 책임/.test(txt(find(/data-fig="rtNpOut"/))), '「바닥나도 끊기지 않아요」 는 나라의 지급 책임과 같은 장에서만');
console.log('[6] 한 곳 · 바깥 0');
is(!/<svg/i.test(h), '덱 안 svg 0 — 그림은 core 에');
is(STRUCT.concat(DATA).every(f => (core.match(new RegExp("put\\('" + f + "'", 'g')) || []).length === 1), '그림마다 core 에 한 벌');
is(!/function go\(|function paintR\(/.test(h), '넘기기 엔진을 다시 만들지 않는다');
is(/<script src="finacad-core.js"><\/script>/.test(h) && /<script src="finacad-deck.js"><\/script>/.test(h) && /href="finacad-deck.css"/.test(h), 'core · 엔진 · 옷을 한 곳에서 부른다');
is(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|supabase/i.test(h), '서버 · 저장 0');
is(!/tnum/.test(h), 'tnum 0 (4-1)');
is(/<meta name="robots" content="noindex,nofollow">/.test(h), 'noindex');
is(/<html[^>]*data-skin="blue"/.test(h), '토스 블루로 열린다');
is(/rail:false/.test(h), 'PPT 꼴 (rail:false)');
const win = (h.match(/win:'([^']+)'/) || [])[1] || '';
const others = fs.readdirSync(D).filter(f => /\.html$/.test(f) && f !== require('path').basename(F)).map(f => rd(D + f));
is(win && others.every(o => !o.includes("win:'" + win + "'")), '발표자 창 이름 「' + win + '」 이 다른 덱과 안 겹친다');

console.log('[7] 쉬운 말');
const HARD = ['원천징수', '명목금리', '실질금리', '듀레이션', '유동성', '테이퍼링', '양적완화', '스프레드', '근원물가', '연방기금'];
const plain = secs.map((s, i) => i === 1 ? '' : body(s).replace(/\([^)]*\)/g, '')).join(' ');
const left = HARD.filter(w => plain.includes(w));
is(left.length === 0, '어려운 말은 풀이표 · 괄호 · 출처 안에서만' + (left.length ? ' — 밖에 ' + left.join(' · ') : ''));
const s2 = secs[1] || '';
is((s2.match(/<tr><td>/g) || []).length === 8, '풀이표 여덟 줄');

console.log(bad ? '\n✗ ' + bad + '곳' : '\n✓ 은행 금리에서 비과세까지 37장 — 모두 지킵니다');
process.exit(bad ? 1 : 0);
