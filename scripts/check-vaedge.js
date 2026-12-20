/* ⭐ <b>변액의 우위 — 깊이 공부와 비과세 포트폴리오 41장 · 85분</b>
   판 X1084 · 사장님 말씀 2026-12-19 「지금까지 말한걸 합쳐서 변액의 우위와, 압도적인 공부를 할수 있도록 그리고 비과세 포트폴리오 예시 까지 해봐」
   판 X1085 · 사장님 말씀 2026-12-20 「변액 자체에 대한 이해가 1강으로 넣어주면 좋을거 같아! 배운것모으기랑 함꼐」
     → 1강 = 변액 이해(무엇 · 금리형과 차이 · 세 가족 · 한 계약의 일생 · 맞는 돈) + 배운 것 모으기 · 목차는 1~4강
   몸: app/재무설계/변액의_우위_85분.html · 숫자(RT · US · KU · PX 표) · 포트폴리오 비율(PF 표 — 예시) · 그림은 finacad-core.js 한 곳
   앞의 「금리에서 비과세까지 50분」(check-rate50) · 「달러에서 ETF까지」(check-usdeck) · 「한국과 미국」(check-krus) 을 한 줄로 모은 덱입니다.

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 41장 · 85분 — 대본 시각이 맞물림 · 표지의 「41장 · 85분」 · 인쇄 쪽수 · 목차 여섯
     [2] 한 줄로 — 표지 뺀 장마다 꼭 하나 · 해요체
     [3] 숫자는 표 한 곳 — 대본의 KU · US 숫자가 core 표와 같다 · PX 숫자는 data-px 로만 읽는다(덱에 손으로 적지 않음) ·
         포트폴리오 대본의 비율 · 금액이 PF 표와 같다 · 「배운 것 모으기」 그림의 나라 연금 비율도 KU 를 읽는다
     [4] 「깊이」 — 장마다 말(진행) · 다음 장 · 「📚 깊이」 가 넉넉히 · 목표 셋 · 공부 노트 열 말 · 짝 연습 셋 · 깊이 Q&A 여섯 · 확인 다섯 문제(눌러야 보임)
     [5] 출처 — 표지 · 목표 · 짝 연습 빼고 장마다 출처 줄 · 구조 그림은 「구조 그림」 · 포트폴리오는 「예시 · 권유 아님 · 수익률은 적지 않았어요」
     [6] 지어내지 않는다 — PF 표에 수익률 0 · 「비과세」 가 나오는 장마다 「요건 충족 시」 · 세금 말과 같은 문장에 세율 · 한도 · 나이 · 기간 숫자 0 ·
         「비과세 상품이에요」 결론 0 · 원금 비보장 · 심사 결과에 따릅니다 · 변액이 지는 줄(비용 · 원금)을 그림에 남긴다 (1 · 2번)
     [7] 한 곳 — 덱 안 svg · style 0 · 시그널 옷 · 움직임 · 머리띠 글 · 발표자 창 이름이 다른 덱과 안 겹친다 · 그림마다 읽는 법(숫자 0)
   되돌려 볼 때: VA_FILE · VA_CORE 로 다른 파일을 물립니다 */
const fs = require('fs');
const path = require('path');
const D = 'app/재무설계/';
const F = process.env.VA_FILE || D + '변액의_우위_85분.html';
const CORE = process.env.VA_CORE || D + 'finacad-core.js';
const N_SL = 41, MIN = 85;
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
const load = (name, pre) => { const m = core.match(new RegExp('var ' + name + '=\\{[\\s\\S]*?\\n  \\};')); try { return m ? new Function((pre || '') + m[0] + ';return ' + name + ';')() : null; } catch (e) { return null; } };
is(h.length > 0 && core.length > 0, '덱 · core 가 있다 (' + F + ')');

