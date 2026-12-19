/* 🇰🇷🇺🇸 <b>한국과 미국 — 경제와 노후 30분 강의 18장</b>
   판 X1073 · 사장님 말씀 2026-12-19 「우리나라 경제에 대한 이해와 미국에 대한 비교와 이해 노후의 차이가 왜 다른지까지도」
   몸: app/재무설계/한국과_미국_경제와노후_30분.html · 숫자(KU 표) · 그림은 finacad-core.js 한 곳 · 옷 · 움직임은 finacad-sig.css · finacad-motion.js 한 곳
   「달러에서 ETF까지」(check-usdeck) · 「금리에서 비과세까지 50분」(check-rate50) 과 짝이 되는 덱입니다.

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 18장 · 30분 — 대본 시각이 맞물림 · 표지의 「18장 · 30분」 · 인쇄 쪽수 · 목차 여섯
     [2] 한 줄로 — 표지 뺀 장마다 꼭 하나 · 해요체
     [3] 숫자는 KU 표 한 곳 — 장 글 · 대본 · 짝 연습의 경제 · 인구 · 재산 · 연금 · 빈곤 숫자가 core 의 KU 표와 같다 · 금리 · 출산율은 RT 표와 같다 ·
         옛 「노인 열 명」 그림도 KU 를 읽는다(두 벌 0)
     [4] 「자세히」 — 장마다 말(진행) · 물어보기나 짚을 곳 · 강사 메모 · 다음 장 · 목표 셋 · 짝 연습 · 확인 다섯 문제(눌러야 보임)
     [5] 출처 — 그림 · 숫자 장마다 출처 줄 · 계산 그림은 「설명용 계산」 · 구조 그림은 「구조 그림」
     [6] 지어내지 않는다 — 모르는 칸(한국의 「개인 연금까지」 소득대체율)은 0 으로 그리지 않는다 · 세금 말이 나오면 「요건 충족 시」 ·
         「비과세 상품」 0 · 원금 비보장 · 심사 결과에 따릅니다 · 전망은 「전망」 · 계산한 비율은 「계산」 (1 · 2번)
     [7] 한 곳 — 덱 안 svg · style 0 · 시그널 옷 · 움직임 · 머리띠 글 · 발표자 창 이름이 다른 덱과 안 겹친다 · 읽는 법(숫자 0)이 그림마다
   되돌려 볼 때: KU_FILE · KU_CORE 로 다른 파일을 물립니다 */
const fs = require('fs');
const path = require('path');
const D = 'app/재무설계/';
const F = process.env.KU_FILE || D + '한국과_미국_경제와노후_30분.html';
const CORE = process.env.KU_CORE || D + 'finacad-core.js';
const N_SL = 18, MIN = 30;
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
is(P.length === 6 && used.every(u => P.includes(u)) && P.every(p => used.includes(p)), '목차 이름 여섯 — 장마다 그 안 · 빈 갈래 0');

console.log('[2] 💡 한 줄로');
let tkBad = 0;
secs.forEach((s, i) => {
  const t = s.match(/<p class="tk"><b>💡 한 줄로<\/b>([\s\S]*?)<\/p>/g) || [];
  if (i === 0) { if (t.length) tkBad++; return; }
  const line = t.length ? txt(t[0].replace(/<b>💡 한 줄로<\/b>/, '')) : '';
  if (t.length !== 1 || line.length < 8 || line.length > 62 || /니다/.test(line)) { tkBad++; console.log('     ' + (i + 1) + '장: ' + line); }
});
is(tkBad === 0, '표지 뺀 장마다 한 줄로가 꼭 하나 · 8~62자 · 해요체');

