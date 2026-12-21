/* 📖 <b>변액의 우위 — 강사 해설서</b>
   판 X1086 · 사장님 말씀 2026-12-20 「내가 자세히 설명할수 있는 강의자료도 이 자료 외에 띄울수 있도록 만들어줘
   이 자료는 강의자들만 듣지만, 설명하는 내가 말해줄수 있도록」
   몸: app/재무설계/변액의_우위_강사해설.html — 덱(변액의_우위_85분.html)과 따로 띄우는 강사만 보는 화면

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 덱의 장마다 해설이 꼭 하나 — 덱 장의 열쇠(표지 · 1강-1 · 짝 연습 …)와 해설의 열쇠가 하나도 안 빠지고 안 남는다 · 차례도 같다
     [2] 해설마다 다섯 칸(목적 · 풀어서 말하기 · 알고 들어가기 · 나올 질문 · 조심할 말)이 다 찼다 · 풀어서 말하기는 해요체
     [3] 한 곳 — 장 제목 · 한 줄 · 덱 대본은 덱 파일에서 읽는다(해설서에 덱 제목을 베끼지 않는다) · 덱 채널은 <b>듣기만</b>(보내지 않음) ·
         덱의 발표자 창 이름(chan:'…' · win:'…')을 쓰지 않는다
     [4] 지어내지 않는다 — 「비과세」 가 나오는 해설마다 「요건 충족 시」 · 세금 말과 같은 문장에 세율 · 한도 · 나이 · 기간 숫자 0 ·
         「비과세 상품이에요」 결론 0(조심할 말에서 「…라고 결론부터 말하지 않아요」 로 적는 것만) · 「원금 보장돼요」 0 · 견본 이름은 홍길동
     [5] 길 — 덱 표지에서 「📖 강사 해설서」 로 열린다 · 보험 마스터 아카데미 선반에 선다 · 계획 문서 3장 표에 이름이 있다
   되돌려 볼 때: VG_FILE · VG_DECK 로 다른 파일을 물립니다 */
const fs = require('fs');
const D = 'app/재무설계/';
const F = process.env.VG_FILE || D + '변액의_우위_강사해설.html';
const DK = process.env.VG_DECK || D + '변액의_우위_85분.html';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const h = rd(F), dk = rd(DK);
is(h.length > 0 && dk.length > 0, '해설서 · 덱이 있다');
const VG = (() => { const m = h.match(/var VG=\{[\s\S]*?\n\};/); try { return m ? new Function(m[0] + ';return VG;')() : null; } catch (e) { return null; } })();
is(!!VG, '해설 표(VG)를 읽었다');
const txt = x => x.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const secs = dk.match(/<section class="s[^"]*"[\s\S]*?<\/section>/g) || [];
const keys = secs.map((s, i) => i === 0 ? '표지' : txt((s.match(/<div class="kick">([\s\S]*?)<\/div>/) || [])[1] || '').split(' · ')[0].trim());
const gk = Object.keys(VG || {});

console.log('[1] 장마다 해설 하나');
const miss = keys.filter(k => !gk.includes(k)), extra = gk.filter(k => !keys.includes(k));
is(secs.length > 0 && miss.length === 0, '덱 ' + secs.length + '장 모두 해설이 있다' + (miss.length ? ' — 빠짐: ' + miss.join(', ') : ''));
is(extra.length === 0, '덱에 없는 해설이 남지 않는다' + (extra.length ? ' — 남음: ' + extra.join(', ') : ''));
is(new Set(keys).size === keys.length, '덱 장의 열쇠가 겹치지 않는다');
is(gk.join('|') === keys.join('|'), '해설 차례가 덱 차례와 같다');

console.log('[2] 다섯 칸');
const lack = gk.filter(k => { const g = VG[k]; return !(g && g.a && g.t && g.t.length >= 2 && g.d && g.d.length >= 1 && g.q && g.q.length >= 1 && g.q.every(x => x[0] && x[1]) && g.w && g.w.length >= 1); });
is(lack.length === 0, '해설마다 목적 · 풀어서 말하기(둘 이상) · 알고 들어가기 · 질문과 답 · 조심할 말' + (lack.length ? ' — 모자람: ' + lack.join(', ') : ''));
const talk = gk.map(k => VG[k].t.join(' '));
const yo = talk.filter(t => (t.match(/(요|요\.|요\?|요!)/g) || []).length >= 2).length;
is(yo === gk.length && !talk.some(t => /(습|입|합|됩)니다[.!?]/.test(t)), '풀어서 말하기는 해요체(습니다 0)');
const words = gk.reduce((n, k) => n + VG[k].t.join('').length + VG[k].d.join('').length, 0);
is(words >= 14000, '자세히 — 풀어서 말하기 · 알고 들어가기만 ' + words + '자 (1만 4천 자 이상)');

