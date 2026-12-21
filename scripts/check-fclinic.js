/* 🩺 <b>APEX 재무상담소 · 목각판 — 고객에게 보내는 한 장</b>
   판 X1094 · 사장님 말씀 2026-12-21 「변액에 교육으로 재무클리닉 재무상담소 처럼 재무상담을 달러와 등등 포트폴리오를 짜는이유와
   은퇴전략까지 준비 잘해서 재무상담 자료도 따로 만들어줘 아직 병합하진 말고 목각 버전으로 재구성해서 만들어봐 고객에게 전달 할수 있도록」
   몸: app/재무설계/재무상담소_목각.html — 고객이 폰으로 받아 읽는 화면(카톡으로 주소 · A4 인쇄)

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 칸이 다 섰다 — 결론 · 통장 · 재산 · 달러 · 나눠 담기 · 은퇴 · 비과세 · 만나서 볼 것 여덟 칸 + 꼭 알아 두실 것
     [2] 한 곳 — 화면 글에 숫자를 손으로 적지 않는다(%, 원, 세, 해, 만원, 억 앞 숫자 0). 숫자는 data-v 로 core 표(RT · KU · US · PF)에서 읽고,
         data-v 가 가리키는 길이 모두 core 에 실제로 있다 · core 가 RT 를 window 에 내놓는다
     [3] 지어내지 않는다 — 비과세 칸에 「요건 충족 시」 · 그 칸에 한도 · 나이 · 기간 숫자 0 · 「비과세 상품이에요」 결론 0 ·
         「원금이 보장되지 않아요」 · 「심사 결과에 따릅니다」 · 나눔 비율은 「예시」 · 「권유가 아니에요」 · 수익률 0
     [4] 고객 정보 0 — 이름 받는 칸 0 · 이 기기 저장 0 · 서버 부름 0 · 보내기는 주소만
     [5] 목각 옷 — 밝은 바탕 고정(data-theme · color-scheme) · core 의 옷(data-skin)이 바탕을 덮지 않게 이름에 mk- · blue 고정 ·
         인쇄 색 그대로(print-color-adjust) · 인쇄에는 예시 셋 · 「자세히」 가 다 나온다
     [6] 길 — 보험 마스터 아카데미 선반에 선다 · 계획 문서 3장 표에 이름이 있다
   되돌려 볼 때: FC_FILE · FC_CORE 로 다른 파일을 물립니다 */
const fs = require('fs');
const vm = require('vm');
const D = 'app/재무설계/';
const F = process.env.FC_FILE || D + '재무상담소_목각.html';
const CORE = process.env.FC_CORE || D + 'finacad-core.js';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const h = rd(F), core = rd(CORE);
is(h.length > 0 && core.length > 0, '상담소 화면 · core 가 있다');

