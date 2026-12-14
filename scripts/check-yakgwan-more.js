/* 🏛 <b>약관 분석 — 못 읽던 회사 읽기</b> (판 X613)
   사장님 말씀 2026-11-29 「못 읽는 회사들은 어떻게 읽을지 계획을 짜고 구성해봐」

   어댑터가 없어 약관을 못 열던 6곳(이번 달 상품 24개)을 시험해 세 갈래로 나눴다.
     ① 서버가 연다 — KDB생명: 화면이 스스로 부르는 목록 JSON(POST) + 약관 팝업 + PDF. 서울 서버 함수에서 직접 잼(라이프핏 2.7MB).
        → 서울 묶음 app/insight-adapters.js 에 더함(26 → 27곳).
     ② 클라우드에선 안 열림 — DB생명(Deno TLS 거절) · AIG손보(서울 클라우드 무응답). 미국 Netlify 서버로 중계도 시험했지만
        둘 다 안 열렸다(fetch failed · 시간 초과). 국내 PC 에선 열린다 → 사람이 받는 길 + 사장님 PC 의 월간 작업.
     ③ 보호 장치 — 한화손보(evfw 암호화) · 메리츠(웹 방화벽) · 푸본현대(VestWeb 암호문). 우회하지 않는다 → 사람이 받는 길.
   ②·③ 은 「약관 PDF 고르기」 창에 그 회사 공시실을 여는 단추와 찾아가는 순서를 띄운다(파일은 화면에서만 읽음).

   ── 보는 것 (브라우저 없이) ─────────────────────────────────────
     [1] 서울 묶음에 KDB생명 · 브라우저 흉내 안 냄 · 사장님 PC 가 만든 파일
     [2] 공시실 단추 5곳 · 자동 목록과 안 겹침 · 새 창 · 화면에서만 읽는다고 말함
     [3] 템플릿(사장님 PC)과 라이브 화면이 같은 글 — 다음 달 build 때 사라지지 않게(가능할 때만 잼)          */
'use strict';
const fs = require('fs'), path = require('path');
const R = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => { try { return fs.readFileSync(path.join(R, p), 'utf8'); } catch (e) { return ''; } };

console.log('🏛 약관 분석 — 못 읽던 회사 읽기 (판 X613)');
console.log('\n[1] 서울 묶음');
const AS = rd('app/insight-adapters.js');
const ks = (((AS.match(/export default \{([^}]*)\}/) || [])[1] || '').match(/'([a-z0-9-]+)'/g) || []).map(x => x.slice(1, -1));
is(ks.length >= 27 && ks.includes('kdb-life'), '서울 묶음 ' + ks.length + '곳 — KDB생명이 들어갔다');
is(/www\.kdblife\.co\.kr/.test(AS) && /scrId=HDLMA002M02P&isJson=1/.test(AS), 'KDB생명 — 화면이 스스로 부르는 목록(POST)과 약관 팝업으로 연다');
is(!/Mozilla|Chrome\/|Safari\//.test(AS) && /APEX-insight\/1\.0/.test(AS), '브라우저 흉내 안 냄 — user-agent 는 APEX-insight/1.0');
is(/여기서 고치지 말 것/.test(AS.slice(0, 500)), '사장님 PC edge/bundle.mjs 가 만든 파일이라고 머리에 적혀 있다');
is(!fs.existsSync(path.join(R, 'netlify/functions/yakgwan-node.mjs')), 'Netlify 중계는 두지 않는다 — 미국 서버도 DB생명·AIG 를 못 열었다(2026-11-29 미리보기 시험)');

console.log('\n[2] 사람이 받는 곳 — 공시실 단추');
const P = rd('app/insight/index.html').replace(/\r\n/g, '\n');   // 윈도 체크아웃은 CRLF — 템플릿과 줄끝만 다를 수 있음 (판 X624)
const pub = (P.match(/const AN_PUB = \{([\s\S]*?)\n\};/) || [])[1] || '';
const pk = [...pub.matchAll(/'([a-z-]+)': \['(https:\/\/[^']+)'/g)];
is(['db-life', 'aig-fire', 'hanwha-fire', 'meritz-fire', 'fubon-hyundai-life'].every(k => pk.some(m => m[1] === k)), '5곳(DB생명·AIG·한화손보·메리츠·푸본현대)에 공시실 주소');
is(pk.every(m => !ks.includes(m[1])), '공시실 단추 회사는 자동 목록에 없다 (둘 다면 한쪽이 거짓말)');
is(/🏛 \$\{esc\(p\.company\)\} 공시실 열기/.test(P) && /rel="noopener"/.test(P), '「약관 PDF 고르기」 창에 그 회사 공시실 열기 (새 창)');
is(/파일은 이 화면에서만 읽고 어디에도 올리지 않아요/.test(P), '고른 PDF 는 화면에서만 읽는다고 말한다');
is(/우회하지 않는다/.test(P.slice(P.indexOf('const AN_PUB') - 600, P.indexOf('const AN_PUB'))), '「우회하지 않는다」 가 코드에 적혀 있다');

console.log('\n[3] 템플릿과 같은 글');
const T = (() => { try { return fs.readFileSync(path.join(process.env.USERPROFILE || '', 'Desktop/코드/APEX_상품인사이트/_스킬/apex-insight/kit/template.html'), 'utf8').replace(/\r\n/g, '\n'); } catch (e) { return ''; } })();
if (!T) console.log('  · (이 PC 에 템플릿이 없어 건너뜀 — CI)');
else is((T.match(/const AN_PUB = \{[\s\S]*?\n\};/) || [''])[0] === (P.match(/const AN_PUB = \{[\s\S]*?\n\};/) || ['x'])[0], '사장님 PC 템플릿의 AN_PUB 이 라이브와 같다');

console.log('\n──────────────────────────────');
console.log(bad ? ('✗ ' + bad + '가지 어긋납니다') : '✓ 못 읽던 6곳 — KDB 는 서버가, 5곳은 공시실 단추로');
process.exit(bad ? 1 : 0);
