/* 🏦 <b>은행 금리의 무서움에서 변액의 자리까지 — 금리 · 세계 경제 · 변액 22장</b>
   판 X777 · 사장님 말씀 2026-12-07 「은행 금리의 무서움을 먼저 풀어주고 세계 경제시장에 이해와 금리 상승과 인하
          그 속에서 변액의 위치등까지 풀어줘」 — 토스 블루 · 장마다 「💡 한 줄로」 (판 X775 의 꼴 그대로)
   몸: app/재무설계/금리_세계경제_변액_22장.html · 그림 · 숫자(RT 표)는 finacad-core.js 한 곳 · 넘기기는 finacad-deck.js 한 곳

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 22장 · 50분 — 장마다 대본 · [시:분 · N분] 이 맞물림 · 합 45~55분 · 목차 이름이 DECK.parts 안 · 빈 갈래 0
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
const F = process.env.RD_FILE || D + '금리_세계경제_변액_22장.html';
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

console.log('[1] 22장 · 50분');
is(secs.length === 22, '장이 꼭 22 (지금 ' + secs.length + ')');
const plan = secs.map(s => { const m = s.match(/<aside class="note"><b>\[(\d+):(\d\d) · (\d+)분\]<\/b>/); return m ? { at: +m[1] * 60 + +m[2], n: +m[3] } : null; });
is(plan.length > 0 && plan.every(Boolean) && plan.every((p, i) => i === 0 || p.at === plan[i - 1].at + plan[i - 1].n), '장마다 대본 · 시각이 앞 장 + 분과 맞물린다');
const tot = plan.reduce((a, p) => a + (p ? p.n : 0), 0);
is(tot >= 45 && tot <= 55, '합 ' + tot + '분 — 50분 안팎');
const parts = ((h.match(/parts:\[([^\]]+)\]/) || [])[1] || '').match(/'[^']+'/g) || [];
const P = parts.map(x => x.slice(1, -1));
const used = secs.map(s => (s.match(/data-part="([^"]+)"/) || [])[1]);
is(P.length === 6 && used.every(u => P.includes(u)) && P.every(p => used.includes(p)), '목차 이름 여섯 — 장마다 그 안 · 빈 갈래 0');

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
is(tks.length === 21 && tks.every(Boolean), '표지 뺀 21장에 한 줄로가 하나씩');
is(new Set(tks).size === tks.length, '같은 한 줄이 두 번 나오지 않는다');

console.log('[3] 숫자는 RT 한 곳');
const rtSrc = (core.match(/var RT=\{[\s\S]*?\n  \};/) || [''])[0];
let RT = null; try { RT = rtSrc ? new Function(rtSrc + ';return RT;')() : null; } catch (e) { RT = null; }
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
  is(body(s12).includes(last(RT.bok) + '%') && body(s12).includes('3.75~' + last(RT.fed) + '%'), '2026 지금 — 한국 ' + last(RT.bok) + ' · 미국 윗끝 ' + last(RT.fed) + ' 이 RT 마지막 값과 같다');
  is(body(s12).includes((RT.fed[RT.fed.length - 1][1] - RT.bok[RT.bok.length - 1][1]).toFixed(2) + '%p') && body(s12).includes(RT.cpi2611 + '%'), '2026 지금 — 한미 차 · 11월 물가가 RT 와 같다');
  const s14 = find(/data-fig="rtMk"/);
  is(RT.mk.every(m => note(s14).includes(m[1] + '%') || note(s14).includes(String(m[1]).replace('-', '−') + '%')) && RT.mk.every(m => note(s14).includes(m[2] + '%')), '2022 · 2023 — 대본의 지수 등락이 RT 와 같다');
  const s19 = find(/data-fig="rtVf"/), vf = k => RT.vf.find(r => r[0] === k)[1].toFixed(2);
  is(note(s19).includes(vf('국내 주식형') + '%') && note(s19).includes(vf('국내 채권형').replace('-', '−') + '%'), '변액 펀드 1년 — 대본의 주식형 · 채권형이 RT 와 같다');
  const f22 = RT.fed.filter(r => /^2022/.test(r[0])).length, s10 = find(/data-fig="rtFedBok"/);
  is(note(s10).includes(['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟'][f22] + ' 번'), '2022 미국 인상 횟수 = RT 의 2022 줄 수 (' + f22 + '번)');
}

console.log('[4] 출처');
const DATA = ['rtReal', 'rtYear', 'rtRoll', 'rtBok', 'rtFedBok', 'rtMk', 'rtVf'], CALC = ['rtYear', 'rtRoll'], STRUCT = ['rtSeesaw', 'rtChain', 'rtWhy', 'rtBowls'];
const figs = secs.map(fig).filter(Boolean);
is(DATA.concat(STRUCT).every(f => figs.includes(f)), '그림 열하나가 다 장에 선다');
is(secs.every((s, i) => i <= 1 || i === 21 || !/\d/.test(body(s.replace(/<div class="kick">[\s\S]*?<\/div>/, ''))) || /\d/.test(src(s)) || /class="objs3"/.test(s)), '숫자를 적은 장마다 출처 줄');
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
is(/예상/.test(body(find(/Ⅱ-4 · 2026년 지금/)) + note(find(/Ⅱ-4 · 2026년 지금/))) && /정해진 게 아니에요/.test(all), '12월 미국 결정은 「예상 · 정해진 게 아니에요」');
is(!/(무조건|반드시 오|확정 수익|절대 안전|손해 볼 일 없)/.test(all), '단정 말 0');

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

console.log(bad ? '\n✗ ' + bad + '곳' : '\n✓ 금리 · 세계 경제 · 변액 22장 — 모두 지킵니다');
process.exit(bad ? 1 : 0);