console.log('[1] ' + N_SL + '장 · ' + MIN + '분');
is(secs.length === N_SL, '장이 꼭 ' + N_SL + ' (지금 ' + secs.length + ')');
const plan = secs.map(s => { const m = s.match(/<aside class="note"><b>\[(\d+):(\d\d) · (\d+)분\]<\/b>/); return m ? { at: +m[1] * 60 + +m[2], n: +m[3] } : null; });
is(plan.length > 0 && plan.every(Boolean) && plan[0].at === 0 && plan.every((p, i) => i === 0 || p.at === plan[i - 1].at + plan[i - 1].n), '장마다 대본 · 0:00 부터 시각이 앞 장 + 분과 맞물린다');
const tot = plan.reduce((a, p) => a + (p ? p.n : 0), 0);
is(tot === MIN, '합 ' + tot + '분 — 꼭 ' + MIN + '분');
is(new RegExp(N_SL + '장 · ' + tot + '분').test(secs[0] || '') && new RegExp('<title>[^<]*' + tot + '분').test(h), '표지 · 제목의 「' + N_SL + '장 · N분」 이 대본 합과 같다');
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
  if (t.length !== 1 || line.length < 8 || line.length > 66 || /니다/.test(line)) { tkBad++; console.log('     ' + (i + 1) + '장: ' + line); }
});
is(tkBad === 0, '표지 뺀 장마다 한 줄로가 꼭 하나 · 8~66자 · 해요체');

