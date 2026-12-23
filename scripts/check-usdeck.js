/* 💵 <b>달러에서 ETF까지 — 40분 강의 23장</b>
   판 X1082 · 사장님 말씀 2026-12-19 「그리고 달러 기축통화의 매력 물가상승을 잡는 매력 그리고 미국에 세금이 어떻게 발생하는지
   채권과 금리 그리고 펀드 etf의 종류 와 핫한 etf 내용까지」
   몸: app/재무설계/달러에서_ETF까지_40분.html · 숫자(US 표) · 그림은 finacad-core.js 한 곳 · 옷 · 움직임은 finacad-sig.css · finacad-motion.js 한 곳
   50분 강의(check-rate50)를 늘리지 않고 짝이 되는 덱으로 따로 세웠습니다.

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 23장 · 40분 — 대본 시각이 맞물림 · 표지의 「23장 · 40분」 · 인쇄 쪽수 · 목차 여덟
     [2] 한 줄로 — 표지 뺀 장마다 꼭 하나 · 해요체
     [3] 숫자는 US 표 한 곳 — 장 글 · 대본의 달러 · 환율 · 물가 · 국채 · ETF 숫자가 core 의 US 표와 같다 · 미국 금리는 RT 표와 같다
     [4] 「자세히」 — 장마다 말(진행) · 물어보기나 짚을 곳 · 강사 메모 · 다음 장 · 목표 셋 · 짝 연습 · 확인 다섯 문제(눌러야 보임)
     [5] 출처 — 그림 · 숫자 장마다 출처 줄 · 계산 그림은 「설명용 계산」 · 구조 그림은 「구조 그림」
     [6] 지어내지 않는다 — 세금 장(Ⅲ)과 세금 그림에 숫자 0 · 장마다 「요건 충족 시」 · 세무 전문가 · 「비과세 상품」 0 ·
         원금 비보장 · 음의 복리 · 커버드콜 분배금이 원금에서 · 심사 결과에 따릅니다 · 상품 이름 장에 「권하는 장이 아니에요」 (1 · 2번)
     [7] 한 곳 — 덱 안 svg · style 0 · 시그널 옷 · 움직임 · 머리띠 글 · 발표자 창 이름이 다른 덱과 안 겹친다 · 읽는 법(숫자 0)이 그림마다
   되돌려 볼 때: US_FILE · US_CORE 로 다른 파일을 물립니다 */
const fs = require('fs');
const path = require('path');
const D = 'app/재무설계/';
const F = process.env.US_FILE || D + '달러에서_ETF까지_40분.html';
const CORE = process.env.US_CORE || D + 'finacad-core.js';
const N_SL = 23, MIN = 40;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const h = rd(F), core = rd(CORE);
const txt = x => x.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const secs = h.match(/<section class="s[^"]*"[\s\S]*?<\/section>/g) || [];
const noteH = s => (s.match(/<aside class="note">([\s\S]*?)<\/aside>/) || [])[1] || '';
const note = s => txt(noteH(s));
const body = s => txt(s.replace(/<aside class="note">[\s\S]*?<\/aside>/, '').replace(/<p class="src">[\s\S]*?<\/p>/g, '').replace(/<div class="kick">[\s\S]*?<\/div>/, ''));
const src = s => txt((s.match(/<p class="src">([\s\S]*?)<\/p>/) || [])[1] || '');
const fig = s => (s.match(/data-fig="([^"]+)"/) || [])[1] || '';
const byFig = f => secs.find(s => s.includes('data-fig="' + f + '"')) || '';
const byKick = k => secs.find(s => s.includes('<div class="kick">' + k)) || '';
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
let tkBad = 0;
secs.forEach((s, i) => {
  const t = s.match(/<p class="tk"><b>💡 한 줄로<\/b>([\s\S]*?)<\/p>/g) || [];
  if (i === 0) { if (t.length) tkBad++; return; }
  const line = t.length ? txt(t[0].replace(/<b>💡 한 줄로<\/b>/, '')) : '';
  if (t.length !== 1 || line.length < 8 || line.length > 62 || /니다/.test(line)) { tkBad++; console.log('     ' + (i + 1) + '장: ' + line); }
});
is(tkBad === 0, '표지 뺀 장마다 한 줄로가 꼭 하나 · 8~62자 · 해요체');