/* 화면 글 — 스크립트 · 꼴 · 주석을 빼고 */
const body = (h.split('<body>')[1] || '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '');
const txt = x => x.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sec = id => { const m = body.match(new RegExp('<section class="sec" id="' + id + '">([\\s\\S]*?)</section>')); return m ? m[1] : ''; };

/* [1] */
console.log('[1] 칸');
const NEED = { s1: '오늘의 결론', s2: '진단 ①', s3: '진단 ②', s4: '달러', s5: '포트폴리오', s6: '은퇴 전략', s7: '비과세', s8: '만나서' };
Object.keys(NEED).forEach(k => is(txt(sec(k)).indexOf(NEED[k]) >= 0, k + ' — ' + NEED[k] + ' 칸이 섰다'));
is(/꼭 알아 두실 것/.test(body), '「꼭 알아 두실 것」 칸이 있다');

/* [2] */
console.log('[2] 숫자는 core 한 곳에서');
const plain = txt(body.replace(/<span data-v="[^"]*">[^<]*<\/span>/g, ' '));
const hand = plain.match(/\d[\d,.]*\s*(%p?|원|세|해|만원|억)(?![가-힣])/g) || [];
is(hand.length === 0, '화면 글에 손으로 적은 숫자가 없다' + (hand.length ? ' — ' + hand.slice(0, 5).join(' · ') : ''));
is(/window\.RT\s*=\s*RT/.test(core), 'core 가 RT 표를 window 에 내놓는다');
const W = {};
try { vm.runInNewContext(core, { window: W, console: { log() {}, warn() {} } }); } catch (e) { /* 그림 그리기 쪽이 document 를 찾다 멈춰도 표는 이미 섰습니다 */ }
const paths = [...new Set((h.match(/data-[vw]="([^"]+)"/g) || []).map(s => s.replace(/^data-[vw]="|"$/g, '')))];
const DERIVED = ['badYears', 'worstYear', 'worstGap'];
const miss = paths.filter(p => DERIVED.indexOf(p) < 0).filter(p => { let o = W; p.split('.').forEach(k => { o = o == null ? undefined : o[k]; }); return o == null; });
is(paths.length >= 10 && miss.length === 0, 'data-v · data-w 가 가리키는 길(' + paths.length + '개)이 core 에 다 있다' + (miss.length ? ' — 없음: ' + miss.join(' · ') : ''));
DERIVED.forEach(k => is(new RegExp('D\\.' + k + '\\s*=').test(h), '셈한 값 「' + k + '」 은 화면 안 한 곳(D)에서 RT 로 센다'));
is(['RT', 'KU', 'US', 'PF'].every(k => new RegExp('window\\.' + k).test(h)), 'RT · KU · US · PF 표를 읽는다');
is(/'—'/.test(h) && /nodata/.test(h), '표를 못 읽으면 「—」 로 비우고 그렇다고 적는다(0 으로 안 채움)');

/* [3] */
console.log('[3] 지어내지 않는다');
const s7 = txt(sec('s7'));
is((s7.match(/요건 충족 시/g) || []).length >= 2, '비과세 칸에 「요건 충족 시」 가 있다');
const taxNum = s7.match(/\d+\s*(년|세|개월|만원|억|%)/g) || [];
is(taxNum.length === 0, '비과세 칸에 한도 · 나이 · 기간 숫자가 없다' + (taxNum.length ? ' — ' + taxNum.join(' · ') : ''));
is(!/비과세 상품(이에요|입니다|이에요\.|이라서)/.test(txt(body)), '「비과세 상품이에요」 결론이 없다');
is(/비과세는 요건 충족 시|비과세는 <b>요건 충족 시<\/b>/.test(body), '꼭 알아 두실 것에 「비과세는 요건 충족 시」');
const warnBox = (body.match(/<div class="card warn rv">([\s\S]*?)<\/div>/) || [])[1] || '';
is(/원금이 보장되지 않아요/.test(warnBox) && /원금이 보장되지 않아요/.test(txt(sec('s8'))), '「원금이 보장되지 않아요」 — 꼭 알아 두실 것 · 다섯 칸 양쪽에');
is(/심사 결과에 따릅니다/.test(warnBox) && /요건 충족 시/.test(warnBox), '꼭 알아 두실 것에 「심사 결과에 따릅니다」 · 「요건 충족 시」');
is(/심사 결과에 따릅니다/.test(body), '「심사 결과에 따릅니다」 가 있다');
const s5 = txt(sec('s5'));
is((s5.match(/예시/g) || []).length >= 2 && /권유가 아니에요/.test(s5), '나눔 비율 칸에 「예시」 · 「권유가 아니에요」');
is(!/수익률\s*\d|\d\s*%\s*수익/.test(txt(body)) && /수익률과 받을 돈은 일부러 적지 않았어요/.test(s5), '수익률을 적지 않았고, 안 적었다고 밝혔다');
is((txt(body).match(/자료 ·/g) || []).length >= 4, '숫자 칸마다 출처 줄(자료 ·)이 있다');

/* [4] */
console.log('[4] 고객 정보 0');
is(!/<input[^>]+type="(text|tel|email|number)"/.test(h), '이름 · 연락처를 받는 칸이 없다');
is(!/localStorage|sessionStorage|indexedDB|document\.cookie/.test(h), '이 기기에 아무것도 남기지 않는다');
is(!/fetch\(|XMLHttpRequest|sendBeacon|supabase/i.test(h), '서버를 부르지 않는다');
is(/navigator\.share\(\{title:t,url:u\}\)/.test(h), '보내기는 제목 · 주소만 넘긴다');

/* [5] */
console.log('[5] 목각 옷');
is(/<html[^>]*data-theme="light"/.test(h) && /<meta name="color-scheme" content="light">/.test(h) && /:root\{color-scheme:light/.test(h), '밝은 바탕 고정');
is(/<html[^>]*data-skin="blue"/.test(h), 'core 의 옷은 blue 고정(그림 칠을 바꾸지 않게)');
const bare = (h.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || '';
const clash = bare.match(/var\(--(bg|ink|line|warn|card|paper|red|ok)\)/g) || [];
is(clash.length === 0 && /--mk-bg:#F2F4F6/.test(bare) && /--mk-point:#1A56DB/.test(bare), '목각 색은 mk- 이름 · core 의 옷 이름과 겹치지 않는다' + (clash.length ? ' — ' + clash.join(' ') : ''));
is(/print-color-adjust:exact/.test(bare), '인쇄 색 그대로');
const pr = (bare.match(/@media print\{([\s\S]*?)\n\}/) || [])[1] || '';
is(/\.pf\{display:block!important/.test(pr) && /beforeprint/.test(h) && /d\.open=true/.test(h), '인쇄에는 예시 셋 · 「자세히」 가 다 나온다');
is(/prefers-reduced-motion/.test(bare) && /IntersectionObserver/.test(h), '움직임은 눈에 들어올 때 한 번 · 줄인 움직임을 따른다');

/* [6] */
console.log('[6] 길');
const fb = rd('app/보험아카데미/finbooks.js');
is(/f:\s*'재무상담소_목각\.html'/.test(fb), '보험 마스터 아카데미 선반에 선다');
is(/재무설계\/재무상담소_목각\.html/.test(rd('docs/자료_재구성_계획.md')), '계획 문서 3장 표에 이름이 있다');

console.log(bad ? '\n✗ ' + bad + '곳' : '\n✓ 재무상담소 목각판 — 다 맞음');
process.exit(bad ? 1 : 0);