console.log('[3] 숫자는 KU 표 한 곳');
const kuSrc = (core.match(/var KU=\{[\s\S]*?\n  \};/) || [''])[0];
let KU = null; try { KU = kuSrc ? new Function(kuSrc + ';return KU;')() : null; } catch (e) { KU = null; }
const rtSrc = (core.match(/var RT=\{[\s\S]*?\n  \};/) || [''])[0];
const npSrc = (core.match(/var NP=\{[\s\S]*?\n  \};/) || [''])[0];
let RT = null; try { const NP = npSrc ? new Function(npSrc + ';return NP;')() : {}; RT = rtSrc ? new Function('var NP=this;' + rtSrc + ';return RT;').call(NP) : null; } catch (e) { RT = null; }
is(!!KU && (core.match(/var KU=\{/g) || []).length === 1, 'core 에 KU 표가 한 벌 있다');
const has = (s, arr) => arr.every(v => s.includes(v));
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);
if (KU && RT) {
  const N = f => note(byFig(f));
  const cards = [...h.matchAll(/data-ku="(\w+)">([^<]+)</g)];
  is(cards.length >= 2 && cards.every(m => KU[m[1]] != null && m[2].replace(/[^\d.]/g, '') === String(KU[m[1]])), '카드의 숫자(data-ku)가 KU 표와 같다 (' + cards.map(m => m[1] + '=' + m[2]).join(' · ') + ')');
  const bok = RT.bok[RT.bok.length - 1][1].toFixed(2) + '%', hi = RT.fed[RT.fed.length - 1][1], fed = (hi - 0.25).toFixed(2) + '~' + hi.toFixed(2) + '%';
  is(h.includes('data-rt="bok">' + bok + '<') && h.includes('data-rt="fed">' + fed + '<'), '기준금리 카드 — 한국 ' + bok + ' · 미국 ' + fed + ' 가 RT 표와 같다');
  const x = Math.round(KU.gdp.us / KU.gdp.kr), xs = { 15: '열다섯', 16: '열여섯', 17: '열일곱' }[x], pr = KU.pc.us / KU.pc.kr;
  is(has(N('kuSize'), [f2(KU.gdp.kr / 1000) + '조 달러', f2(KU.gdp.us / 1000) + '조 달러']) && !!xs && byFig('kuSize').includes(xs + ' 배') && pr > 2 && pr < 3 && /두 배 넘게/.test(byFig('kuSize')), '크기 — 대본 · 제목(' + xs + ' 배 · 두 배 넘게)이 KU 와 같다');
  is(has(N('kuStruct'), [Math.round(KU.exp.kr) + '%', Math.round(KU.exp.us) + '%', Math.round(KU.con.us) + '%', Math.round(KU.con.kr) + '%']), '모양 — 대본의 수출 · 소비 비율이 KU 와 같다');
  is(has(N('kuGrowth'), KU.gr.slice(0, 2).map(g => f1(g[1]) + '%').concat(KU.gr.slice(0, 2).map(g => f1(g[2]) + '%'), [f1(KU.gr[2][1]) + '%', KU.grBok26 + '%'])), '성장률 — 대본의 실적 · 전망이 KU 와 같다');
  const tfrKr = (RT.tfrAdd.find(t => t.y === 2025) || {}).v;
  is(has(N('kuPop'), [f2(tfrKr) + '명', f2(KU.tfrUs) + '명', f1(KU.old.kr) + '%', f1(KU.old.us) + '%', f1(KU.life.kr) + '세', f1(KU.life.us) + '세', KU.super]), '사람 — 대본의 출산율(RT) · 65세 이상 · 기대수명이 KU 와 같다');
  is(has(N('kuAsset'), [f1(KU.real.kr) + '%', f1(KU.real.us) + '%', Math.round(100 - KU.real.us) + '%']), '집과 금융 — 대본이 KU 와 같다');
  is(has(N('kuFin'), [f1(KU.fin.kr[0]) + '%', f1(KU.fin.kr[2]) + '%', f1(KU.fin.us[0]) + '%', f1(KU.fin.us[2]) + '%']), '금융자산 안 — 대본이 KU 와 같다');
  const won400 = Math.floor(400 * KU.rr.kr / 100 / 10) * 10;
  is(has(N('kuRr'), [f1(KU.rr.kr) + '%', f1(KU.rr.us) + '%', f1(KU.rr.oecd) + '%', f1(KU.rr.usAll) + '%', won400 + '만원대', '월 ' + Math.round(KU.npAvg / 10000) + '만원']), '나라 연금 — 대본의 소득대체율 · 「' + won400 + '만원대」 · 국민연금 평균이 KU 와 같다');
  is(has(N('kuPa'), [f1(KU.pa.kr) + '%', f1(KU.pa.us) + '%']) && KU.pa.us > 140 && KU.pa.us < 160 && KU.pa.kr > 30 && KU.pa.kr < 36 && /3분의 1/.test(byFig('kuPa')) && /1\.5배/.test(byFig('kuPa')), '모아 둔 연금 — 대본 · 「3분의 1 · 1.5배」 가 KU 와 같다');
  is(has(N('kuRp'), [KU.rp.amt + '조원', KU.rp.r10safe + '%', KU.rp.r10inv + '%', KU.rp.r10 + '%']), '퇴직연금 수익률 — 대본이 KU 와 같다');
  is(has(N('kuAnn'), [KU.rp.annAcc + '%', KU.rp.annAmt + '%']) && KU.rp.annAcc < 20 && (h.match(/열에 둘도 안/g) || []).length >= 3, '받는 방법 — 대본 · 「열에 둘도 안」 이 KU 와 같다');
  const ten = Math.round(KU.pov.kr / 10), tn = { 3: '세', 4: '네', 5: '다섯' }[ten];
  is(has(N('kuPov'), [f1(KU.pov.kr) + '%', f1(KU.pov.us) + '%', f1(KU.pov.oecd) + '%', f1(KU.pov.kr75) + '%', f1(KU.pov.us75) + '%']) && (h.match(new RegExp('열 명 중 ' + tn + ' 명', 'g')) || []).length >= 2, '노인 빈곤 — 대본 · 「열 명 중 ' + tn + ' 명」 이 KU 와 같다');
  const old = core.slice(core.indexOf('/* 노인 열 명'), core.indexOf('/* 노인 열 명') + 400);
  is(/v:KU\.pov\.kr,/.test(old) && /v:KU\.pov\.oecd,/.test(old) && /v:KU\.pov\.kr75,/.test(old) && !/v:\d/.test(old), '옛 「노인 열 명」 그림도 KU 를 읽는다 (빈곤율 두 벌 0)');
} else is(false, 'core 에 KU · RT 표가 있다');
const figs = [...new Set(secs.map(fig).filter(Boolean))];
is(figs.length >= 12 && figs.every(f => core.includes("put('" + f + "'") || core.includes("kuPair('" + f + "'")), '그림 ' + figs.length + '개가 모두 core 에 한 벌씩 있다');