console.log('[3] 한 곳');
const titles = secs.map(s => txt((s.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/) || [])[1] || '')).filter(t => t.length > 14);
const copied = titles.filter(t => h.includes(t));
is(copied.length === 0, '덱 장 제목을 해설서에 베끼지 않는다 — 덱 파일에서 읽는다' + (copied.length ? ' — ' + copied[0].slice(0, 30) : ''));
is(/var DECK='변액의_우위_85분\.html'/.test(h) && /DOMParser/.test(h) && /aside\.note/.test(h), '장 제목 · 한 줄 · 덱 대본은 덱 파일에서 읽는다');
const chan = (dk.match(/chan:'([^']+)'/) || [])[1], win = (dk.match(/win:'([^']+)'/) || [])[1];
is(!!chan && h.includes("LISTEN='" + chan + "'") && !/postMessage/.test(h), '덱 채널(' + chan + ')을 듣기만 한다 — 보내지 않는다');
is(!/chan:'|win:'/.test(h) && !h.includes(win || '@@'), '덱의 발표자 창 이름을 쓰지 않는다');
is(/fallback\(/.test(h) && !/title:'[^']/.test(h.slice(h.indexOf('function fallback'), h.indexOf('function load'))), '덱을 못 읽으면 그렇다고 적고 해설만 — 제목은 지어 적지 않는다');

console.log('[4] 지어내지 않는다');
const all = k => { const g = VG[k]; return [g.a].concat(g.t, g.d, g.q.map(x => x.join(' ')), g.w).join(' '); };
/* 장 단위가 아니라 <b>칸 하나(문단 · 질문과 답 · 조심할 말 한 줄)</b> 단위로 봅니다 — 장 어딘가에 한 번만 있으면 다른 문단이 빠져도 못 봅니다 */
const items = k => { const g = VG[k]; return [g.a].concat(g.t, g.d, g.q.map(x => x.join(' ')), g.w); };
const ntx = z => z.replace(/「비과세, 그리고 큰 계약」|금리에서 비과세까지|「비과세 상품이에요」 라고 결론부터 말[^,.]*/g, '');
const txI = [], noReq = [];
gk.forEach(k => items(k).forEach(z => { if (/비과세/.test(ntx(z))) { txI.push(k); if (!/요건 충족 시/.test(z)) noReq.push(k + ': ' + z.slice(0, 40)); } }));
is(txI.length >= 10 && noReq.length === 0, '「비과세」 가 나오는 칸마다 「요건 충족 시」 (' + txI.length + '칸 · 빠진 곳 ' + (noReq[0] || '0') + ')');
const taxNum = [];
gk.forEach(k => all(k).split(/(?<=[.?!」])\s+|—/).forEach(z => { if (/비과세|세금|과세|공제|한도|세율/.test(z) && /\d+ ?(년|개월|세(?![금율])|%)(?!p)/.test(z)) taxNum.push(k + ': ' + z.slice(0, 50)); }));
is(taxNum.length === 0, '세금 말과 같은 문장에 세율 · 한도 · 나이 · 기간 숫자 0' + (taxNum.length ? ' — ' + taxNum[0] : ''));
const concl = gk.filter(k => /비과세 상품이에요/.test(all(k).replace(/「비과세 상품이에요」 라고 결론부터 말하지 않아요|「비과세 상품이에요」 라고 결론부터 말하는 순간|「비과세 상품이에요」 라고 결론부터 말하지 않았나/g, '')));
is(concl.length === 0, '「비과세 상품이에요」 결론 0' + (concl.length ? ' — ' + concl.join(',') : ''));
const gua = gk.filter(k => /원금(이)? 보장돼요(?!\?)|원금 보장이에요|수익(이)? 보장(돼요|해요|이에요)/.test(all(k)));
is(gua.length === 0, '「원금 보장돼요」 · 「수익 보장」 0');
is(/원금이 보장되지 않아요/.test(all('표지')) && /원금이 보장되지 않아요/.test(all('1강-1')), '처음과 「변액이란」 해설에 「원금이 보장되지 않아요」');
const names = h.match(/[가-힣]{1,2}(?=\s?님)/g) || [];
is(/홍길동 님/.test(h) && !/(김|이|박|최|정)[가-힣]{2} 님/.test(h.replace(/홍길동 님/g, '')), '견본 이름은 홍길동');

console.log('[5] 길');
is(/<a class="chip g" href="변액의_우위_강사해설\.html" target="[^"]+" rel="noopener">📖 강사 해설서/.test(secs[0] || ''), '덱 표지에서 「📖 강사 해설서」 로 따로 열린다');
is(/📖 강사 해설서/.test(txt((secs[0] || '').match(/<aside class="note">([\s\S]*?)<\/aside>/)?.[1] || '')), '표지 대본에 해설서를 띄우는 법');
is(/f: '변액의_우위_강사해설\.html'/.test(rd('app/보험아카데미/finbooks.js')), '보험 마스터 아카데미 「🎓 재무 마스터」 선반에 선다');
is(/재무설계\/변액의_우위_강사해설\.html/.test(rd('docs/자료_재구성_계획.md')), '계획 문서 3장 표에 이름이 있다');

console.log(bad ? '\n✗ ' + bad + '가지 어긋남' : '\n✓ 변액의 우위 — 강사 해설서 — 모두 맞습니다');
process.exit(bad ? 1 : 0);