console.log('[3] 숫자는 US 표 한 곳');
const usSrc = (core.match(/var US=\{[\s\S]*?\n  \};/) || [''])[0];
let US = null; try { US = usSrc ? new Function(usSrc + ';return US;')() : null; } catch (e) { US = null; }
const rtSrc = (core.match(/var RT=\{[\s\S]*?\n  \};/) || [''])[0];
const npSrc = (core.match(/var NP=\{[\s\S]*?\n  \};/) || [''])[0];
let RT = null; try { const NP = npSrc ? new Function(npSrc + ';return NP;')() : {}; RT = rtSrc ? new Function('var NP=this;' + rtSrc + ';return RT;').call(NP) : null; } catch (e) { RT = null; }
is(!!US, 'core 에 US 표가 한 벌 있다');
is((core.match(/var US=\{/g) || []).length === 1, 'US 표는 한 벌뿐 (두 벌 0)');
if (US) {
  const cards = [...h.matchAll(/data-us="(\w+)">([^<]+)</g)];
  is(cards.length >= 3 && cards.every(m => US[m[1]] != null && m[2].replace(/[^\d.]/g, '') === String(US[m[1]])), '카드의 숫자(data-us)가 US 표와 같다 (' + cards.map(m => m[1] + '=' + m[2]).join(' · ') + ')');
  const s4 = byFig('usShare'), s5 = byFig('usKrw'), s6 = byFig('usKrw26'), s12 = byFig('usUst'), s16 = byFig('usEtfSize'), s17 = byFig('usHot'), s19 = byFig('usPerf'), s20 = byKick('Ⅵ-4');
  is(note(s4).includes(US.bisKrw + '%') && note(s4).includes(US.bis + '%'), '달러 숫자 — 대본의 외환거래 ' + US.bis + '% · 원화 ' + US.bisKrw + '% 가 US 와 같다');
  is(note(s5) && US.krwPeak.slice(0, 3).every(p => note(s5).includes(won(Math.floor(p[1])) + '원')), '위기 때 환율 — 대본의 고점이 US 와 같다');
  const gap = Math.floor((US.krw26Hi - US.krw26Lo) / 10) * 10;
  is(note(s6).includes(won(Math.floor(US.krw26Hi)) + '원') && note(s6).includes(won(Math.floor(US.krw26Lo)) + '원') && note(s6).includes(gap + '원 넘게'), '올해 환율 — 대본의 고점 · 저점 · 「' + gap + '원 넘게」 가 US 와 같다');
  is(secs.filter(s => s.includes(gap + '원 넘게')).length >= 2, '짝 연습의 「' + gap + '원 넘게」 도 같은 값');
  const u = k => (US.ust.find(x => x[2] === k) || [])[1];
  is(note(s12).includes(u('2020년 가장 낮은 날') + '%') && note(s12).includes(u('올해 가장 높은 날') + '%') && note(s12).includes(u('지금') + '%') && note(s12).includes(US.ktb10 + '%'), '국채 — 대본의 0%대 · 최고 · 지금 · 국고채가 US 와 같다');
  const ek = US.etfKr.map(e => Math.floor(e[1]) + '조');
  is(note(s16).includes(ek[0]) && note(s16).includes(ek[2]) && note(s16).includes(ek[3]), 'ETF 시장 — 대본의 ' + [ek[0], ek[2], ek[3]].join(' · ') + ' 가 US 와 같다');
  is(US.hot.every((x, i) => i === 0 || x[1] <= US.hot[i - 1][1]) && /S&P500/.test(US.hot[0][0]) && note(s17).includes('2조 5천억') === (US.hot[0][1] >= 25000 && US.hot[0][1] < 26000), '많이 산 ETF — 순서 · 1위 금액이 US 와 같다');
  const lv = US.hot.map((x, i) => x[2] === 1 ? i + 1 : 0).filter(Boolean), cc = US.hot.map((x, i) => x[2] === 2 ? i + 1 : 0).filter(Boolean);
  is(note(s17).includes(lv.join('위와 ') + '위가 레버리지') && note(s17).includes(cc[0] + '위가 커버드콜'), '많이 산 ETF — 대본의 레버리지 ' + lv.join('·') + '위 · 커버드콜 ' + cc + '위가 US 와 같다');
  is(note(s19).includes(US.perf[0][1] + '%') && note(s19).includes(Math.floor(-US.perf[2][1]) + '%'), '올해 성적 — 대본이 US 와 같다');
  is(body(s20).includes(US.lev1 + '조원대에서 ' + US.lev2 + '조원대'), '금감원 경고 — 레버리지 ' + US.lev1 + '조원대 → ' + US.lev2 + '조원대가 US 와 같다');
  is(US.seo[0][3] === 1 && /3배/.test(byFig('usSeo').match(/<h2>([\s\S]*?)<\/h2>/)[1]), '서학개미 — 제목의 「1위 3배」 가 US 표와 같다');
}
if (RT && RT.fed) {
  const hi = RT.fed[RT.fed.length - 1][1], f = (hi - 0.25).toFixed(2) + '~' + hi.toFixed(2) + '%';
  is(h.includes('data-rt="fed">' + f + '<') && note(byKick('Ⅱ-1')).includes(f), '미국 기준금리 ' + f + ' — 카드 · 대본이 RT 표와 같다');
} else is(false, 'core 에 RT 표가 있다');
const figs = [...new Set(secs.map(fig).filter(Boolean))];
is(figs.length >= 15 && figs.every(f => core.includes("put('" + f + "'")), '그림 ' + figs.length + '개가 모두 core 에 한 벌씩 있다');

console.log('[4] 「자세히」');
const nk = secs.map(s => noteH(s));
is(nk.every(n => /<b class="k">(말|진행)<\/b>/.test(n) && /<b class="k">➡ 다음 장<\/b>|확인 다섯|50분/.test(n)), '장마다 대본에 「말」 또는 「진행」 · 「다음 장」');
is(nk.filter(n => /🙋 물어보기|👉 짚을 곳/.test(n)).length >= 21 && nk.filter(n => /📌 강사 메모/.test(n)).length >= 19, '물어보기 · 짚을 곳 · 강사 메모가 넉넉히');
is(/class="goal3"/.test(secs[1] || '') && (secs[1].match(/class="g"/g) || []).length === 3, '처음에 목표 셋');
const last = secs[N_SL - 1] || '', pair = secs[N_SL - 2] || '';
is((pair.match(/class="ob3"/g) || []).length === 3 && (last.match(/class="q"/g) || []).length === 5 && (last.match(/class="a" data-r="\d"/g) || []).length === 5, '끝에 짝 연습 셋 · 확인 다섯 문제(답은 눌러야 보임)');

console.log('[5] 출처');
const srcLess = secs.slice(2, N_SL - 2).filter(s => (fig(s) || /\d/.test(body(s).replace(/Ⅰ|Ⅱ|Ⅲ|Ⅳ|Ⅴ|Ⅵ/g, ''))) && !src(s));
is(srcLess.length === 0, '그림 · 숫자가 있는 장마다 출처 줄 — 표지 · 목표 · 짝 연습 · 확인 문제 빼고 (빠진 곳 ' + srcLess.length + ')');
is(/<p class="src">출처 · 이 강의의 근거/.test(secs[N_SL - 1] || ''), '확인 문제 장 — 강의 전체의 근거 줄');
is(/설명용 계산/.test(src(byFig('usDur'))), '채권 값 계산 — 「설명용 계산」');
is(['usWhy', 'usTax', 'usTaxWhere', 'usEtfFund', 'usEtfMap', 'usTips'].every(f => /구조 그림/.test(src(byFig(f)))), '구조 그림 여섯 — 「구조 그림」');
is(/아무도 장담할 수 없어요/.test(src(byFig('usKrw26'))) && /지난 성적이 앞날을 말해 주지 않아요/.test(src(byFig('usPerf'))), '앞날을 말하지 않는다 — 환율 · 성적');

console.log('[6] 지어내지 않는다');
const tax = secs.filter(s => /data-part="Ⅲ 미국 세금"/.test(s));
is(tax.length === 3, '세금 장 셋');
const taxDig = tax.filter(s => /\d/.test(body(s)) || /\d/.test(note(s).replace(/\[\d+:\d\d · \d+분\]/, '')));
is(taxDig.length === 0, '세금 장 글 · 대본에 숫자 0 (세율 · 한도 · 나이 · 기간 · CLAUDE.md 2번)' + (taxDig.length ? ' — ' + taxDig.map(s => (body(s) + note(s)).match(/[^ ]*\d[^ ]*/)[0]).join(' · ') : ''));
const blk = id => { const i = core.indexOf("put('" + id + "'"); if (i < 0) return ''; const j = core.lastIndexOf('(function(){', i); return core.slice(j, i); };
const lit = b => (b.match(/'[^']*'/g) || []).filter(x => !/^'(#|url|<|\/|middle|end|data-r|backwards)/.test(x) && !/^'[ <>"=\/]*'$/.test(x));
is(['usTax', 'usTaxWhere'].every(id => blk(id) && lit(blk(id)).every(x => !/\d/.test(x))), '세금 그림 둘의 글에 숫자 0');
is(tax.every(s => /요건 충족 시/.test(body(s)) && /세무 전문가/.test(body(s) + note(s))), '세금 장마다 「요건 충족 시」 · 세무 전문가');
is(!/비과세 상품입니다|비과세 상품이에요/.test(h), '「비과세 상품이에요」 결론 0');
is((h.match(/원금이 보장되지 않/g) || []).length >= 3 && /음의 복리/.test(h) && /원금에서<\/b> 나갈 수도|원금에서 나갈 수도/.test(h) && /심사 결과에 따릅니다/.test(h), '원금 비보장 · 음의 복리 · 커버드콜 분배금 · 심사 결과에 따릅니다');
is([byFig('usHot'), byFig('usSeo')].every(s => /권하는 장이 아니에요/.test(src(s))), '상품 이름이 나오는 장 — 「권하는 장이 아니에요」');
is(/통화 기준|어느 기준인지/.test(src(byFig('usPerf'))), '올해 성적 — 기사에 통화 기준이 없다고 밝힌다');

console.log('[7] 한 곳');
is(!/<svg/i.test(h) && !/<style/i.test(h), '덱 안 svg · style 0 (그림은 core · 옷은 finacad-sig.css)');
is(/class="sig"/.test(h) && /href="finacad-sig\.css"/.test(h) && /src="finacad-motion\.js"/.test(h) && /src="finacad-deck\.js"/.test(h), '시그널 옷 · 움직임 · 넘기기를 같이 쓰는 한 벌로 물린다');
is(/--sg-band:'APEX 리포트  ·  달러/.test(h) && /content:var\(--sg-band/.test(rd(D + 'finacad-sig.css')), '머리띠 글은 덱이 정하고 옷은 그 값을 읽는다');
is(!/new MutationObserver/.test(h) && !/html\.sig\[data-skin\]\{/.test(h), '움직임 · 색을 덱에 다시 만들지 않는다');
is(/name="robots" content="noindex/.test(h) && !/tnum/.test(h), 'noindex · tnum 0');
const me = (h.match(/win:'([^']+)'/) || [])[1], ch = (h.match(/chan:'([^']+)'/) || [])[1];
const others = fs.readdirSync(D).filter(f => /\.html$/.test(f) && path.join(D, f) !== path.normalize(F)).map(f => rd(D + f));
is(me && ch && !others.some(o => o.includes("win:'" + me + "'") || o.includes("chan:'" + ch + "'")), '발표자 창 이름(' + me + ' · ' + ch + ')이 다른 덱과 안 겹친다');
const hows = secs.filter(fig).map(s => (s.match(/<div class="vis" data-fig="[^"]+"><\/div>\s*<p class="how"><b class="hl">읽는 법<\/b>([\s\S]*?)<\/p>/) || [])[1]);
is(hows.length === figs.length && hows.every(x => x && txt(x).length > 20 && !/\d/.test(txt(x))), '그림마다 바로 아래 「읽는 법」 · 숫자 0 (' + hows.filter(Boolean).length + '/' + figs.length + ')');

console.log(bad ? '\n✗ ' + bad + '가지 어긋남' : '\n✓ 달러에서 ETF까지 40분 — 모두 맞습니다');
process.exit(bad ? 1 : 0);