console.log('[4] 「자세히」');
const nk = secs.map(s => noteH(s));
is(nk.every(n => /<b class="k">(말|진행)<\/b>/.test(n) && /<b class="k">➡ 다음 장<\/b>|확인 다섯|50분|하루 과정/.test(n)), '장마다 대본에 「말」 또는 「진행」 · 「다음 장」');
is(nk.filter(n => /🙋 물어보기|👉 짚을 곳/.test(n)).length >= 17 && nk.filter(n => /📌 강사 메모/.test(n)).length >= 17, '물어보기 · 짚을 곳 · 강사 메모가 넉넉히');
is(/class="goal3"/.test(secs[1] || '') && (secs[1].match(/class="g"/g) || []).length === 3, '처음에 목표 셋');
const last = secs[N_SL - 1] || '', pair = secs[N_SL - 2] || '';
is((pair.match(/class="ob3"/g) || []).length === 3 && (last.match(/class="q"/g) || []).length === 5 && (last.match(/class="a" data-r="\d"/g) || []).length === 5, '끝에 짝 연습 셋 · 확인 다섯 문제(답은 눌러야 보임)');

console.log('[5] 출처');
const srcLess = secs.slice(2, N_SL - 2).filter(s => (fig(s) || /\d/.test(body(s).replace(/Ⅰ|Ⅱ|Ⅲ|Ⅳ|Ⅴ|Ⅵ/g, ''))) && !src(s));
is(srcLess.length === 0, '그림 · 숫자가 있는 장마다 출처 줄 — 표지 · 목표 · 짝 연습 · 확인 문제 빼고 (빠진 곳 ' + srcLess.length + ')');
is(/<p class="src">출처 · 이 강의의 근거/.test(secs[N_SL - 1] || ''), '확인 문제 장 — 강의 전체의 근거 줄');
is(/구조 그림/.test(src(byFig('kuWhy'))) && /계산/.test(src(byFig('kuStruct'))) && /계산/.test(src(byFig('kuPop'))), '구조 그림은 「구조 그림」 · 나눠 구한 비율은 「계산」');
is(/전망/.test(src(byFig('kuGrowth'))) && /전망/.test(note(byFig('kuGrowth'))) && /지난 수익률이 앞날을 말해 주지 않아요/.test(src(byFig('kuRp'))) && /아무도 장담할 수 없어요/.test(src(secs[N_SL - 1] || '')), '앞날을 말하지 않는다 — 성장률은 전망 · 수익률은 지난 것');