console.log('[3] 숫자는 표 한 곳');
const KU = load('KU'), US = load('US'), PF = load('PF', 'var C=new Proxy({},{get:function(t,k){return String(k);}});');
is(!!KU && !!US && !!PF && (core.match(/var PF=\{/g) || []).length === 1, 'core 에 KU · US · PF 표가 있다 · PF 는 한 벌');
const has = (s, arr) => arr.every(v => s.includes(v));
const f1 = v => v.toFixed(1);
if (KU && US && PF) {
  const N = f => note(byFig(f));
  is(has(N('kuFin'), [f1(KU.fin.kr[0]) + '%', f1(KU.fin.kr[2]) + '%', f1(KU.fin.us[0]) + '%', f1(KU.fin.us[2]) + '%']), '금융자산 안 — 대본이 KU 와 같다');
  const won400 = Math.floor(400 * KU.rr.kr / 100 / 10) * 10;
  is(has(N('kuRr'), [f1(KU.rr.kr) + '%', f1(KU.rr.us) + '%', f1(KU.rr.oecd) + '%', f1(KU.rr.usAll) + '%', won400 + '만원대']) && /0이 아니라 자료 없음/.test(N('kuRr')), '나라 연금 — 대본 · 「' + won400 + '만원대」 가 KU 와 같다 · 한국의 빈칸은 「자료 없음」');
  is(has(N('kuAnn'), [KU.rp.annAcc + '%', KU.rp.annAmt + '%']) && KU.rp.annAcc < 20 && /열에 둘도 안/.test(byFig('kuAnn')), '받는 방법 — 대본 · 「열에 둘도 안」 이 KU 와 같다');
  const pk = US.krwPeak.slice(0, 3).map(p => Math.floor(p[1]).toLocaleString('en-US') + '원');
  is(has(N('usKrw'), pk), '달러 — 대본의 위기 고점(' + pk.join(' · ') + ')이 US 표와 같다');
  const gap = KU.life.kr - KU.life.us;
  is(gap > 4.5 && gap < 5 && /다섯 해 가까이/.test(N('scSplit')), '평생 — 「다섯 해 가까이」 가 KU 의 기대수명 차이(' + f1(gap) + '년)와 같다');
  const vn = core.slice(core.indexOf("/* 지금까지 배운 다섯 가지"), core.indexOf("put('vaNeed'"));
  is(/KU\.rr\.kr\.toFixed\(1\)/.test(vn) && !/33\.4/.test(vn), '「배운 것 모으기」 그림의 나라 연금 비율은 KU 를 읽는다 (손으로 적은 33.4 0)');
  is(/data-px="r102"/.test(h) && /data-px="gapPt"/.test(h) && /data-px="l20"/.test(h) && !/102\.1|9\.9%|8\.7%|144\.6/.test(h.replace(/<aside class="note">[\s\S]*?<\/aside>/g, m => m)), '변액 성적표 숫자(PX)는 data-px 로만 읽는다 — 덱에 손으로 적지 않음');
  const sp = N('scSplit'), ss = src(byFig('scSplit'));
  is(has(sp, ['684,006원', '351,773원']) && has(ss, ['684,006원', '351,773원']), '18년 · 35년 — 대본과 출처의 월 금액이 같다');
  const cases = [['pfA', PF.a], ['pfB', PF.b], ['pfC', PF.c]];
  cases.forEach(([id, p]) => {
    const n = N(id), money = p.unit !== '%';
    const seg = (money ? (n.split('모아요.')[1] || '') : (n.split('100으로 놓으면')[1] || '')).split(/이에요|예요/)[0];
    const nums = (seg.match(/\d+(?=만원|,|$| ?이)/g) || []).map(Number);
    const want = p.split.map(x => x[1]);
    const tot2 = want.reduce((a, b) => a + b, 0);
    const fundOk = p.fund.every(f => n.includes(f[0] + ' ' + f[1] + '%')) && p.fund.reduce((a, f) => a + f[1], 0) === 100;
    is(JSON.stringify(nums) === JSON.stringify(want) && (money ? n.includes(tot2 + '만원') : tot2 === 100) && fundOk,
      '포트폴리오 ' + id + ' — 대본의 나눔(' + want.join(' · ') + (money ? ' 만원' : '') + ') · 펀드 비율이 PF 표와 같다 · 합이 맞다');
  });
  const gl = N('pfGlide');
  is(PF.glide.every(g => gl.includes(g[0] + ' ' + g[1] + '%') && g[1] + g[2] + g[3] === 100), '나이별 비율 — 대본이 PF 표와 같고 칸마다 합 100');
} else is(false, 'core 에 KU · US · PF 표가 있다');
const figs = [...new Set(secs.map(fig).filter(Boolean))];
is(figs.length >= 25 && figs.every(f => core.includes("put('" + f + "'") || core.includes("pfCase('" + f + "'") || core.includes('FIGS.' + f + '=')), '그림 ' + figs.length + '개가 모두 core 에 한 벌씩 있다');

console.log('[4] 「깊이」');
const nk = secs.map(s => noteH(s));
is(nk.every(n => /<b class="k">(말|진행)<\/b>/.test(n)) && nk.slice(0, -1).every(n => /<b class="k">➡ 다음 장<\/b>/.test(n)), '장마다 대본에 「말」 또는 「진행」 · 끝 장 빼고 「다음 장」');
const deep = nk.filter(n => /<b class="k">📚 깊이<\/b>/.test(n)).length;
is(deep >= 30, '「📚 깊이」 — 강사가 먼저 읽어 둘 공부 거리가 ' + deep + '장에 (30장 이상)');
is(nk.filter(n => /🙋 물어보기|👉 짚을 곳/.test(n)).length >= 30 && nk.filter(n => /📌 강사 메모/.test(n)).length >= 32, '물어보기 · 짚을 곳 · 강사 메모가 넉넉히');
is(/class="goal3"/.test(secs[1] || '') && (secs[1].match(/class="g"/g) || []).length === 3, '처음에 목표 셋');
const study = byKick('3강-9');
is((study.match(/<tr><td>/g) || []).length >= 10, '공부 노트 — 말 · 쉬운 말 · 고객 앞에서 이렇게 열 줄 이상');
const pair = byKick('짝 연습'), qa = byKick('깊이 Q&amp;A'), quiz = byKick('확인 다섯 문제');
is((pair.match(/class="ob3"/g) || []).length === 3 && (qa.match(/<tr><td>/g) || []).length === 6 && (quiz.match(/class="q"/g) || []).length === 5 && (quiz.match(/class="a" data-r="\d"/g) || []).length === 5, '짝 연습 셋 · 깊이 Q&A 여섯 · 확인 다섯 문제(답은 눌러야 보임)');

console.log('[5] 출처');
const srcLess = secs.slice(2).filter(s => s !== pair && !src(s));
is(srcLess.length === 0, '표지 · 목표 · 짝 연습 빼고 장마다 출처 줄 (빠진 곳 ' + srcLess.length + ')');
is(['vaWhat', 'vaVsFixed', 'vaLife', 'vaNeed', 'vaEdge', 'vaSwitch', 'pfBucket'].every(f => /구조 그림/.test(src(byFig(f)))), '새 구조 그림 일곱은 「구조 그림」');

console.log('[5-1] 1강 — 변액 이해가 배운 것 모으기보다 먼저 (판 X1085)');
const k1 = secs.map((s, i) => [i, (s.match(/<div class="kick">1강-(\d+)/) || [])[1]]).filter(x => x[1]);
is(P[1] === '1강 · 변액 이해 · 배운 것' && P.slice(2, 5).join('|') === '2강 · 변액의 우위|3강 · 속까지 공부|4강 · 비과세 포트폴리오', '목차 — 1강 「변액 이해 · 배운 것」 · 2~4강');
is(k1.length >= 10 && k1.every((x, j) => +x[1] === j + 1), '1강 장 번호가 1강-1 부터 이어진다 (' + k1.length + '장)');
const ord = ['vaWhat', 'vaVsFixed', 'vaLife', 'cvFit', 'vaNeed'].map(f => secs.indexOf(byFig(f)));
is(ord.every(i => i > 1) && ord.every((v, j) => !j || v > ord[j - 1]) && ord[3] < secs.indexOf(byKick('1강-6')), '변액이 무엇 → 금리형과 차이 → 한 계약의 일생 → 맞는 돈 → (배운 것 모으기) → 다섯 가지 차례');
const fam = byKick('1강-3');
is(['변액연금', '변액유니버설', '변액종신'].every(w => body(fam).includes(w)) && (fam.match(/class="card/g) || []).length >= 3, '세 가족 — 연금 · 유니버설 · 종신 카드 셋');
const vf = core.slice(core.indexOf("put('vaWhat'"), core.indexOf("put('vaVsFixed'"));
is(/주계약은 보호 대상이 아니에요/.test(vf) && /최저보증 보험금은 보호/.test(vf) && /예금보험공사/.test(src(byFig('vaVsFixed'))), '금리형과 차이 — 예금자보호를 「주계약은 대상 아님 · 최저보증 보험금은 보호」 로 · 출처 예금보험공사');
is(/원금이 보장되지 않아요|원금 비보장/.test(core.slice(core.indexOf("put('vaNeed'"), core.indexOf("put('vaWhat'"))), '변액이란 그림에 원금 비보장');
is(['pfA', 'pfB', 'pfC', 'pfGlide'].every(f => /^예시 · /.test(src(byFig(f))) && /권유 아님/.test(src(byFig(f)))) && ['pfA', 'pfB', 'pfC'].every(f => /수익률은 적지 않았어요/.test(src(byFig(f)))), '포트폴리오 장은 「예시 · 권유 아님」 · 「수익률은 적지 않았어요」');
is(/예시 · 권유가 아니에요 · 수익률은 적지 않았어요/.test(core) && /예시 · 성향과 상품의 펀드 목록에 따라 달라요/.test(core), '포트폴리오 그림 안에도 「예시」 를 적는다');

console.log('[6] 지어내지 않는다');
const pfSrc = (core.match(/var PF=\{[\s\S]*?\n  \};/) || [''])[0];
is(pfSrc && !/수익|ret\b|yield|%/.test(pfSrc.replace(/unit:'%'/g, '')), 'PF 표에 수익률 · 받을 돈 0 — 나눔 비율과 금액만 (1번)');
const ntx = s => (body(s) + ' ' + note(s)).replace(/「금리에서 비과세까지[^」]*」|「비과세, 그리고 큰 계약」|「비과세 상품이에요」 라고 결론부터/g, '');
const bigS = secs.filter(s => /비과세/.test(ntx(s)));
const noReq = bigS.filter(s => !/요건 충족 시/.test(ntx(s)));
is(bigS.length >= 12 && noReq.length === 0, '「비과세」 가 나오는 장마다 「요건 충족 시」 (' + bigS.length + '장 · 빠진 곳 ' + noReq.map(s => secs.indexOf(s) + 1).join(',') + ')');
const taxNum = [];
secs.forEach((s, i) => ntx(s).split(/(?<=[.?!」])\s+|<br>|—/).forEach(z => { if (/비과세|세금|과세|공제|한도|세율/.test(z) && /\d+ ?(년|개월|세(?![금율])|%)(?!p)/.test(z) && !/\d{4}년/.test(z)) taxNum.push((i + 1) + '장: ' + z.slice(0, 60)); }));
is(taxNum.length === 0, '세금 말과 같은 문장에 세율 · 한도 · 나이 · 기간 숫자 0 (2번)' + (taxNum.length ? ' — ' + taxNum.slice(0, 3).join(' / ') : ''));
is(!/비과세 상품입니다|비과세 상품이에요(?!」 라고 결론)/.test(h), '「비과세 상품이에요」 결론 0');
is((h.match(/원금이 보장되지 않/g) || []).length >= 8 && (h.match(/심사 결과에 따릅니다/g) || []).length >= 2, '원금 비보장 · 심사 결과에 따릅니다');
const edge = core.slice(core.indexOf('/* 그릇 넷 — 무엇이 되고'), core.indexOf("put('vaEdge'"));
is(/\['비용 · 일찍 깨면',[^\]]*\],[^\]]*\],[^\]]*\],\[X,'사업비 · 일찍 깨면 손해'\]/.test(edge) && /\['원금',[^\n]*\[X,'손실 가능'\]\]\]/.test(edge) && /\['넣을 때 세금 돌려받기',\[X,'없음'\],\[X,'없음'\],\[O,'요건 충족 시'\],\[X,'없음'\]\]/.test(edge), '그릇 견주기 — 변액이 지는 줄(비용 · 원금 · 넣을 때 돌려받기)을 지우지 않는다');
is(/px102/.test(h) && /솔직하게/.test(byFig('px102')), '변액의 성적표(10년 넣어도 원금) 장을 남긴다');