console.log('[6] 지어내지 않는다');
if (KU) is(KU.rr.krAll == null && /숫자가 없어 그리지 않았어요/.test(core) && /0이 아니라 「자료 없음」/.test(note(byFig('kuRr'))), '한국의 「개인 연금까지」 는 OECD 표에 없어 막대를 세우지 않는다 — 0 이 아니라 자료 없음 (1번)');
const taxS = secs.filter(s => /세금/.test(body(s) + note(s)));
is(taxS.length >= 2 && taxS.every(s => /요건 충족 시/.test(body(s) + note(s))), '세금 말이 나오는 장마다 「요건 충족 시」 (' + taxS.length + '장)');
is(taxS.every(s => !/세율 ?\d|\d+ ?% ?(세금|과세|공제)|한도 ?\d/.test(body(s) + note(s))), '세금 말 옆에 세율 · 한도 숫자 0 (2번)');
is(!/비과세 상품입니다|비과세 상품이에요/.test(h), '「비과세 상품이에요」 결론 0');
is((h.match(/원금이 보장되지 않/g) || []).length >= 3 && /심사 결과에 따릅니다/.test(h), '원금 비보장 · 심사 결과에 따릅니다');
is(/2025년 값은 아직 안 나왔어요/.test(note(byFig('kuPop'))), '미국 출산율은 2024년 값이라고 밝힌다 (2025년 값은 아직 없음)');

console.log('[7] 한 곳');
is(!/<svg/i.test(h) && !/<style/i.test(h), '덱 안 svg · style 0 (그림은 core · 옷은 finacad-sig.css)');
is(/class="sig"/.test(h) && /href="finacad-sig\.css"/.test(h) && /src="finacad-motion\.js"/.test(h) && /src="finacad-deck\.js"/.test(h), '시그널 옷 · 움직임 · 넘기기를 같이 쓰는 한 벌로 물린다');
is(/--sg-band:'APEX 리포트  ·  한국과 미국/.test(h) && /content:var\(--sg-band/.test(rd(D + 'finacad-sig.css')), '머리띠 글은 덱이 정하고 옷은 그 값을 읽는다');
is(!/new MutationObserver/.test(h) && !/html\.sig\[data-skin\]\{/.test(h), '움직임 · 색을 덱에 다시 만들지 않는다');
is(/name="robots" content="noindex/.test(h) && !/tnum/.test(h), 'noindex · tnum 0');
const me = (h.match(/win:'([^']+)'/) || [])[1], ch = (h.match(/chan:'([^']+)'/) || [])[1];
const others = fs.readdirSync(D).filter(f => /\.html$/.test(f) && path.join(D, f) !== path.normalize(F)).map(f => rd(D + f));
is(me && ch && !others.some(o => o.includes("win:'" + me + "'") || o.includes("chan:'" + ch + "'")), '발표자 창 이름(' + me + ' · ' + ch + ')이 다른 덱과 안 겹친다');
const hows = secs.filter(fig).map(s => (s.match(/<div class="vis" data-fig="[^"]+"><\/div>\s*<p class="how"><b class="hl">읽는 법<\/b>([\s\S]*?)<\/p>/) || [])[1]);
is(hows.length === figs.length && hows.every(x => x && txt(x).length > 20 && !/\d/.test(txt(x))), '그림마다 바로 아래 「읽는 법」 · 숫자 0 (' + hows.filter(Boolean).length + '/' + figs.length + ')');

console.log(bad ? '\n✗ ' + bad + '가지 어긋남' : '\n✓ 한국과 미국 — 경제와 노후 30분 — 모두 맞습니다');
process.exit(bad ? 1 : 0);