console.log('[7] 한 곳');
is(!/<svg/i.test(h) && !/<style/i.test(h), '덱 안 svg · style 0 (그림은 core · 옷은 finacad-sig.css)');
is(/class="sig"/.test(h) && /href="finacad-sig\.css"/.test(h) && /src="finacad-motion\.js"/.test(h) && /src="finacad-deck\.js"/.test(h), '시그널 옷 · 움직임 · 넘기기를 같이 쓰는 한 벌로 물린다');
is(/--sg-band:'APEX 리포트  ·  변액의 우위/.test(h) && /content:var\(--sg-band/.test(rd(D + 'finacad-sig.css')), '머리띠 글은 덱이 정하고 옷은 그 값을 읽는다');
is(/name="robots" content="noindex/.test(h) && !/tnum/.test(h), 'noindex · tnum 0');
const me = (h.match(/win:'([^']+)'/) || [])[1], ch = (h.match(/chan:'([^']+)'/) || [])[1];
const others = fs.readdirSync(D).filter(f => /\.html$/.test(f) && path.join(D, f) !== path.normalize(F)).map(f => rd(D + f));
is(me && ch && !others.some(o => o.includes("win:'" + me + "'") || o.includes("chan:'" + ch + "'")), '발표자 창 이름(' + me + ' · ' + ch + ')이 다른 덱과 안 겹친다');
const hows = secs.filter(fig).map(s => (s.match(/<div class="vis" data-fig="[^"]+"><\/div>\s*<p class="how"><b class="hl">읽는 법<\/b>([\s\S]*?)<\/p>/) || [])[1]);
is(hows.length === secs.filter(fig).length && hows.every(x => x && txt(x).length > 20 && !/\d/.test(txt(x))), '그림마다 바로 아래 「읽는 법」 · 숫자 0 (' + hows.filter(Boolean).length + '/' + secs.filter(fig).length + ')');

console.log(bad ? '\n✗ ' + bad + '가지 어긋남' : '\n✓ 변액의 우위 — 깊이 공부와 비과세 포트폴리오 — 모두 맞습니다');
process.exit(bad ? 1 : 0);
